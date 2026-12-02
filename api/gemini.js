<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HKDSE Paper 2 Writing Marker | Raimondi College</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: #f8fafc;
      color: #0f172a;
    }
    .spinner {
      border: 3px solid rgba(79, 70, 229, 0.15);
      border-top-color: #4f46e5;
      border-radius: 50%;
      width: 22px;
      height: 22px;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @media print {
      .no-print { display: none !important; }
      body { background: #fff; }
      .print-full { width: 100% !important; max-width: 100% !important; box-shadow: none !important; border: none !important; }
    }
  </style>
</head>
<body class="min-h-screen flex flex-col">

  <!-- Top Header -->
  <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <div class="w-11 h-11 rounded-xl bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-sm tracking-tight shrink-0">
          DSE
        </div>
        <div>
          <h1 class="text-lg sm:text-xl font-bold text-slate-900 leading-tight">HKDSE Paper 2 Writing Marker</h1>
          <p class="text-xs sm:text-sm text-slate-500 font-medium">Raimondi College | Y. T. Leung</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 no-print">
        <button type="button" onclick="openRubricModal()" class="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 active:scale-[0.99] transition">
          <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
          View HKEAA Rubric
        </button>

        <button type="button" onclick="window.print()" class="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 active:scale-[0.99] transition">
          <svg class="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
          Print / Save Report
        </button>

        <button type="button" onclick="resetAll()" class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 active:scale-[0.99] transition">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          New Essay / Reset
        </button>
      </div>
    </div>
  </header>

  <!-- Main Workspace -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

    <!-- Left Input Column -->
    <section id="inputPanelCard" class="lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 no-print">
      <div class="flex items-start justify-between gap-3 mb-4">
        <div>
          <h2 class="text-lg font-bold text-slate-900">Submit Your Writing Practice</h2>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Paste your essay or upload a .txt file for HKEAA-aligned marking and guided improvement.</p>
        </div>
        <button type="button" id="togglePanelBtn" onclick="toggleInputPanel()" class="shrink-0 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition">
          Hide Panel
        </button>
      </div>

      <div id="inputPanelBody" class="space-y-5">
        <!-- Exam Part -->
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Exam Part</label>
          <div class="grid grid-cols-2 gap-2.5 p-1 bg-slate-100 rounded-xl">
            <button type="button" id="partABtn" onclick="setExamPart('Part A')" class="py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 transition">
              Part A (~200 words)
            </button>
            <button type="button" id="partBBtn" onclick="setExamPart('Part B')" class="py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg bg-white text-indigo-700 shadow-sm border border-indigo-200 transition">
              Part B (~400 words)
            </button>
          </div>
        </div>

        <!-- Text Type -->
        <div>
          <label for="textType" class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Text Type</label>
          <div class="relative">
            <select id="textType" onchange="handleTextTypeChange()" onfocus="markSelectActive()" onblur="markSelectActive()" class="w-full appearance-none bg-white border border-slate-300 text-slate-900 text-sm font-medium rounded-xl px-3.5 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
              <option value="Argumentative Essay">Argumentative Essay</option>
              <option value="Expository Essay">Expository Essay</option>
              <option value="Opinion Piece">Opinion Piece</option>
              <option value="Feature Article">Feature Article</option>
              <option value="Blog Post">Blog Post</option>
              <option value="Speech">Speech</option>
              <option value="Letter to the Editor">Letter to the Editor</option>
              <option value="School Magazine Article">School Magazine Article</option>
              <option value="Formal Email / Letter">Formal Email / Letter</option>
              <option value="Proposal / Report">Proposal / Report</option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4"/></svg>
            </div>
          </div>
        </div>

        <!-- Writing Question / Prompt -->
        <div class="pt-1">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label for="writingPrompt" class="block text-xs font-bold uppercase tracking-wider text-slate-500">Writing Question / Prompt</label>
            <button type="button" id="loadSampleBtn" onclick="loadSampleQuestion(event)" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition">
              <span>+ Load Sample DSE Question</span>
            </button>
          </div>
          <textarea id="writingPrompt" rows="3" placeholder="Enter the DSE writing question or prompt here..." class="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 leading-relaxed"></textarea>
        </div>

        <!-- Student Essay Input -->
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label for="studentEssay" class="block text-xs font-bold uppercase tracking-wider text-slate-500">Your Writing</label>
            <div class="flex flex-wrap items-center gap-1.5 text-xs">
              <label class="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition">
                <svg class="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                Upload .txt File
                <input type="file" id="txtFileInput" accept=".txt" class="hidden" onchange="handleFileUpload(event)" />
              </label>
              <span id="wordCountBadge" class="px-2 py-1 bg-slate-100 text-slate-600 font-medium rounded-md">0 words</span>
              <span id="charCountBadge" class="px-2 py-1 bg-slate-100 text-slate-600 font-medium rounded-md">0 chars</span>
              <span id="paraCountBadge" class="px-2 py-1 bg-slate-100 text-slate-600 font-medium rounded-md">0 paras</span>
            </div>
          </div>
          <textarea id="studentEssay" rows="10" oninput="updateStats()" placeholder="Paste or type your essay here..." class="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-xl p-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 leading-relaxed"></textarea>
        </div>

        <!-- Submit Button -->
        <button type="button" id="gradeBtn" onclick="submitForMarking()" class="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold text-sm rounded-xl shadow-sm transition flex items-center justify-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>Mark My Writing (HKEAA Rubric)</span>
        </button>
      </div>
    </section>

    <!-- Right Results & Guided Practice Column -->
    <section id="resultsColumn" class="lg:col-span-7 space-y-6 print-full">

      <!-- Empty State -->
      <div id="emptyStateCard" class="bg-white border border-slate-200 rounded-2xl shadow-sm p-8 sm:p-12 text-center">
        <div class="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
          <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
        </div>
        <h3 class="text-lg font-bold text-slate-900">Ready to Mark Your HKDSE Paper 2 Writing</h3>
        <p class="text-sm text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
          Select your exam part and text type, enter the writing question, paste or upload your essay, and click <span class="font-semibold text-slate-700">Mark My Writing</span> for detailed HKEAA-aligned grading, full model rewrites, and targeted grammar practice.
        </p>
      </div>

      <!-- Loading Banner -->
      <div id="loadingBanner" class="hidden bg-white border border-indigo-200 rounded-2xl shadow-sm p-6 flex items-center gap-4">
        <div class="spinner shrink-0"></div>
        <div>
          <p id="loadingTitle" class="text-sm font-bold text-slate-900">Evaluating your essay against HKEAA rubrics...</p>
          <p id="loadingSub" class="text-xs text-slate-500 mt-0.5">Assessing Content (7), Language (7), and Organisation (7)...</p>
        </div>
      </div>

      <!-- Error Banner -->
      <div id="errorBanner" class="hidden bg-rose-50 border border-rose-200 rounded-2xl p-4 text-sm text-rose-800">
        <p class="font-bold">Error</p>
        <p id="errorMessage" class="mt-1 break-words"></p>
      </div>

      <!-- Stage 1: Grading Report -->
      <div id="stage1Card" class="hidden bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span class="inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 rounded-md mb-1">Stage 1 · HKEAA Assessment</span>
            <h3 class="text-lg font-bold text-slate-900">Overall Performance &amp; Domain Breakdown</h3>
          </div>
          <div class="flex items-center gap-3">
            <div class="text-right">
              <div class="text-xs font-semibold text-slate-500">Total Score</div>
              <div id="totalScoreDisplay" class="text-xl font-extrabold text-slate-900">-- / 21</div>
            </div>
            <div id="overallLevelBadge" class="px-4 py-2 rounded-xl bg-indigo-600 text-white font-extrabold text-lg shadow-sm">
              Level --
            </div>
          </div>
        </div>

        <!-- 3 Domain Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Content (C)</span>
              <span id="contentScore" class="text-base font-extrabold text-indigo-700">- / 7</span>
            </div>
            <p id="contentComment" class="text-xs sm:text-sm text-slate-700 leading-relaxed"></p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Language (L)</span>
              <span id="languageScore" class="text-base font-extrabold text-indigo-700">- / 7</span>
            </div>
            <p id="languageComment" class="text-xs sm:text-sm text-slate-700 leading-relaxed"></p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Organisation (O)</span>
              <span id="orgScore" class="text-base font-extrabold text-indigo-700">- / 7</span>
            </div>
            <p id="orgComment" class="text-xs sm:text-sm text-slate-700 leading-relaxed"></p>
          </div>
        </div>

        <!-- Examiner & Exemplar Tip -->
        <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">HKEAA Marker's Report &amp; Exemplar Insights</div>
          <p id="stage1Tips" class="text-xs sm:text-sm text-amber-950 leading-relaxed"></p>
        </div>

        <!-- Next Step Prompt -->
        <div class="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 no-print">
          <p class="text-sm font-semibold text-slate-800">Do you want me to rewrite it for you? (Y/N)</p>
          <button type="button" id="rewriteBtn" onclick="requestRewrite()" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-sm transition">
            Yes, Rewrite My Essay
          </button>
        </div>
      </div>

      <!-- Stage 2: Model Rewrite -->
      <div id="stage2Card" class="hidden bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-5">
        <div class="border-b border-slate-100 pb-4">
          <span class="inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 rounded-md mb-1">Stage 2 · Enhanced Model Rewrite</span>
          <h3 class="text-lg font-bold text-slate-900">Upgraded Version (<span id="rewriteTextTypeLabel">Essay</span>)</h3>
        </div>

        <div id="rewrittenEssayBox" class="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed whitespace-pre-line"></div>

        <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">Marker's Report Tip on Upgrading</div>
          <p id="stage2Tips" class="text-xs sm:text-sm text-amber-950 leading-relaxed"></p>
        </div>

        <!-- Grammar Selection Prompt -->
        <div class="pt-2 border-t border-slate-100 space-y-3 no-print">
          <p class="text-sm font-bold text-slate-900">Which grammar item or language feature do you want to focus on?</p>
          <div id="grammarChipsGrid" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
        </div>
      </div>

      <!-- Stage 3: Sentence & Vocabulary Comparison -->
      <div id="stage3Card" class="hidden bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-5">
        <div class="border-b border-slate-100 pb-4">
          <span class="inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-purple-50 text-purple-700 rounded-md mb-1">Stage 3 · Sentence &amp; Vocabulary Workshop</span>
          <h3 class="text-lg font-bold text-slate-900">Focus: <span id="selectedGrammarTitle" class="text-indigo-600"></span></h3>
        </div>

        <div>
          <h4 class="text-sm font-bold text-slate-800 mb-2.5">1. Five Sentences Upgraded from Your Writing</h4>
          <div class="overflow-x-auto border border-slate-200 rounded-xl">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead class="bg-slate-100 text-slate-700 font-bold">
                <tr>
                  <th class="p-3 border-b border-slate-200">Original Sentence</th>
                  <th class="p-3 border-b border-slate-200">Suggested Rewrite</th>
                  <th class="p-3 border-b border-slate-200">Explanation</th>
                </tr>
              </thead>
              <tbody id="sentenceComparisonBody" class="divide-y divide-slate-200"></tbody>
            </table>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-bold text-slate-800 mb-2.5">2. Five Context-Appropriate Vocabulary Upgrades</h4>
          <div class="overflow-x-auto border border-slate-200 rounded-xl">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead class="bg-slate-100 text-slate-700 font-bold">
                <tr>
                  <th class="p-3 border-b border-slate-200">Original Word</th>
                  <th class="p-3 border-b border-slate-200">Suggested Synonyms</th>
                  <th class="p-3 border-b border-slate-200">How They Fit Your Context</th>
                </tr>
              </thead>
              <tbody id="vocabComparisonBody" class="divide-y divide-slate-200"></tbody>
            </table>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">Marker's Report Tip</div>
          <p id="stage3Tips" class="text-xs sm:text-sm text-amber-950 leading-relaxed"></p>
        </div>

        <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 no-print">
          <p class="text-sm font-semibold text-slate-800">Explore another grammar item or move to practice exercises?</p>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="scrollToGrammarSelector()" class="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition">
              Choose Another Grammar Item
            </button>
            <button type="button" onclick="requestPracticeExercises()" class="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition">
              Next: Practice Exercises
            </button>
          </div>
        </div>
      </div>

      <!-- Stage 4: Practice Exercises -->
      <div id="stage4Card" class="hidden bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-5">
        <div class="border-b border-slate-100 pb-4">
          <span class="inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-sky-50 text-sky-700 rounded-md mb-1">Stage 4 · Targeted Practice</span>
          <h3 class="text-lg font-bold text-slate-900">Grammar Practice Exercises</h3>
        </div>

        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-bold text-slate-800 mb-2">Part A: Fill-in-the-Blanks</h4>
            <div id="fillBlanksList" class="space-y-3"></div>
          </div>
          <div>
            <h4 class="text-sm font-bold text-slate-800 mb-2">Part B: Sentence Rewriting</h4>
            <div id="rewriteExercisesList" class="space-y-3"></div>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">Marker's Report Tip</div>
          <p id="stage4Tips" class="text-xs sm:text-sm text-amber-950 leading-relaxed"></p>
        </div>

        <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 no-print">
          <p class="text-sm font-semibold text-slate-800">Ready for a 1-paragraph mini writing task to apply this grammar?</p>
          <button type="button" onclick="requestMiniTask()" class="px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition">
            Create Mini Writing Task
          </button>
        </div>
      </div>

      <!-- Stage 5: Mini Writing Task -->
      <div id="stage5Card" class="hidden bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-4">
        <div class="border-b border-slate-100 pb-4">
          <span class="inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 rounded-md mb-1">Stage 5 · Mini Writing Challenge</span>
          <h3 class="text-lg font-bold text-slate-900">One-Paragraph Practice Task</h3>
        </div>

        <div id="miniTaskPromptBox" class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 font-medium leading-relaxed"></div>

        <div class="no-print space-y-3">
          <textarea id="miniTaskInput" rows="5" placeholder="Write your 1-paragraph response here..." class="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-xl p-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
          <button type="button" onclick="submitMiniTask()" class="px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition">
            Check My Paragraph
          </button>
        </div>

        <div id="miniTaskFeedbackBox" class="hidden p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 leading-relaxed whitespace-pre-line"></div>
      </div>

    </section>
  </main>

  <!-- HKEAA Rubric Modal (1-7 Domain Scores Only) -->
  <div id="rubricModal" class="hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4" onclick="closeRubricModalOnBackdrop(event)">
    <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-xl border border-slate-200 overflow-hidden">
      <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <div>
          <h3 class="text-lg font-bold text-slate-900">HKEAA Paper 2 Writing Assessment Descriptors</h3>
          <p class="text-xs text-slate-500 mt-0.5">Each domain is scored from 1 to 7 (Total: 21 marks).</p>
        </div>
        <button type="button" onclick="closeRubricModal()" class="p-2 text-slate-400 hover:text-slate-700 rounded-lg">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
        <div class="overflow-x-auto border border-slate-200 rounded-xl">
          <table class="w-full text-left border-collapse">
            <thead class="bg-slate-100 text-slate-800 font-bold">
              <tr>
                <th class="p-3 border-b border-slate-200 w-20">Score</th>
                <th class="p-3 border-b border-slate-200">Content (1–7)</th>
                <th class="p-3 border-b border-slate-200">Language (1–7)</th>
                <th class="p-3 border-b border-slate-200">Organisation (1–7)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td class="p-3 font-extrabold text-indigo-700">7</td>
                <td class="p-3">Extensive, insightful, and completely relevant ideas; thoroughly elaborated with strong supporting details.</td>
                <td class="p-3">Wide range of accurate, sophisticated structures and precise vocabulary; appropriate tone and register throughout.</td>
                <td class="p-3">Seamless, logical progression; well-crafted paragraphing and varied, natural cohesive devices.</td>
              </tr>
              <tr>
                <td class="p-3 font-extrabold text-indigo-700">6</td>
                <td class="p-3">Well-developed, relevant ideas with clear elaboration and appropriate examples addressing all task requirements.</td>
                <td class="p-3">Good variety of complex sentence patterns and apt vocabulary; minor slips do not impede clarity.</td>
                <td class="p-3">Clear, coherent structure with effective topic sentences and smooth transitions between ideas.</td>
              </tr>
              <tr>
                <td class="p-3 font-extrabold text-indigo-700">5</td>
                <td class="p-3">Relevant ideas with adequate elaboration; covers main aspects of the prompt clearly.</td>
                <td class="p-3">Generally accurate grammar and reasonable vocabulary range; tone mostly suits the text type.</td>
                <td class="p-3">Logical sequence of paragraphs; clear signposting and cohesive links overall.</td>
              </tr>
              <tr>
                <td class="p-3 font-extrabold text-indigo-700">4</td>
                <td class="p-3">Main points are relevant though some ideas need fuller explanation or concrete support.</td>
                <td class="p-3">Competent control of simple and some complex sentences; occasional grammatical or word-choice errors.</td>
                <td class="p-3">Satisfactory paragraph structure; basic connectives used appropriately to link ideas.</td>
              </tr>
              <tr>
                <td class="p-3 font-extrabold text-indigo-700">3</td>
                <td class="p-3">Limited development of ideas; some repetition or tangential details.</td>
                <td class="p-3">Relies mostly on simple structures; noticeable errors occasionally obscure meaning.</td>
                <td class="p-3">Some attempt at paragraphing; transitions between points can feel abrupt or mechanical.</td>
              </tr>
              <tr>
                <td class="p-3 font-extrabold text-indigo-700">2</td>
                <td class="p-3">Minimal relevant content; ideas are brief, underdeveloped, or partially off-topic.</td>
                <td class="p-3">Frequent grammatical and lexical inaccuracies that often hinder reader comprehension.</td>
                <td class="p-3">Weak sense of structure; ideas appear disconnected or poorly grouped.</td>
              </tr>
              <tr>
                <td class="p-3 font-extrabold text-indigo-700">1</td>
                <td class="p-3">Very little relevant content; fails to address the prompt meaningfully.</td>
                <td class="p-3">Severe, persistent language errors throughout making the text very difficult to follow.</td>
                <td class="p-3">Little or no evidence of coherent organization or paragraphing.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div class="font-bold text-slate-900 mb-1.5">Overall Level Conversion (Total out of 21)</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-700">
            <div class="p-2 bg-white rounded-lg border border-slate-200"><span class="font-bold text-indigo-700">Level 7:</span> 19–21 / 21</div>
            <div class="p-2 bg-white rounded-lg border border-slate-200"><span class="font-bold text-indigo-700">Level 6:</span> 17–18 / 21</div>
            <div class="p-2 bg-white rounded-lg border border-slate-200"><span class="font-bold text-indigo-700">Level 5:</span> 16 / 21</div>
            <div class="p-2 bg-white rounded-lg border border-slate-200"><span class="font-bold text-indigo-700">Level 4:</span> 13–15 / 21</div>
            <div class="p-2 bg-white rounded-lg border border-slate-200"><span class="font-bold text-indigo-700">Level 3:</span> 10–12 / 21</div>
            <div class="p-2 bg-white rounded-lg border border-slate-200"><span class="font-bold text-indigo-700">Level 2:</span> 6–9 / 21</div>
            <div class="p-2 bg-white rounded-lg border border-slate-200"><span class="font-bold text-indigo-700">Level 1:</span> 0–5 / 21</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toastBanner" class="hidden fixed bottom-5 right-5 z-50 bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg"></div>

  <script>
    let currentExamPart = 'Part B';
    let lastSelectTimestamp = 0;
    let selectedGrammarFeature = '';
    let panelHidden = false;

    const SAMPLE_PROMPTS = {
      'Part A': {
        'Argumentative Essay': 'Your school is considering banning smartphones during the entire school day, including recess and lunch. Write an argumentative essay discussing whether you support or oppose this policy.',
        'Expository Essay': 'Many Hong Kong teenagers experience high levels of academic stress. Write an essay explaining the main causes of this stress and suggesting practical ways students can manage it.',
        'Opinion Piece': 'Some people believe secondary schools should replace traditional printed textbooks with tablets. Write an opinion piece expressing your view on this issue.',
        'Feature Article': 'Write a feature article for your school newsletter exploring how volunteering in the local community shapes teenagers’ personal growth.',
        'Blog Post': 'Write a blog post sharing practical tips with fellow secondary students on how to stay productive while studying at home.',
        'Speech': 'As Chairperson of the Student Union, write a speech to be delivered at the morning assembly encouraging schoolmates to participate in the upcoming Green Campus Week.',
        'Letter to the Editor': 'Write a letter to the editor of the Young Post expressing your views on whether Hong Kong should introduce stricter regulations on single-use plastics in schools.',
        'School Magazine Article': 'Write an article for your school magazine reflecting on what makes a meaningful extracurricular activity for senior secondary students.',
        'Formal Email / Letter': 'Write a formal email to your school principal proposing the creation of a quiet self-study corner in the school library.',
        'Proposal / Report': 'Write a proposal to the Principal suggesting two new student-led clubs that could be introduced in the coming academic year.'
      },
      'Part B': {
        'Argumentative Essay': 'Learning English through Social Issues: Many Hong Kong secondary school students rely heavily on AI tools to complete their homework and study for exams. Some educators argue that AI enhances personalized learning, while others warn that it weakens students’ independent thinking and writing skills. Write an argumentative essay stating and justifying your stance.',
        'Expository Essay': 'Learning English through Workplace Communication: Remote and hybrid working arrangements have become increasingly common in Hong Kong. Write an expository essay examining the benefits and challenges of hybrid work for both employers and young graduates.',
        'Opinion Piece': 'Learning English through Popular Culture: Short-form video platforms dominate teenagers’ daily entertainment. Write an opinion piece discussing whether short-form videos are harming young people’s attention spans and reading habits.',
        'Feature Article': 'Learning English through Sports Communication: Esports is gaining recognition alongside traditional sports in Asia. Write a feature article for a youth magazine exploring whether esports deserves the same status and funding as physical sports.',
        'Blog Post': 'Learning English through Social Issues: Fast fashion has made trendy clothing cheap and accessible, yet its environmental toll continues to grow. Write a blog post persuading young shoppers in Hong Kong to adopt more sustainable fashion habits.',
        'Speech': 'Learning English through Debating: You are the captain of your school’s debating team giving a speech at an inter-school forum on why critical thinking and civil debate matter more than ever in the age of social media.',
        'Letter to the Editor': 'Learning English through Social Issues: Hong Kong’s ageing population places growing pressure on public healthcare and community services. Write a letter to the editor suggesting how schools and youth organizations can better support elderly residents.',
        'School Magazine Article': 'Learning English through Short Stories / Creative Expression: Write an article for your school magazine discussing how creative writing and storytelling help students process emotions and build empathy.',
        'Formal Email / Letter': 'Learning English through Workplace Communication: As President of the Environmental Club, write a formal letter to a local green NGO inviting a guest speaker to lead a workshop on urban biodiversity at your school.',
        'Proposal / Report': 'Learning English through Social Issues: Your school plans to launch a Mental Health Awareness Month. Write a proposal to the Vice-Principal outlining key activities, target outcomes, and student involvement.'
      }
    };

    const GRAMMAR_ITEMS = [
      '1. Tenses',
      '2. Active vs. passive voice',
      '3. Relative clauses',
      '4. Conditionals',
      '5. Modal verbs',
      '6. Collocation',
      '7. Inversion',
      '8. Sentence structure (simple/compound/complex)',
      '9. Participle phrases',
      '10. Cleft sentences',
      '11. Cohesive devices (connectives, signposts)',
      '12. Vocabulary range and register',
      '13. Hedging and cautious language',
      '14. Formal tone and style',
      '15. Punctuation and comma splices',
      '16. Subject–verb agreement'
    ];

    function markSelectActive() {
      lastSelectTimestamp = Date.now();
    }

    function handleTextTypeChange() {
      lastSelectTimestamp = Date.now();
    }

    function setExamPart(part) {
      currentExamPart = part;
      const partABtn = document.getElementById('partABtn');
      const partBBtn = document.getElementById('partBBtn');
      if (part === 'Part A') {
        partABtn.className = 'py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg bg-white text-indigo-700 shadow-sm border border-indigo-200 transition';
        partBBtn.className = 'py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 transition';
      } else {
        partBBtn.className = 'py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg bg-white text-indigo-700 shadow-sm border border-indigo-200 transition';
        partABtn.className = 'py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 transition';
      }
    }

    function loadSampleQuestion(event) {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      // Prevent iOS Safari dropdown close ghost-tap from accidentally triggering this button
      if (Date.now() - lastSelectTimestamp < 650) {
        return;
      }
      const chosenType = document.getElementById('textType').value;
      const partPrompts = SAMPLE_PROMPTS[currentExamPart] || SAMPLE_PROMPTS['Part B'];
      const sampleText = partPrompts[chosenType] || partPrompts['Argumentative Essay'];
      document.getElementById('writingPrompt').value = sampleText;
      showToast(`Loaded sample ${currentExamPart} (${chosenType}) question!`);
    }

    function showToast(msg) {
      const toast = document.getElementById('toastBanner');
      toast.textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
      }, 2800);
    }

    function updateStats() {
      const text = document.getElementById('studentEssay').value;
      const trimmed = text.trim();
      const words = trimmed ? trimmed.split(/\s+/).length : 0;
      const chars = text.length;
      const paras = trimmed ? trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0).length : 0;
      document.getElementById('wordCountBadge').textContent = `${words} words`;
      document.getElementById('charCountBadge').textContent = `${chars} chars`;
      document.getElementById('paraCountBadge').textContent = `${paras} paras`;
    }

    function handleFileUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        document.getElementById('studentEssay').value = e.target.result || '';
        updateStats();
        showToast(`Loaded "${file.name}"`);
      };
      reader.readAsText(file);
    }

    function toggleInputPanel() {
      panelHidden = !panelHidden;
      const body = document.getElementById('inputPanelBody');
      const btn = document.getElementById('togglePanelBtn');
      const inputCol = document.getElementById('inputPanelCard');
      const resultsCol = document.getElementById('resultsColumn');
      if (panelHidden) {
        body.classList.add('hidden');
        btn.textContent = 'Show Panel';
        inputCol.classList.remove('lg:col-span-5');
        inputCol.classList.add('lg:col-span-12');
        resultsCol.classList.remove('lg:col-span-7');
        resultsCol.classList.add('lg:col-span-12');
      } else {
        body.classList.remove('hidden');
        btn.textContent = 'Hide Panel';
        inputCol.classList.remove('lg:col-span-12');
        inputCol.classList.add('lg:col-span-5');
        resultsCol.classList.remove('lg:col-span-12');
        resultsCol.classList.add('lg:col-span-7');
      }
    }

    function openRubricModal() {
      document.getElementById('rubricModal').classList.remove('hidden');
    }

    function closeRubricModal() {
      document.getElementById('rubricModal').classList.add('hidden');
    }

    function closeRubricModalOnBackdrop(e) {
      if (e.target.id === 'rubricModal') closeRubricModal();
    }

    function resetAll() {
      document.getElementById('writingPrompt').value = '';
      document.getElementById('studentEssay').value = '';
      document.getElementById('txtFileInput').value = '';
      updateStats();
      ['stage1Card', 'stage2Card', 'stage3Card', 'stage4Card', 'stage5Card', 'errorBanner', 'loadingBanner'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
      });
      document.getElementById('emptyStateCard').classList.remove('hidden');
    }

    function setLoading(isLoading, title = '', sub = '') {
      const banner = document.getElementById('loadingBanner');
      if (isLoading) {
        document.getElementById('loadingTitle').textContent = title;
        document.getElementById('loadingSub').textContent = sub;
        banner.classList.remove('hidden');
        document.getElementById('errorBanner').classList.add('hidden');
      } else {
        banner.classList.add('hidden');
      }
    }

    function showError(msg) {
      const banner = document.getElementById('errorBanner');
      document.getElementById('errorMessage').textContent = msg;
      banner.classList.remove('hidden');
    }

    async function callDseApi(systemInstruction, userPrompt, schema) {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: schema
          }
        })
      });

      const data = await response.json();
      if (!response.ok) {
        const errMsg = data?.error?.message || data?.error || JSON.stringify(data);
        throw new Error(`API error (${response.status}): ${errMsg}`);
      }

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      return JSON.parse(cleaned);
    }

    const SYSTEM_PROMPT = `You are an expert HKDSE English Language Paper 2 Writing marker.
Evaluate writing using the Hong Kong Examinations and Assessment Authority (HKEAA) rubric (Content: 7 marks, Language: 7 marks, Organisation: 7 marks; Total: 21 marks) and HKEAA Marker's Report and Exemplar standards.
Overall Level conversion:
- Level 7: 19–21/21
- Level 6: 17–18/21
- Level 5: 16/21
- Level 4: 13–15/21
- Level 3: 10–12/21
- Level 2: 6–9/21
- Level 1: 0–5/21
Important rules:
- Remember the writers are Hong Kong secondary school students writing in English as a second language under timed exam conditions. Grade fairly and encouragingly in line with HKEAA student exemplars—do NOT expect native professional perfection.
- Never state whether you are being strict or lenient.
- Never mention "2018-2024" or years of marker reports.`;

    async function submitForMarking() {
      const textType = document.getElementById('textType').value;
      const prompt = document.getElementById('writingPrompt').value.trim();
      const essay = document.getElementById('studentEssay').value.trim();

      if (!essay) {
        showError('Please paste or upload your writing before submitting for marking.');
        return;
      }

      document.getElementById('emptyStateCard').classList.add('hidden');
      ['stage1Card', 'stage2Card', 'stage3Card', 'stage4Card', 'stage5Card'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
      });

      setLoading(true, 'Marking your essay against HKEAA rubrics...', `Evaluating ${currentExamPart} · ${textType}`);

      const schema = {
        type: 'OBJECT',
        properties: {
          contentScore: { type: 'INTEGER' },
          languageScore: { type: 'INTEGER' },
          organisationScore: { type: 'INTEGER' },
          totalScore: { type: 'INTEGER' },
          overallLevel: { type: 'STRING' },
          contentFeedback: { type: 'STRING' },
          languageFeedback: { type: 'STRING' },
          organisationFeedback: { type: 'STRING' },
          markerReportTips: { type: 'STRING' }
        },
        required: [
          'contentScore', 'languageScore', 'organisationScore',
          'totalScore', 'overallLevel', 'contentFeedback',
          'languageFeedback', 'organisationFeedback', 'markerReportTips'
        ]
      };

      const userPrompt = `Exam Part: ${currentExamPart}
Text Type: ${textType}
Writing Question / Prompt: ${prompt || '(Not specified — infer from essay)'}

Student Essay:
${essay}

Provide the HKEAA domain scores (1-7 each), total score out of 21, overall level (Level 1 to Level 7), detailed feedback for Content, Language, and Organisation, and practical tips drawn from HKEAA Marker's Reports and Exemplars.`;

      try {
        const res = await callDseApi(SYSTEM_PROMPT, userPrompt, schema);
        const c = Number(res.contentScore) || 0;
        const l = Number(res.languageScore) || 0;
        const o = Number(res.organisationScore) || 0;
        const total = c + l + o;

        let level = 'Level 1';
        if (total >= 19) level = 'Level 7';
        else if (total >= 17) level = 'Level 6';
        else if (total === 16) level = 'Level 5';
        else if (total >= 13) level = 'Level 4';
        else if (total >= 10) level = 'Level 3';
        else if (total >= 6) level = 'Level 2';

        document.getElementById('totalScoreDisplay').textContent = `${total} / 21`;
        document.getElementById('overallLevelBadge').textContent = level;
        document.getElementById('contentScore').textContent = `${c} / 7`;
        document.getElementById('languageScore').textContent = `${l} / 7`;
        document.getElementById('orgScore').textContent = `${o} / 7`;
        document.getElementById('contentComment').textContent = res.contentFeedback || '';
        document.getElementById('languageComment').textContent = res.languageFeedback || '';
        document.getElementById('orgComment').textContent = res.organisationFeedback || '';
        document.getElementById('stage1Tips').textContent = res.markerReportTips || '';

        document.getElementById('stage1Card').classList.remove('hidden');
      } catch (err) {
        showError(err.message);
      } finally {
        setLoading(false);
      }
    }

    async function requestRewrite() {
      const textType = document.getElementById('textType').value;
      const prompt = document.getElementById('writingPrompt').value.trim();
      const essay = document.getElementById('studentEssay').value.trim();

      setLoading(true, 'Rewriting your essay to Level 5** / Level 7 standard...', `Adapting tone, structure, and vocabulary for ${textType}`);

      const schema = {
        type: 'OBJECT',
        properties: {
          rewrittenEssay: { type: 'STRING' },
          markerReportTips: { type: 'STRING' }
        },
        required: ['rewrittenEssay', 'markerReportTips']
      };

      const userPrompt = `Rewrite the following HKDSE student writing completely based on the original ideas while elevating it to a top-level HKDSE exemplar.
Exam Part: ${currentExamPart}
Text Type: ${textType}
Writing Question / Prompt: ${prompt || '(Inferred from essay)'}

Requirements:
- Match the exact text type (${textType}), tone, register, and audience awareness.
- Improve Content with relevant examples, thorough elaboration, credible evidence/research references, and a counter-argument + rebuttal if it is an argumentative essay.
- Improve Language using varied sentence patterns (inversions, relative clauses, participle phrases, cleft sentences, parallel structures), precise advanced vocabulary, and tasteful idioms/quotes.
- Improve Organisation with a suitable title (if appropriate for the text type), contextualised introduction, clear topic sentences, cohesive signposts, and a forward-looking conclusion.
- Include short tips from HKEAA Marker's Reports and exemplar comments.

Original Student Essay:
${essay}`;

      try {
        const res = await callDseApi(SYSTEM_PROMPT, userPrompt, schema);
        document.getElementById('rewriteTextTypeLabel').textContent = textType;
        document.getElementById('rewrittenEssayBox').textContent = res.rewrittenEssay || '';
        document.getElementById('stage2Tips').textContent = res.markerReportTips || '';

        const grid = document.getElementById('grammarChipsGrid');
        grid.innerHTML = '';
        GRAMMAR_ITEMS.forEach(item => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'text-left px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 hover:border-indigo-300 rounded-xl transition';
          btn.textContent = item;
          btn.onclick = () => selectGrammarFocus(item);
          grid.appendChild(btn);
        });

        document.getElementById('stage2Card').classList.remove('hidden');
        document.getElementById('stage2Card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {
        showError(err.message);
      } finally {
        setLoading(false);
      }
    }

    async function selectGrammarFocus(grammarItem) {
      selectedGrammarFeature = grammarItem;
      const essay = document.getElementById('studentEssay').value.trim();

      setLoading(true, `Analyzing "${grammarItem}" & vocabulary...`, 'Extracting 5 sentences and 5 context-specific synonyms from your essay');

      const schema = {
        type: 'OBJECT',
        properties: {
          sentenceComparisons: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                original: { type: 'STRING' },
                rewritten: { type: 'STRING' },
                explanation: { type: 'STRING' }
              },
              required: ['original', 'rewritten', 'explanation']
            }
          },
          vocabularyUpgrades: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                originalWord: { type: 'STRING' },
                synonyms: { type: 'STRING' },
                contextExplanation: { type: 'STRING' }
              },
              required: ['originalWord', 'synonyms', 'contextExplanation']
            }
          },
          markerReportTips: { type: 'STRING' }
        },
        required: ['sentenceComparisons', 'vocabularyUpgrades', 'markerReportTips']
      };

      const userPrompt = `Focus Grammar / Language Feature: ${grammarItem}

Student Original Essay:
${essay}

1. Choose 5 sentences from the student's original paragraphs and rewrite each sentence focusing specifically on improving "${grammarItem}". Provide a clear explanation for each change.
2. Select 5 words from the student's original paragraphs and suggest suitable advanced synonyms that fit the exact context of the student's essay, explaining how each synonym fits the context.
3. Include short tips from HKEAA Marker's Reports and exemplar comments.`;

      try {
        const res = await callDseApi(SYSTEM_PROMPT, userPrompt, schema);
        document.getElementById('selectedGrammarTitle').textContent = grammarItem;

        const sentBody = document.getElementById('sentenceComparisonBody');
        sentBody.innerHTML = '';
        (res.sentenceComparisons || []).forEach(row => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td class="p-3 text-slate-600 align-top">${escapeHtml(row.original)}</td>
            <td class="p-3 font-medium text-indigo-900 bg-indigo-50/40 align-top">${escapeHtml(row.rewritten)}</td>
            <td class="p-3 text-slate-700 align-top">${escapeHtml(row.explanation)}</td>
          `;
          sentBody.appendChild(tr);
        });

        const vocabBody = document.getElementById('vocabComparisonBody');
        vocabBody.innerHTML = '';
        (res.vocabularyUpgrades || []).forEach(row => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td class="p-3 font-semibold text-slate-800 align-top">${escapeHtml(row.originalWord)}</td>
            <td class="p-3 font-medium text-emerald-800 bg-emerald-50/40 align-top">${escapeHtml(row.synonyms)}</td>
            <td class="p-3 text-slate-700 align-top">${escapeHtml(row.contextExplanation)}</td>
          `;
          vocabBody.appendChild(tr);
        });

        document.getElementById('stage3Tips').textContent = res.markerReportTips || '';
        document.getElementById('stage3Card').classList.remove('hidden');
        document.getElementById('stage3Card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {
        showError(err.message);
      } finally {
        setLoading(false);
      }
    }

    function scrollToGrammarSelector() {
      document.getElementById('grammarChipsGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    async function requestPracticeExercises() {
      const prompt = document.getElementById('writingPrompt').value.trim();

      setLoading(true, 'Generating targeted practice exercises...', `Creating fill-in-the-blanks & sentence rewriting for ${selectedGrammarFeature}`);

      const schema = {
        type: 'OBJECT',
        properties: {
          fillInTheBlanks: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                question: { type: 'STRING' },
                answer: { type: 'STRING' },
                explanation: { type: 'STRING' }
              },
              required: ['question', 'answer', 'explanation']
            }
          },
          sentenceRewriting: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                promptSentence: { type: 'STRING' },
                suggestedAnswer: { type: 'STRING' },
                explanation: { type: 'STRING' }
              },
              required: ['promptSentence', 'suggestedAnswer', 'explanation']
            }
          },
          markerReportTips: { type: 'STRING' }
        },
        required: ['fillInTheBlanks', 'sentenceRewriting', 'markerReportTips']
      };

      const userPrompt = `Create short HKDSE-style practice exercises focusing on: ${selectedGrammarFeature}
Topic context: ${prompt || 'Hong Kong youth and social issues'}

Provide:
1. 4 Fill-in-the-Blanks questions (with clear blanks _____, answers, and brief explanations).
2. 3 Sentence Rewriting questions (with original sentence + instruction, suggested answer, and brief explanation).
3. Short tips from HKEAA Marker's Reports and exemplar comments.`;

      try {
        const res = await callDseApi(SYSTEM_PROMPT, userPrompt, schema);

        const fbContainer = document.getElementById('fillBlanksList');
        fbContainer.innerHTML = '';
        (res.fillInTheBlanks || []).forEach((item, idx) => {
          const div = document.createElement('div');
          div.className = 'p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2';
          div.innerHTML = `
            <p class="text-xs sm:text-sm font-medium text-slate-800">${idx + 1}. ${escapeHtml(item.question)}</p>
            <div class="flex flex-wrap gap-2">
              <input type="text" placeholder="Type your answer..." class="flex-1 min-w-[180px] text-xs sm:text-sm bg-white border border-slate-300 rounded-lg px-3 py-1.5" />
              <button type="button" onclick="this.parentElement.nextElementSibling.classList.toggle('hidden')" class="px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg">Show Answer</button>
            </div>
            <div class="hidden text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
              <span class="font-bold">Answer:</span> ${escapeHtml(item.answer)} — ${escapeHtml(item.explanation)}
            </div>
          `;
          fbContainer.appendChild(div);
        });

        const rwContainer = document.getElementById('rewriteExercisesList');
        rwContainer.innerHTML = '';
        (res.sentenceRewriting || []).forEach((item, idx) => {
          const div = document.createElement('div');
          div.className = 'p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2';
          div.innerHTML = `
            <p class="text-xs sm:text-sm font-medium text-slate-800">${idx + 1}. ${escapeHtml(item.promptSentence)}</p>
            <textarea rows="2" placeholder="Rewrite the sentence here..." class="w-full text-xs sm:text-sm bg-white border border-slate-300 rounded-lg p-2.5"></textarea>
            <button type="button" onclick="this.nextElementSibling.classList.toggle('hidden')" class="px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg">Show Suggested Rewrite</button>
            <div class="hidden text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
              <span class="font-bold">Suggested Rewrite:</span> ${escapeHtml(item.suggestedAnswer)}<br/><span class="text-slate-600">${escapeHtml(item.explanation)}</span>
            </div>
          `;
          rwContainer.appendChild(div);
        });

        document.getElementById('stage4Tips').textContent = res.markerReportTips || '';
        document.getElementById('stage4Card').classList.remove('hidden');
        document.getElementById('stage4Card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {
        showError(err.message);
      } finally {
        setLoading(false);
      }
    }

    async function requestMiniTask() {
      const textType = document.getElementById('textType').value;
      const prompt = document.getElementById('writingPrompt').value.trim();

      setLoading(true, 'Creating your 1-paragraph mini writing task...', `Practising ${selectedGrammarFeature} in ${textType}`);

      const schema = {
        type: 'OBJECT',
        properties: {
          taskInstructions: { type: 'STRING' }
        },
        required: ['taskInstructions']
      };

      const userPrompt = `Create a focused one-paragraph HKDSE writing task (around 70-100 words) for a student to practise "${selectedGrammarFeature}" in a ${textType} related to: ${prompt || 'a current Hong Kong social issue'}. Include clear instructions on what to include and a short tip from HKEAA Marker's Reports.`;

      try {
        const res = await callDseApi(SYSTEM_PROMPT, userPrompt, schema);
        document.getElementById('miniTaskPromptBox').textContent = res.taskInstructions || '';
        document.getElementById('miniTaskFeedbackBox').classList.add('hidden');
        document.getElementById('stage5Card').classList.remove('hidden');
        document.getElementById('stage5Card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {
        showError(err.message);
      } finally {
        setLoading(false);
      }
    }

    async function submitMiniTask() {
      const taskPrompt = document.getElementById('miniTaskPromptBox').textContent;
      const studentPara = document.getElementById('miniTaskInput').value.trim();
      if (!studentPara) {
        showError('Please write your practice paragraph before submitting.');
        return;
      }

      setLoading(true, 'Reviewing your practice paragraph...', `Checking usage of ${selectedGrammarFeature}`);

      const schema = {
        type: 'OBJECT',
        properties: {
          feedback: { type: 'STRING' }
        },
        required: ['feedback']
      };

      const userPrompt = `Task: ${taskPrompt}
Target Grammar Feature: ${selectedGrammarFeature}
Student's Paragraph:
${studentPara}

Evaluate how well the student applied "${selectedGrammarFeature}", praise strengths, correct any errors gently, and share a brief HKEAA Marker's Report tip.`;

      try {
        const res = await callDseApi(SYSTEM_PROMPT, userPrompt, schema);
        const box = document.getElementById('miniTaskFeedbackBox');
        box.textContent = res.feedback || '';
        box.classList.remove('hidden');
      } catch (err) {
        showError(err.message);
      } finally {
        setLoading(false);
      }
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
  </script>
</body>
</html>
