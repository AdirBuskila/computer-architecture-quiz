/* Pipeline course, level 3 */
COURSE_LEVEL("pipeline", {
  id: "C03", order: 3, icon: "⏱️", title: "חמשת השלבים וזמן אידיאלי",
  goal: "אחרי השלב הזה אפשר לחשב זמן ביצוע עם pipeline בלי עיכובים, ופי כמה הוא מהיר.",
  source: "ai-verified",
  lesson: { html: String.raw`
<p>כל הוראה עוברת 5 שלבים, תמיד באותו סדר:</p>
<table>
<tr><th>שלב</th><th>מה קורה</th></tr>
<tr><td><b>F</b></td><td>שליפת ההוראה מהזיכרון</td></tr>
<tr><td><b>D</b></td><td>פיענוח וקריאת האוגרים</td></tr>
<tr><td><b>E</b></td><td>ביצוע החישוב ב-ALU</td></tr>
<tr><td><b>M</b></td><td>גישה לזיכרון</td></tr>
<tr><td><b>W</b></td><td>כתיבת התוצאה לאוגר</td></tr>
</table>
<p>pipeline הוא פס ייצור: בזמן שהוראה אחת בשלב D, הבאה כבר בשלב F. כל <b>מחזור שעון</b> נכנסת הוראה חדשה.</p>
<pre>clock  1  2  3  4  5  6  7
i1     F  D  E  M  W
i2        F  D  E  M  W
i3           F  D  E  M  W</pre>
<div class="lesson-formula">$$clocks = 5 + (n-1) = n+4$$</div>
<p>אם הוראה בלי pipeline לוקחת $t$, אז כשהשלבים מאוזנים (<b>Perfectly balanced</b>) כל מחזור הוא $t/5$:</p>
<div class="lesson-formula">$$T_{pipe}=(n+4)\cdot\frac{t}{5}, \quad T_{no}=n\cdot t, \quad speedup=\frac{T_{no}}{T_{pipe}}$$</div>
<p>אם השלבים <b>לא מאוזנים</b>, אורך המחזור הוא זמן <b>השלב האיטי ביותר</b>, וכל השלבים מחכים לו.</p>
<div class="lesson-ex"><b>דוגמה.</b> 6 הוראות, $t=10ns$, מאוזן: מחזור של $2ns$, $10$ מחזורים, $20ns$. בלי pipeline $60ns$. פי $3$.</div>
<div class="lesson-trap">⚠️ pipeline לא מקצר הוראה בודדת. הוא מגדיל את <b>קצב</b> ההוראות. לכן פי 5 מתקבל רק כשיש המון הוראות.</div>` },
  questions: [
    { id: "C03-Q1",
      step: { type: "order",
        prompt: "סדרו את שלבי ה-pipeline של MIPS מהראשון לאחרון.",
        lines: ["שליפת ההוראה מהזיכרון", "פיענוח וקריאת האוגרים", "חישוב ב-ALU", "גישה לזיכרון הנתונים", "כתיבת התוצאה לאוגר"],
        explain: "F, D, E, M, W: שליפה, פיענוח, ביצוע, זיכרון, כתיבה." },
      recap: "F D E M W." },
    { id: "C03-Q2",
      step: { type: "numeric",
        prompt: "כמה מחזורי שעון לוקחות 8 הוראות בלתי תלויות ב-pipeline של 5 שלבים?",
        answer: 12, tol: 0,
        explain: "הראשונה לוקחת 5 מחזורים, וכל אחת מ-7 הנוספות מוסיפה מחזור: 12." },
      recap: "n הוראות בלי עיכובים: n+4 מחזורים." },
    { id: "C03-Q3",
      step: { type: "numeric",
        prompt: "16 הוראות בלתי תלויות. בלי pipeline כל הוראה לוקחת `10ns`. ה-pipeline של 5 שלבים מאוזן. כמה `ns` לוקח הביצוע עם pipeline?",
        answer: 40, tol: 0,
        explain: "מחזור הוא 10 חלקי 5, כלומר `2ns`. מספר המחזורים 20, ולכן `40ns`." },
      recap: "(n+4) מחזורים כפול t/5." },
    { id: "C03-Q4",
      step: { type: "numeric",
        prompt: "באותו מקרה (16 הוראות, `10ns` להוראה, בלי pipeline לעומת `40ns` עם pipeline): פי כמה מהיר הביצוע עם pipeline?",
        answer: 4, tol: 0,
        explain: "בלי pipeline 16 כפול 10, כלומר `160ns`. 160 חלקי 40 הוא 4, ולא 5, כי מספר ההוראות קטן." },
      recap: "speedup = זמן בלי חלקי זמן עם." },
    { id: "C03-Q5",
      question: "השלבים לא מאוזנים: `2, 2, 3, 2, 1` ננו-שניות. כמה זמן לוקחות 16 הוראות בלתי תלויות עם pipeline?",
      options: [
        { id: "a", value: "`40ns`" },
        { id: "b", value: "`200ns`" },
        { id: "c", value: "`160ns`" },
        { id: "d", value: "`60ns`" },
      ],
      correctId: "d",
      explanation: "המחזור נקבע לפי השלב האיטי, `3ns`, ויש 20 מחזורים: `60ns`. `40ns` מניח איזון של `2ns`, `160ns` הוא הזמן בלי pipeline, ו-`200ns` מתקבל אם מחזור הוא כל ההוראה (`10ns`).",
      recap: "לא מאוזן: מחזור = השלב האיטי ביותר." },
    { id: "C03-Q6",
      question: "pipeline מאוזן של 5 שלבים בלי עיכובים. לאיזה ערך שואף ה-speedup כשמספר ההוראות גדול מאוד?",
      options: [
        { id: "a", value: "`1`" },
        { id: "b", value: "`4`" },
        { id: "c", value: "`5`" },
        { id: "d", value: "למספר ההוראות `n`" },
      ],
      correctId: "c",
      explanation: "$\\frac{n\\cdot t}{(n+4)t/5}=\\frac{5n}{n+4}$, וכש-`n` גדול זה מתקרב ל-5, מספר השלבים. 1 היה אומר שאין שיפור, 4 הוא מספר המחזורים העודפים, והשיפור לעולם לא עובר את מספר השלבים.",
      recap: "ה-speedup המקסימלי = מספר השלבים." },
  ],
});
