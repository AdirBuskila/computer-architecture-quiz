/* serial course, level 8 - boss: real exam serial communication questions */
COURSE_LEVEL("serial", {
  id: "C08", order: 8, icon: "🏆", title: "שלב אחרון: שאלות ממבחנים",
  goal: "אחרי השלב הזה אפשר לענות על סעיף תקשורת מלא ממבחן: RS232, ‏I²C ו-USB.",
  boss: true,
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>לפני כל סעיף, שאלו ארבע שאלות:</p>
    <ol>
      <li><b>מה הנתון?</b> לתרגם ל-hex (מספר שלילי במשלים ל-2) ולחלק לבתים.</li>
      <li><b>איזה בית קודם?</b> RS232 ו-USB: הנמוך. I²C: העליון.</li>
      <li><b>איזו סיבית קודמת?</b> RS232 ו-USB: ה-LSB. I²C: ה-MSB.</li>
      <li><b>מה עוטף את הנתון?</b> RS232: start, parity, stop. I²C: S, כתובת, אוגר, A, P. USB: stuffing, NRZI, ו-Token/Data/Handshake.</li>
    </ol>
    <div class="lesson-rule">🔑 כתבו את הסדרה על דף לפני שפותחים את הפתרון.</div>
    <div class="lesson-trap">⚠️ כתובת I²C מעל 127 היא כתובת של 10 סיביות. <code>H88</code> הוא $136$.</div>` },
  questions: [
    { bankId: "15B-A-Q1b", recap: "פענוח מסגרת: לחלק לשדות ולבדוק parity ו-stop." },
    { bankId: "20A-A-Q1b", recap: "16 סיביות ב-RS232: שתי מסגרות, הנמוך קודם." },
    { bankId: "26A-A-Q1b", recap: "I²C: כתובת מעל 127, מספר אוגר, בתים מה-MSB." },
    { bankId: "20B-A-Q1b", recap: "USB עם stuffing ו-I²C בכתובת 10 סיביות." },
    { bankId: "26A-B-Q1b", recap: "NRZI לארבעה בתים ו-PID/CRC בקריאה." },
  ],
});
