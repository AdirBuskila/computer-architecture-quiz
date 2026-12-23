/* numbers, level 8 - boss: real exam questions */
COURSE_LEVEL("numbers", {
  id: "C08", order: 8, icon: "🏆", title: "בוס: שאלות ממבחנים", boss: true,
  goal: "לפתור שאלות זיכרון, Float ו-Hamming כמו במבחן.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>עכשיו שאלות אמיתיות. פתרו על דף, ורק אז חשפו את הפתרון.</p>
    <div class="lesson-rule">🔑 <b>לפני שמתחילים, סמנו:</b> (1) כמה סיביות (16 או 32)? (2) Little או Big Endian? (3) הטיפוס: int או float? (4) ב-Hamming: איזה קצה הוא מקום 1?</div>` },
  questions: [
    { bankId: "26A-A-Q1a", recap: "int: משלים ל-2. float: S, E, F. שניהם ל-Little Endian." },
    { bankId: "26A-B-Q1a", recap: "מסדרים 4 בתים, ואז קוראים לפי הטיפוס." },
    { bankId: "17B-A-Q3a", recap: "מוצאים את ההיסט בשורת ה-dump, ואז מפרשים." },
    { bankId: "15A-B-Q1a", recap: "תסמונת, תיקון, ואז קריאת הנתון." },
    { bankId: "15B-A-Q1a", recap: "תסמונת שהיא חזקה של 2 לא פוגעת בנתון." },
  ],
});
