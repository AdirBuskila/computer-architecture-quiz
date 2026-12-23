/* Cache course, level 8 - boss: real exam questions */
COURSE_LEVEL("cache", {
  id: "C08", order: 8, icon: "🏆", title: "שלב אחרון: שאלות Cache ממבחנים",
  goal: "אחרי השלב הזה אפשר לפתור שאלת Cache מלאה ממבחן: TAG, טבלה, LRU ו-HIT RATE.",
  boss: true,
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>כל מה שלמדתם, בסדר העבודה במבחן:</p>
    <ol>
      <li>גודל בלוק, מספר בלוקים, מספר sets, ואז סיביות TAG, set, byte.</li>
      <li>רושמים את הגישות לפי הסדר (קוד או נתונים, לפי מה שנשאל), כולל גודל כל איבר.</li>
      <li>לכל גישה: מספר בלוק, set, TAG. יש התאמה? HIT. אין? MISS, ומפנים לפי LRU אם ה-set מלא.</li>
      <li>טבלה סופית: set, בלוק, TAG, תוכן, LRU (0 = האחרון).</li>
      <li>HIT RATE = פגיעות חלקי כל הגישות. מוסיפים Valid, ו-Dirty אם זה data cache ב-write back.</li>
    </ol>
    <div class="lesson-rule">🔑 בכל שאלה כאן: פתרו על דף, ורק אז פתחו את הפתרון.</div>
    <div class="lesson-trap">⚠️ מלכודות: סדר קריאה "מימין לשמאל", מערך שלא מתחיל בתחילת בלוק, תוכנית שלא מתחילה בתחילת בלוק, וגודל איבר.</div>` },
  questions: [
    { bankId: "15B-B-Q3b", recap: "רצף כתובות ב-2-way: set לפי הכתובת, ושימו לב לסדר הקריאה." },
    { bankId: "20A-A-Q3a", recap: "CODE CACHE ללולאה: בלוקים, שליפות, החטאה אחת לבלוק." },
    { bankId: "15B-A-Q5a", recap: "מערך לא מיושר: בלוק ראשון חלקי." },
    { bankId: "20B-A-Q4b", recap: "מערך ב-4-way: טבלה עם sets ו-LRU." },
    { bankId: "26A-B-Q2a", recap: "DATA CACHE עם קריאה וכתיבה: בתים, TAG, LRU ו-HIT RATE." },
  ],
});
