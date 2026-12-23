/* basicprog, level 6 - ION / IOF and clock cycles */
COURSE_LEVEL("basicprog", {
  id: "C06", order: 6, icon: "⏱️", title: "פסיקות ומחזורי שעון",
  goal: "אחרי השלב הזה אפשר לחסום פסיקות בזמן כתיבה ולחשב כמה מחזורי שעון לוקחת תוכנית.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p><code>ION</code> מאפשרת פסיקות ו-<code>IOF</code> חוסמת אותן. הניסוח "התוכנית מאפשרת פסיקות, חוץ מזמן כתיבה לזיכרון" מתורגם כך:</p>
    <pre><code>ION         / at the start
...
IOF         / just before the write
STA 302
ION         / right after it</code></pre>
    <p>אם יש כמה הוראות <code>STA</code>, עוטפים כל אחת.</p>
    <h3>כמה מחזורים לוקחת כל הוראה</h3>
    <table>
      <tr><th>הוראה</th><th>מחזורים</th></tr>
      <tr><td>הוראות אוגר וקלט/פלט (<code>CMA, INC, SNA, CIR, ION, IOF, HLT</code> ...)</td><td>4</td></tr>
      <tr><td><code>STA, BUN</code></td><td>5</td></tr>
      <tr><td><code>AND, ADD, LDA, BSA</code></td><td>6</td></tr>
      <tr><td><code>ISZ</code></td><td>7</td></tr>
    </table>
    <div class="lesson-rule">🔑 סופרים רק הוראות <b>שבאמת מתבצעות</b>. הוראה שדילגו עליה עולה 0. מיעון עקיף לא מוסיף זמן. כשיש תנאי, נותנים תשובה לכל מסלול.</div>
    <div class="lesson-ex"><b>ערך מוחלט</b> (<code>LDA, SNA, HLT, CMA, INC, STA, HLT</code>):<br>
    לא שלילי: <code>LDA, SNA, HLT</code> $=6+4+4=14$.<br>
    שלילי: <code>LDA, SNA, CMA, INC, STA, HLT</code> $=6+4+4+4+5+4=27$.</div>
    <div class="lesson-trap">⚠️ בלולאה של $N$ חזרות, ה-<code>BUN</code> שבסופה מתבצע רק $N-1$ פעמים, כי בפעם האחרונה מדלגים עליו.</div>` },
  questions: [
    { id: "C06-Q1",
      step: { type: "numeric", prompt: "כמה מחזורי שעון לוקחים `LDA 200`, `ADD 201`, `STA 202`, `HLT`?", answer: 21, tol: 0,
        explain: "$6+6+5+4=21$." },
      recap: "LDA/ADD 6, STA 5, אוגר 4." },
    { id: "C06-Q2",
      question: "התוכנית מאפשרת פסיקות חוץ מזמן כתיבה לזיכרון. איזה קטע נכון (בהנחה ש-`ION` כבר בוצעה)?",
      options: [
        { id: "a", value: "`IOF, LDA 300, ION, ADD 301, STA 302`" },
        { id: "b", value: "`LDA 300, ADD 301, STA 302, IOF, ION`" },
        { id: "c", value: "`LDA 300, ADD 301, ION, STA 302, IOF`" },
        { id: "d", value: "`LDA 300, ADD 301, IOF, STA 302, ION`" },
      ],
      correctId: "d",
      explanation: "`IOF` מיד לפני ה-`STA` ו-`ION` מיד אחריה. בקטע הראשון חסמו קריאה והכתיבה פתוחה. בשני החסימה באה אחרי שהכתיבה כבר קרתה. בשלישי הסדר הפוך והפסיקות נשארות חסומות אחרי הכתיבה.",
      recap: "IOF, STA, ION." },
    { id: "C06-Q3",
      step: { type: "numeric", prompt: "בתוכנית הבאה `M[300]` **שלילי**. כמה מחזורי שעון היא לוקחת?\n```\n      ION\n      LDA 300\n      SNA\n      BUN STORE\n      CMA\n      INC\nSTORE, IOF\n      STA 301\n      ION\n      HLT\n```",
        answer: 39, tol: 0,
        explain: "`SNA` מדלגת על `BUN`: `ION, LDA, SNA, CMA, INC, IOF, STA, ION, HLT` $=4+6+4+4+4+4+5+4+4=39$." },
      recap: "ההוראה שדילגו עליה לא נספרת." },
    { id: "C06-Q4",
      step: { type: "numeric", prompt: "באותה תוכנית, כש-`M[300] = 0`, כמה מחזורי שעון?\n```\n      ION\n      LDA 300\n      SNA\n      BUN STORE\n      CMA\n      INC\nSTORE, IOF\n      STA 301\n      ION\n      HLT\n```",
        answer: 36, tol: 0,
        explain: "אפס אינו שלילי, ולכן `BUN` מתבצעת ו-`CMA`, `INC` נדלגות: $4+6+4+5+4+5+4+4=36$." },
      recap: "BUN עולה 5, ושתי הוראות אוגר עולות 8." },
    { id: "C06-Q5",
      step: { type: "numeric", prompt: "בלולאה של 10 חזרות: `LDA PTR I, CMA, INC, STA PTR I, ISZ PTR, ISZ CNT, BUN LOOP`. כמה מחזורים מהכניסה הראשונה ל-`LOOP` ועד סוף ה-`ISZ CNT` האחרונה?",
        answer: 375, tol: 0,
        explain: "כל חזרה בלי `BUN`: $6+4+4+5+7+7=33$, ועשר חזרות הן 330. ה-`BUN` מתבצעת 9 פעמים, $9\\cdot5=45$. בסך הכול 375." },
      recap: "N חזרות: N פעמים הגוף ועוד N-1 פעמים BUN." },
    { id: "C06-Q6",
      question: "האם `LDA 300 I` לוקחת יותר מחזורי שעון מ-`LDA 300`?",
      options: [
        { id: "a", value: "כן, 7 במקום 6" },
        { id: "b", value: "כן, 8 במקום 6" },
        { id: "c", value: "לא, שתיהן 6" },
        { id: "d", value: "לא, שתיהן 4" },
      ],
      correctId: "c",
      explanation: "שלב `T3` קיים בכל הוראת זיכרון: בעקיף קוראים בו את הכתובת, ובישיר לא עושים בו כלום. לכן `LDA` היא 6 בשני המקרים. 4 הוא הזמן של הוראות אוגר.",
      recap: "מיעון עקיף לא מוסיף מחזורים." },
  ],
});
