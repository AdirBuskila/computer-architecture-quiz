/* numbers, level 4 - decimal to IEEE-754 single */
COURSE_LEVEL("numbers", {
  id: "C04", order: 4, icon: "🎈", title: "מעשרוני ל-Float",
  goal: "אחרי השלב הזה אפשר לכתוב מספר עשרוני כ-IEEE-754 single (32 סיביות).",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p><b>Floating point single precision</b> הוא 32 סיביות בשלושה שדות:</p>
    <pre>S (1) | E (8) | F (23)</pre>
    <p><code>S</code> הוא הסימן (1 = שלילי). <code>E</code> הוא המעריך <b>עם הטיה 127</b>. <code>F</code> הן הסיביות שאחרי הנקודה.</p>
    <div class="lesson-rule">🔑 <b>המתכון:</b> (1) סימן. (2) כותבים את הגודל בבינארי. (3) מנרמלים ל-<code>1.xxx × 2^e</code>. (4) <code>E = e + 127</code>. (5) <code>F</code> הוא מה שאחרי הנקודה, ומשלימים אפסים <b>מימין</b> עד 23. (6) מקבצים לרביעיות.</div>
    <p><b>חלק שברי:</b> כופלים ב-2 שוב ושוב, והחלק השלם בכל פעם הוא הסיבית הבאה. <code>0.125</code>: <code>0.25, 0.5, 1.0</code> ולכן <code>.001</code>.</p>
    <p><b>מספר קטן מ-1:</b> מזיזים את הנקודה <b>ימינה</b> עד אחרי ה-1 הראשון, ואז <code>e</code> שלילי. <code>0.125 = .001 = 1.0 × 2^-3</code>, ולכן <code>E = -3 + 127 = 124</code>.</p>
    <div class="lesson-ex"><b>דוגמה: 178.125.</b>
<pre>178.125 = 10110010.001 = 1.0110010001 x 2^7
S = 0
E = 7 + 127 = 134 = 10000110
F = 01100100010000000000000
0 10000110 01100100010000000000000 = 43322000h</pre></div>
    <p>ובשלילי: <code>-202.0</code> הוא <code>C34A0000h</code> (כי <code>202 = 1.100101 × 2^7</code>).</p>
    <div class="lesson-trap">⚠️ ה-<code>1</code> שלפני הנקודה <b>לא נשמר</b> ב-<code>F</code>. ומספר שלילי ב-float <b>אינו</b> משלים ל-2: רק <code>S</code> משתנה.</div>` },
  questions: [
    { id: "C04-Q1",
      step: { type: "numeric", prompt: "מהו שדה המעריך `E` (כמספר עשרוני) של `2026.0`?", answer: 137, tol: 0,
        explain: "`2026` נמצא בין `1024 = 2^10` ל-`2048`, לכן `e = 10` ו-`E = 10 + 127 = 137`." },
      recap: "E = e + 127." },
    { id: "C04-Q2",
      question: "מהו הייצוג של `-5.75` ב-single precision?",
      options: [
        { id: "a", value: "`40B80000h`" },
        { id: "b", value: "`C0DC0000h`" },
        { id: "c", value: "`81380000h`" },
        { id: "d", value: "`C0B80000h`" },
      ],
      correctId: "d",
      explanation: "`5.75 = 101.11 = 1.0111 × 2^2`, `S = 1`, `E = 129`, `F = 0111000...`. התוצאה `C0B80000h`. ב-`40B80000h` חסר הסימן. ב-`C0DC0000h` הוכנס ה-1 המוביל לתוך `F`. ב-`81380000h` שכחו להוסיף 127 למעריך.",
      recap: "לא לשמור את ה-1 המוביל, ולא לשכוח את ההטיה." },
    { id: "C04-Q3",
      step: { type: "text", prompt: "כתבו את `10.5` כ-single precision, בהקסה.", accept: ["41280000", "41280000h", "0x41280000"], normalize: "lower",
        explain: "`10.5 = 1010.1 = 1.0101 × 2^3`, `E = 130`. הסדרה `0 10000010 0101000...` היא `41280000`." },
      recap: "מנרמלים, מוסיפים 127, מקבצים." },
    { id: "C04-Q4",
      step: { type: "text", prompt: "כתבו את `-2021.0` כ-single precision, בהקסה.", accept: ["C4FCA000", "C4FCA000h", "0xC4FCA000"], normalize: "lower",
        explain: "`2021 = 11111100101 = 1.1111100101 × 2^10`, `S = 1`, `E = 137`. התוצאה `C4FCA000`." },
      recap: "אפסים משלימים את F מימין." },
    { id: "C04-Q5",
      question: "מהו הייצוג של `0.375`?",
      options: [
        { id: "a", value: "`3FC00000h`" },
        { id: "b", value: "`3EC00000h`" },
        { id: "c", value: "`40C00000h`" },
        { id: "d", value: "`BEC00000h`" },
      ],
      correctId: "b",
      explanation: "`0.375 = .011 = 1.1 × 2^-2`, `E = 127 - 2 = 125`. `3FC00000h` הוא `1.5` (מעריך 0). `40C00000h` הוא `6` (מעריך 2 במקום מינוס 2). `BEC00000h` הוא `-0.375`.",
      recap: "מספר קטן מ-1: e שלילי ו-E קטן מ-127." },
  ],
});
