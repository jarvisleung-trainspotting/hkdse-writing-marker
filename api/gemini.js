export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.AI_GATEWAY_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing AI_GATEWAY_API_KEY in Vercel Environment Variables.' });
  }

  try {
    const messages = [];

    if (req.body.systemInstruction?.parts?.[0]?.text) {
      messages.push({
        role: 'system',
        content: req.body.systemInstruction.parts[0].text
      });
    }

    for (const item of req.body.contents || []) {
      const text = (item.parts || []).map(p => p.text || '').join('\n');
      messages.push({
        role: item.role === 'model' ? 'assistant' : 'user',
        content: text
      });
    }

    const wantsJson = req.body.generationConfig?.responseMimeType === 'application/json';

    const payload = {
      model: 'google/gemini-2.5-flash',
      messages
    };

    if (wantsJson) {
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

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    let replyText = data.choices?.[0]?.message?.content || '';

    if (wantsJson) {
      replyText = replyText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    }

    return res.status(200).json({
      candidates: [{ content: { parts: [{ text: replyText }] } }]
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to contact Vercel AI Gateway.' });
  }
}
