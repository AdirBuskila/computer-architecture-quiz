/* basicprog, level 5 - loops with ISZ and indirect addressing */
COURSE_LEVEL("basicprog", {
  id: "C05", order: 5, icon: "🔁", title: "לולאות: ISZ ומצביע",
  goal: "אחרי השלב הזה אפשר לכתוב לולאה שעוברת על מערך בזיכרון.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p><code>ISZ x</code> מוסיפה 1 לתא <code>x</code> בזיכרון, ואם התוצאה 0 <b>מדלגת</b> על ההוראה הבאה.</p>
    <p>לולאה על מערך צריכה שני תאים:</p>
    <ul>
      <li><b>מצביע</b> <code>PTR</code>: מכיל את הכתובת של האיבר הנוכחי. ניגשים לאיבר בעקיף: <code>LDA PTR I</code>.</li>
      <li><b>מונה</b> <code>CNT</code>: מתחילים מ-<b>מינוס</b> מספר החזרות. <code>ISZ CNT</code> מדלגת בדיוק בחזרה האחרונה.</li>
    </ul>
    <div class="lesson-ex"><b>היפוך סימן של 10 תאים החל מ-<code>300</code>:</b>
    <pre><code>        ORG 100
        LDA ADR
        STA PTR       / PTR = 300
        LDA M10
        STA CNT       / CNT = -10
LOOP,   LDA PTR I
        CMA
        INC
        STA PTR I
        ISZ PTR       / next element
        ISZ CNT       / skip when done
        BUN LOOP
        HLT
ADR,    HEX 300
PTR,    HEX 0
M10,    DEC -10
CNT,    HEX 0</code></pre></div>
    <p><code>DEC</code> ו-<code>HEX</code> אינן הוראות: הן שמות בתא מספר התחלתי, עשרוני או הקסה. <code>DEC -10</code> נשמר במשלים ל-2.</p>
    <p>לסכום של מערך: <code>CLA</code> מיד לפני הלולאה (אחרי הכנת המצביע והמונה), ובתוכה <code>ADD PTR I</code>.</p>
    <div class="lesson-rule">🔑 סדר הסוף קבוע: <code>ISZ PTR</code>, אחריה <code>ISZ CNT</code>, אחריה <code>BUN LOOP</code>. הדילוג של המונה חייב ליפול על ה-<code>BUN</code>.</div>
    <div class="lesson-trap">⚠️ בלי <code>ISZ PTR</code> עובדים שוב ושוב על אותו תא.</div>` },
  questions: [
    { id: "C05-Q1",
      step: { type: "numeric", prompt: "המונה מתחיל ב-`DEC -10` ובסוף כל חזרה מבצעים `ISZ CNT`. כמה פעמים יתבצע גוף הלולאה?", answer: 10, tol: 0,
        explain: "המונה עולה $-9,-8,\\dots,0$. הוא מגיע ל-0 ב-`ISZ` העשירית, ושם מדלגים על `BUN`." },
      recap: "מונה = מינוס מספר החזרות." },
    { id: "C05-Q2",
      step: { type: "text", prompt: "איזה ערך (4 ספרות הקסה) נמצא בתא שהוגדר `DEC -10`?", accept: ["FFF6", "FFF6h", "0xFFF6"],
        explain: "$10$ הוא `000A`. הופכים: `FFF5`, ומוסיפים 1: `FFF6`." },
      recap: "-10 = FFF6." },
    { id: "C05-Q3",
      question: "`M[200] = 0300`, `M[300] = 0007`. מה יהיה ב-`AC` אחרי `LDA 200 I`?",
      options: [
        { id: "a", value: "`0300`" },
        { id: "b", value: "`0200`" },
        { id: "c", value: "`0007`" },
        { id: "d", value: "`0307`" },
      ],
      correctId: "c",
      explanation: "בעקיף `M[200]=0300` היא הכתובת, והנתון הוא `M[300]=0007`. `0300` היה מתקבל במיעון ישיר, `0200` היא הכתובת עצמה, ואין כאן שום חיבור שיתן `0307`.",
      recap: "LDA PTR I טוענת את מה שהמצביע מצביע עליו." },
    { id: "C05-Q4",
      question: "בתוכנית היפוך הסימן של 10 תאים שכחו את `ISZ PTR`. מה יקרה?",
      options: [
        { id: "a", value: "רק התא הראשון משתנה, ובסוף הוא בסימן ההפוך מההתחלה" },
        { id: "b", value: "התא הראשון מתהפך 10 פעמים וחוזר לערכו, והשאר לא משתנים" },
        { id: "c", value: "הלולאה אין-סופית" },
        { id: "d", value: "כל 10 התאים מתהפכים פעם אחת" },
      ],
      correctId: "b",
      explanation: "המצביע נשאר `300` ולכן אותו תא מתהפך 10 פעמים, מספר זוגי, וחוזר לערכו. המונה עדיין מתקדם ולכן הלולאה מסתיימת, ושאר התאים לא נגעו בהם.",
      recap: "שתי ISZ בסוף: אחת למצביע ואחת למונה." },
    { id: "C05-Q5",
      step: { type: "order", prompt: "סדרו את גוף הלולאה (מ-`LOOP` ועד הסוף) שהופך את הסימן של כל איבר.", code: true,
        lines: ["LOOP, LDA PTR I", "CMA", "INC", "STA PTR I", "ISZ PTR", "ISZ CNT", "BUN LOOP", "HLT"],
        explain: "קוראים, הופכים, כותבים, מקדמים את המצביע, ורק אז `ISZ CNT` שמדלגת על `BUN` בסוף. אם המונה לפני המצביע, בסוף מדלגים על `ISZ PTR` ולא על `BUN`." },
      recap: "ISZ PTR, ISZ CNT, BUN LOOP." },
  ],
});
