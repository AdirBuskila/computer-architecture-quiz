/* numbers, level 3 - little/big endian memory tables */
COURSE_LEVEL("numbers", {
  id: "C03", order: 3, icon: "🗄️", title: "Little Endian ו-Big Endian",
  goal: "אחרי השלב הזה אפשר למלא טבלת זיכרון ולקרוא ממנה מספר שלם.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>בזיכרון <b>byte addressable</b> לכל כתובת יש בית אחד (2 ספרות הקסה). מספר של 16 סיביות תופס 2 כתובות עוקבות, ומספר של 32 סיביות תופס 4.</p>
    <div class="lesson-rule">🔑 <b>Little Endian:</b> הבית <b>הנמוך</b> (הימני) בכתובת <b>הנמוכה</b>.<br><b>Big Endian:</b> הבית <b>הגבוה</b> (השמאלי) בכתובת הנמוכה.</div>
    <div class="lesson-ex"><b>דוגמה: <code>FF36</code> ואחריו <code>0A1B2C3D</code>, מכתובת <code>2000</code>.</b>
<pre>Address  2000 2001 2002 2003 2004 2005
Little     36   FF   3D   2C   1B   0A
Big        FF   36   0A   1B   2C   3D</pre>
    שימו לב: סדר <b>הבתים</b> מתהפך, אבל שתי הספרות בתוך בית לא מתהפכות, וכל משתנה מתהפך לבדו.</div>
    <p><b>קריאה:</b> לוקחים את הבתים מהכתובת שבשאלה (כמה שהטיפוס תופס). ב-Little Endian כותבים אותם <b>מהכתובת הגבוהה לנמוכה</b>, ואז מפרשים כמספר (עם משלים ל-2 אם צריך).</p>
    <div class="lesson-ex">בכתובות <code>3000, 3001</code> הבתים <code>36 FF</code>. ה-word הוא <code>FF36</code>, כלומר <code>-202</code>.</div>
    <div class="lesson-trap">⚠️ אם הנתון השני נשמר מיד אחרי הראשון, הכתובות ממשיכות ברצף: <code>2000, 2001, 2002...</code>. זו הנחה שכדאי לכתוב.</div>` },
  questions: [
    { id: "C03-Q1",
      question: "הערך `12345678h` (32 סיביות) נשמר ב-Little Endian מכתובת `100h`. מה נמצא בכתובות `100h` עד `103h`, לפי הסדר?",
      options: [
        { id: "a", value: "`12 34 56 78`" },
        { id: "b", value: "`87 65 43 21`" },
        { id: "c", value: "`78 56 34 12`" },
        { id: "d", value: "`56 78 12 34`" },
      ],
      correctId: "c",
      explanation: "הבית הנמוך `78` בכתובת `100h`, וכן הלאה עד `12` בכתובת `103h`. `12 34 56 78` הוא Big Endian. `87 65 43 21` הופך גם את הספרות בתוך הבית, וזה לא קורה. `56 78 12 34` מחליף רק בין שני חצאי המילה.",
      recap: "Little Endian: הופכים סדר בתים, לא ספרות." },
    { id: "C03-Q2",
      step: { type: "order", prompt: "`C4FD4000h` נשמר ב-Little Endian. סדרו את הבתים מהכתובת הנמוכה (למעלה) לגבוהה (למטה).",
        lines: ["`00`", "`40`", "`FD`", "`C4`"],
        explain: "הבתים מהנמוך לגבוה: `00, 40, FD, C4`." },
      recap: "הבית הימני ראשון בזיכרון." },
    { id: "C03-Q3",
      question: "`int x = -203;` כאשר `int` הוא word של 16 סיביות, והוא נשמר מכתובת `500h`. מה יופיע בכתובות `500h, 501h` ב-Little Endian?",
      options: [
        { id: "a", value: "`35 FF`" },
        { id: "b", value: "`FF 35`" },
        { id: "c", value: "`CB 00`" },
        { id: "d", value: "`34 FF`" },
      ],
      correctId: "a",
      explanation: "`203 = 00CB`, היפוך ועוד 1: `FF35`. ב-Little Endian: `35` ואז `FF`. `FF 35` הוא Big Endian. `CB 00` הוא `+203` (שכחו את המינוס). `34 FF` הוא היפוך בלי להוסיף 1.",
      recap: "קודם משלים ל-2, ורק אז סדר בתים." },
    { id: "C03-Q4",
      step: { type: "numeric", prompt: "Little Endian. בכתובות `200h, 201h` הבתים `0A 00`. מה ערך ה-signed word (16 סיביות)?", answer: 10, tol: 0,
        explain: "ה-word הוא `000A`, כלומר `+10`. קריאה בסדר ההפוך הייתה נותנת `0A00 = 2560`." },
      recap: "הכתובת הגבוהה נכתבת משמאל." },
    { id: "C03-Q5",
      step: { type: "numeric", prompt: "Little Endian. בכתובות `300h, 301h` הבתים `F6 FF`. מה ערך ה-signed word (16 סיביות)?", answer: -10, tol: 0,
        explain: "ה-word הוא `FFF6`. שלילי: היפוך `0009`, ועוד 1: `000A = 10`. לכן `-10`." },
      recap: "קודם מסדרים בתים, אחר כך בודקים סימן." },
    { id: "C03-Q6",
      step: { type: "text", prompt: "הפעם **Big Endian**. בכתובות `400h, 401h` הבתים `00 20`. מה ה-word בהקסה?", accept: ["0020", "0020h", "20", "20h", "0x0020", "0x20"], normalize: "lower",
        explain: "ב-Big Endian הכתובת הנמוכה היא הבית הגבוה, ולכן `0020h`. ב-Little Endian אותם בתים היו `2000h`." },
      recap: "Big Endian: קוראים לפי סדר הכתובות." },
  ],
});
