function normalizeSchema(node) {
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) return node.map(normalizeSchema);

  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === 'type' && typeof value === 'string') {
      out[key] = value.toLowerCase();
    } else if (key === 'properties' && value && typeof value === 'object') {
      out.properties = {};
      for (const [propKey, propVal] of Object.entries(value)) {
        out.properties[propKey] = normalizeSchema(propVal);
      }
    } else if (key === 'items') {
      out.items = normalizeSchema(value);
    } else if (key === 'nullable') {
      continue;
    } else {
      out[key] = normalizeSchema(value);
    }
  }
  return out;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.AI_GATEWAY_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing AI_GATEWAY_API_KEY in Vercel Environment Variables.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const messages = [];
    const rawSchema = body.generationConfig?.responseSchema;
    const wantsJson = body.generationConfig?.responseMimeType === 'application/json';
    const normalizedSchema = rawSchema ? normalizeSchema(rawSchema) : null;

    let systemText = body.systemInstruction?.parts?.[0]?.text || '';
    if (normalizedSchema) {
      systemText += `\n\nIMPORTANT: Return ONLY valid JSON that strictly matches this exact JSON schema and property names:\n${JSON.stringify(normalizedSchema)}`;
    }

    if (systemText) {
      messages.push({ role: 'system', content: systemText });
    }

    for (const item of body.contents || []) {
      const text = (item.parts || []).map(p => p.text || '').join('\n');
      messages.push({
        role: item.role === 'model' ? 'assistant' : 'user',
        content: text
      });
    }

    const payload = {
      model: 'google/gemini-2.5-flash',
      messages,
      max_tokens: 8192
    };

    if (normalizedSchema) {
      payload.response_format = {
        type: 'json_schema',
        json_schema: {
          name: 'dse_response',
          schema: normalizedSchema
        }
      };
    } else if (wantsJson) {
      payload.response_format = { type: 'json_object' };
    }

    const response = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    const rawResponseText = await response.text();
    let data;
    try {
      data = JSON.parse(rawResponseText);
    } catch {
      return res.status(response.status || 502).json({
        error: `Upstream gateway returned non-JSON response: ${rawResponseText.slice(0, 300)}`
      });
    }

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    let replyText = data.choices?.[0]?.message?.content || '';

    if (wantsJson || normalizedSchema) {
      replyText = replyText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    }

    return res.status(200).json({
      candidates: [{ content: { parts: [{ text: replyText }] } }]
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to contact Vercel AI Gateway.' });
  }
}
