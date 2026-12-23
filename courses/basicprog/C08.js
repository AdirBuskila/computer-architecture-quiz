/* basicprog, level 8 - boss: real finals */
COURSE_LEVEL("basicprog", {
  id: "C08", order: 8, icon: "🏆", title: "שלב אחרון: שאלות ממבחנים",
  goal: "אחרי השלב הזה אפשר לפתור שאלת תכנות ובקרה מלאה של המחשב הבסיסי.",
  boss: true,
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>סדר העבודה בשאלת תוכנית:</p>
    <ol>
      <li>מחליטים אילו תאים מחזיקים את הנתונים, ומה נמצא בסוף ואיפה.</li>
      <li>חישוב: חיבור, או חיסור בעזרת <code>CMA</code> ו-<code>INC</code>.</li>
      <li>לפני כל <code>CIR</code> או <code>CIL</code> קובעים את <code>E</code>.</li>
      <li>תנאי: דילוג ואחריו <code>BUN</code>. לולאה: מצביע, מונה שלילי ושתי <code>ISZ</code>.</li>
      <li>אם ביקשו פסיקות: <code>ION</code> בהתחלה, <code>IOF</code> ו-<code>ION</code> סביב כל <code>STA</code>.</li>
      <li>מריצים על הנייר עם מספר חיובי, שלילי ואפס.</li>
      <li>מחזורים: 4, 5, 6, 7, ורק להוראות שמתבצעות.</li>
    </ol>
    <div class="lesson-rule">🔑 בכל שאלה נסו לכתוב על דף, ורק אז פתחו את הפתרון והשוו. יש יותר מתוכנית נכונה אחת, ולכן בדקו את שלכם בהרצה על הדוגמאות.</div>
    <div class="lesson-trap">⚠️ מלכודות: <code>E</code> שלא אופס, דילוג שמדלג רק על שורה אחת, ו-<code>ISZ PTR</code> שנשכחה.</div>` },
  questions: [
    { bankId: "16B-A-Q3a", recap: "הזזה אריתמטית: E שווה לסימן לפני CIR." },
    { bankId: "20A-A-Q4a", recap: "לולאה: מצביע, מונה שלילי, שתי ISZ." },
    { bankId: "25A-A-Q1a", recap: "|A-B| עם IOF/ION, ספירת מחזורים וקווי RD ו-WR." },
    { bankId: "26A-A-Q2a", recap: "ממוצע: ADD, CIL לקבלת הסימן, CIR, ותיקון השארית." },
    { bankId: "20B-A-Q2a", recap: "READ ו-WRITE: אוספים כל מיקרו-פעולה שפונה ל-M[AR]." },
  ],
});
