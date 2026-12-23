/* numbers, level 2 - two's complement, 16 and 32 bits */
COURSE_LEVEL("numbers", {
  id: "C02", order: 2, icon: "➖", title: "מספרים שליליים: משלים ל-2",
  goal: "אחרי השלב הזה אפשר לכתוב מספר שלילי ב-16 וב-32 סיביות, ולקרוא אותו בחזרה.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>מספר שלם עם סימן (signed) נשמר בשיטת <b>משלים ל-2</b>. ה-MSB הוא סיבית הסימן: <code>0</code> חיובי, <code>1</code> שלילי. בהקסה: אם הספרה השמאלית היא <code>8</code> עד <code>F</code>, המספר שלילי.</p>
    <div class="lesson-rule">🔑 <b>מתכון ל-<code>-n</code>:</b> (1) כותבים את <code>n</code> ברוחב הנדרש. (2) הופכים את כל הסיביות. (3) מוסיפים 1.</div>
    <p>בהקסה זה מהיר יותר: כל ספרה <code>d</code> הופכת ל-<code>F-d</code>, ואז מוסיפים 1.</p>
    <div class="lesson-ex"><b>דוגמה: <code>-202</code> ב-16 סיביות.</b>
<pre>  202 = 00CA
invert  FF35
  +1    FF36</pre>
    אותו מספר ב-32 סיביות: <code>FFFFFF36</code>.</div>
    <p><b>קריאה:</b> אם המספר שלילי, עושים שוב היפוך ועוד 1, מקבלים את הגודל ושמים מינוס. דוגמה: <code>FF36</code> הופך ל-<code>00C9</code>, ועוד 1 הוא <code>00CA = 202</code>, לכן הערך <code>-202</code>.</p>
    <div class="lesson-trap">⚠️ קודם בודקים את הרוחב. בקורס הזה <b>word הוא 16 סיביות</b>, אלא אם השאלה אומרת אחרת (למשל "int, 32 bits"). ב-32 סיביות מספר שלילי קטן מתחיל בהרבה <code>F</code>.</div>` },
  questions: [
    { id: "C02-Q1",
      question: "איך נשמר `-5` ב-word של 16 סיביות (בהקסה)?",
      options: [
        { id: "a", value: "`FFFA`" },
        { id: "b", value: "`8005`" },
        { id: "c", value: "`00FB`" },
        { id: "d", value: "`FFFB`" },
      ],
      correctId: "d",
      explanation: "`0005` בהיפוך הוא `FFFA`, ועוד 1 הוא `FFFB`. `FFFA` הוא רק ההיפוך (משלים ל-1). `8005` הוא ייצוג של סימן וגודל. `00FB` הוא משלים ל-2 של 8 סיביות בלי להרחיב את הסימן ל-16.",
      recap: "היפוך ואז ועוד 1, ברוחב המלא." },
    { id: "C02-Q2",
      step: { type: "text", prompt: "כתבו את `-100` ב-16 סיביות, בהקסה.", accept: ["FF9C", "FF9Ch", "0xFF9C"], normalize: "lower",
        explain: "`100 = 0064`, היפוך `FF9B`, ועוד 1: `FF9C`." },
      recap: "F פחות כל ספרה, ואז ועוד 1." },
    { id: "C02-Q3",
      step: { type: "text", prompt: "כתבו את `-300` ב-32 סיביות, בהקסה.", accept: ["FFFFFED4", "FFFFFED4h", "0xFFFFFED4"], normalize: "lower",
        explain: "`300 = 0000012C`, היפוך `FFFFFED3`, ועוד 1: `FFFFFED4`." },
      recap: "ב-32 סיביות יש 8 ספרות הקסה." },
    { id: "C02-Q4",
      step: { type: "numeric", prompt: "ב-word של 16 סיביות עם סימן כתוב `FFF0`. מה ערכו העשרוני?", answer: -16, tol: 0,
        explain: "ה-MSB הוא 1. היפוך: `000F`, ועוד 1: `0010 = 16`. לכן `-16`." },
      recap: "שלילי: היפוך ועוד 1, ושמים מינוס." },
    { id: "C02-Q5",
      step: { type: "numeric", prompt: "`int` של 32 סיביות מכיל `FFFFFF85`. מה ערכו העשרוני?", answer: -123, tol: 0,
        explain: "היפוך: `0000007A`, ועוד 1: `0000007B = 123`. לכן `-123`." },
      recap: "אותו מתכון גם ב-32 סיביות." },
    { id: "C02-Q6",
      question: "איזה מהערכים הבאים, כ-signed word של 16 סיביות, הוא שלילי?",
      options: [
        { id: "a", value: "`7FFF`" },
        { id: "b", value: "`8001`" },
        { id: "c", value: "`0FFF`" },
        { id: "d", value: "`1000`" },
      ],
      correctId: "b",
      explanation: "רק ב-`8001` ה-MSB הוא 1 (הספרה השמאלית `8`). `7FFF` הוא המספר החיובי הגדול ביותר. ב-`0FFF` וב-`1000` הספרה השמאלית קטנה מ-8.",
      recap: "ספרה שמאלית 8 עד F = שלילי." },
  ],
});
