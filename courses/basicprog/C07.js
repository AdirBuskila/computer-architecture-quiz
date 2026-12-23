/* basicprog, level 7 - deriving READ / WRITE control lines */
COURSE_LEVEL("basicprog", {
  id: "C07", order: 7, icon: "🎛️", title: "קווי הבקרה READ ו-WRITE",
  goal: "אחרי השלב הזה אפשר לגזור את הנוסחאות של READ ו-WRITE לזיכרון ולתאר את המעגל.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>סימונים: <code>T0, T1, ...</code> הם שלבי השעון בתוך הוראה. <code>D0</code> עד <code>D7</code> הם פענוח ה-opcode (<code>AND=D0, ADD=D1, LDA=D2, STA=D3, BUN=D4, BSA=D5, ISZ=D6</code>, ו-<code>D7</code> הוראת אוגר או קלט/פלט). <code>I</code> היא סיבית המיעון העקיף. <code>R</code> דלוק רק במחזור הפסיקה.</p>
    <div class="lesson-rule">🔑 <b>המתכון:</b> עוברים על כל המיקרו-פעולות, מסמנים את אלה שבהן <code>M[AR]</code> מופיע, ומחברים ב-OR את התנאים שלהן. <code>M[AR]</code> מימין לחץ הוא READ, ומשמאל הוא WRITE.</div>
    <table>
      <tr><th>תנאי</th><th>פעולה</th><th>סוג</th></tr>
      <tr><td><code>R'T1</code></td><td><code>IR ← M[AR]</code> (שליפה)</td><td>READ</td></tr>
      <tr><td><code>D7'IT3</code></td><td><code>AR ← M[AR]</code> (כתובת עקיפה)</td><td>READ</td></tr>
      <tr><td><code>D0T4, D1T4, D2T4, D6T4</code></td><td><code>DR ← M[AR]</code></td><td>READ</td></tr>
      <tr><td><code>RT1</code></td><td><code>M[AR] ← TR</code> (פסיקה)</td><td>WRITE</td></tr>
      <tr><td><code>D3T4</code></td><td><code>M[AR] ← AC</code> (STA)</td><td>WRITE</td></tr>
      <tr><td><code>D5T4</code></td><td><code>M[AR] ← PC</code> (BSA)</td><td>WRITE</td></tr>
      <tr><td><code>D6T6</code></td><td><code>M[AR] ← DR</code> (ISZ)</td><td>WRITE</td></tr>
    </table>
    <pre><code>READ  = R'T1 + D7'IT3 + (D0+D1+D2+D6)T4
WRITE = RT1 + (D3+D5)T4 + D6T6</code></pre>
    <p><b>המעגל:</b> שער AND לכל מכפלה, ושער OR אחד לכל קו. הסוגריים הם שער OR קטן שנכנס לשער AND.</p>
    <p>ה-<code>PC</code> קשור לזיכרון: בשליפה הכתובת שלו עוברת ל-<code>AR</code> וקוראים <b>הוראה</b> (אזור הקוד).</p>
    <div class="lesson-trap">⚠️ הקריאה העקיפה היא <code>D7'IT3</code> ולא <code>D7'T3</code>: בלי <code>I</code> אין קריאה. וכש-<code>D7=1</code> ו-<code>I=1</code> זו הוראת קלט/פלט, ואין קריאה.</div>` },
  questions: [
    { id: "C07-Q1",
      question: "באיזה תנאי קוראים מהזיכרון את הכתובת האפקטיבית במיעון עקיף?",
      options: [
        { id: "a", value: "`D7IT3`" },
        { id: "b", value: "`D7'IT3`" },
        { id: "c", value: "`D7'T3`" },
        { id: "d", value: "`D7'I'T3`" },
      ],
      correctId: "b",
      explanation: "צריך הוראת זיכרון (`D7'`), מיעון עקיף (`I`) ושלב `T3`. `D7IT3` היא הוראת קלט/פלט. `D7'T3` קוראת גם בישיר ודורסת את הכתובת. `D7'I'T3` היא דווקא המקרה הישיר.",
      recap: "קריאה עקיפה: D7'IT3." },
    { id: "C07-Q2",
      question: "אילו הוראות קוראות אופרנד ל-`DR` בשלב `T4`?",
      options: [
        { id: "a", value: "`AND, ADD, LDA, STA`" },
        { id: "b", value: "`ADD, LDA` בלבד" },
        { id: "c", value: "`AND, ADD, LDA, ISZ`" },
        { id: "d", value: "`AND, ADD, LDA, BSA`" },
      ],
      correctId: "c",
      explanation: "`D0, D1, D2, D6`. `STA` ו-`BSA` דווקא כותבות ב-`T4`. `AND` ו-`ISZ` גם הן צריכות את הנתון, ולכן \"`ADD, LDA` בלבד\" חסר.",
      recap: "קוראות: AND, ADD, LDA, ISZ." },
    { id: "C07-Q3",
      step: { type: "fillblank", prompt: "השלימו את הנוסחה של `WRITE`.", code: true,
        lines: ["READ  = R'T1 + D7'IT3 + (D0+D1+D2+D6)T4", "WRITE = RT1 + ___ + D6T6"], blankIndex: 1,
        options: [{ id: "a", value: "(D2+D5)T4" }, { id: "b", value: "D3T4" }, { id: "c", value: "(D3+D5)T4" }, { id: "d", value: "(D3+D5)T5" }],
        correctId: "c",
        explain: "`STA` (`D3`) ו-`BSA` (`D5`) כותבות ב-`T4`. `D2` היא `LDA` שקוראת, `D3T4` לבד שוכח את `BSA`, וב-`T5` לא כותבים." },
      recap: "WRITE = RT1 + (D3+D5)T4 + D6T6." },
    { id: "C07-Q4",
      step: { type: "numeric", prompt: "כמה פניות לזיכרון (קריאות וכתיבות יחד) יש ב-`ISZ 300 I`, כולל שליפת ההוראה?", answer: 4, tol: 0,
        explain: "שליפה (`T1`), קריאת הכתובת (`T3`), קריאת הנתון (`T4`) וכתיבה (`T6`): 4 פניות." },
      recap: "ISZ עקיף: 3 קריאות וכתיבה אחת." },
    { id: "C07-Q5",
      step: { type: "numeric", prompt: "כמה פניות לזיכרון יש ב-`STA 300` (ישיר), כולל השליפה?", answer: 2, tol: 0,
        explain: "שליפת ההוראה (קריאה) וכתיבת `AC` (`D3T4`). בישיר אין קריאה ב-`T3`." },
      recap: "STA ישיר: קריאה וכתיבה." },
    { id: "C07-Q6",
      question: "מעבד מבצע `BSA 200` ונמצא בשלב `T4`. איזה קו פעיל?",
      options: [
        { id: "a", value: "READ בלבד" },
        { id: "b", value: "WRITE בלבד" },
        { id: "c", value: "READ וגם WRITE" },
        { id: "d", value: "אף אחד" },
      ],
      correctId: "b",
      explanation: "ב-`D5T4` שומרים את כתובת החזרה: `M[AR] ← PC`. זו כתיבה בלבד. `BSA` לא קוראת אופרנד, ואי אפשר לקרוא ולכתוב באותו שלב.",
      recap: "BSA כותבת את PC ב-T4." },
  ],
});
