/* Cache course, level 7 - write through, write back, dirty */
COURSE_LEVEL("cache", {
  id: "C07", order: 7, icon: "✍️", title: "כתיבה וסיבית Dirty",
  goal: "אחרי השלב הזה אפשר להסביר write back מול write through ולדעת אילו סיביות יש בכל בלוק.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>כשהמעבד <b>כותב</b> נתון יש שתי שיטות:</p>
    <ul>
      <li><b>Write through</b>: כל כתיבה הולכת גם ל-Cache וגם לזיכרון. פשוט, אבל כל כתיבה איטית. אין צורך ב-dirty.</li>
      <li><b>Write back</b>: כותבים רק ל-Cache ומדליקים סיבית <b>Dirty</b> (נקראת גם Modified). הבלוק נכתב לזיכרון רק כשמפנים אותו, ורק אם הוא dirty.</li>
    </ul>
    <p>בשאלות כאן מניחים שגם בכתיבה שמחטיאה מביאים קודם את הבלוק ל-Cache.</p>
    <div class="lesson-rule">🔑 <b>מה יש בכל בלוק חוץ מהנתונים:</b><br>
    TAG, סיבית <b>Valid</b> (1 = יש בבלוק נתון אמיתי, 0 = הבלוק עדיין ריק), מונה LRU של $\log_2 N$ סיביות (ב-N-way), וסיבית Dirty רק ב-data cache בשיטת write back.</div>
    <div class="lesson-ex"><b>דוגמה.</b> כותבים 5 פעמים לאותו בלוק ואז הוא מפונה. write through: 5 כתיבות לזיכרון. write back: כתיבה אחת של הבלוק.</div>
    <div class="lesson-trap">⚠️ קריאה לא מדליקה dirty. ב-code cache לא כותבים בכלל, ולכן אין dirty.</div>` },
  questions: [
    { id: "C07-Q1",
      question: "בשיטת write back, מתי נכתב לזיכרון בלוק שהשתנה?",
      options: [
        { id: "a", value: "מיד עם כל כתיבה של המעבד" },
        { id: "b", value: "בקריאה הבאה מאותו בלוק" },
        { id: "c", value: "כשמפנים אותו מה-Cache" },
        { id: "d", value: "אף פעם, הזיכרון לא מתעדכן" },
      ],
      correctId: "c",
      explanation: "ב-write back כותבים לזיכרון רק בפינוי. כתיבה מיידית היא write through. קריאה היא פגיעה ב-Cache ולא דורשת כתיבה. אם לא כותבים אף פעם, השינוי אובד כשהבלוק נדרס.",
      recap: "write back: כותבים לזיכרון בפינוי." },
    { id: "C07-Q2",
      step: { type: "numeric",
        prompt: "data cache בשיטת write through. המעבד כותב 10 פעמים לאותו בלוק. כמה כתיבות לזיכרון יהיו?",
        answer: 10, tol: 0,
        explain: "כל כתיבה מגיעה מיד גם לזיכרון." },
      recap: "write through: כל כתיבה לזיכרון." },
    { id: "C07-Q3",
      step: { type: "numeric",
        prompt: "data cache בשיטת write back, direct mapped, ריק. X ו-Y הם שני בלוקים של זיכרון שנופלים על אותו בלוק ב-Cache. מבצעים: כתיבה ל-X, קריאה מ-Y, קריאה מ-X. כמה פעמים נכתב בלוק לזיכרון?",
        answer: 1, tol: 0,
        explain: "X נטען ומסומן dirty. הקריאה מ-Y מפנה את X, ולכן כותבים אותו לזיכרון. Y רק נקרא, ולכן הקריאה מ-X מפנה אותו בלי כתיבה." },
      recap: "רק בלוק dirty נכתב בפינוי." },
    { id: "C07-Q4",
      question: "אילו נתונים נשמרים בכל בלוק (מלבד הנתונים עצמם) ב-data cache מסוג 4-way עם LRU ו-write back?",
      options: [
        { id: "a", value: "TAG, Valid, מונה LRU של 2 סיביות, Dirty" },
        { id: "b", value: "TAG, Valid, מונה LRU של 4 סיביות, Dirty" },
        { id: "c", value: "TAG, Valid, מונה LRU של 2 סיביות" },
        { id: "d", value: "הכתובת המלאה, Valid, Dirty" },
      ],
      correctId: "a",
      explanation: String.raw`$4$ דרגות דורשות $\log_2 4=2$ סיביות. $4$ סיביות מבלבלות בין מספר הבלוקים למספר הסיביות. בלי Dirty לא יודעים אם לכתוב את הבלוק בפינוי. את הכתובת המלאה לא שומרים, כי ה-set ידוע מהמקום, ורק ה-TAG נדרש.`,
      recap: "TAG, Valid, LRU, ו-Dirty ב-write back." },
    { id: "C07-Q5",
      step: { type: "numeric",
        prompt: "data cache מסוג 8-way עם LRU ו-write back. כמה סיביות סטטוס יש בכל בלוק (בלי ה-TAG ובלי הנתונים)?",
        answer: 5, tol: 0,
        explain: String.raw`Valid אחת, Dirty אחת, ו-$\log_2 8=3$ סיביות LRU: סך הכל $5$.` },
      recap: "Valid + Dirty + log2 N." },
  ],
});
