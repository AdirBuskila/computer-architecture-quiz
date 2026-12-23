/* serial course, level 1 - the RS232 frame and the parity bit */
COURSE_LEVEL("serial", {
  id: "C01", order: 1, icon: "📨", title: "מסגרת RS232 ו-Parity",
  goal: "אחרי השלב הזה אפשר לכתוב את סדרת הסיביות של תו אחד ב-RS232.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>בתקשורת <b>טורית</b> שולחים סיבית אחרי סיבית על קו אחד. יש שני סוגים:</p>
    <ul>
      <li><b>סינכרונית</b>: יש קו שעון שמסנכרן את הצדדים. כך עובדים I²C ו-SPI.</li>
      <li><b>אסינכרונית</b>: אין קו שעון. כך עובדים RS232 ו-USB.</li>
    </ul>
    <h3>המסגרת של RS232</h3>
    <p>כשלא שולחים כלום הקו ב-<code>1</code>. כל נתון נשלח במסגרת, משמאל לימין בסדר הזמן:</p>
    <table>
      <tr><th>Start</th><th>Data</th><th>Parity</th><th>Stop</th></tr>
      <tr><td>תמיד <code>0</code></td><td>7 או 8 סיביות, <b>LSB ראשון</b></td><td>סיבית אחת, או בלי</td><td>תמיד <code>1</code>, אחת או שתיים</td></tr>
    </table>
    <p><b>Parity</b> היא סיבית ביקורת. סופרים את ה-<code>1</code> בנתון, ובוחרים את הסיבית כך שהמספר הכולל (נתון + parity) יהיה:</p>
    <ul>
      <li>זוגי (Even parity).</li>
      <li>אי-זוגי (Odd parity).</li>
    </ul>
    <div class="lesson-rule">🔑 <b>המתכון:</b> כותבים את הבית בבינארי, <b>הופכים את הסדר</b>, מוסיפים <code>0</code> בהתחלה, אחרי הנתון את ה-parity, ובסוף <code>1</code> לכל סיבית stop.</div>
    <div class="lesson-ex"><b>דוגמה.</b> התו <code>A</code> הוא <code>41H</code>, עם parity זוגי וסיבית stop אחת.
    בבינארי <code>01000001</code>, ומה-LSB: <code>10000010</code>. יש שתי אחדות, ולכן ה-parity הוא <code>0</code>.
    <pre>start  data      parity  stop
0      10000010  0       1</pre></div>
    <div class="lesson-trap">⚠️ הטעות הנפוצה ביותר: לכתוב את הנתון כמו שהוא, מה-MSB. ב-RS232 שולחים קודם את הסיבית הימנית.</div>` },
  questions: [
    { id: "C01-Q1",
      question: "איזה זוג מכיל רק פרוטוקולים אסינכרוניים (בלי קו שעון)?",
      options: [
        { id: "a", value: "RS232 ו-USB" },
        { id: "b", value: "I²C ו-SPI" },
        { id: "c", value: "RS232 ו-I²C" },
        { id: "d", value: "USB ו-SPI" },
      ],
      correctId: "a",
      explanation: "ב-RS232 וב-USB אין קו שעון, והמקלט מסתנכרן לפי האות עצמו. ל-I²C יש קו SCL ול-SPI יש קו SCLK, ולכן שניהם סינכרוניים, וכל זוג שמכיל אחד מהם שגוי.",
      recap: "RS232 ו-USB אסינכרוניים, I²C ו-SPI סינכרוניים." },
    { id: "C01-Q2",
      step: { type: "text", normalize: "complexity",
        prompt: "באיזה סדר יוצאות 8 סיביות הנתון של הבית `53H` ב-RS232? כתבו 8 סיביות, השמאלית היא הראשונה על הקו.",
        accept: ["11001010", "1100 1010"],
        explain: "`53H` בבינארי הוא `01010011`. שולחים מה-LSB, כלומר קוראים מימין לשמאל: `11001010`." },
      recap: "ב-RS232 הנתון יוצא LSB ראשון." },
    { id: "C01-Q3",
      step: { type: "numeric",
        prompt: "מהי סיבית ה-parity (0 או 1) של הבית `53H` כאשר ה-parity אי-זוגי (Odd)?",
        answer: 1, tol: 0,
        explain: "בבית `01010011` יש ארבע אחדות. ב-Odd parity המספר הכולל צריך להיות אי-זוגי, ולכן מוסיפים `1` ומקבלים חמש." },
      recap: "Odd: סך האחדות כולל ה-parity אי-זוגי." },
    { id: "C01-Q4",
      question: "שולחים את הבית `35H` ב-RS232 עם parity זוגי וסיבית stop אחת. מהי המסגרת (start, data, parity, stop)?",
      options: [
        { id: "a", value: "`0 00110101 0 1`" },
        { id: "b", value: "`0 10101100 1 1`" },
        { id: "c", value: "`0 10101100 0 1`" },
        { id: "d", value: "`1 10101100 0 0`" },
      ],
      correctId: "c",
      explanation: "`35H` = `00110101`, ומה-LSB: `10101100`. יש ארבע אחדות ולכן ה-parity הזוגי הוא `0`. המסגרת עם `00110101` שלחה מה-MSB. המסגרת עם parity `1` חישבה Odd. המסגרת שמתחילה ב-`1` הפכה בין start ל-stop.",
      recap: "start=0, נתון LSB ראשון, parity, stop=1." },
    { id: "C01-Q5",
      step: { type: "text", normalize: "complexity",
        prompt: "כתבו את כל המסגרת של התו `K` (`4BH`) ב-RS232: 8 סיביות נתון, parity אי-זוגי, **שתי** סיביות stop. אפשר עם רווחים בין השדות או בלי.",
        accept: ["011010010111", "0 11010010 1 11"],
        explain: "```\nstart  data      parity  stop\n0      11010010  1       11\n```\n`4BH` = `01001011`, ומה-LSB `11010010`. בנתון ארבע אחדות, ולכן ה-parity האי-זוגי הוא `1`." },
      recap: "שתי סיביות stop הן `11`." },
  ],
});
