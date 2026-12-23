/* Pipeline course, level 1 */
COURSE_LEVEL("pipeline", {
  id: "C01", order: 1, icon: "📖", title: "לקרוא תוכנית MIPS",
  goal: "אחרי השלב הזה אפשר לעקוב שורה אחרי שורה אחרי תוכנית MIPS קצרה ולדעת מה יש בכל אוגר ובזיכרון.",
  source: "ai-verified",
  lesson: { html: String.raw`
<p>במבחן נותנים תוכנית קצרה ב-MIPS. לפני ה-pipeline צריך פשוט להבין מה היא עושה. יש שני מקומות לשמור בהם מספרים: <b>אוגרים</b> (בתוך המעבד, שמותיהם מתחילים בסימן <code>&#36;</code>) ו<b>זיכרון</b> (מערכים ומשתנים). האוגר <code>&#36;zero</code> תמיד שווה 0.</p>
<p>תחת <code>.data</code> מגדירים זיכרון: <code>x: .word 7</code> הוא מספר בן 4 בתים שערכו 7, <code>vec: .word 5, 8, 2</code> הוא מערך, ו-<code>.space 12</code> שומר 12 בתים ריקים. תחת <code>.text</code> נמצאות ההוראות.</p>
<table>
<tr><th>הוראה</th><th>מה היא עושה</th></tr>
<tr><td><code>la &#36;t1, vec</code></td><td>שמה באוגר את <b>הכתובת</b> של <code>vec</code>, לא את התוכן</td></tr>
<tr><td><code>lw &#36;t0, 4(&#36;t1)</code></td><td>טוענת מהזיכרון לאוגר, מהכתובת <code>&#36;t1</code> ועוד 4</td></tr>
<tr><td><code>lw &#36;t0, x</code></td><td>טוענת ישר מהמשתנה ששמו <code>x</code>. כך גם <code>sw &#36;t0, x</code> שומרת אליו</td></tr>
<tr><td><code>sw &#36;t0, 0(&#36;t1)</code></td><td>שומרת מהאוגר <b>לזיכרון</b></td></tr>
<tr><td><code>add &#36;t2, &#36;t0, &#36;t1</code></td><td>התוצאה באוגר הראשון: <code>&#36;t2</code> מקבל <code>&#36;t0</code> ועוד <code>&#36;t1</code></td></tr>
<tr><td><code>sub &#36;t2, &#36;t0, &#36;t1</code></td><td>חיסור, באותו סדר</td></tr>
<tr><td><code>addi &#36;t2, &#36;t0, 3</code></td><td>חיבור עם מספר קבוע</td></tr>
</table>
<div class="lesson-rule">🔑 כל מספר <code>.word</code> תופס 4 בתים, ולכן האיבר ה-i במערך (מתחילים מ-0) נמצא במרחק <code>4*i</code> מתחילתו.</div>
<div class="lesson-ex"><b>דוגמה.</b> <code>vec: .word 10, 20</code>
<pre>la   &#36;t1, vec       # t1 = address of vec
lw   &#36;t0, 4(&#36;t1)    # t0 = 20
addi &#36;t0, &#36;t0, 1    # t0 = 21
sw   &#36;t0, 0(&#36;t1)    # vec becomes 21, 20</pre></div>
<div class="lesson-trap">⚠️ ב-<code>sw</code> הכיוון הפוך: האוגר שמשמאל הוא המקור והזיכרון הוא היעד.</div>` },
  questions: [
    { id: "C01-Q1",
      step: { type: "numeric",
        prompt: "נתון:\n```asm\n.data\n    x: .word 7\n    y: .word 0\n.text\n    lw   $t0, x\n    addi $t1, $t0, 3\n    add  $t2, $t1, $t0\n    sw   $t2, y\n```\nמה ערכו של `y` בסוף?",
        answer: 17, tol: 0,
        explain: "`\\$t0` מקבל 7. `\\$t1` הוא 7 ועוד 3, כלומר 10. `\\$t2` הוא 10 ועוד 7, כלומר 17, ו-`sw` שומרת אותו ב-`y`." },
      recap: "עוקבים שורה אחרי שורה ורושמים ליד כל אוגר את ערכו." },
    { id: "C01-Q2",
      question: "מה עושה `la \\$t1, vec`?",
      options: [
        { id: "a", value: "שמה ב-`\\$t1` את הכתובת של `vec`" },
        { id: "b", value: "שמה ב-`\\$t1` את האיבר הראשון של `vec`" },
        { id: "c", value: "שמה ב-`\\$t1` את מספר האיברים ב-`vec`" },
        { id: "d", value: "שומרת את `\\$t1` בזיכרון בתוך `vec`" },
      ],
      correctId: "a",
      explanation: "`la` היא load address: רק הכתובת. את האיבר עצמו מביאים אחר כך ב-`lw`. אין הוראה כזו שמחזירה את גודל המערך, ושמירה לזיכרון נעשית ב-`sw`.",
      recap: "`la` = כתובת, `lw` = תוכן." },
    { id: "C01-Q3",
      step: { type: "numeric",
        prompt: "נתון `vec: .word 5, 8, 2` והקוד:\n```asm\n    la  $t1, vec\n    lw  $t0, 4($t1)\n    lw  $t2, 8($t1)\n    sub $t3, $t0, $t2\n```\nמה ערכו של `\\$t3`?",
        answer: 6, tol: 0,
        explain: "היסט 4 הוא האיבר השני (8), היסט 8 הוא השלישי (2). `\\$t3` הוא 8 פחות 2, כלומר 6." },
      recap: "היסט 0, 4, 8 הם איברים 0, 1, 2." },
    { id: "C01-Q4",
      question: "המערך `vec` מתחיל בכתובת `0x1000`, וכל איבר הוא `.word`. באיזו כתובת מתחיל `vec[2]`?",
      options: [
        { id: "a", value: "`0x1002`" },
        { id: "b", value: "`0x1008`" },
        { id: "c", value: "`0x1003`" },
        { id: "d", value: "`0x100C`" },
      ],
      correctId: "b",
      explanation: "כל איבר 4 בתים, ולכן `vec[2]` במרחק 8 מההתחלה: `0x1008`. `0x1002` מתקבלת אם שוכחים לכפול ב-4, `0x1003` היא בית בודד ולא תחילת מילה, ו-`0x100C` היא כבר `vec[3]`.",
      recap: "כתובת האיבר: התחלה ועוד 4 כפול האינדקס." },
    { id: "C01-Q5",
      step: { type: "fillblank", code: true,
        prompt: "השלימו את התוכנית כך שהמספר בזיכרון בשם `x` יגדל ב-1.",
        lines: ["la   $t1, x", "lw   $t0, 0($t1)", "addi $t0, $t0, 1", "___"],
        blankIndex: 3,
        options: [
          { id: "a", value: "lw   $t0, 0($t1)" },
          { id: "b", value: "sw   $t1, 0($t0)" },
          { id: "c", value: "sw   $t0, 0($t1)" },
          { id: "d", value: "addi $t1, $t1, 1" },
        ],
        correctId: "c",
        explain: "צריך לשמור את הערך החדש (`\\$t0`) בכתובת (`\\$t1`): `sw \\$t0, 0(\\$t1)`. טעינה נוספת תדרוס את התוצאה, החלפת האוגרים תשמור כתובת במקום ערך, והגדלת `\\$t1` משנה את הכתובת ולא את הזיכרון." },
      recap: "אחרי שינוי באוגר חייבים `sw`, אחרת הזיכרון לא משתנה." },
  ],
});
