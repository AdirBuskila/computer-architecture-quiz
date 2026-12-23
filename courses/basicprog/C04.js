/* basicprog, level 4 - CIR / CIL, arithmetic shifts, 32 bit */
COURSE_LEVEL("basicprog", {
  id: "C04", order: 4, icon: "↔️", title: "הזזות: CIR, CIL והמלכודת של E",
  goal: "אחרי השלב הזה אפשר להזיז מספר לוגית או אריתמטית, גם במספר של 32 סיביות.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>יש רק שתי הזזות, ושתיהן <b>מעגליות דרך <code>E</code></b> (טבעת של 17 סיביות):</p>
    <ul>
      <li><code>CIR</code> (ימינה): <code>E</code> נכנס לסיבית 15, וסיבית 0 יוצאת ל-<code>E</code>.</li>
      <li><code>CIL</code> (שמאלה): <code>E</code> נכנס לסיבית 0, וסיבית 15 יוצאת ל-<code>E</code>.</li>
    </ul>
    <div class="lesson-rule">🔑 <b>לפני כל הזזה שואלים: מה צריך להיות ב-<code>E</code>?</b><br>
    הזזה לוגית (נכנס 0): <code>CLE</code> ואז <code>CIR</code> או <code>CIL</code>.<br>
    הזזה אריתמטית ימינה (חלוקה ב-2 עם שמירת הסימן): <code>E</code> צריך להיות שווה לסימן.</div>
    <div class="lesson-ex"><b>הזזה אריתמטית ימינה של התא <code>300</code>:</b>
    <pre><code>LDA 300
CLE
SPA       / non-negative: skip CME, E stays 0
CME       / negative: E = 1
CIR
STA 300</code></pre>
    <code>FFF9</code> ($-7$) הופך ל-<code>FFFC</code> ($-4$). הסיבית שנפלה (השארית) נמצאת עכשיו ב-<code>E</code>.</div>
    <div class="lesson-trap">⚠️ <b>המלכודת:</b> <code>E</code> לא מתאפס לבד. הוא מחזיק את הנשא של <code>ADD</code> או את הסיבית של ההזזה הקודמת. לכפל ב-4 צריך <code>CLE, CIL, CLE, CIL</code>.</div>
    <h3>מספר של 32 סיביות</h3>
    <p>חצי נמוך <code>L</code> וחצי עליון <code>H</code>. הסיבית עוברת מחצי לחצי דרך <code>E</code>, ו-<code>LDA</code> ו-<code>STA</code> לא משנות את <code>E</code>.</p>
    <ul>
      <li><b>שמאלה:</b> <code>CLE</code>, מזיזים את <code>L</code> ב-<code>CIL</code>, ואחריו את <code>H</code> ב-<code>CIL</code>.</li>
      <li><b>ימינה:</b> קובעים את <code>E</code> (0 בלוגית, הסימן של <code>H</code> באריתמטית), מזיזים את <code>H</code> ב-<code>CIR</code>, ואחריו את <code>L</code> ב-<code>CIR</code>.</li>
    </ul>` },
  questions: [
    { id: "C04-Q1",
      step: { type: "text", prompt: "`E = 1`, `AC = 0006`. מה יהיה ב-`AC` (בהקסה) אחרי `CIR`?", accept: ["8003", "8003h", "0x8003"],
        explain: "`0006` מוזז ימינה נותן `0003`, ו-`E=1` נכנס לסיבית 15: `8003`. התשובה `0003` מתעלמת מ-`E`." },
      recap: "CIR: מה שב-E נכנס לסיבית 15." },
    { id: "C04-Q2",
      step: { type: "text", prompt: "`E = 0`, `AC = 8001`. מה יהיה ב-`AC` (בהקסה) אחרי `CIL`?", accept: ["0002", "2", "0002h", "0x0002"],
        explain: "הזזה שמאלה של `8001`: סיבית 15 יוצאת ל-`E` (נהיה 1), ו-`E` הקודם (0) נכנס לסיבית 0. נשאר `0002`." },
      recap: "CIL: E הישן נכנס לסיבית 0, סיבית 15 יוצאת ל-E." },
    { id: "C04-Q3",
      question: "איזה קטע מבצע **הזזה אריתמטית ימינה** נכונה של התא `300` לכל מספר, בכל ערך התחלתי של `E`?",
      options: [
        { id: "a", value: "`LDA 300, CIR, STA 300`" },
        { id: "b", value: "`LDA 300, CLE, CIR, STA 300`" },
        { id: "c", value: "`LDA 300, CLE, SPA, CME, CIR, STA 300`" },
        { id: "d", value: "`LDA 300, CLE, SNA, CME, CIR, STA 300`" },
      ],
      correctId: "c",
      explanation: "רק בקטע הזה `E` שווה לסימן לפני `CIR`. בלי `CLE` ובלי בדיקה `E` לא ידוע. `CLE` ואז `CIR` היא הזזה לוגית, ושליליים נהפכים לחיוביים. עם `SNA` התנאי הפוך: מספר חיובי מקבל `E=1` ושלילי `E=0`.",
      recap: "אריתמטית ימינה: CLE, SPA, CME, CIR." },
    { id: "C04-Q4",
      step: { type: "fillblank", prompt: "התוכנית כופלת את התא `300` ב-4 ושומרת ב-`301`, גם למספר שלילי קטן. איזו הוראה חסרה?", code: true,
        lines: ["LDA 300", "CLE", "CIL", "___", "CIL", "STA 301"], blankIndex: 3,
        options: [{ id: "a", value: "CLE" }, { id: "b", value: "CME" }, { id: "c", value: "CMA" }, { id: "d", value: "INC" }],
        correctId: "a",
        explain: "אחרי ה-`CIL` הראשון ב-`E` נמצאת סיבית 15 הישנה, ובמספר שלילי היא 1. בלי איפוס היא תיכנס לסיבית 0. `CME` הופכת את `E` ומקלקלת מספרים חיוביים, ו-`CMA` ו-`INC` משנות את המספר." },
      recap: "לפני כל CIL של כפל: CLE." },
    { id: "C04-Q5",
      question: "מזיזים ימינה מספר של 32 סיביות (`H` עליון, `L` תחתון). באיזה סדר מזיזים, ולמה?",
      options: [
        { id: "a", value: "קודם `L`, כי הוא החצי הנמוך" },
        { id: "b", value: "קודם `H`, כי הסיבית הנמוכה שלו עוברת דרך `E` לראש של `L`" },
        { id: "c", value: "אין חשיבות לסדר" },
        { id: "d", value: "קודם `L`, ואחריו `CLE` ואז `H`" },
      ],
      correctId: "b",
      explanation: "ב-`CIR` הסיבית 0 יוצאת ל-`E`. בימינה היא צריכה לעבור מ-`H` ל-`L`, ולכן `H` ראשון. אם `L` ראשון, ל-`H` נכנסת הסיבית הנמוכה של `L`, ו-`CLE` באמצע מוחק את הסיבית שצריך להעביר.",
      recap: "ימינה: מלמעלה למטה. שמאלה: מלמטה למעלה." },
    { id: "C04-Q6",
      step: { type: "text", prompt: "`H = 0001`, `L = 0000`. אחרי הזזה לוגית ימינה של כל 32 הסיביות, מה הערך של `L` (בהקסה)?", accept: ["8000", "8000h", "0x8000"],
        explain: "הסיבית היחידה של `H` עוברת דרך `E` לסיבית 15 של `L`, ולכן `L = 8000` ו-`H = 0000`." },
      recap: "E מחבר בין שני החצאים." },
  ],
});
