/* basicprog, level 2 - LDA/ADD/STA, negation and subtraction */
COURSE_LEVEL("basicprog", {
  id: "C02", order: 2, icon: "➕", title: "LDA, ADD, STA וחיסור",
  goal: "אחרי השלב הזה אפשר לכתוב תוכנית שמחברת או מחסרת שני תאים ושומרת את התוצאה.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <ul>
      <li><code>LDA x</code>: מעתיק את התא ל-<code>AC</code>.</li>
      <li><code>ADD x</code>: <code>AC ← AC + M[x]</code>, והנשא נכנס ל-<code>E</code>.</li>
      <li><code>STA x</code>: מעתיק את <code>AC</code> לתא. <code>AC</code> לא משתנה.</li>
      <li><code>CLA</code> מאפס את <code>AC</code>, <code>CLE</code> מאפס את <code>E</code>, <code>CMA</code> הופך כל סיבית ב-<code>AC</code>, <code>CME</code> הופך את <code>E</code>, <code>INC</code> מוסיף 1 ל-<code>AC</code>, <code>HLT</code> עוצר.</li>
    </ul>
    <h3>מספרים שליליים</h3>
    <p>משתמשים במשלים ל-2: <b>הופכים את כל הסיביות ומוסיפים 1</b>. לדוגמה, <code>7</code> הוא <code>0007</code>, ולכן <code>-7</code> הוא <code>FFF8 + 1 = FFF9</code>. מספר שספרת ההקסה הראשונה שלו היא <code>8</code> עד <code>F</code> הוא שלילי.</p>
    <div class="lesson-rule">🔑 <b>אין הוראת חיסור.</b> כדי לחשב <code>A - B</code>: טוענים את <code>B</code>, עושים <code>CMA</code> ואז <code>INC</code> (קיבלנו <code>-B</code>), ומוסיפים את <code>A</code>.</div>
    <div class="lesson-ex"><b>דוגמה.</b> <code>A</code> בתא <code>200</code>, <code>B</code> בתא <code>201</code>, התוצאה לתא <code>202</code>:
    <pre><code>LDA 201   / AC = B
CMA
INC       / AC = -B
ADD 200   / AC = A - B
STA 202
HLT</code></pre></div>
    <div class="lesson-trap">⚠️ <code>ADD</code> משנה את <code>E</code>. <code>INC</code> ו-<code>CMA</code> לא משנות את <code>E</code>. וגם: <code>INC</code> לפני <code>CMA</code> לא נותן את הנגדי.</div>` },
  questions: [
    { id: "C02-Q1",
      step: { type: "text", prompt: "`M[200] = 0005`, `M[201] = FFFE`. מה יהיה ב-`AC` (בהקסה) אחרי `LDA 200` ואז `ADD 201`?",
        accept: ["0003", "3", "0003h", "0x0003"],
        explain: "`FFFE` הוא `-2`, ולכן $5+(-2)=3$, כלומר `0003`. יוצא גם נשא ל-`E`." },
      recap: "ADD עובד גם עם שליליים, כי הם במשלים ל-2." },
    { id: "C02-Q2",
      step: { type: "numeric", prompt: "באותו חיבור (`0005` ועוד `FFFE`), מה יהיה ב-`E`?", answer: 1, tol: 0,
        explain: "$0005+FFFE=10003$ בהקסה. זה יוצא מ-16 סיביות, ולכן הנשא `1` נכנס ל-`E` וב-`AC` נשאר `0003`." },
      recap: "ADD: הנשא מסיבית 15 נכנס ל-E." },
    { id: "C02-Q3",
      step: { type: "text", prompt: "כתבו את `-5` ב-4 ספרות הקסה (16 סיביות, משלים ל-2).", accept: ["FFFB", "FFFBh", "0xFFFB"],
        explain: "`0005` הפוך הוא `FFFA`, ועוד 1 נותן `FFFB`. `FFFA` הוא תוצאה של `CMA` בלבד (זה `-6`), ו-`8005` אינו ייצוג במשלים ל-2." },
      recap: "נגדי = היפוך סיביות ועוד 1." },
    { id: "C02-Q4",
      step: { type: "order", prompt: "סדרו תוכנית שמחשבת `M[202] = M[200] - M[201]`, כך שקודם מתקבל ב-`AC` הנגדי של `M[201]`, ורק אחר כך מוסיפים את `M[200]`.", code: true,
        lines: ["LDA 201", "CMA", "INC", "ADD 200", "STA 202", "HLT"],
        explain: "קודם טוענים את המחסר `B`, הופכים אותו לנגדי (`CMA` ואז `INC`), מוסיפים את `A` ושומרים. חשבונית אפשר לעשות את ה-`INC` גם אחרי ה-`ADD`, אבל אז ב-`AC` לא מתקבל קודם הנגדי, כפי שביקשו כאן." },
      recap: "A-B: טוענים B, CMA, INC, ADD A, STA." },
    { id: "C02-Q5",
      question: "מה נשמר בתא `202` אחרי התוכנית הבאה, כאשר `A = M[200]` ו-`B = M[201]`?\n```\nLDA 200\nCMA\nADD 201\nSTA 202\nHLT\n```",
      options: [
        { id: "a", value: "$B-A$" },
        { id: "b", value: "$A-B$" },
        { id: "c", value: "$B-A-1$" },
        { id: "d", value: "$A+B$" },
      ],
      correctId: "c",
      explanation: "`CMA` לבדו נותן $-A-1$, כי חסר `INC`. אחרי `ADD 201` מתקבל $B-A-1$. התשובה $B-A$ שוכחת את ה-1 החסר, $A-B$ הופכת את הסדר, ו-$A+B$ מתעלמת מ-`CMA`.",
      recap: "CMA בלי INC נותן את הנגדי פחות 1." },
    { id: "C02-Q6",
      step: { type: "numeric", prompt: "`M[200] = 3`, `M[201] = 10` (עשרוני). מריצים: `LDA 201`, `CMA`, `INC`, `ADD 200`, `STA 202`. איזה מספר עשרוני מסומן נמצא בתא `202`?",
        answer: -7, tol: 0,
        explain: "התוכנית מחשבת `M[200] - M[201]`, כלומר $3-10=-7$, והתא מכיל `FFF9`." },
      recap: "מה שטוענים ראשון והופכים הוא המחסר (מה שמורידים)." },
  ],
});
