/* basicprog, level 1 - registers and instruction format */
COURSE_LEVEL("basicprog", {
  id: "C01", order: 1, icon: "🧩", title: "האוגרים ופורמט ההוראה",
  goal: "אחרי השלב הזה אפשר לקרוא קוד מכונה בן 4 ספרות הקס ולדעת איזו הוראה זו ולאיזו כתובת היא פונה.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>המחשב הבסיסי עובד עם מילים של <b>16 סיביות</b>, כלומר 4 ספרות הקסה. כתובת היא באורך <b>12 סיביות</b>, כלומר 3 ספרות הקסה (מ-<code>000</code> עד <code>FFF</code>).</p>
    <h3>האוגרים שצריך להכיר</h3>
    <ul>
      <li><code>AC</code> (16 סיביות): הצובר. כל החישובים נעשים בו.</li>
      <li><code>E</code> (סיבית אחת): מקבלת את הנשא (carry) ומשתתפת בהזזות.</li>
      <li><code>PC</code> (12): הכתובת של ההוראה <b>הבאה</b>.</li>
      <li><code>AR</code> (12): הכתובת שאליה פונים עכשיו בזיכרון.</li>
      <li><code>IR</code> (16): ההוראה שנשלפה. <code>DR</code> (16): נתון שנקרא מהזיכרון.</li>
    </ul>
    <h3>פורמט הוראה</h3>
    <div class="lesson-formula"><code>I</code> (סיבית 15) | <code>opcode</code> (סיביות 14-12) | <code>address</code> (סיביות 11-0)</div>
    <table>
      <tr><th>הוראה</th><th>ספרה ראשונה, ישיר</th><th>ספרה ראשונה, עקיף</th></tr>
      <tr><td><code>AND</code></td><td><code>0</code></td><td><code>8</code></td></tr>
      <tr><td><code>ADD</code></td><td><code>1</code></td><td><code>9</code></td></tr>
      <tr><td><code>LDA</code></td><td><code>2</code></td><td><code>A</code></td></tr>
      <tr><td><code>STA</code></td><td><code>3</code></td><td><code>B</code></td></tr>
      <tr><td><code>BUN</code></td><td><code>4</code></td><td><code>C</code></td></tr>
      <tr><td><code>BSA</code></td><td><code>5</code></td><td><code>D</code></td></tr>
      <tr><td><code>ISZ</code></td><td><code>6</code></td><td><code>E</code></td></tr>
    </table>
    <p>ספרה ראשונה <code>7</code> היא הוראת אוגר (למשל <code>7020</code> היא <code>INC</code>), וספרה ראשונה <code>F</code> היא הוראת קלט/פלט.</p>
    <p><b>מיעון ישיר:</b> שלוש הספרות האחרונות הן הכתובת של הנתון. <b>מיעון עקיף</b> (כותבים <code>I</code> אחרי הכתובת): בכתובת הזו כתובה <b>הכתובת של הנתון</b>, ולוקחים ממנה את 12 הסיביות הנמוכות.</p>
    <div class="lesson-ex"><b>דוגמה.</b> <code>922A</code>: הספרה <code>9</code> היא <code>ADD</code> עקיף, הכתובת <code>22A</code>. אם בתא <code>22A</code> כתוב <code>722B</code>, הנתון שמחברים נמצא בתא <code>22B</code>.</div>
    <p>בתוכנית, השורה <code>ORG 100</code> אינה הוראה למעבד: היא רק אומרת שהשורות הבאות נמצאות בזיכרון מכתובת <code>100</code> והלאה. מה שאחרי <code>/</code> הוא הערה.</p>
    <div class="lesson-trap">⚠️ כל כתובות ההוראות והתאים כאן הן בהקסה.</div>` },
  questions: [
    { id: "C01-Q1",
      step: { type: "numeric", prompt: "כמה סיביות יש באוגר `PC`?", answer: 12, tol: 0,
        explain: "`PC` מחזיק כתובת, וכתובת במחשב הבסיסי היא 12 סיביות (4096 תאים). 16 סיביות הוא הגודל של מילה, כמו ב-`AC`." },
      recap: "כתובת = 12 סיביות, מילה = 16 סיביות." },
    { id: "C01-Q2",
      question: "ב-`IR` נמצא `A345`. מהי ההוראה?",
      options: [
        { id: "a", value: "`LDA 345` במיעון ישיר" },
        { id: "b", value: "`LDA 345` במיעון עקיף" },
        { id: "c", value: "`ADD 345` במיעון עקיף" },
        { id: "d", value: "`STA 345` במיעון ישיר" },
      ],
      correctId: "b",
      explanation: "`A` בבינארי הוא `1010`: הסיבית העליונה `I=1` ושלוש הסיביות הבאות `010` הן `LDA`. לכן `LDA 345 I`. `LDA` ישיר היה `2345`, `ADD` עקיף `9345`, ו-`STA` ישיר `3345`.",
      recap: "ספרה ראשונה 8 ומעלה (חוץ מ-F) היא מיעון עקיף: מורידים 8 ומקבלים את ה-opcode." },
    { id: "C01-Q3",
      step: { type: "text", prompt: "כתבו ב-4 ספרות הקסה את קוד המכונה של `ADD 22A I`.", accept: ["922A", "922Ah", "0x922A"],
        explain: "`ADD` הוא opcode 1, מיעון עקיף מוסיף 8, ולכן הספרה הראשונה `9`, ואחריה הכתובת `22A`." },
      recap: "קוד = ספרת הפעולה (ועוד 8 אם עקיף) ואחריה 3 ספרות כתובת." },
    { id: "C01-Q4",
      question: "מבצעים `ADD 22A I`, ובזיכרון `M[22A] = 722B`, `M[22B] = 7000`. מאיזו כתובת נקרא הנתון שמחברים ל-`AC`?",
      options: [
        { id: "a", value: "`22A`" },
        { id: "b", value: "`72B`" },
        { id: "c", value: "`22B`" },
        { id: "d", value: "`000`" },
      ],
      correctId: "c",
      explanation: "בעקיף קוראים את `M[22A]=722B` ולוקחים את 12 הסיביות הנמוכות: `22B`. התשובה `22A` היא מיעון ישיר. `72B` לוקחת את הספרות הלא נכונות. `7000` הוא הנתון עצמו ולא כתובת, ולכן גם לא פונים ל-`000`.",
      recap: "בעקיף: התא שבהוראה מכיל כתובת, ו-12 הסיביות הנמוכות שלה הן הכתובת האמיתית." },
    { id: "C01-Q5",
      step: { type: "fillblank", prompt: "השלימו את קוד המכונה של `STA 303` (מיעון ישיר).",
        lines: ["ORG 100", "___    / STA 303"], blankIndex: 1, code: true,
        options: [{ id: "a", value: "2303" }, { id: "b", value: "3303" }, { id: "c", value: "B303" }, { id: "d", value: "4303" }],
        correctId: "b",
        explain: "`STA` הוא opcode 3 ובמיעון ישיר `I=0`, ולכן `3303`. `2303` היא `LDA`, `B303` היא `STA` עקיף, ו-`4303` היא `BUN`." },
      recap: "STA = 3, LDA = 2, BUN = 4." },
  ],
});
