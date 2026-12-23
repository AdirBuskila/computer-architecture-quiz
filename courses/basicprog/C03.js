/* basicprog, level 3 - skips, branches, absolute value */
COURSE_LEVEL("basicprog", {
  id: "C03", order: 3, icon: "🔀", title: "דילוגים, קפיצות וערך מוחלט",
  goal: "אחרי השלב הזה אפשר לכתוב תנאי (if) בעזרת דילוג ו-BUN, ולחשב ערך מוחלט.",
  source: "ai-verified",
  lesson: { html: String.raw`
    <p>הוראת דילוג בודקת תנאי, ואם הוא מתקיים <b>מדלגת על הוראה אחת בלבד</b> (ה-<code>PC</code> גדל בעוד 1).</p>
    <table>
      <tr><th>הוראה</th><th>מדלגת כאשר</th></tr>
      <tr><td><code>SPA</code></td><td><code>AC</code> אינו שלילי (סיבית 15 היא 0, <b>כולל אפס</b>)</td></tr>
      <tr><td><code>SNA</code></td><td><code>AC</code> שלילי (סיבית 15 היא 1)</td></tr>
      <tr><td><code>SZA</code></td><td><code>AC = 0</code></td></tr>
      <tr><td><code>SZE</code></td><td><code>E = 0</code></td></tr>
    </table>
    <p><code>BUN x</code> קופץ לכתובת <code>x</code>. בשפת אסמבלי אפשר לתת לשורה שם (תווית) ולקפוץ אליו.</p>
    <div class="lesson-rule">🔑 <b>המתכון ל-if:</b> דילוג, אחריו <code>BUN</code> או <code>HLT</code>, ואחריו מה שעושים כשהתנאי מתקיים. כשהתנאי מתקיים מדלגים על הקפיצה ונכנסים לקטע.</div>
    <div class="lesson-ex"><b>ערך מוחלט של התא <code>300</code>:</b>
    <pre><code>      LDA 300
      SNA        / negative: skip the HLT
      HLT        / positive or zero: done
      CMA
      INC        / AC = -AC
      STA 300
      HLT</code></pre></div>
    <p><b>ערך מוחלט של הפרש:</b> קודם מחשבים את ההפרש (כמו בשלב הקודם), ואז אותו מבחן של סימן לפני השמירה.</p>
    <div class="lesson-trap">⚠️ למספר <code>8000</code> (כלומר $-32768$) אין ערך מוחלט ב-16 סיביות: <code>CMA</code> ו-<code>INC</code> מחזירות <code>8000</code>.</div>` },
  questions: [
    { id: "C03-Q1",
      question: "ב-`AC` נמצא `0000`. איזו הוראה מדלגת על ההוראה הבאה?",
      options: [
        { id: "a", value: "`SNA`" },
        { id: "b", value: "`SPA`" },
        { id: "c", value: "`CMA`" },
        { id: "d", value: "`INC`" },
      ],
      correctId: "b",
      explanation: "`SPA` בודקת שסיבית הסימן היא 0, ובאפס היא 0, ולכן מדלגים. `SNA` מדלגת רק כשהסיבית היא 1. `CMA` ו-`INC` אינן הוראות דילוג.",
      recap: "אפס נחשב ל-SPA כ\"חיובי\"." },
    { id: "C03-Q2",
      step: { type: "text", prompt: "ההוראה `SNA` נמצאת בכתובת `105`, וב-`AC` נמצא `FFF9`. מאיזו כתובת (בהקסה) תישלף ההוראה הבאה?",
        accept: ["107", "0107", "107h"],
        explain: "`FFF9` שלילי, ולכן `SNA` מדלגת: ההוראה ב-`106` לא מתבצעת והבאה היא מ-`107`." },
      recap: "דילוג = כתובת ההוראה ועוד 2." },
    { id: "C03-Q3",
      question: "מה לא תקין בתוכנית הבאה לחישוב ערך מוחלט?\n```\nLDA 300\nSPA\nCMA\nINC\nSTA 300\nHLT\n```",
      options: [
        { id: "a", value: "למספר שלילי היא לא הופכת את הסימן" },
        { id: "b", value: "למספר חיובי או אפס נוסף 1 לתוצאה" },
        { id: "c", value: "למספר חיובי היא הופכת את הסימן" },
        { id: "d", value: "היא לא תקלה: התוצאה תמיד נכונה" },
      ],
      correctId: "b",
      explanation: "הדילוג מדלג על הוראה אחת בלבד. כשהמספר לא שלילי `SPA` מדלגת על `CMA`, אבל `INC` עדיין מתבצעת, ונשמר המספר ועוד 1. למספר שלילי `CMA` ו-`INC` מתבצעות והתוצאה נכונה.",
      recap: "דילוג מדלג רק על שורה אחת, ולקטע ארוך צריך BUN." },
    { id: "C03-Q4",
      step: { type: "order", prompt: "סדרו תוכנית שמחליפה את התא `300` בערך המוחלט שלו. קודם בודקים את הסימן של המספר המקורי, ורק אם הוא שלילי מחשבים את הנגדי.", code: true,
        lines: ["LDA 300", "SNA", "HLT", "CMA", "INC", "STA 300", "HLT"],
        explain: "טוענים, בודקים סימן, עוצרים אם לא שלילי, אחרת מחשבים נגדי ושומרים." },
      recap: "LDA, SNA, HLT, CMA, INC, STA, HLT." },
    { id: "C03-Q5",
      step: { type: "fillblank", prompt: "התוכנית מחשבת את $|A-B|$ (`A` בתא `300`, `B` בתא `301`) לתא `302`. איזו הוראה חסרה?", code: true,
        lines: ["      LDA 301", "      CMA", "      INC", "      ADD 300", "      ___", "      BUN STORE", "      CMA", "      INC", "STORE, STA 302", "      HLT"],
        blankIndex: 4,
        options: [{ id: "a", value: "SPA" }, { id: "b", value: "SZE" }, { id: "c", value: "SNA" }, { id: "d", value: "SZA" }],
        correctId: "c",
        explain: "כשההפרש שלילי `SNA` מדלגת על `BUN` ומגיעים ל-`CMA`, `INC`. `SPA` עושה ההפך ומשאירה תוצאה שלילית. `SZA` בודקת רק אפס. `SZE` בודקת את הנשא ולא את הסימן, ונכשלת למשל כש-`B=0`." },
      recap: "רוצים להיכנס לקטע כשהמספר שלילי: SNA ואחריה BUN." },
  ],
});
