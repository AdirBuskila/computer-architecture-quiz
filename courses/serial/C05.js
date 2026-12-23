/* serial course, level 5 - SPI and how each protocol detects errors */
COURSE_LEVEL("serial", {
  id: "C05", order: 5, icon: "🔄", title: "SPI והשוואה בין פרוטוקולים",
  goal: "אחרי השלב הזה אפשר להסביר את ההבדל בין SPI ל-I²C ולומר איך כל אחד מזהה שגיאות.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>ל-<b>SPI</b> ארבעה קווים:</p>
    <ul>
      <li><b>SCLK</b>: שעון, מה-Master.</li>
      <li><b>MOSI</b>: נתונים מה-Master ל-Slave.</li>
      <li><b>MISO</b>: נתונים מה-Slave ל-Master.</li>
      <li><b>SS</b>: בחירת Slave, פעיל ב-<code>0</code>. קו נפרד לכל Slave.</li>
    </ul>
    <p>SPI הוא <b>Full Duplex</b>: בכל פעימת שעון יוצאת סיבית בכל כיוון, בדרך כלל MSB ראשון. שני אוגרי ההזזה של ה-Master ושל ה-Slave מחוברים בטבעת, ולכן אחרי 8 פעימות הם <b>החליפו</b> ביניהם את התוכן.</p>
    <p>צורת השעון נקבעת בשתי סיביות: <b>CPOL</b> הוא רמת השעון במנוחה, ו-<b>CPHA</b> קובע באיזה קצה דוגמים. המצב (mode) הוא המספר הבינארי <code>CPOL CPHA</code>.</p>
    <h3>ההבדל מול I²C</h3>
    <table>
      <tr><th></th><th>I²C</th><th>SPI</th></tr>
      <tr><td>מי Master</td><td>מי שמייצר את השעון ופותח העברה</td><td>מי שמייצר את השעון ופותח העברה</td></tr>
      <tr><td>בחירת רכיב</td><td>כתובת על קו SDA</td><td>קו SS בחומרה, אין כתובת</td></tr>
      <tr><td>כיוון</td><td>סיבית R/W, קו נתונים אחד</td><td>שני קווים, שני הכיוונים יחד</td></tr>
    </table>
    <h3>איך מזהים שגיאות</h3>
    <ul>
      <li><b>RS232</b>: ‏parity, ‏Frame error, ‏Overrun.</li>
      <li><b>I²C</b>: ‏ACK/NACK אחרי כל בית. זה מאשר שהבית התקבל, אבל <b>לא</b> בודק את תוכנו.</li>
      <li><b>SPI</b>: אין שום בדיקה בפרוטוקול, וגם אין אישור. ה-Master יכול לשדר לאף אחד ולא לדעת.</li>
      <li><b>USB</b>: בדיקת שגיאות על הנתון, והמקבל שולח בסוף חבילת אישור. הפרטים בשלבים הבאים.</li>
    </ul>
    <div class="lesson-rule">🔑 שאלת השוואה פותרים בשלוש שורות: מי ה-Master, איך בוחרים רכיב, איך נקבע הכיוון.</div>` },
  questions: [
    { id: "C05-Q1",
      step: { type: "numeric",
        prompt: "Master ב-SPI מחובר ל-3 רכיבים, לכל אחד קו SS משלו. כמה קווי אות (בלי מתח ואדמה) יוצאים מה-Master או נכנסים אליו?",
        answer: 6, tol: 0,
        explain: "SCLK, MOSI ו-MISO משותפים לכולם, ועוד שלושה קווי SS: $3+3=6$." },
      recap: "SPI: שלושה קווים משותפים ועוד SS לכל רכיב." },
    { id: "C05-Q2",
      question: "באוגר ההזזה של ה-Master יש `A5H` ובזה של ה-Slave `3CH`. מה יהיה בהם אחרי 8 פעימות שעון?",
      options: [
        { id: "a", value: "Master: `A5H`, Slave: `A5H`" },
        { id: "b", value: "Master: `A5H`, Slave: `3CH`" },
        { id: "c", value: "Master: `3CH`, Slave: `3CH`" },
        { id: "d", value: "Master: `3CH`, Slave: `A5H`" },
      ],
      correctId: "d",
      explanation: "שני האוגרים מחוברים בטבעת, ולכן אחרי 8 הזזות התוכן מתחלף. אם שניהם `A5H` היה רק כיוון אחד (העתקה מה-Master), ו-`3CH` בשניהם הוא העתקה מה-Slave. אם שום דבר לא השתנה, לא עברו סיביות.",
      recap: "אחרי 8 פעימות SPI האוגרים מחליפים תוכן." },
    { id: "C05-Q3",
      step: { type: "text", normalize: "complexity",
        prompt: "אותם אוגרים (`A5H` ב-Master ו-`3CH` ב-Slave), MSB ראשון. מה יש באוגר של ה-**Master** אחרי 4 פעימות בלבד? כתבו בהקסדצימלי.",
        accept: ["53H", "53", "0x53", "H53"],
        explain: "ה-Master `10100101` מזיז שמאלה: ארבע הסיביות העליונות יוצאות, ומימין נכנסות ארבע העליונות של ה-Slave (`0011`). מתקבל `01010011` = `53H`." },
      recap: "בכל פעימה: יוצאת MSB ונכנסת סיבית מהצד השני." },
    { id: "C05-Q4",
      question: "שעון SPI נמצא במנוחה ב-`1`, ו-`CPHA=1`. באיזה mode מדובר?",
      options: [
        { id: "a", value: "mode 0" },
        { id: "b", value: "mode 3" },
        { id: "c", value: "mode 1" },
        { id: "d", value: "mode 2" },
      ],
      correctId: "b",
      explanation: "מנוחה ב-`1` פירושה `CPOL=1`. המספר `CPOL CPHA` הוא `11`, כלומר mode 3. mode 2 הוא `10`, mode 1 הוא `01` ו-mode 0 הוא `00`.",
      recap: "mode = CPOL CPHA בבינארי." },
    { id: "C05-Q5",
      question: "באיזה פרוטוקול אין שום מנגנון שמודיע למשדר שמישהו בצד השני קיבל את הנתון?",
      options: [
        { id: "a", value: "I²C" },
        { id: "b", value: "USB" },
        { id: "c", value: "SPI" },
      ],
      correctId: "c",
      explanation: "ב-SPI אין ACK ואין בדיקת שגיאות. ב-I²C יש ACK אחרי כל בית. ב-USB המקבל עונה בחבילת אישור (handshake).",
      recap: "SPI: בלי ACK ובלי בדיקת שגיאות." },
    { id: "C05-Q6",
      question: "מה **לא** אומר לנו ACK ב-I²C?",
      options: [
        { id: "a", value: "שיש רכיב שענה לכתובת" },
        { id: "b", value: "שהמקבל לקח את הבית" },
        { id: "c", value: "ששום סיבית בבית לא התהפכה בדרך" },
        { id: "d", value: "שאפשר להמשיך לבית הבא" },
      ],
      correctId: "c",
      explanation: "ACK הוא רק משיכת הקו ל-0 בפעימה התשיעית. אין ב-I²C סיבית parity או בדיקה אחרת של הנתון, כך שתוכן הבית לא נבדק. שלושת הדברים האחרים אכן נלמדים מה-ACK.",
      recap: "ACK מאשר קבלה, לא נכונות." },
  ],
});
