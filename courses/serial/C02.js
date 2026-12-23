/* serial course, level 2 - baud timing and checking a received frame */
COURSE_LEVEL("serial", {
  id: "C02", order: 2, icon: "⏱️", title: "זמן שידור ושגיאות קליטה",
  goal: "אחרי השלב הזה אפשר לחשב זמן שידור, לפענח מסגרת שהתקבלה ולזהות איזו שגיאה קרתה.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <h3>זמן שידור</h3>
    <p><b>Baud rate</b> כאן הוא מספר הסיביות בשנייה על הקו, כולל start, parity ו-stop. לכן:</p>
    <div class="lesson-formula">$$T=\frac{\text{frames}\times(1+D+P+S)}{\text{baud}}$$</div>
    <p>כאשר $D$ הוא מספר סיביות הנתון, $P$ הוא $1$ אם יש parity ו-$0$ אם אין, ו-$S$ מספר סיביות ה-stop. <code>19.2 KBaud</code> הם $19200$.</p>
    <p>נתון של 16 סיביות הוא <b>שתי מסגרות</b>. בפתרונות הקורס, כשהנתון יושב בזיכרון ב-Little Endian, שולחים ב-RS232 קודם את הבית הנמוך.</p>
    <div class="lesson-ex"><b>דוגמה.</b> שני תווים, 8 סיביות, parity, stop אחת, ב-$19200$: $T=\dfrac{2\times 11}{19200}\approx 1.146\ ms$.</div>
    <h3>קליטה: איך בודקים מסגרת</h3>
    <ol>
      <li>מחלקים את הסדרה לשדות לפי הפרמטרים: start, נתון, parity, stop.</li>
      <li><b>Frame error</b> (FE): סיבית stop שאינה <code>1</code>.</li>
      <li><b>Parity error</b> (PE): מספר האחדות בנתון ובסיבית ה-parity לא מתאים למה שסוכם.</li>
      <li>אם אין שגיאה, הופכים את סדר סיביות הנתון כדי לקבל את הבית.</li>
    </ol>
    <p>יש גם <b>Overrun error</b> (OE): הגיע נתון חדש לפני שהמעבד קרא את הקודם מה-UART (רכיב התקשורת הטורית), והוא נדרס.</p>
    <div class="lesson-rule">🔑 כשיש שגיאה, אי אפשר לסמוך על הנתון. Parity <b>מזהה</b> מספר אי-זוגי של סיביות שהתהפכו, ו<b>לא מתקן</b> כלום.</div>
    <div class="lesson-trap">⚠️ אם שתי סיביות התהפכו, הזוגיות נשארת כמו שהייתה והשגיאה עוברת בשקט.</div>` },
  questions: [
    { id: "C02-Q1",
      step: { type: "numeric",
        prompt: "שולחים 3 תווים ב-RS232: 8 סיביות נתון, parity זוגי, stop אחת, `9600` baud. כמה זמן לוקח השידור, במילי-שניות?",
        answer: 3.4375, tol: 0.05,
        explain: "כל מסגרת היא $1+8+1+1=11$ סיביות, ושלוש מסגרות הן $33$. $33/9600\\approx 3.44\\ ms$." },
      recap: "זמן = סך כל הסיביות על הקו / baud." },
    { id: "C02-Q2",
      step: { type: "numeric",
        prompt: "שולחים מילה של 16 סיביות ב-RS232: 8 סיביות נתון, parity אי-זוגי, stop אחת, `38400` baud. כמה מיקרו-שניות לוקח השידור?",
        answer: 572.9, tol: 1,
        explain: "16 סיביות הן שתי מסגרות של 11 סיביות, בסך הכל $22$. $22/38400\\approx 573\\ \\mu s$. מי שחילק $16$ ב-baud שכח את start, parity ו-stop." },
      recap: "16 סיביות = שתי מסגרות מלאות." },
    { id: "C02-Q3",
      question: "התקבלה הסדרה `001010011011` (השמאלית ראשונה). הפרמטרים: 8 סיביות נתון, parity אי-זוגי, 2 סיביות stop. מה נכון?",
      options: [
        { id: "a", value: "Frame error בלבד" },
        { id: "b", value: "Parity error בלבד" },
        { id: "c", value: "גם Parity error וגם Frame error" },
        { id: "d", value: "אין שגיאה, והנתון הוא `CAH`" },
      ],
      correctId: "b",
      explanation: "```\nstart  data      parity  stop\n0      01010011  0       11\n```\nבנתון ארבע אחדות וה-parity הוא `0`, כלומר סך זוגי, בעוד שנדרש אי-זוגי: Parity error. שתי סיביות ה-stop הן `11` ולכן אין Frame error. מי שקבע שאין שגיאה בדק Even במקום Odd.",
      recap: "קודם מחלקים לשדות ואז בודקים parity ו-stop." },
    { id: "C02-Q4",
      question: "התקבלה הסדרה `010110100010` (השמאלית ראשונה). הפרמטרים: 8 סיביות נתון, parity זוגי, 2 סיביות stop. מה נכון?",
      options: [
        { id: "a", value: "Parity error בלבד" },
        { id: "b", value: "אין שגיאה" },
        { id: "c", value: "Overrun error" },
        { id: "d", value: "Frame error בלבד" },
      ],
      correctId: "d",
      explanation: "```\nstart  data      parity  stop\n0      10110100  0       10\n```\nבנתון ארבע אחדות וה-parity `0`, כך שהזוגיות תקינה. סיביות ה-stop צריכות להיות `11` והתקבל `10`, ולכן Frame error. Overrun לא נראה בסדרת הסיביות: הוא קורה כשהמעבד לא קרא את הנתון בזמן.",
      recap: "stop שאינו 1 = Frame error." },
    { id: "C02-Q5",
      step: { type: "text", normalize: "complexity",
        prompt: "התקבלה המסגרת התקינה `010011010011` (8 סיביות נתון, parity זוגי, 2 סיביות stop, השמאלית ראשונה). מהו הבית שנשלח, בהקסדצימלי?",
        accept: ["59H", "59", "0x59", "H59"],
        explain: "```\nstart  data      parity  stop\n0      10011010  0       11\n```\nהנתון הגיע מה-LSB, לכן הופכים: `01011001` = `59H`. מי שלא הפך מקבל `9AH`." },
      recap: "בקליטה הופכים את סדר סיביות הנתון." },
    { id: "C02-Q6",
      question: "שידרו מסגרת עם parity, ובדרך התהפכו בדיוק **שתי** סיביות נתון. מה יקרה במקלט?",
      options: [
        { id: "a", value: "ה-parity יזהה את השגיאה ויתקן אותה" },
        { id: "b", value: "ה-parity יזהה שגיאה אבל לא יתקן" },
        { id: "c", value: "ה-parity לא יזהה את השגיאה" },
        { id: "d", value: "תמיד תתקבל Frame error" },
      ],
      correctId: "c",
      explanation: "שני היפוכים משנים את מספר האחדות ב-$0$ או ב-$2$, כך שהזוגיות לא משתנה והשגיאה לא מזוהה. parity אף פעם לא מתקן. היפוך בסיביות נתון לא נוגע בסיביות ה-stop, ולכן אין Frame error.",
      recap: "parity מזהה רק מספר אי-זוגי של היפוכים." },
  ],
});
