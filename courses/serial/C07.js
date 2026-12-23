/* serial course, level 7 - USB packets, PID, CRC and transactions */
COURSE_LEVEL("serial", {
  id: "C07", order: 7, icon: "📦", title: "USB: חבילות, PID, CRC ו-Transaction",
  goal: "אחרי השלב הזה אפשר לכתוב את שלוש החבילות של Transaction, עם ה-PID וסוג ה-CRC, ולבדוק אם PID תקין.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>ב-USB ה-<b>Host</b> יוזם כל העברה. <b>Transaction</b> בנויה משלוש חבילות (packets):</p>
    <table>
      <tr><th>שלב</th><th>מי שולח</th><th>תוכן</th><th>CRC</th></tr>
      <tr><td>Token</td><td>תמיד ה-Host</td><td>PID, ‏ADDR (7), ‏ENDP (4)</td><td>CRC5</td></tr>
      <tr><td>Data</td><td>ב-OUT ה-Host, ב-IN ההתקן</td><td>PID, נתונים</td><td>CRC16</td></tr>
      <tr><td>Handshake</td><td>הצד שקיבל את הנתון</td><td>PID בלבד</td><td>אין</td></tr>
    </table>
    <p>כל חבילה נפתחת ב-<b>SYNC</b> (סדרת סנכרון) ואחריו ה-PID, אחר כך השדות שבטבלה ואז ה-CRC (אם יש), ונסגרת ב-<b>EOP</b> (End Of Packet, סוף חבילה).</p>
    <ul>
      <li>ה-Host <b>כותב</b> להתקן: <code>OUT</code>, אחר כך <code>DATA0</code>, אחר כך <code>ACK</code> מההתקן.</li>
      <li>ה-Host <b>קורא</b> מההתקן: <code>IN</code>, אחר כך <code>DATA0</code> מההתקן, אחר כך <code>ACK</code> מה-Host.</li>
    </ul>
    <h3>PID</h3>
    <p>8 סיביות: 4 סיביות סוג ו-4 סיביות שהן <b>המשלים</b> שלהן. לפי טבלת הקורס: <code>OUT 1E</code>, ‏<code>IN 96</code>, ‏<code>SOF 5A</code>, ‏<code>SETUP D2</code>, ‏<code>DATA0 3C</code>, ‏<code>DATA1 B4</code>, ‏<code>ACK 2D</code>, ‏<code>NAK A5</code>, ‏<code>STALL E1</code>. בכל PID תקין שתי ספרות ה-hex מסתכמות ל-15.</p>
    <p><b>על הקו</b> (לפי טבלת השידור בשקפים) יוצאות קודם 4 סיביות הסוג מה-LSB ואז המשלים מה-LSB. למשל <code>DATA0</code> (סוג <code>0011</code>) יוצא <code>1100 0011</code>, ו-<code>ACK</code> (סוג <code>0010</code>) יוצא <code>0100 1011</code>.</p>
    <div class="lesson-trap">⚠️ הערה: ב-hex של הטבלה ספרת הסוג משמאל, ולכן שליחת <code>3CH</code> כבית רגיל מה-LSB לא נותנת את <code>1100 0011</code>. ל-PID כותבים את הסדר שבטבלת השידור.</div>
    <h3>איך USB מזהה שגיאות</h3>
    <ul>
      <li>בדיקת ה-PID מול המשלים שלו.</li>
      <li><b>CRC5</b> $=x^5+x^2+1$ ב-Token (וב-SOF), <b>CRC16</b> $=x^{16}+x^{15}+x^2+1$ בנתונים.</li>
      <li>אישור: <code>ACK</code> התקבל תקין, <code>NAK</code> ההתקן לא מוכן, <code>STALL</code> נדרשת התערבות.</li>
    </ul>
    <p><b>איך מחשבים CRC:</b> מוסיפים לנתון אפסים כמספר דרגת הפולינום, ומחלקים בחיבור XOR בלי נשא. השארית היא ה-CRC. כאן מתרגלים את העיקרון על פולינום קטן. (ב-USB עצמו החישוב מתחיל מאוגר מלא באחדות, ושולחים את המשלים של השארית.)</p>
    <div class="lesson-ex"><b>דוגמה.</b> נתון <code>1101</code>, מחלק $x^3+x+1$ שהוא <code>1011</code>:
    <pre>1101000
1011
0110000
 1011
0011100
  1011
0001010
   1011
0000001   remainder 001</pre></div>` },
  questions: [
    { id: "C07-Q1",
      question: "ה-Host **קורא** נתון מההתקן והכל תקין. מהן שלוש החבילות, לפי הסדר?",
      options: [
        { id: "a", value: "OUT מה-Host, אחר כך DATA0 מה-Host, אחר כך ACK מההתקן" },
        { id: "b", value: "IN מה-Host, אחר כך DATA0 מההתקן, אחר כך ACK מה-Host" },
        { id: "c", value: "IN מה-Host, אחר כך DATA0 מההתקן, אחר כך ACK מההתקן" },
        { id: "d", value: "IN מההתקן, אחר כך DATA0 מההתקן, אחר כך ACK מה-Host" },
      ],
      correctId: "b",
      explanation: "ה-Token תמיד מה-Host, ובקריאה הוא `IN`. את הנתון שולח מי שמחזיק אותו, כאן ההתקן. את ה-ACK שולח מי שקיבל את הנתון, כאן ה-Host. רצף ה-`OUT` מתאים לכתיבה.",
      recap: "IN, ‏DATA0 מההתקן, ‏ACK מה-Host." },
    { id: "C07-Q2",
      step: { type: "order",
        prompt: "סדרו את השדות של חבילת **Token**.",
        lines: ["SYNC", "PID", "ADDR", "ENDP", "CRC5", "EOP"],
        explain: "כל חבילה מתחילה ב-SYNC ו-PID ומסתיימת ב-EOP. ב-Token יש באמצע כתובת התקן, מספר endpoint ו-CRC5." },
      recap: "Token: SYNC, PID, ADDR, ENDP, CRC5, EOP." },
    { id: "C07-Q3",
      question: "איזה מהבתים הבאים **אינו** יכול להיות PID תקין?",
      options: [
        { id: "a", value: "`2DH`" },
        { id: "b", value: "`96H`" },
        { id: "c", value: "`3CH`" },
        { id: "d", value: "`48H`" },
      ],
      correctId: "d",
      explanation: "ב-PID תקין ספרה אחת היא המשלים של השנייה, ולכן הסכום 15. ב-`48H` הסכום $4+8=12$. ב-`2DH` הסכום $2+13$, ב-`96H` הסכום $9+6$ וב-`3CH` הסכום $3+12$, ושלושתם 15.",
      recap: "PID תקין: סכום שתי ספרות ה-hex הוא 15." },
    { id: "C07-Q4",
      step: { type: "text", normalize: "complexity",
        prompt: "מהו ה-PID לפי טבלת הקורס (hex) של החבילה שבה ההתקן מאשר שקיבל את הנתון בשלמותו?",
        accept: ["2DH", "2D", "0x2D", "H2D"],
        explain: "זו חבילת Handshake מסוג ACK, וה-PID שלה `2DH`." },
      recap: "ACK = 2D." },
    { id: "C07-Q5",
      step: { type: "text", normalize: "complexity",
        prompt: "חשבו CRC לנתון `110101` עם המחלק `1011` (כלומר $x^3+x+1$). כתבו את 3 סיביות השארית.",
        accept: ["111"],
        explain: "מוסיפים שלושה אפסים, `110101000`, ומחלקים ב-XOR:\n```\n110101000\n1011\n011001000\n 1011\n001111000\n  1011\n000100000\n   1011\n000001100\n     1011\n000000111\n```\nהשארית `111`." },
      recap: "CRC = שארית חלוקת XOR של הנתון עם אפסים." },
    { id: "C07-Q6",
      question: "איזה זוג של סוג CRC וחבילה נכון?",
      options: [
        { id: "a", value: "CRC5 בחבילת Data, ‏CRC16 בחבילת Token" },
        { id: "b", value: "CRC16 בחבילת Data, ‏CRC5 בחבילת Token" },
        { id: "c", value: "CRC16 בחבילת Data, ‏CRC5 בחבילת Handshake" },
        { id: "d", value: "CRC15 בחבילת Data, בלי CRC ב-Token" },
      ],
      correctId: "b",
      explanation: "ה-Token קצר (כתובת ו-endpoint) ומוגן ב-CRC5. הנתון יכול להיות ארוך ומוגן ב-CRC16. ב-Handshake יש PID בלבד, ואין CRC15 בקורס.",
      recap: "Token: CRC5. ‏Data: CRC16. ‏Handshake: בלי." },
  ],
});
