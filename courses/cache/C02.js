/* Cache course, level 2 - blocks, sets, TAG size */
COURSE_LEVEL("cache", {
  id: "C02", order: 2, icon: "🧱", title: "בלוקים, sets וגודל ה-TAG",
  goal: "אחרי השלב הזה אפשר לחשב כמה בלוקים וכמה sets יש, וכמה סיביות ל-TAG.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>ה-Cache מחולק ל<b>בלוקים</b> בגודל שווה. הבלוקים מקובצים לקבוצות שנקראות <b>sets</b>.</p>
    <ul>
      <li><b>Direct mapped</b>: בכל set בלוק אחד.</li>
      <li><b>N-way set associative</b>: בכל set יש N בלוקים (4-way = ארבעה).</li>
      <li><b>Fully associative</b>: set אחד שמכיל את כל הבלוקים.</li>
    </ul>
    <p>כתובת של 32 סיביות נחתכת לשלושה שדות:</p>
<pre>|      TAG      |  set  |  byte  |</pre>
    <div class="lesson-rule">🔑 <b>המתכון (תמיד באותו סדר):</b><br>
    1. מספר בלוקים = גודל ה-Cache חלקי גודל בלוק.<br>
    2. מספר sets = מספר בלוקים חלקי N.<br>
    3. סיביות byte = $\log_2$ של גודל הבלוק.<br>
    4. סיביות set = $\log_2$ של מספר ה-sets.<br>
    5. TAG = $32$ פחות סיביות set פחות סיביות byte.</div>
    <div class="lesson-ex"><b>דוגמה.</b> 1KB, 32 בלוקים, 2-way. בלוק = $1024/32=32$ בתים, כלומר 5 סיביות byte. $32/2=16$ sets, כלומר 4 סיביות set. $TAG=32-4-5=23$.</div>
    <div class="lesson-trap">⚠️ סיביות ה-set נקבעות לפי מספר ה-<b>sets</b> ולא לפי מספר הבלוקים. רק ב-direct mapped שני המספרים שווים. ב-fully associative יש set אחד ולכן אפס סיביות set.</div>
    <p>תזכורת: $1K=1024$, ו-$\log_2 8=3$, $\log_2 16=4$, $\log_2 32=5$, $\log_2 64=6$.</p>` },
  questions: [
    { id: "C02-Q1",
      step: { type: "numeric",
        prompt: "Cache בגודל 1KB עם בלוקים של 16 בתים. כמה בלוקים יש בו?",
        answer: 64, tol: 0,
        explain: String.raw`$1024/16=64$.` },
      recap: "בלוקים = גודל Cache חלקי גודל בלוק." },
    { id: "C02-Q2",
      step: { type: "numeric",
        prompt: "Cache בגודל 1KB, בלוקים של 16 בתים, 4-way. כמה sets יש?",
        answer: 16, tol: 0,
        explain: String.raw`$64$ בלוקים, $4$ בכל set: $64/4=16$.` },
      recap: "sets = בלוקים חלקי N." },
    { id: "C02-Q3",
      step: { type: "numeric",
        prompt: "כתובת של 32 סיביות. Cache בגודל 2KB, בלוקים של 32 בתים, 2-way. כמה סיביות ל-TAG?",
        answer: 22, tol: 0,
        explain: String.raw`$2048/32=64$ בלוקים, $64/2=32$ sets. $5$ סיביות byte ו-$5$ סיביות set: $32-5-5=22$.` },
      recap: "TAG = 32 פחות set פחות byte." },
    { id: "C02-Q4",
      question: "כתובת של 32 סיביות. Cache בגודל 512 בתים, 32 בלוקים, 4-way. מה גודל ה-TAG?",
      options: [
        { id: "a", value: "23 סיביות" },
        { id: "b", value: "28 סיביות" },
        { id: "c", value: "25 סיביות" },
        { id: "d", value: "29 סיביות" },
      ],
      correctId: "c",
      explanation: String.raw`בלוק של $16$ בתים ($4$ סיביות) ו-$8$ sets ($3$ סיביות): $32-3-4=25$. מי שקיבל $23$ לקח $5$ סיביות לפי מספר הבלוקים (זה direct mapped). $28$ זה fully associative, בלי סיביות set. $29$ שכח את סיביות ה-byte.`,
      recap: "סיביות set לפי מספר ה-sets, לא הבלוקים." },
    { id: "C02-Q5",
      step: { type: "numeric",
        prompt: "כתובת של 32 סיביות, Cache מסוג fully associative עם בלוקים של 16 בתים. כמה סיביות ל-TAG?",
        answer: 28, tol: 0,
        explain: String.raw`אין sets, לכן אין סיביות set: $32-4=28$.` },
      recap: "fully associative: TAG = הכתובת בלי סיביות ה-byte." },
    { id: "C02-Q6",
      step: { type: "order",
        prompt: "סדרו את שלבי החישוב של גודל ה-TAG ב-cache מסוג N-way.",
        lines: [
          "מחלקים את גודל ה-Cache בגודל הבלוק ומקבלים את מספר הבלוקים",
          "מחלקים את מספר הבלוקים ב-N ומקבלים את מספר ה-sets",
          String.raw`לוקחים $\log_2$ של מספר ה-sets ומקבלים את סיביות ה-set`,
          "מחסרים מ-32 את סיביות ה-set ואת סיביות ה-byte ומקבלים את ה-TAG",
        ],
        explain: "כל שלב צריך את התוצאה של הקודם." },
      recap: "בלוקים, sets, סיביות, TAG." },
  ],
});
