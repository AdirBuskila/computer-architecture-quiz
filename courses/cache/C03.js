/* Cache course, level 3 - splitting an address, the three mappings */
COURSE_LEVEL("cache", {
  id: "C03", order: 3, icon: "✂️", title: "לאיזה בלוק הכתובת נכנסת",
  goal: "אחרי השלב הזה אפשר לפרק כתובת ל-TAG, set ו-byte ולדעת באיזה בלוק היא תשב בכל אחת משלוש השיטות.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <div class="lesson-rule">🔑 <b>המתכון:</b><br>
    1. <b>מספר הבלוק בזיכרון</b> = הכתובת חלקי גודל הבלוק (מעגלים למטה). בבלוק של 16 בתים פשוט מוחקים את ספרת ההקסה האחרונה: היא ה-byte.<br>
    2. <b>set</b> = שארית החלוקה של מספר הבלוק במספר ה-sets.<br>
    3. <b>TAG</b> = המנה של אותה חלוקה.</div>
    <p><b>איפה זה יושב?</b></p>
    <ul>
      <li><b>Direct mapped</b>: מקום אחד בלבד, בלוק מספר = שארית החלוקה במספר הבלוקים.</li>
      <li><b>N-way</b>: ב-set <code>s</code> נמצאים הבלוקים <code>s*N</code> עד <code>s*N+N-1</code>. נכנסים לפנוי הראשון.</li>
      <li><b>Fully associative</b>: בכל בלוק פנוי, לפי הסדר: 0, 1, 2 וכו'. ה-TAG הוא כל מספר הבלוק.</li>
    </ul>
    <div class="lesson-ex"><b>דוגמה.</b> הכתובת <code>4E44H</code>, בלוקים של 8 בתים, 32 בלוקים, 2-way (16 sets). מספר הבלוק: <code>4E44H</code> חלקי 8 הוא 2504. $2504=156\cdot16+8$, לכן set 8 ו-TAG <code>9CH</code>. ב-set 8 הבלוקים הם 16 ו-17, ונכנסים ל-16.</div>
    <div class="lesson-trap">⚠️ ב-N-way מספר ה-set איננו מספר הבלוק. כופלים ב-N.</div>
    <p>טיפ: $\mathrm{4DA}_{16}=4\cdot256+13\cdot16+10=1242$.</p>` },
  questions: [
    { id: "C03-Q1",
      step: { type: "numeric",
        prompt: "Cache של 32 בלוקים בגודל 16 בתים, direct mapped. באיזה בלוק תשב הכתובת `4DA4H`?",
        answer: 26, tol: 0,
        explain: String.raw`מספר הבלוק בזיכרון הוא $\mathrm{4DA}_{16}=1242$. $1242=38\cdot32+26$, לכן בלוק $26$.` },
      recap: "direct: מספר הבלוק בזיכרון מודולו מספר הבלוקים." },
    { id: "C03-Q2",
      step: { type: "numeric",
        prompt: "אותו Cache (32 בלוקים של 16 בתים), והפעם 4-way. לאיזה set שייכת הכתובת `4DA4H`?",
        answer: 2, tol: 0,
        explain: String.raw`$32/4=8$ sets. $1242=155\cdot8+2$, לכן set $2$.` },
      recap: "set = מספר הבלוק בזיכרון מודולו מספר ה-sets." },
    { id: "C03-Q3",
      step: { type: "numeric",
        prompt: "בהמשך (4-way, ה-Cache ריק): באיזה מספר בלוק ב-Cache תשב הכתובת `4DA4H`?",
        answer: 8, tol: 0,
        explain: String.raw`ב-set $2$ הבלוקים הם $2\cdot4=8$ עד $11$. כולם פנויים, לכן בלוק $8$.` },
      recap: "הבלוק הראשון של set s הוא s*N." },
    { id: "C03-Q4",
      question: "Cache ריק של 32 בלוקים בגודל 16 בתים, 2-way. לאן נכנסת הכתובת `4E56H`?",
      options: [
        { id: "a", value: "set 5, block 5" },
        { id: "b", value: "set 6, block 12" },
        { id: "c", value: "set 5, block 20" },
        { id: "d", value: "set 5, block 10" },
      ],
      correctId: "d",
      explanation: String.raw`יש $16$ sets, ו-$\mathrm{4E5}_{16}=1253$ נותן שארית $5$. ב-2-way הבלוקים של set $5$ הם $10$ ו-$11$. בלוק $5$ שוכח לכפול ב-$2$, בלוק $20$ כופל ב-$4$, ו-set $6$ לוקח את ספרת ה-byte במקום ספרת מספר הבלוק.`,
      recap: "2-way: set s מתחיל בבלוק 2s." },
    { id: "C03-Q5",
      step: { type: "text",
        prompt: "Cache של 32 בלוקים בגודל 16 בתים, 4-way. מהו ה-TAG של הכתובת `4E56H`? כתבו בהקסה.",
        accept: ["9c", "9ch", "0x9c"], normalize: "lower",
        explain: String.raw`$8$ sets. $1253=156\cdot8+5$, לכן set $5$ ו-TAG $156$, שהוא `+"`9CH`"+String.raw`.` },
      recap: "TAG = המנה אחרי חלוקה במספר ה-sets." },
    { id: "C03-Q6",
      question: "Cache מסוג fully associative, ריק, בלוקים של 16 בתים. קוראים מהכתובת `4E56H`. מה יקרה?",
      options: [
        { id: "a", value: "הנתון ייכנס לבלוק 0, עם TAG `4E5H`" },
        { id: "b", value: "הנתון ייכנס לבלוק 5, עם TAG `4E5H`" },
        { id: "c", value: "הנתון ייכנס לבלוק 0, עם TAG `4E56H`" },
        { id: "d", value: "הנתון ייכנס לבלוק 6, עם TAG `4EH`" },
      ],
      correctId: "a",
      explanation: "ב-fully associative אין sets: תופסים את הבלוק הפנוי הראשון, בלוק 0. ה-TAG הוא הכתובת בלי ספרת ה-byte. `4E56H` כ-TAG כולל בטעות את ה-byte, ובלוקים 5 או 6 נגזרים מסיביות של הכתובת, מה שקורה רק בשיטות עם set.",
      recap: "fully associative: הבלוק הפנוי הראשון." },
  ],
});
