window.COURSES = {
 "basicprog": {
  "levels": [
   {
    "id": "C01",
    "order": 1,
    "icon": "🧩",
    "title": "האוגרים ופורמט ההוראה",
    "goal": "אחרי השלב הזה אפשר לקרוא קוד מכונה בן 4 ספרות הקס ולדעת איזו הוראה זו ולאיזו כתובת היא פונה.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>המחשב הבסיסי עובד עם מילים של <b>16 סיביות</b>, כלומר 4 ספרות הקסה. כתובת היא באורך <b>12 סיביות</b>, כלומר 3 ספרות הקסה (מ-<code>000</code> עד <code>FFF</code>).</p>\n    <h3>האוגרים שצריך להכיר</h3>\n    <ul>\n      <li><code>AC</code> (16 סיביות): הצובר. כל החישובים נעשים בו.</li>\n      <li><code>E</code> (סיבית אחת): מקבלת את הנשא (carry) ומשתתפת בהזזות.</li>\n      <li><code>PC</code> (12): הכתובת של ההוראה <b>הבאה</b>.</li>\n      <li><code>AR</code> (12): הכתובת שאליה פונים עכשיו בזיכרון.</li>\n      <li><code>IR</code> (16): ההוראה שנשלפה. <code>DR</code> (16): נתון שנקרא מהזיכרון.</li>\n    </ul>\n    <h3>פורמט הוראה</h3>\n    <div class=\"lesson-formula\"><code>I</code> (סיבית 15) | <code>opcode</code> (סיביות 14-12) | <code>address</code> (סיביות 11-0)</div>\n    <table>\n      <tr><th>הוראה</th><th>ספרה ראשונה, ישיר</th><th>ספרה ראשונה, עקיף</th></tr>\n      <tr><td><code>AND</code></td><td><code>0</code></td><td><code>8</code></td></tr>\n      <tr><td><code>ADD</code></td><td><code>1</code></td><td><code>9</code></td></tr>\n      <tr><td><code>LDA</code></td><td><code>2</code></td><td><code>A</code></td></tr>\n      <tr><td><code>STA</code></td><td><code>3</code></td><td><code>B</code></td></tr>\n      <tr><td><code>BUN</code></td><td><code>4</code></td><td><code>C</code></td></tr>\n      <tr><td><code>BSA</code></td><td><code>5</code></td><td><code>D</code></td></tr>\n      <tr><td><code>ISZ</code></td><td><code>6</code></td><td><code>E</code></td></tr>\n    </table>\n    <p>ספרה ראשונה <code>7</code> היא הוראת אוגר (למשל <code>7020</code> היא <code>INC</code>), וספרה ראשונה <code>F</code> היא הוראת קלט/פלט.</p>\n    <p><b>מיעון ישיר:</b> שלוש הספרות האחרונות הן הכתובת של הנתון. <b>מיעון עקיף</b> (כותבים <code>I</code> אחרי הכתובת): בכתובת הזו כתובה <b>הכתובת של הנתון</b>, ולוקחים ממנה את 12 הסיביות הנמוכות.</p>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> <code>922A</code>: הספרה <code>9</code> היא <code>ADD</code> עקיף, הכתובת <code>22A</code>. אם בתא <code>22A</code> כתוב <code>722B</code>, הנתון שמחברים נמצא בתא <code>22B</code>.</div>\n    <p>בתוכנית, השורה <code>ORG 100</code> אינה הוראה למעבד: היא רק אומרת שהשורות הבאות נמצאות בזיכרון מכתובת <code>100</code> והלאה. מה שאחרי <code>/</code> הוא הערה.</p>\n    <div class=\"lesson-trap\">⚠️ כל כתובות ההוראות והתאים כאן הן בהקסה.</div>"
    },
    "questions": [
     {
      "id": "C01-Q1",
      "step": {
       "type": "numeric",
       "prompt": "כמה סיביות יש באוגר `PC`?",
       "answer": 12,
       "tol": 0,
       "explain": "`PC` מחזיק כתובת, וכתובת במחשב הבסיסי היא 12 סיביות (4096 תאים). 16 סיביות הוא הגודל של מילה, כמו ב-`AC`.",
       "promptHtml": "כמה סיביות יש באוגר <code class=\"tok\" dir=\"ltr\">PC</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">PC</code> מחזיק כתובת, וכתובת במחשב הבסיסי היא 12 סיביות (4096 תאים). 16 סיביות הוא הגודל של מילה, כמו ב-<code class=\"tok\" dir=\"ltr\">AC</code>."
      },
      "recap": "כתובת = 12 סיביות, מילה = 16 סיביות.",
      "recapHtml": "כתובת = 12 סיביות, מילה = 16 סיביות."
     },
     {
      "id": "C01-Q2",
      "question": "ב-`IR` נמצא `A345`. מהי ההוראה?",
      "options": [
       {
        "id": "a",
        "value": "`LDA 345` במיעון ישיר",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 345</code> במיעון ישיר"
       },
       {
        "id": "b",
        "value": "`LDA 345` במיעון עקיף",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 345</code> במיעון עקיף"
       },
       {
        "id": "c",
        "value": "`ADD 345` במיעון עקיף",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">ADD 345</code> במיעון עקיף"
       },
       {
        "id": "d",
        "value": "`STA 345` במיעון ישיר",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">STA 345</code> במיעון ישיר"
       }
      ],
      "correctId": "b",
      "explanation": "`A` בבינארי הוא `1010`: הסיבית העליונה `I=1` ושלוש הסיביות הבאות `010` הן `LDA`. לכן `LDA 345 I`. `LDA` ישיר היה `2345`, `ADD` עקיף `9345`, ו-`STA` ישיר `3345`.",
      "recap": "ספרה ראשונה 8 ומעלה (חוץ מ-F) היא מיעון עקיף: מורידים 8 ומקבלים את ה-opcode.",
      "questionHtml": "ב-<code class=\"tok\" dir=\"ltr\">IR</code> נמצא <code class=\"tok\" dir=\"ltr\">A345</code>. מהי ההוראה?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">A</code> בבינארי הוא <code class=\"tok\" dir=\"ltr\">1010</code>: הסיבית העליונה <code class=\"tok\" dir=\"ltr\">I=1</code> ושלוש הסיביות הבאות <code class=\"tok\" dir=\"ltr\">010</code> הן <code class=\"tok\" dir=\"ltr\">LDA</code>. לכן <code class=\"tok\" dir=\"ltr\">LDA 345 I</code>. <code class=\"tok\" dir=\"ltr\">LDA</code> ישיר היה <code class=\"tok\" dir=\"ltr\">2345</code>, <code class=\"tok\" dir=\"ltr\">ADD</code> עקיף <code class=\"tok\" dir=\"ltr\">9345</code>, ו-<code class=\"tok\" dir=\"ltr\">STA</code> ישיר <code class=\"tok\" dir=\"ltr\">3345</code>.",
      "recapHtml": "ספרה ראשונה 8 ומעלה (חוץ מ-F) היא מיעון עקיף: מורידים 8 ומקבלים את ה-opcode."
     },
     {
      "id": "C01-Q3",
      "step": {
       "type": "text",
       "prompt": "כתבו ב-4 ספרות הקסה את קוד המכונה של `ADD 22A I`.",
       "accept": [
        "922A",
        "922Ah",
        "0x922A"
       ],
       "explain": "`ADD` הוא opcode 1, מיעון עקיף מוסיף 8, ולכן הספרה הראשונה `9`, ואחריה הכתובת `22A`.",
       "promptHtml": "כתבו ב-4 ספרות הקסה את קוד המכונה של <code class=\"tok\" dir=\"ltr\">ADD 22A I</code>.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">ADD</code> הוא opcode 1, מיעון עקיף מוסיף 8, ולכן הספרה הראשונה <code class=\"tok\" dir=\"ltr\">9</code>, ואחריה הכתובת <code class=\"tok\" dir=\"ltr\">22A</code>."
      },
      "recap": "קוד = ספרת הפעולה (ועוד 8 אם עקיף) ואחריה 3 ספרות כתובת.",
      "recapHtml": "קוד = ספרת הפעולה (ועוד 8 אם עקיף) ואחריה 3 ספרות כתובת."
     },
     {
      "id": "C01-Q4",
      "question": "מבצעים `ADD 22A I`, ובזיכרון `M[22A] = 722B`, `M[22B] = 7000`. מאיזו כתובת נקרא הנתון שמחברים ל-`AC`?",
      "options": [
       {
        "id": "a",
        "value": "`22A`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">22A</code>"
       },
       {
        "id": "b",
        "value": "`72B`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">72B</code>"
       },
       {
        "id": "c",
        "value": "`22B`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">22B</code>"
       },
       {
        "id": "d",
        "value": "`000`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">000</code>"
       }
      ],
      "correctId": "c",
      "explanation": "בעקיף קוראים את `M[22A]=722B` ולוקחים את 12 הסיביות הנמוכות: `22B`. התשובה `22A` היא מיעון ישיר. `72B` לוקחת את הספרות הלא נכונות. `7000` הוא הנתון עצמו ולא כתובת, ולכן גם לא פונים ל-`000`.",
      "recap": "בעקיף: התא שבהוראה מכיל כתובת, ו-12 הסיביות הנמוכות שלה הן הכתובת האמיתית.",
      "questionHtml": "מבצעים <code class=\"tok\" dir=\"ltr\">ADD 22A I</code>, ובזיכרון <code class=\"tok\" dir=\"ltr\">M[22A] = 722B</code>, <code class=\"tok\" dir=\"ltr\">M[22B] = 7000</code>. מאיזו כתובת נקרא הנתון שמחברים ל-<code class=\"tok\" dir=\"ltr\">AC</code>?",
      "explanationHtml": "בעקיף קוראים את <code class=\"tok\" dir=\"ltr\">M[22A]=722B</code> ולוקחים את 12 הסיביות הנמוכות: <code class=\"tok\" dir=\"ltr\">22B</code>. התשובה <code class=\"tok\" dir=\"ltr\">22A</code> היא מיעון ישיר. <code class=\"tok\" dir=\"ltr\">72B</code> לוקחת את הספרות הלא נכונות. <code class=\"tok\" dir=\"ltr\">7000</code> הוא הנתון עצמו ולא כתובת, ולכן גם לא פונים ל-<code class=\"tok\" dir=\"ltr\">000</code>.",
      "recapHtml": "בעקיף: התא שבהוראה מכיל כתובת, ו-12 הסיביות הנמוכות שלה הן הכתובת האמיתית."
     },
     {
      "id": "C01-Q5",
      "step": {
       "type": "fillblank",
       "prompt": "השלימו את קוד המכונה של `STA 303` (מיעון ישיר).",
       "lines": [
        "ORG 100",
        "___    / STA 303"
       ],
       "blankIndex": 1,
       "code": true,
       "options": [
        {
         "id": "a",
         "value": "2303",
         "type": "text",
         "html": "2303"
        },
        {
         "id": "b",
         "value": "3303",
         "type": "text",
         "html": "3303"
        },
        {
         "id": "c",
         "value": "B303",
         "type": "text",
         "html": "B303"
        },
        {
         "id": "d",
         "value": "4303",
         "type": "text",
         "html": "4303"
        }
       ],
       "correctId": "b",
       "explain": "`STA` הוא opcode 3 ובמיעון ישיר `I=0`, ולכן `3303`. `2303` היא `LDA`, `B303` היא `STA` עקיף, ו-`4303` היא `BUN`.",
       "promptHtml": "השלימו את קוד המכונה של <code class=\"tok\" dir=\"ltr\">STA 303</code> (מיעון ישיר).",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">STA</code> הוא opcode 3 ובמיעון ישיר <code class=\"tok\" dir=\"ltr\">I=0</code>, ולכן <code class=\"tok\" dir=\"ltr\">3303</code>. <code class=\"tok\" dir=\"ltr\">2303</code> היא <code class=\"tok\" dir=\"ltr\">LDA</code>, <code class=\"tok\" dir=\"ltr\">B303</code> היא <code class=\"tok\" dir=\"ltr\">STA</code> עקיף, ו-<code class=\"tok\" dir=\"ltr\">4303</code> היא <code class=\"tok\" dir=\"ltr\">BUN</code>.",
       "linesHtml": [
        "ORG 100",
        "___    / STA 303"
       ]
      },
      "recap": "STA = 3, LDA = 2, BUN = 4.",
      "recapHtml": "STA = 3, LDA = 2, BUN = 4."
     }
    ]
   },
   {
    "id": "C02",
    "order": 2,
    "icon": "➕",
    "title": "LDA, ADD, STA וחיסור",
    "goal": "אחרי השלב הזה אפשר לכתוב תוכנית שמחברת או מחסרת שני תאים ושומרת את התוצאה.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <ul>\n      <li><code>LDA x</code>: מעתיק את התא ל-<code>AC</code>.</li>\n      <li><code>ADD x</code>: <code>AC ← AC + M[x]</code>, והנשא נכנס ל-<code>E</code>.</li>\n      <li><code>STA x</code>: מעתיק את <code>AC</code> לתא. <code>AC</code> לא משתנה.</li>\n      <li><code>CLA</code> מאפס את <code>AC</code>, <code>CLE</code> מאפס את <code>E</code>, <code>CMA</code> הופך כל סיבית ב-<code>AC</code>, <code>CME</code> הופך את <code>E</code>, <code>INC</code> מוסיף 1 ל-<code>AC</code>, <code>HLT</code> עוצר.</li>\n    </ul>\n    <h3>מספרים שליליים</h3>\n    <p>משתמשים במשלים ל-2: <b>הופכים את כל הסיביות ומוסיפים 1</b>. לדוגמה, <code>7</code> הוא <code>0007</code>, ולכן <code>-7</code> הוא <code>FFF8 + 1 = FFF9</code>. מספר שספרת ההקסה הראשונה שלו היא <code>8</code> עד <code>F</code> הוא שלילי.</p>\n    <div class=\"lesson-rule\">🔑 <b>אין הוראת חיסור.</b> כדי לחשב <code>A - B</code>: טוענים את <code>B</code>, עושים <code>CMA</code> ואז <code>INC</code> (קיבלנו <code>-B</code>), ומוסיפים את <code>A</code>.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> <code>A</code> בתא <code>200</code>, <code>B</code> בתא <code>201</code>, התוצאה לתא <code>202</code>:\n    <pre><code>LDA 201   / AC = B\nCMA\nINC       / AC = -B\nADD 200   / AC = A - B\nSTA 202\nHLT</code></pre></div>\n    <div class=\"lesson-trap\">⚠️ <code>ADD</code> משנה את <code>E</code>. <code>INC</code> ו-<code>CMA</code> לא משנות את <code>E</code>. וגם: <code>INC</code> לפני <code>CMA</code> לא נותן את הנגדי.</div>"
    },
    "questions": [
     {
      "id": "C02-Q1",
      "step": {
       "type": "text",
       "prompt": "`M[200] = 0005`, `M[201] = FFFE`. מה יהיה ב-`AC` (בהקסה) אחרי `LDA 200` ואז `ADD 201`?",
       "accept": [
        "0003",
        "3",
        "0003h",
        "0x0003"
       ],
       "explain": "`FFFE` הוא `-2`, ולכן $5+(-2)=3$, כלומר `0003`. יוצא גם נשא ל-`E`.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">M[200] = 0005</code>, <code class=\"tok\" dir=\"ltr\">M[201] = FFFE</code>. מה יהיה ב-<code class=\"tok\" dir=\"ltr\">AC</code> (בהקסה) אחרי <code class=\"tok\" dir=\"ltr\">LDA 200</code> ואז <code class=\"tok\" dir=\"ltr\">ADD 201</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">FFFE</code> הוא <code class=\"tok\" dir=\"ltr\">-2</code>, ולכן <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">5+(-2)=3</annotation></semantics></math></span>, כלומר <code class=\"tok\" dir=\"ltr\">0003</code>. יוצא גם נשא ל-<code class=\"tok\" dir=\"ltr\">E</code>."
      },
      "recap": "ADD עובד גם עם שליליים, כי הם במשלים ל-2.",
      "recapHtml": "ADD עובד גם עם שליליים, כי הם במשלים ל-2."
     },
     {
      "id": "C02-Q2",
      "step": {
       "type": "numeric",
       "prompt": "באותו חיבור (`0005` ועוד `FFFE`), מה יהיה ב-`E`?",
       "answer": 1,
       "tol": 0,
       "explain": "$0005+FFFE=10003$ בהקסה. זה יוצא מ-16 סיביות, ולכן הנשא `1` נכנס ל-`E` וב-`AC` נשאר `0003`.",
       "promptHtml": "באותו חיבור (<code class=\"tok\" dir=\"ltr\">0005</code> ועוד <code class=\"tok\" dir=\"ltr\">FFFE</code>), מה יהיה ב-<code class=\"tok\" dir=\"ltr\">E</code>?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0005</mn><mo>+</mo><mi>F</mi><mi>F</mi><mi>F</mi><mi>E</mi><mo>=</mo><mn>10003</mn></mrow><annotation encoding=\"application/x-tex\">0005+FFFE=10003</annotation></semantics></math></span> בהקסה. זה יוצא מ-16 סיביות, ולכן הנשא <code class=\"tok\" dir=\"ltr\">1</code> נכנס ל-<code class=\"tok\" dir=\"ltr\">E</code> וב-<code class=\"tok\" dir=\"ltr\">AC</code> נשאר <code class=\"tok\" dir=\"ltr\">0003</code>."
      },
      "recap": "ADD: הנשא מסיבית 15 נכנס ל-E.",
      "recapHtml": "ADD: הנשא מסיבית 15 נכנס ל-E."
     },
     {
      "id": "C02-Q3",
      "step": {
       "type": "text",
       "prompt": "כתבו את `-5` ב-4 ספרות הקסה (16 סיביות, משלים ל-2).",
       "accept": [
        "FFFB",
        "FFFBh",
        "0xFFFB"
       ],
       "explain": "`0005` הפוך הוא `FFFA`, ועוד 1 נותן `FFFB`. `FFFA` הוא תוצאה של `CMA` בלבד (זה `-6`), ו-`8005` אינו ייצוג במשלים ל-2.",
       "promptHtml": "כתבו את <code class=\"tok\" dir=\"ltr\">-5</code> ב-4 ספרות הקסה (16 סיביות, משלים ל-2).",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">0005</code> הפוך הוא <code class=\"tok\" dir=\"ltr\">FFFA</code>, ועוד 1 נותן <code class=\"tok\" dir=\"ltr\">FFFB</code>. <code class=\"tok\" dir=\"ltr\">FFFA</code> הוא תוצאה של <code class=\"tok\" dir=\"ltr\">CMA</code> בלבד (זה <code class=\"tok\" dir=\"ltr\">-6</code>), ו-<code class=\"tok\" dir=\"ltr\">8005</code> אינו ייצוג במשלים ל-2."
      },
      "recap": "נגדי = היפוך סיביות ועוד 1.",
      "recapHtml": "נגדי = היפוך סיביות ועוד 1."
     },
     {
      "id": "C02-Q4",
      "step": {
       "type": "order",
       "prompt": "סדרו תוכנית שמחשבת `M[202] = M[200] - M[201]`, כך שקודם מתקבל ב-`AC` הנגדי של `M[201]`, ורק אחר כך מוסיפים את `M[200]`.",
       "code": true,
       "lines": [
        "LDA 201",
        "CMA",
        "INC",
        "ADD 200",
        "STA 202",
        "HLT"
       ],
       "explain": "קודם טוענים את המחסר `B`, הופכים אותו לנגדי (`CMA` ואז `INC`), מוסיפים את `A` ושומרים. חשבונית אפשר לעשות את ה-`INC` גם אחרי ה-`ADD`, אבל אז ב-`AC` לא מתקבל קודם הנגדי, כפי שביקשו כאן.",
       "promptHtml": "סדרו תוכנית שמחשבת <code class=\"tok\" dir=\"ltr\">M[202] = M[200] - M[201]</code>, כך שקודם מתקבל ב-<code class=\"tok\" dir=\"ltr\">AC</code> הנגדי של <code class=\"tok\" dir=\"ltr\">M[201]</code>, ורק אחר כך מוסיפים את <code class=\"tok\" dir=\"ltr\">M[200]</code>.",
       "explainHtml": "קודם טוענים את המחסר <code class=\"tok\" dir=\"ltr\">B</code>, הופכים אותו לנגדי (<code class=\"tok\" dir=\"ltr\">CMA</code> ואז <code class=\"tok\" dir=\"ltr\">INC</code>), מוסיפים את <code class=\"tok\" dir=\"ltr\">A</code> ושומרים. חשבונית אפשר לעשות את ה-<code class=\"tok\" dir=\"ltr\">INC</code> גם אחרי ה-<code class=\"tok\" dir=\"ltr\">ADD</code>, אבל אז ב-<code class=\"tok\" dir=\"ltr\">AC</code> לא מתקבל קודם הנגדי, כפי שביקשו כאן.",
       "linesHtml": [
        "LDA 201",
        "CMA",
        "INC",
        "ADD 200",
        "STA 202",
        "HLT"
       ]
      },
      "recap": "A-B: טוענים B, CMA, INC, ADD A, STA.",
      "recapHtml": "A-B: טוענים B, CMA, INC, ADD A, STA."
     },
     {
      "id": "C02-Q5",
      "question": "מה נשמר בתא `202` אחרי התוכנית הבאה, כאשר `A = M[200]` ו-`B = M[201]`?\n```\nLDA 200\nCMA\nADD 201\nSTA 202\nHLT\n```",
      "options": [
       {
        "id": "a",
        "value": "$B-A$",
        "type": "text",
        "html": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi><mo>−</mo><mi>A</mi></mrow><annotation encoding=\"application/x-tex\">B-A</annotation></semantics></math></span>"
       },
       {
        "id": "b",
        "value": "$A-B$",
        "type": "text",
        "html": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>−</mo><mi>B</mi></mrow><annotation encoding=\"application/x-tex\">A-B</annotation></semantics></math></span>"
       },
       {
        "id": "c",
        "value": "$B-A-1$",
        "type": "text",
        "html": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi><mo>−</mo><mi>A</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">B-A-1</annotation></semantics></math></span>"
       },
       {
        "id": "d",
        "value": "$A+B$",
        "type": "text",
        "html": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow><annotation encoding=\"application/x-tex\">A+B</annotation></semantics></math></span>"
       }
      ],
      "correctId": "c",
      "explanation": "`CMA` לבדו נותן $-A-1$, כי חסר `INC`. אחרי `ADD 201` מתקבל $B-A-1$. התשובה $B-A$ שוכחת את ה-1 החסר, $A-B$ הופכת את הסדר, ו-$A+B$ מתעלמת מ-`CMA`.",
      "recap": "CMA בלי INC נותן את הנגדי פחות 1.",
      "questionHtml": "מה נשמר בתא <code class=\"tok\" dir=\"ltr\">202</code> אחרי התוכנית הבאה, כאשר <code class=\"tok\" dir=\"ltr\">A = M[200]</code> ו-<code class=\"tok\" dir=\"ltr\">B = M[201]</code>?<pre class=\"code-block\" dir=\"ltr\"><code>LDA 200\nCMA\nADD 201\nSTA 202\nHLT</code></pre>",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">CMA</code> לבדו נותן <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>A</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">-A-1</annotation></semantics></math></span>, כי חסר <code class=\"tok\" dir=\"ltr\">INC</code>. אחרי <code class=\"tok\" dir=\"ltr\">ADD 201</code> מתקבל <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi><mo>−</mo><mi>A</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">B-A-1</annotation></semantics></math></span>. התשובה <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi><mo>−</mo><mi>A</mi></mrow><annotation encoding=\"application/x-tex\">B-A</annotation></semantics></math></span> שוכחת את ה-1 החסר, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>−</mo><mi>B</mi></mrow><annotation encoding=\"application/x-tex\">A-B</annotation></semantics></math></span> הופכת את הסדר, ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow><annotation encoding=\"application/x-tex\">A+B</annotation></semantics></math></span> מתעלמת מ-<code class=\"tok\" dir=\"ltr\">CMA</code>.",
      "recapHtml": "CMA בלי INC נותן את הנגדי פחות 1."
     },
     {
      "id": "C02-Q6",
      "step": {
       "type": "numeric",
       "prompt": "`M[200] = 3`, `M[201] = 10` (עשרוני). מריצים: `LDA 201`, `CMA`, `INC`, `ADD 200`, `STA 202`. איזה מספר עשרוני מסומן נמצא בתא `202`?",
       "answer": -7,
       "tol": 0,
       "explain": "התוכנית מחשבת `M[200] - M[201]`, כלומר $3-10=-7$, והתא מכיל `FFF9`.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">M[200] = 3</code>, <code class=\"tok\" dir=\"ltr\">M[201] = 10</code> (עשרוני). מריצים: <code class=\"tok\" dir=\"ltr\">LDA 201</code>, <code class=\"tok\" dir=\"ltr\">CMA</code>, <code class=\"tok\" dir=\"ltr\">INC</code>, <code class=\"tok\" dir=\"ltr\">ADD 200</code>, <code class=\"tok\" dir=\"ltr\">STA 202</code>. איזה מספר עשרוני מסומן נמצא בתא <code class=\"tok\" dir=\"ltr\">202</code>?",
       "explainHtml": "התוכנית מחשבת <code class=\"tok\" dir=\"ltr\">M[200] - M[201]</code>, כלומר <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mo>−</mo><mn>10</mn><mo>=</mo><mo>−</mo><mn>7</mn></mrow><annotation encoding=\"application/x-tex\">3-10=-7</annotation></semantics></math></span>, והתא מכיל <code class=\"tok\" dir=\"ltr\">FFF9</code>."
      },
      "recap": "מה שטוענים ראשון והופכים הוא המחסר (מה שמורידים).",
      "recapHtml": "מה שטוענים ראשון והופכים הוא המחסר (מה שמורידים)."
     }
    ]
   },
   {
    "id": "C03",
    "order": 3,
    "icon": "🔀",
    "title": "דילוגים, קפיצות וערך מוחלט",
    "goal": "אחרי השלב הזה אפשר לכתוב תנאי (if) בעזרת דילוג ו-BUN, ולחשב ערך מוחלט.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>הוראת דילוג בודקת תנאי, ואם הוא מתקיים <b>מדלגת על הוראה אחת בלבד</b> (ה-<code>PC</code> גדל בעוד 1).</p>\n    <table>\n      <tr><th>הוראה</th><th>מדלגת כאשר</th></tr>\n      <tr><td><code>SPA</code></td><td><code>AC</code> אינו שלילי (סיבית 15 היא 0, <b>כולל אפס</b>)</td></tr>\n      <tr><td><code>SNA</code></td><td><code>AC</code> שלילי (סיבית 15 היא 1)</td></tr>\n      <tr><td><code>SZA</code></td><td><code>AC = 0</code></td></tr>\n      <tr><td><code>SZE</code></td><td><code>E = 0</code></td></tr>\n    </table>\n    <p><code>BUN x</code> קופץ לכתובת <code>x</code>. בשפת אסמבלי אפשר לתת לשורה שם (תווית) ולקפוץ אליו.</p>\n    <div class=\"lesson-rule\">🔑 <b>המתכון ל-if:</b> דילוג, אחריו <code>BUN</code> או <code>HLT</code>, ואחריו מה שעושים כשהתנאי מתקיים. כשהתנאי מתקיים מדלגים על הקפיצה ונכנסים לקטע.</div>\n    <div class=\"lesson-ex\"><b>ערך מוחלט של התא <code>300</code>:</b>\n    <pre><code>      LDA 300\n      SNA        / negative: skip the HLT\n      HLT        / positive or zero: done\n      CMA\n      INC        / AC = -AC\n      STA 300\n      HLT</code></pre></div>\n    <p><b>ערך מוחלט של הפרש:</b> קודם מחשבים את ההפרש (כמו בשלב הקודם), ואז אותו מבחן של סימן לפני השמירה.</p>\n    <div class=\"lesson-trap\">⚠️ למספר <code>8000</code> (כלומר <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>32768</mn></mrow><annotation encoding=\"application/x-tex\">-32768</annotation></semantics></math></span>) אין ערך מוחלט ב-16 סיביות: <code>CMA</code> ו-<code>INC</code> מחזירות <code>8000</code>.</div>"
    },
    "questions": [
     {
      "id": "C03-Q1",
      "question": "ב-`AC` נמצא `0000`. איזו הוראה מדלגת על ההוראה הבאה?",
      "options": [
       {
        "id": "a",
        "value": "`SNA`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">SNA</code>"
       },
       {
        "id": "b",
        "value": "`SPA`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">SPA</code>"
       },
       {
        "id": "c",
        "value": "`CMA`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">CMA</code>"
       },
       {
        "id": "d",
        "value": "`INC`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">INC</code>"
       }
      ],
      "correctId": "b",
      "explanation": "`SPA` בודקת שסיבית הסימן היא 0, ובאפס היא 0, ולכן מדלגים. `SNA` מדלגת רק כשהסיבית היא 1. `CMA` ו-`INC` אינן הוראות דילוג.",
      "recap": "אפס נחשב ל-SPA כ\"חיובי\".",
      "questionHtml": "ב-<code class=\"tok\" dir=\"ltr\">AC</code> נמצא <code class=\"tok\" dir=\"ltr\">0000</code>. איזו הוראה מדלגת על ההוראה הבאה?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">SPA</code> בודקת שסיבית הסימן היא 0, ובאפס היא 0, ולכן מדלגים. <code class=\"tok\" dir=\"ltr\">SNA</code> מדלגת רק כשהסיבית היא 1. <code class=\"tok\" dir=\"ltr\">CMA</code> ו-<code class=\"tok\" dir=\"ltr\">INC</code> אינן הוראות דילוג.",
      "recapHtml": "אפס נחשב ל-SPA כ\"חיובי\"."
     },
     {
      "id": "C03-Q2",
      "step": {
       "type": "text",
       "prompt": "ההוראה `SNA` נמצאת בכתובת `105`, וב-`AC` נמצא `FFF9`. מאיזו כתובת (בהקסה) תישלף ההוראה הבאה?",
       "accept": [
        "107",
        "0107",
        "107h"
       ],
       "explain": "`FFF9` שלילי, ולכן `SNA` מדלגת: ההוראה ב-`106` לא מתבצעת והבאה היא מ-`107`.",
       "promptHtml": "ההוראה <code class=\"tok\" dir=\"ltr\">SNA</code> נמצאת בכתובת <code class=\"tok\" dir=\"ltr\">105</code>, וב-<code class=\"tok\" dir=\"ltr\">AC</code> נמצא <code class=\"tok\" dir=\"ltr\">FFF9</code>. מאיזו כתובת (בהקסה) תישלף ההוראה הבאה?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">FFF9</code> שלילי, ולכן <code class=\"tok\" dir=\"ltr\">SNA</code> מדלגת: ההוראה ב-<code class=\"tok\" dir=\"ltr\">106</code> לא מתבצעת והבאה היא מ-<code class=\"tok\" dir=\"ltr\">107</code>."
      },
      "recap": "דילוג = כתובת ההוראה ועוד 2.",
      "recapHtml": "דילוג = כתובת ההוראה ועוד 2."
     },
     {
      "id": "C03-Q3",
      "question": "מה לא תקין בתוכנית הבאה לחישוב ערך מוחלט?\n```\nLDA 300\nSPA\nCMA\nINC\nSTA 300\nHLT\n```",
      "options": [
       {
        "id": "a",
        "value": "למספר שלילי היא לא הופכת את הסימן",
        "type": "text",
        "html": "למספר שלילי היא לא הופכת את הסימן"
       },
       {
        "id": "b",
        "value": "למספר חיובי או אפס נוסף 1 לתוצאה",
        "type": "text",
        "html": "למספר חיובי או אפס נוסף 1 לתוצאה"
       },
       {
        "id": "c",
        "value": "למספר חיובי היא הופכת את הסימן",
        "type": "text",
        "html": "למספר חיובי היא הופכת את הסימן"
       },
       {
        "id": "d",
        "value": "היא לא תקלה: התוצאה תמיד נכונה",
        "type": "text",
        "html": "היא לא תקלה: התוצאה תמיד נכונה"
       }
      ],
      "correctId": "b",
      "explanation": "הדילוג מדלג על הוראה אחת בלבד. כשהמספר לא שלילי `SPA` מדלגת על `CMA`, אבל `INC` עדיין מתבצעת, ונשמר המספר ועוד 1. למספר שלילי `CMA` ו-`INC` מתבצעות והתוצאה נכונה.",
      "recap": "דילוג מדלג רק על שורה אחת, ולקטע ארוך צריך BUN.",
      "questionHtml": "מה לא תקין בתוכנית הבאה לחישוב ערך מוחלט?<pre class=\"code-block\" dir=\"ltr\"><code>LDA 300\nSPA\nCMA\nINC\nSTA 300\nHLT</code></pre>",
      "explanationHtml": "הדילוג מדלג על הוראה אחת בלבד. כשהמספר לא שלילי <code class=\"tok\" dir=\"ltr\">SPA</code> מדלגת על <code class=\"tok\" dir=\"ltr\">CMA</code>, אבל <code class=\"tok\" dir=\"ltr\">INC</code> עדיין מתבצעת, ונשמר המספר ועוד 1. למספר שלילי <code class=\"tok\" dir=\"ltr\">CMA</code> ו-<code class=\"tok\" dir=\"ltr\">INC</code> מתבצעות והתוצאה נכונה.",
      "recapHtml": "דילוג מדלג רק על שורה אחת, ולקטע ארוך צריך BUN."
     },
     {
      "id": "C03-Q4",
      "step": {
       "type": "order",
       "prompt": "סדרו תוכנית שמחליפה את התא `300` בערך המוחלט שלו. קודם בודקים את הסימן של המספר המקורי, ורק אם הוא שלילי מחשבים את הנגדי.",
       "code": true,
       "lines": [
        "LDA 300",
        "SNA",
        "HLT",
        "CMA",
        "INC",
        "STA 300",
        "HLT"
       ],
       "explain": "טוענים, בודקים סימן, עוצרים אם לא שלילי, אחרת מחשבים נגדי ושומרים.",
       "promptHtml": "סדרו תוכנית שמחליפה את התא <code class=\"tok\" dir=\"ltr\">300</code> בערך המוחלט שלו. קודם בודקים את הסימן של המספר המקורי, ורק אם הוא שלילי מחשבים את הנגדי.",
       "explainHtml": "טוענים, בודקים סימן, עוצרים אם לא שלילי, אחרת מחשבים נגדי ושומרים.",
       "linesHtml": [
        "LDA 300",
        "SNA",
        "HLT",
        "CMA",
        "INC",
        "STA 300",
        "HLT"
       ]
      },
      "recap": "LDA, SNA, HLT, CMA, INC, STA, HLT.",
      "recapHtml": "LDA, SNA, HLT, CMA, INC, STA, HLT."
     },
     {
      "id": "C03-Q5",
      "step": {
       "type": "fillblank",
       "prompt": "התוכנית מחשבת את $|A-B|$ (`A` בתא `300`, `B` בתא `301`) לתא `302`. איזו הוראה חסרה?",
       "code": true,
       "lines": [
        "      LDA 301",
        "      CMA",
        "      INC",
        "      ADD 300",
        "      ___",
        "      BUN STORE",
        "      CMA",
        "      INC",
        "STORE, STA 302",
        "      HLT"
       ],
       "blankIndex": 4,
       "options": [
        {
         "id": "a",
         "value": "SPA",
         "type": "text",
         "html": "SPA"
        },
        {
         "id": "b",
         "value": "SZE",
         "type": "text",
         "html": "SZE"
        },
        {
         "id": "c",
         "value": "SNA",
         "type": "text",
         "html": "SNA"
        },
        {
         "id": "d",
         "value": "SZA",
         "type": "text",
         "html": "SZA"
        }
       ],
       "correctId": "c",
       "explain": "כשההפרש שלילי `SNA` מדלגת על `BUN` ומגיעים ל-`CMA`, `INC`. `SPA` עושה ההפך ומשאירה תוצאה שלילית. `SZA` בודקת רק אפס. `SZE` בודקת את הנשא ולא את הסימן, ונכשלת למשל כש-`B=0`.",
       "promptHtml": "התוכנית מחשבת את <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">∣</mi><mi>A</mi><mo>−</mo><mi>B</mi><mi mathvariant=\"normal\">∣</mi></mrow><annotation encoding=\"application/x-tex\">|A-B|</annotation></semantics></math></span> (<code class=\"tok\" dir=\"ltr\">A</code> בתא <code class=\"tok\" dir=\"ltr\">300</code>, <code class=\"tok\" dir=\"ltr\">B</code> בתא <code class=\"tok\" dir=\"ltr\">301</code>) לתא <code class=\"tok\" dir=\"ltr\">302</code>. איזו הוראה חסרה?",
       "explainHtml": "כשההפרש שלילי <code class=\"tok\" dir=\"ltr\">SNA</code> מדלגת על <code class=\"tok\" dir=\"ltr\">BUN</code> ומגיעים ל-<code class=\"tok\" dir=\"ltr\">CMA</code>, <code class=\"tok\" dir=\"ltr\">INC</code>. <code class=\"tok\" dir=\"ltr\">SPA</code> עושה ההפך ומשאירה תוצאה שלילית. <code class=\"tok\" dir=\"ltr\">SZA</code> בודקת רק אפס. <code class=\"tok\" dir=\"ltr\">SZE</code> בודקת את הנשא ולא את הסימן, ונכשלת למשל כש-<code class=\"tok\" dir=\"ltr\">B=0</code>.",
       "linesHtml": [
        "      LDA 301",
        "      CMA",
        "      INC",
        "      ADD 300",
        "      ___",
        "      BUN STORE",
        "      CMA",
        "      INC",
        "STORE, STA 302",
        "      HLT"
       ]
      },
      "recap": "רוצים להיכנס לקטע כשהמספר שלילי: SNA ואחריה BUN.",
      "recapHtml": "רוצים להיכנס לקטע כשהמספר שלילי: SNA ואחריה BUN."
     }
    ]
   },
   {
    "id": "C04",
    "order": 4,
    "icon": "↔️",
    "title": "הזזות: CIR, CIL והמלכודת של E",
    "goal": "אחרי השלב הזה אפשר להזיז מספר לוגית או אריתמטית, גם במספר של 32 סיביות.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>יש רק שתי הזזות, ושתיהן <b>מעגליות דרך <code>E</code></b> (טבעת של 17 סיביות):</p>\n    <ul>\n      <li><code>CIR</code> (ימינה): <code>E</code> נכנס לסיבית 15, וסיבית 0 יוצאת ל-<code>E</code>.</li>\n      <li><code>CIL</code> (שמאלה): <code>E</code> נכנס לסיבית 0, וסיבית 15 יוצאת ל-<code>E</code>.</li>\n    </ul>\n    <div class=\"lesson-rule\">🔑 <b>לפני כל הזזה שואלים: מה צריך להיות ב-<code>E</code>?</b><br>\n    הזזה לוגית (נכנס 0): <code>CLE</code> ואז <code>CIR</code> או <code>CIL</code>.<br>\n    הזזה אריתמטית ימינה (חלוקה ב-2 עם שמירת הסימן): <code>E</code> צריך להיות שווה לסימן.</div>\n    <div class=\"lesson-ex\"><b>הזזה אריתמטית ימינה של התא <code>300</code>:</b>\n    <pre><code>LDA 300\nCLE\nSPA       / non-negative: skip CME, E stays 0\nCME       / negative: E = 1\nCIR\nSTA 300</code></pre>\n    <code>FFF9</code> (<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>7</mn></mrow><annotation encoding=\"application/x-tex\">-7</annotation></semantics></math></span>) הופך ל-<code>FFFC</code> (<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">-4</annotation></semantics></math></span>). הסיבית שנפלה (השארית) נמצאת עכשיו ב-<code>E</code>.</div>\n    <div class=\"lesson-trap\">⚠️ <b>המלכודת:</b> <code>E</code> לא מתאפס לבד. הוא מחזיק את הנשא של <code>ADD</code> או את הסיבית של ההזזה הקודמת. לכפל ב-4 צריך <code>CLE, CIL, CLE, CIL</code>.</div>\n    <h3>מספר של 32 סיביות</h3>\n    <p>חצי נמוך <code>L</code> וחצי עליון <code>H</code>. הסיבית עוברת מחצי לחצי דרך <code>E</code>, ו-<code>LDA</code> ו-<code>STA</code> לא משנות את <code>E</code>.</p>\n    <ul>\n      <li><b>שמאלה:</b> <code>CLE</code>, מזיזים את <code>L</code> ב-<code>CIL</code>, ואחריו את <code>H</code> ב-<code>CIL</code>.</li>\n      <li><b>ימינה:</b> קובעים את <code>E</code> (0 בלוגית, הסימן של <code>H</code> באריתמטית), מזיזים את <code>H</code> ב-<code>CIR</code>, ואחריו את <code>L</code> ב-<code>CIR</code>.</li>\n    </ul>"
    },
    "questions": [
     {
      "id": "C04-Q1",
      "step": {
       "type": "text",
       "prompt": "`E = 1`, `AC = 0006`. מה יהיה ב-`AC` (בהקסה) אחרי `CIR`?",
       "accept": [
        "8003",
        "8003h",
        "0x8003"
       ],
       "explain": "`0006` מוזז ימינה נותן `0003`, ו-`E=1` נכנס לסיבית 15: `8003`. התשובה `0003` מתעלמת מ-`E`.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">E = 1</code>, <code class=\"tok\" dir=\"ltr\">AC = 0006</code>. מה יהיה ב-<code class=\"tok\" dir=\"ltr\">AC</code> (בהקסה) אחרי <code class=\"tok\" dir=\"ltr\">CIR</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">0006</code> מוזז ימינה נותן <code class=\"tok\" dir=\"ltr\">0003</code>, ו-<code class=\"tok\" dir=\"ltr\">E=1</code> נכנס לסיבית 15: <code class=\"tok\" dir=\"ltr\">8003</code>. התשובה <code class=\"tok\" dir=\"ltr\">0003</code> מתעלמת מ-<code class=\"tok\" dir=\"ltr\">E</code>."
      },
      "recap": "CIR: מה שב-E נכנס לסיבית 15.",
      "recapHtml": "CIR: מה שב-E נכנס לסיבית 15."
     },
     {
      "id": "C04-Q2",
      "step": {
       "type": "text",
       "prompt": "`E = 0`, `AC = 8001`. מה יהיה ב-`AC` (בהקסה) אחרי `CIL`?",
       "accept": [
        "0002",
        "2",
        "0002h",
        "0x0002"
       ],
       "explain": "הזזה שמאלה של `8001`: סיבית 15 יוצאת ל-`E` (נהיה 1), ו-`E` הקודם (0) נכנס לסיבית 0. נשאר `0002`.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">E = 0</code>, <code class=\"tok\" dir=\"ltr\">AC = 8001</code>. מה יהיה ב-<code class=\"tok\" dir=\"ltr\">AC</code> (בהקסה) אחרי <code class=\"tok\" dir=\"ltr\">CIL</code>?",
       "explainHtml": "הזזה שמאלה של <code class=\"tok\" dir=\"ltr\">8001</code>: סיבית 15 יוצאת ל-<code class=\"tok\" dir=\"ltr\">E</code> (נהיה 1), ו-<code class=\"tok\" dir=\"ltr\">E</code> הקודם (0) נכנס לסיבית 0. נשאר <code class=\"tok\" dir=\"ltr\">0002</code>."
      },
      "recap": "CIL: E הישן נכנס לסיבית 0, סיבית 15 יוצאת ל-E.",
      "recapHtml": "CIL: E הישן נכנס לסיבית 0, סיבית 15 יוצאת ל-E."
     },
     {
      "id": "C04-Q3",
      "question": "איזה קטע מבצע **הזזה אריתמטית ימינה** נכונה של התא `300` לכל מספר, בכל ערך התחלתי של `E`?",
      "options": [
       {
        "id": "a",
        "value": "`LDA 300, CIR, STA 300`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 300, CIR, STA 300</code>"
       },
       {
        "id": "b",
        "value": "`LDA 300, CLE, CIR, STA 300`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 300, CLE, CIR, STA 300</code>"
       },
       {
        "id": "c",
        "value": "`LDA 300, CLE, SPA, CME, CIR, STA 300`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 300, CLE, SPA, CME, CIR, STA 300</code>"
       },
       {
        "id": "d",
        "value": "`LDA 300, CLE, SNA, CME, CIR, STA 300`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 300, CLE, SNA, CME, CIR, STA 300</code>"
       }
      ],
      "correctId": "c",
      "explanation": "רק בקטע הזה `E` שווה לסימן לפני `CIR`. בלי `CLE` ובלי בדיקה `E` לא ידוע. `CLE` ואז `CIR` היא הזזה לוגית, ושליליים נהפכים לחיוביים. עם `SNA` התנאי הפוך: מספר חיובי מקבל `E=1` ושלילי `E=0`.",
      "recap": "אריתמטית ימינה: CLE, SPA, CME, CIR.",
      "questionHtml": "איזה קטע מבצע <strong>הזזה אריתמטית ימינה</strong> נכונה של התא <code class=\"tok\" dir=\"ltr\">300</code> לכל מספר, בכל ערך התחלתי של <code class=\"tok\" dir=\"ltr\">E</code>?",
      "explanationHtml": "רק בקטע הזה <code class=\"tok\" dir=\"ltr\">E</code> שווה לסימן לפני <code class=\"tok\" dir=\"ltr\">CIR</code>. בלי <code class=\"tok\" dir=\"ltr\">CLE</code> ובלי בדיקה <code class=\"tok\" dir=\"ltr\">E</code> לא ידוע. <code class=\"tok\" dir=\"ltr\">CLE</code> ואז <code class=\"tok\" dir=\"ltr\">CIR</code> היא הזזה לוגית, ושליליים נהפכים לחיוביים. עם <code class=\"tok\" dir=\"ltr\">SNA</code> התנאי הפוך: מספר חיובי מקבל <code class=\"tok\" dir=\"ltr\">E=1</code> ושלילי <code class=\"tok\" dir=\"ltr\">E=0</code>.",
      "recapHtml": "אריתמטית ימינה: CLE, SPA, CME, CIR."
     },
     {
      "id": "C04-Q4",
      "step": {
       "type": "fillblank",
       "prompt": "התוכנית כופלת את התא `300` ב-4 ושומרת ב-`301`, גם למספר שלילי קטן. איזו הוראה חסרה?",
       "code": true,
       "lines": [
        "LDA 300",
        "CLE",
        "CIL",
        "___",
        "CIL",
        "STA 301"
       ],
       "blankIndex": 3,
       "options": [
        {
         "id": "a",
         "value": "CLE",
         "type": "text",
         "html": "CLE"
        },
        {
         "id": "b",
         "value": "CME",
         "type": "text",
         "html": "CME"
        },
        {
         "id": "c",
         "value": "CMA",
         "type": "text",
         "html": "CMA"
        },
        {
         "id": "d",
         "value": "INC",
         "type": "text",
         "html": "INC"
        }
       ],
       "correctId": "a",
       "explain": "אחרי ה-`CIL` הראשון ב-`E` נמצאת סיבית 15 הישנה, ובמספר שלילי היא 1. בלי איפוס היא תיכנס לסיבית 0. `CME` הופכת את `E` ומקלקלת מספרים חיוביים, ו-`CMA` ו-`INC` משנות את המספר.",
       "promptHtml": "התוכנית כופלת את התא <code class=\"tok\" dir=\"ltr\">300</code> ב-4 ושומרת ב-<code class=\"tok\" dir=\"ltr\">301</code>, גם למספר שלילי קטן. איזו הוראה חסרה?",
       "explainHtml": "אחרי ה-<code class=\"tok\" dir=\"ltr\">CIL</code> הראשון ב-<code class=\"tok\" dir=\"ltr\">E</code> נמצאת סיבית 15 הישנה, ובמספר שלילי היא 1. בלי איפוס היא תיכנס לסיבית 0. <code class=\"tok\" dir=\"ltr\">CME</code> הופכת את <code class=\"tok\" dir=\"ltr\">E</code> ומקלקלת מספרים חיוביים, ו-<code class=\"tok\" dir=\"ltr\">CMA</code> ו-<code class=\"tok\" dir=\"ltr\">INC</code> משנות את המספר.",
       "linesHtml": [
        "LDA 300",
        "CLE",
        "CIL",
        "___",
        "CIL",
        "STA 301"
       ]
      },
      "recap": "לפני כל CIL של כפל: CLE.",
      "recapHtml": "לפני כל CIL של כפל: CLE."
     },
     {
      "id": "C04-Q5",
      "question": "מזיזים ימינה מספר של 32 סיביות (`H` עליון, `L` תחתון). באיזה סדר מזיזים, ולמה?",
      "options": [
       {
        "id": "a",
        "value": "קודם `L`, כי הוא החצי הנמוך",
        "type": "text",
        "html": "קודם <code class=\"tok\" dir=\"ltr\">L</code>, כי הוא החצי הנמוך"
       },
       {
        "id": "b",
        "value": "קודם `H`, כי הסיבית הנמוכה שלו עוברת דרך `E` לראש של `L`",
        "type": "text",
        "html": "קודם <code class=\"tok\" dir=\"ltr\">H</code>, כי הסיבית הנמוכה שלו עוברת דרך <code class=\"tok\" dir=\"ltr\">E</code> לראש של <code class=\"tok\" dir=\"ltr\">L</code>"
       },
       {
        "id": "c",
        "value": "אין חשיבות לסדר",
        "type": "text",
        "html": "אין חשיבות לסדר"
       },
       {
        "id": "d",
        "value": "קודם `L`, ואחריו `CLE` ואז `H`",
        "type": "text",
        "html": "קודם <code class=\"tok\" dir=\"ltr\">L</code>, ואחריו <code class=\"tok\" dir=\"ltr\">CLE</code> ואז <code class=\"tok\" dir=\"ltr\">H</code>"
       }
      ],
      "correctId": "b",
      "explanation": "ב-`CIR` הסיבית 0 יוצאת ל-`E`. בימינה היא צריכה לעבור מ-`H` ל-`L`, ולכן `H` ראשון. אם `L` ראשון, ל-`H` נכנסת הסיבית הנמוכה של `L`, ו-`CLE` באמצע מוחק את הסיבית שצריך להעביר.",
      "recap": "ימינה: מלמעלה למטה. שמאלה: מלמטה למעלה.",
      "questionHtml": "מזיזים ימינה מספר של 32 סיביות (<code class=\"tok\" dir=\"ltr\">H</code> עליון, <code class=\"tok\" dir=\"ltr\">L</code> תחתון). באיזה סדר מזיזים, ולמה?",
      "explanationHtml": "ב-<code class=\"tok\" dir=\"ltr\">CIR</code> הסיבית 0 יוצאת ל-<code class=\"tok\" dir=\"ltr\">E</code>. בימינה היא צריכה לעבור מ-<code class=\"tok\" dir=\"ltr\">H</code> ל-<code class=\"tok\" dir=\"ltr\">L</code>, ולכן <code class=\"tok\" dir=\"ltr\">H</code> ראשון. אם <code class=\"tok\" dir=\"ltr\">L</code> ראשון, ל-<code class=\"tok\" dir=\"ltr\">H</code> נכנסת הסיבית הנמוכה של <code class=\"tok\" dir=\"ltr\">L</code>, ו-<code class=\"tok\" dir=\"ltr\">CLE</code> באמצע מוחק את הסיבית שצריך להעביר.",
      "recapHtml": "ימינה: מלמעלה למטה. שמאלה: מלמטה למעלה."
     },
     {
      "id": "C04-Q6",
      "step": {
       "type": "text",
       "prompt": "`H = 0001`, `L = 0000`. אחרי הזזה לוגית ימינה של כל 32 הסיביות, מה הערך של `L` (בהקסה)?",
       "accept": [
        "8000",
        "8000h",
        "0x8000"
       ],
       "explain": "הסיבית היחידה של `H` עוברת דרך `E` לסיבית 15 של `L`, ולכן `L = 8000` ו-`H = 0000`.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">H = 0001</code>, <code class=\"tok\" dir=\"ltr\">L = 0000</code>. אחרי הזזה לוגית ימינה של כל 32 הסיביות, מה הערך של <code class=\"tok\" dir=\"ltr\">L</code> (בהקסה)?",
       "explainHtml": "הסיבית היחידה של <code class=\"tok\" dir=\"ltr\">H</code> עוברת דרך <code class=\"tok\" dir=\"ltr\">E</code> לסיבית 15 של <code class=\"tok\" dir=\"ltr\">L</code>, ולכן <code class=\"tok\" dir=\"ltr\">L = 8000</code> ו-<code class=\"tok\" dir=\"ltr\">H = 0000</code>."
      },
      "recap": "E מחבר בין שני החצאים.",
      "recapHtml": "E מחבר בין שני החצאים."
     }
    ]
   },
   {
    "id": "C05",
    "order": 5,
    "icon": "🔁",
    "title": "לולאות: ISZ ומצביע",
    "goal": "אחרי השלב הזה אפשר לכתוב לולאה שעוברת על מערך בזיכרון.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p><code>ISZ x</code> מוסיפה 1 לתא <code>x</code> בזיכרון, ואם התוצאה 0 <b>מדלגת</b> על ההוראה הבאה.</p>\n    <p>לולאה על מערך צריכה שני תאים:</p>\n    <ul>\n      <li><b>מצביע</b> <code>PTR</code>: מכיל את הכתובת של האיבר הנוכחי. ניגשים לאיבר בעקיף: <code>LDA PTR I</code>.</li>\n      <li><b>מונה</b> <code>CNT</code>: מתחילים מ-<b>מינוס</b> מספר החזרות. <code>ISZ CNT</code> מדלגת בדיוק בחזרה האחרונה.</li>\n    </ul>\n    <div class=\"lesson-ex\"><b>היפוך סימן של 10 תאים החל מ-<code>300</code>:</b>\n    <pre><code>        ORG 100\n        LDA ADR\n        STA PTR       / PTR = 300\n        LDA M10\n        STA CNT       / CNT = -10\nLOOP,   LDA PTR I\n        CMA\n        INC\n        STA PTR I\n        ISZ PTR       / next element\n        ISZ CNT       / skip when done\n        BUN LOOP\n        HLT\nADR,    HEX 300\nPTR,    HEX 0\nM10,    DEC -10\nCNT,    HEX 0</code></pre></div>\n    <p><code>DEC</code> ו-<code>HEX</code> אינן הוראות: הן שמות בתא מספר התחלתי, עשרוני או הקסה. <code>DEC -10</code> נשמר במשלים ל-2.</p>\n    <p>לסכום של מערך: <code>CLA</code> מיד לפני הלולאה (אחרי הכנת המצביע והמונה), ובתוכה <code>ADD PTR I</code>.</p>\n    <div class=\"lesson-rule\">🔑 סדר הסוף קבוע: <code>ISZ PTR</code>, אחריה <code>ISZ CNT</code>, אחריה <code>BUN LOOP</code>. הדילוג של המונה חייב ליפול על ה-<code>BUN</code>.</div>\n    <div class=\"lesson-trap\">⚠️ בלי <code>ISZ PTR</code> עובדים שוב ושוב על אותו תא.</div>"
    },
    "questions": [
     {
      "id": "C05-Q1",
      "step": {
       "type": "numeric",
       "prompt": "המונה מתחיל ב-`DEC -10` ובסוף כל חזרה מבצעים `ISZ CNT`. כמה פעמים יתבצע גוף הלולאה?",
       "answer": 10,
       "tol": 0,
       "explain": "המונה עולה $-9,-8,\\dots,0$. הוא מגיע ל-0 ב-`ISZ` העשירית, ושם מדלגים על `BUN`.",
       "promptHtml": "המונה מתחיל ב-<code class=\"tok\" dir=\"ltr\">DEC -10</code> ובסוף כל חזרה מבצעים <code class=\"tok\" dir=\"ltr\">ISZ CNT</code>. כמה פעמים יתבצע גוף הלולאה?",
       "explainHtml": "המונה עולה <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>9</mn><mo separator=\"true\">,</mo><mo>−</mo><mn>8</mn><mo separator=\"true\">,</mo><mo>…</mo><mo separator=\"true\">,</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">-9,-8,\\dots,0</annotation></semantics></math></span>. הוא מגיע ל-0 ב-<code class=\"tok\" dir=\"ltr\">ISZ</code> העשירית, ושם מדלגים על <code class=\"tok\" dir=\"ltr\">BUN</code>."
      },
      "recap": "מונה = מינוס מספר החזרות.",
      "recapHtml": "מונה = מינוס מספר החזרות."
     },
     {
      "id": "C05-Q2",
      "step": {
       "type": "text",
       "prompt": "איזה ערך (4 ספרות הקסה) נמצא בתא שהוגדר `DEC -10`?",
       "accept": [
        "FFF6",
        "FFF6h",
        "0xFFF6"
       ],
       "explain": "$10$ הוא `000A`. הופכים: `FFF5`, ומוסיפים 1: `FFF6`.",
       "promptHtml": "איזה ערך (4 ספרות הקסה) נמצא בתא שהוגדר <code class=\"tok\" dir=\"ltr\">DEC -10</code>?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>10</mn></mrow><annotation encoding=\"application/x-tex\">10</annotation></semantics></math></span> הוא <code class=\"tok\" dir=\"ltr\">000A</code>. הופכים: <code class=\"tok\" dir=\"ltr\">FFF5</code>, ומוסיפים 1: <code class=\"tok\" dir=\"ltr\">FFF6</code>."
      },
      "recap": "-10 = FFF6.",
      "recapHtml": "-10 = FFF6."
     },
     {
      "id": "C05-Q3",
      "question": "`M[200] = 0300`, `M[300] = 0007`. מה יהיה ב-`AC` אחרי `LDA 200 I`?",
      "options": [
       {
        "id": "a",
        "value": "`0300`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0300</code>"
       },
       {
        "id": "b",
        "value": "`0200`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0200</code>"
       },
       {
        "id": "c",
        "value": "`0007`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0007</code>"
       },
       {
        "id": "d",
        "value": "`0307`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0307</code>"
       }
      ],
      "correctId": "c",
      "explanation": "בעקיף `M[200]=0300` היא הכתובת, והנתון הוא `M[300]=0007`. `0300` היה מתקבל במיעון ישיר, `0200` היא הכתובת עצמה, ואין כאן שום חיבור שיתן `0307`.",
      "recap": "LDA PTR I טוענת את מה שהמצביע מצביע עליו.",
      "questionHtml": "<code class=\"tok\" dir=\"ltr\">M[200] = 0300</code>, <code class=\"tok\" dir=\"ltr\">M[300] = 0007</code>. מה יהיה ב-<code class=\"tok\" dir=\"ltr\">AC</code> אחרי <code class=\"tok\" dir=\"ltr\">LDA 200 I</code>?",
      "explanationHtml": "בעקיף <code class=\"tok\" dir=\"ltr\">M[200]=0300</code> היא הכתובת, והנתון הוא <code class=\"tok\" dir=\"ltr\">M[300]=0007</code>. <code class=\"tok\" dir=\"ltr\">0300</code> היה מתקבל במיעון ישיר, <code class=\"tok\" dir=\"ltr\">0200</code> היא הכתובת עצמה, ואין כאן שום חיבור שיתן <code class=\"tok\" dir=\"ltr\">0307</code>.",
      "recapHtml": "LDA PTR I טוענת את מה שהמצביע מצביע עליו."
     },
     {
      "id": "C05-Q4",
      "question": "בתוכנית היפוך הסימן של 10 תאים שכחו את `ISZ PTR`. מה יקרה?",
      "options": [
       {
        "id": "a",
        "value": "רק התא הראשון משתנה, ובסוף הוא בסימן ההפוך מההתחלה",
        "type": "text",
        "html": "רק התא הראשון משתנה, ובסוף הוא בסימן ההפוך מההתחלה"
       },
       {
        "id": "b",
        "value": "התא הראשון מתהפך 10 פעמים וחוזר לערכו, והשאר לא משתנים",
        "type": "text",
        "html": "התא הראשון מתהפך 10 פעמים וחוזר לערכו, והשאר לא משתנים"
       },
       {
        "id": "c",
        "value": "הלולאה אין-סופית",
        "type": "text",
        "html": "הלולאה אין-סופית"
       },
       {
        "id": "d",
        "value": "כל 10 התאים מתהפכים פעם אחת",
        "type": "text",
        "html": "כל 10 התאים מתהפכים פעם אחת"
       }
      ],
      "correctId": "b",
      "explanation": "המצביע נשאר `300` ולכן אותו תא מתהפך 10 פעמים, מספר זוגי, וחוזר לערכו. המונה עדיין מתקדם ולכן הלולאה מסתיימת, ושאר התאים לא נגעו בהם.",
      "recap": "שתי ISZ בסוף: אחת למצביע ואחת למונה.",
      "questionHtml": "בתוכנית היפוך הסימן של 10 תאים שכחו את <code class=\"tok\" dir=\"ltr\">ISZ PTR</code>. מה יקרה?",
      "explanationHtml": "המצביע נשאר <code class=\"tok\" dir=\"ltr\">300</code> ולכן אותו תא מתהפך 10 פעמים, מספר זוגי, וחוזר לערכו. המונה עדיין מתקדם ולכן הלולאה מסתיימת, ושאר התאים לא נגעו בהם.",
      "recapHtml": "שתי ISZ בסוף: אחת למצביע ואחת למונה."
     },
     {
      "id": "C05-Q5",
      "step": {
       "type": "order",
       "prompt": "סדרו את גוף הלולאה (מ-`LOOP` ועד הסוף) שהופך את הסימן של כל איבר.",
       "code": true,
       "lines": [
        "LOOP, LDA PTR I",
        "CMA",
        "INC",
        "STA PTR I",
        "ISZ PTR",
        "ISZ CNT",
        "BUN LOOP",
        "HLT"
       ],
       "explain": "קוראים, הופכים, כותבים, מקדמים את המצביע, ורק אז `ISZ CNT` שמדלגת על `BUN` בסוף. אם המונה לפני המצביע, בסוף מדלגים על `ISZ PTR` ולא על `BUN`.",
       "promptHtml": "סדרו את גוף הלולאה (מ-<code class=\"tok\" dir=\"ltr\">LOOP</code> ועד הסוף) שהופך את הסימן של כל איבר.",
       "explainHtml": "קוראים, הופכים, כותבים, מקדמים את המצביע, ורק אז <code class=\"tok\" dir=\"ltr\">ISZ CNT</code> שמדלגת על <code class=\"tok\" dir=\"ltr\">BUN</code> בסוף. אם המונה לפני המצביע, בסוף מדלגים על <code class=\"tok\" dir=\"ltr\">ISZ PTR</code> ולא על <code class=\"tok\" dir=\"ltr\">BUN</code>.",
       "linesHtml": [
        "LOOP, LDA PTR I",
        "CMA",
        "INC",
        "STA PTR I",
        "ISZ PTR",
        "ISZ CNT",
        "BUN LOOP",
        "HLT"
       ]
      },
      "recap": "ISZ PTR, ISZ CNT, BUN LOOP.",
      "recapHtml": "ISZ PTR, ISZ CNT, BUN LOOP."
     }
    ]
   },
   {
    "id": "C06",
    "order": 6,
    "icon": "⏱️",
    "title": "פסיקות ומחזורי שעון",
    "goal": "אחרי השלב הזה אפשר לחסום פסיקות בזמן כתיבה ולחשב כמה מחזורי שעון לוקחת תוכנית.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p><code>ION</code> מאפשרת פסיקות ו-<code>IOF</code> חוסמת אותן. הניסוח \"התוכנית מאפשרת פסיקות, חוץ מזמן כתיבה לזיכרון\" מתורגם כך:</p>\n    <pre><code>ION         / at the start\n...\nIOF         / just before the write\nSTA 302\nION         / right after it</code></pre>\n    <p>אם יש כמה הוראות <code>STA</code>, עוטפים כל אחת.</p>\n    <h3>כמה מחזורים לוקחת כל הוראה</h3>\n    <table>\n      <tr><th>הוראה</th><th>מחזורים</th></tr>\n      <tr><td>הוראות אוגר וקלט/פלט (<code>CMA, INC, SNA, CIR, ION, IOF, HLT</code> ...)</td><td>4</td></tr>\n      <tr><td><code>STA, BUN</code></td><td>5</td></tr>\n      <tr><td><code>AND, ADD, LDA, BSA</code></td><td>6</td></tr>\n      <tr><td><code>ISZ</code></td><td>7</td></tr>\n    </table>\n    <div class=\"lesson-rule\">🔑 סופרים רק הוראות <b>שבאמת מתבצעות</b>. הוראה שדילגו עליה עולה 0. מיעון עקיף לא מוסיף זמן. כשיש תנאי, נותנים תשובה לכל מסלול.</div>\n    <div class=\"lesson-ex\"><b>ערך מוחלט</b> (<code>LDA, SNA, HLT, CMA, INC, STA, HLT</code>):<br>\n    לא שלילי: <code>LDA, SNA, HLT</code> <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><mn>6</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>14</mn></mrow><annotation encoding=\"application/x-tex\">=6+4+4=14</annotation></semantics></math></span>.<br>\n    שלילי: <code>LDA, SNA, CMA, INC, STA, HLT</code> <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><mn>6</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>5</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>27</mn></mrow><annotation encoding=\"application/x-tex\">=6+4+4+4+5+4=27</annotation></semantics></math></span>.</div>\n    <div class=\"lesson-trap\">⚠️ בלולאה של <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">N</annotation></semantics></math></span> חזרות, ה-<code>BUN</code> שבסופה מתבצע רק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">N-1</annotation></semantics></math></span> פעמים, כי בפעם האחרונה מדלגים עליו.</div>"
    },
    "questions": [
     {
      "id": "C06-Q1",
      "step": {
       "type": "numeric",
       "prompt": "כמה מחזורי שעון לוקחים `LDA 200`, `ADD 201`, `STA 202`, `HLT`?",
       "answer": 21,
       "tol": 0,
       "explain": "$6+6+5+4=21$.",
       "promptHtml": "כמה מחזורי שעון לוקחים <code class=\"tok\" dir=\"ltr\">LDA 200</code>, <code class=\"tok\" dir=\"ltr\">ADD 201</code>, <code class=\"tok\" dir=\"ltr\">STA 202</code>, <code class=\"tok\" dir=\"ltr\">HLT</code>?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mo>+</mo><mn>6</mn><mo>+</mo><mn>5</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>21</mn></mrow><annotation encoding=\"application/x-tex\">6+6+5+4=21</annotation></semantics></math></span>."
      },
      "recap": "LDA/ADD 6, STA 5, אוגר 4.",
      "recapHtml": "LDA/ADD 6, STA 5, אוגר 4."
     },
     {
      "id": "C06-Q2",
      "question": "התוכנית מאפשרת פסיקות חוץ מזמן כתיבה לזיכרון. איזה קטע נכון (בהנחה ש-`ION` כבר בוצעה)?",
      "options": [
       {
        "id": "a",
        "value": "`IOF, LDA 300, ION, ADD 301, STA 302`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">IOF, LDA 300, ION, ADD 301, STA 302</code>"
       },
       {
        "id": "b",
        "value": "`LDA 300, ADD 301, STA 302, IOF, ION`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 300, ADD 301, STA 302, IOF, ION</code>"
       },
       {
        "id": "c",
        "value": "`LDA 300, ADD 301, ION, STA 302, IOF`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 300, ADD 301, ION, STA 302, IOF</code>"
       },
       {
        "id": "d",
        "value": "`LDA 300, ADD 301, IOF, STA 302, ION`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">LDA 300, ADD 301, IOF, STA 302, ION</code>"
       }
      ],
      "correctId": "d",
      "explanation": "`IOF` מיד לפני ה-`STA` ו-`ION` מיד אחריה. בקטע הראשון חסמו קריאה והכתיבה פתוחה. בשני החסימה באה אחרי שהכתיבה כבר קרתה. בשלישי הסדר הפוך והפסיקות נשארות חסומות אחרי הכתיבה.",
      "recap": "IOF, STA, ION.",
      "questionHtml": "התוכנית מאפשרת פסיקות חוץ מזמן כתיבה לזיכרון. איזה קטע נכון (בהנחה ש-<code class=\"tok\" dir=\"ltr\">ION</code> כבר בוצעה)?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">IOF</code> מיד לפני ה-<code class=\"tok\" dir=\"ltr\">STA</code> ו-<code class=\"tok\" dir=\"ltr\">ION</code> מיד אחריה. בקטע הראשון חסמו קריאה והכתיבה פתוחה. בשני החסימה באה אחרי שהכתיבה כבר קרתה. בשלישי הסדר הפוך והפסיקות נשארות חסומות אחרי הכתיבה.",
      "recapHtml": "IOF, STA, ION."
     },
     {
      "id": "C06-Q3",
      "step": {
       "type": "numeric",
       "prompt": "בתוכנית הבאה `M[300]` **שלילי**. כמה מחזורי שעון היא לוקחת?\n```\n      ION\n      LDA 300\n      SNA\n      BUN STORE\n      CMA\n      INC\nSTORE, IOF\n      STA 301\n      ION\n      HLT\n```",
       "answer": 39,
       "tol": 0,
       "explain": "`SNA` מדלגת על `BUN`: `ION, LDA, SNA, CMA, INC, IOF, STA, ION, HLT` $=4+6+4+4+4+4+5+4+4=39$.",
       "promptHtml": "בתוכנית הבאה <code class=\"tok\" dir=\"ltr\">M[300]</code> <strong>שלילי</strong>. כמה מחזורי שעון היא לוקחת?<pre class=\"code-block\" dir=\"ltr\"><code>      ION\n      LDA 300\n      SNA\n      BUN STORE\n      CMA\n      INC\nSTORE, IOF\n      STA 301\n      ION\n      HLT</code></pre>",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">SNA</code> מדלגת על <code class=\"tok\" dir=\"ltr\">BUN</code>: <code class=\"tok\" dir=\"ltr\">ION, LDA, SNA, CMA, INC, IOF, STA, ION, HLT</code> <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><mn>4</mn><mo>+</mo><mn>6</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>5</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>39</mn></mrow><annotation encoding=\"application/x-tex\">=4+6+4+4+4+4+5+4+4=39</annotation></semantics></math></span>."
      },
      "recap": "ההוראה שדילגו עליה לא נספרת.",
      "recapHtml": "ההוראה שדילגו עליה לא נספרת."
     },
     {
      "id": "C06-Q4",
      "step": {
       "type": "numeric",
       "prompt": "באותה תוכנית, כש-`M[300] = 0`, כמה מחזורי שעון?\n```\n      ION\n      LDA 300\n      SNA\n      BUN STORE\n      CMA\n      INC\nSTORE, IOF\n      STA 301\n      ION\n      HLT\n```",
       "answer": 36,
       "tol": 0,
       "explain": "אפס אינו שלילי, ולכן `BUN` מתבצעת ו-`CMA`, `INC` נדלגות: $4+6+4+5+4+5+4+4=36$.",
       "promptHtml": "באותה תוכנית, כש-<code class=\"tok\" dir=\"ltr\">M[300] = 0</code>, כמה מחזורי שעון?<pre class=\"code-block\" dir=\"ltr\"><code>      ION\n      LDA 300\n      SNA\n      BUN STORE\n      CMA\n      INC\nSTORE, IOF\n      STA 301\n      ION\n      HLT</code></pre>",
       "explainHtml": "אפס אינו שלילי, ולכן <code class=\"tok\" dir=\"ltr\">BUN</code> מתבצעת ו-<code class=\"tok\" dir=\"ltr\">CMA</code>, <code class=\"tok\" dir=\"ltr\">INC</code> נדלגות: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><mo>+</mo><mn>6</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>5</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>5</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>36</mn></mrow><annotation encoding=\"application/x-tex\">4+6+4+5+4+5+4+4=36</annotation></semantics></math></span>."
      },
      "recap": "BUN עולה 5, ושתי הוראות אוגר עולות 8.",
      "recapHtml": "BUN עולה 5, ושתי הוראות אוגר עולות 8."
     },
     {
      "id": "C06-Q5",
      "step": {
       "type": "numeric",
       "prompt": "בלולאה של 10 חזרות: `LDA PTR I, CMA, INC, STA PTR I, ISZ PTR, ISZ CNT, BUN LOOP`. כמה מחזורים מהכניסה הראשונה ל-`LOOP` ועד סוף ה-`ISZ CNT` האחרונה?",
       "answer": 375,
       "tol": 0,
       "explain": "כל חזרה בלי `BUN`: $6+4+4+5+7+7=33$, ועשר חזרות הן 330. ה-`BUN` מתבצעת 9 פעמים, $9\\cdot5=45$. בסך הכול 375.",
       "promptHtml": "בלולאה של 10 חזרות: <code class=\"tok\" dir=\"ltr\">LDA PTR I, CMA, INC, STA PTR I, ISZ PTR, ISZ CNT, BUN LOOP</code>. כמה מחזורים מהכניסה הראשונה ל-<code class=\"tok\" dir=\"ltr\">LOOP</code> ועד סוף ה-<code class=\"tok\" dir=\"ltr\">ISZ CNT</code> האחרונה?",
       "explainHtml": "כל חזרה בלי <code class=\"tok\" dir=\"ltr\">BUN</code>: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>5</mn><mo>+</mo><mn>7</mn><mo>+</mo><mn>7</mn><mo>=</mo><mn>33</mn></mrow><annotation encoding=\"application/x-tex\">6+4+4+5+7+7=33</annotation></semantics></math></span>, ועשר חזרות הן 330. ה-<code class=\"tok\" dir=\"ltr\">BUN</code> מתבצעת 9 פעמים, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>9</mn><mo>⋅</mo><mn>5</mn><mo>=</mo><mn>45</mn></mrow><annotation encoding=\"application/x-tex\">9\\cdot5=45</annotation></semantics></math></span>. בסך הכול 375."
      },
      "recap": "N חזרות: N פעמים הגוף ועוד N-1 פעמים BUN.",
      "recapHtml": "N חזרות: N פעמים הגוף ועוד N-1 פעמים BUN."
     },
     {
      "id": "C06-Q6",
      "question": "האם `LDA 300 I` לוקחת יותר מחזורי שעון מ-`LDA 300`?",
      "options": [
       {
        "id": "a",
        "value": "כן, 7 במקום 6",
        "type": "text",
        "html": "כן, 7 במקום 6"
       },
       {
        "id": "b",
        "value": "כן, 8 במקום 6",
        "type": "text",
        "html": "כן, 8 במקום 6"
       },
       {
        "id": "c",
        "value": "לא, שתיהן 6",
        "type": "text",
        "html": "לא, שתיהן 6"
       },
       {
        "id": "d",
        "value": "לא, שתיהן 4",
        "type": "text",
        "html": "לא, שתיהן 4"
       }
      ],
      "correctId": "c",
      "explanation": "שלב `T3` קיים בכל הוראת זיכרון: בעקיף קוראים בו את הכתובת, ובישיר לא עושים בו כלום. לכן `LDA` היא 6 בשני המקרים. 4 הוא הזמן של הוראות אוגר.",
      "recap": "מיעון עקיף לא מוסיף מחזורים.",
      "questionHtml": "האם <code class=\"tok\" dir=\"ltr\">LDA 300 I</code> לוקחת יותר מחזורי שעון מ-<code class=\"tok\" dir=\"ltr\">LDA 300</code>?",
      "explanationHtml": "שלב <code class=\"tok\" dir=\"ltr\">T3</code> קיים בכל הוראת זיכרון: בעקיף קוראים בו את הכתובת, ובישיר לא עושים בו כלום. לכן <code class=\"tok\" dir=\"ltr\">LDA</code> היא 6 בשני המקרים. 4 הוא הזמן של הוראות אוגר.",
      "recapHtml": "מיעון עקיף לא מוסיף מחזורים."
     }
    ]
   },
   {
    "id": "C07",
    "order": 7,
    "icon": "🎛️",
    "title": "קווי הבקרה READ ו-WRITE",
    "goal": "אחרי השלב הזה אפשר לגזור את הנוסחאות של READ ו-WRITE לזיכרון ולתאר את המעגל.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>סימונים: <code>T0, T1, ...</code> הם שלבי השעון בתוך הוראה. <code>D0</code> עד <code>D7</code> הם פענוח ה-opcode (<code>AND=D0, ADD=D1, LDA=D2, STA=D3, BUN=D4, BSA=D5, ISZ=D6</code>, ו-<code>D7</code> הוראת אוגר או קלט/פלט). <code>I</code> היא סיבית המיעון העקיף. <code>R</code> דלוק רק במחזור הפסיקה.</p>\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b> עוברים על כל המיקרו-פעולות, מסמנים את אלה שבהן <code>M[AR]</code> מופיע, ומחברים ב-OR את התנאים שלהן. <code>M[AR]</code> מימין לחץ הוא READ, ומשמאל הוא WRITE.</div>\n    <table>\n      <tr><th>תנאי</th><th>פעולה</th><th>סוג</th></tr>\n      <tr><td><code>R'T1</code></td><td><code>IR ← M[AR]</code> (שליפה)</td><td>READ</td></tr>\n      <tr><td><code>D7'IT3</code></td><td><code>AR ← M[AR]</code> (כתובת עקיפה)</td><td>READ</td></tr>\n      <tr><td><code>D0T4, D1T4, D2T4, D6T4</code></td><td><code>DR ← M[AR]</code></td><td>READ</td></tr>\n      <tr><td><code>RT1</code></td><td><code>M[AR] ← TR</code> (פסיקה)</td><td>WRITE</td></tr>\n      <tr><td><code>D3T4</code></td><td><code>M[AR] ← AC</code> (STA)</td><td>WRITE</td></tr>\n      <tr><td><code>D5T4</code></td><td><code>M[AR] ← PC</code> (BSA)</td><td>WRITE</td></tr>\n      <tr><td><code>D6T6</code></td><td><code>M[AR] ← DR</code> (ISZ)</td><td>WRITE</td></tr>\n    </table>\n    <pre><code>READ  = R'T1 + D7'IT3 + (D0+D1+D2+D6)T4\nWRITE = RT1 + (D3+D5)T4 + D6T6</code></pre>\n    <p><b>המעגל:</b> שער AND לכל מכפלה, ושער OR אחד לכל קו. הסוגריים הם שער OR קטן שנכנס לשער AND.</p>\n    <p>ה-<code>PC</code> קשור לזיכרון: בשליפה הכתובת שלו עוברת ל-<code>AR</code> וקוראים <b>הוראה</b> (אזור הקוד).</p>\n    <div class=\"lesson-trap\">⚠️ הקריאה העקיפה היא <code>D7'IT3</code> ולא <code>D7'T3</code>: בלי <code>I</code> אין קריאה. וכש-<code>D7=1</code> ו-<code>I=1</code> זו הוראת קלט/פלט, ואין קריאה.</div>"
    },
    "questions": [
     {
      "id": "C07-Q1",
      "question": "באיזה תנאי קוראים מהזיכרון את הכתובת האפקטיבית במיעון עקיף?",
      "options": [
       {
        "id": "a",
        "value": "`D7IT3`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">D7IT3</code>"
       },
       {
        "id": "b",
        "value": "`D7'IT3`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">D7'IT3</code>"
       },
       {
        "id": "c",
        "value": "`D7'T3`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">D7'T3</code>"
       },
       {
        "id": "d",
        "value": "`D7'I'T3`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">D7'I'T3</code>"
       }
      ],
      "correctId": "b",
      "explanation": "צריך הוראת זיכרון (`D7'`), מיעון עקיף (`I`) ושלב `T3`. `D7IT3` היא הוראת קלט/פלט. `D7'T3` קוראת גם בישיר ודורסת את הכתובת. `D7'I'T3` היא דווקא המקרה הישיר.",
      "recap": "קריאה עקיפה: D7'IT3.",
      "questionHtml": "באיזה תנאי קוראים מהזיכרון את הכתובת האפקטיבית במיעון עקיף?",
      "explanationHtml": "צריך הוראת זיכרון (<code class=\"tok\" dir=\"ltr\">D7'</code>), מיעון עקיף (<code class=\"tok\" dir=\"ltr\">I</code>) ושלב <code class=\"tok\" dir=\"ltr\">T3</code>. <code class=\"tok\" dir=\"ltr\">D7IT3</code> היא הוראת קלט/פלט. <code class=\"tok\" dir=\"ltr\">D7'T3</code> קוראת גם בישיר ודורסת את הכתובת. <code class=\"tok\" dir=\"ltr\">D7'I'T3</code> היא דווקא המקרה הישיר.",
      "recapHtml": "קריאה עקיפה: D7'IT3."
     },
     {
      "id": "C07-Q2",
      "question": "אילו הוראות קוראות אופרנד ל-`DR` בשלב `T4`?",
      "options": [
       {
        "id": "a",
        "value": "`AND, ADD, LDA, STA`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">AND, ADD, LDA, STA</code>"
       },
       {
        "id": "b",
        "value": "`ADD, LDA` בלבד",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">ADD, LDA</code> בלבד"
       },
       {
        "id": "c",
        "value": "`AND, ADD, LDA, ISZ`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">AND, ADD, LDA, ISZ</code>"
       },
       {
        "id": "d",
        "value": "`AND, ADD, LDA, BSA`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">AND, ADD, LDA, BSA</code>"
       }
      ],
      "correctId": "c",
      "explanation": "`D0, D1, D2, D6`. `STA` ו-`BSA` דווקא כותבות ב-`T4`. `AND` ו-`ISZ` גם הן צריכות את הנתון, ולכן \"`ADD, LDA` בלבד\" חסר.",
      "recap": "קוראות: AND, ADD, LDA, ISZ.",
      "questionHtml": "אילו הוראות קוראות אופרנד ל-<code class=\"tok\" dir=\"ltr\">DR</code> בשלב <code class=\"tok\" dir=\"ltr\">T4</code>?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">D0, D1, D2, D6</code>. <code class=\"tok\" dir=\"ltr\">STA</code> ו-<code class=\"tok\" dir=\"ltr\">BSA</code> דווקא כותבות ב-<code class=\"tok\" dir=\"ltr\">T4</code>. <code class=\"tok\" dir=\"ltr\">AND</code> ו-<code class=\"tok\" dir=\"ltr\">ISZ</code> גם הן צריכות את הנתון, ולכן \"<code class=\"tok\" dir=\"ltr\">ADD, LDA</code> בלבד\" חסר.",
      "recapHtml": "קוראות: AND, ADD, LDA, ISZ."
     },
     {
      "id": "C07-Q3",
      "step": {
       "type": "fillblank",
       "prompt": "השלימו את הנוסחה של `WRITE`.",
       "code": true,
       "lines": [
        "READ  = R'T1 + D7'IT3 + (D0+D1+D2+D6)T4",
        "WRITE = RT1 + ___ + D6T6"
       ],
       "blankIndex": 1,
       "options": [
        {
         "id": "a",
         "value": "(D2+D5)T4",
         "type": "text",
         "html": "(D2+D5)T4"
        },
        {
         "id": "b",
         "value": "D3T4",
         "type": "text",
         "html": "D3T4"
        },
        {
         "id": "c",
         "value": "(D3+D5)T4",
         "type": "text",
         "html": "(D3+D5)T4"
        },
        {
         "id": "d",
         "value": "(D3+D5)T5",
         "type": "text",
         "html": "(D3+D5)T5"
        }
       ],
       "correctId": "c",
       "explain": "`STA` (`D3`) ו-`BSA` (`D5`) כותבות ב-`T4`. `D2` היא `LDA` שקוראת, `D3T4` לבד שוכח את `BSA`, וב-`T5` לא כותבים.",
       "promptHtml": "השלימו את הנוסחה של <code class=\"tok\" dir=\"ltr\">WRITE</code>.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">STA</code> (<code class=\"tok\" dir=\"ltr\">D3</code>) ו-<code class=\"tok\" dir=\"ltr\">BSA</code> (<code class=\"tok\" dir=\"ltr\">D5</code>) כותבות ב-<code class=\"tok\" dir=\"ltr\">T4</code>. <code class=\"tok\" dir=\"ltr\">D2</code> היא <code class=\"tok\" dir=\"ltr\">LDA</code> שקוראת, <code class=\"tok\" dir=\"ltr\">D3T4</code> לבד שוכח את <code class=\"tok\" dir=\"ltr\">BSA</code>, וב-<code class=\"tok\" dir=\"ltr\">T5</code> לא כותבים.",
       "linesHtml": [
        "READ  = R'T1 + D7'IT3 + (D0+D1+D2+D6)T4",
        "WRITE = RT1 + ___ + D6T6"
       ]
      },
      "recap": "WRITE = RT1 + (D3+D5)T4 + D6T6.",
      "recapHtml": "WRITE = RT1 + (D3+D5)T4 + D6T6."
     },
     {
      "id": "C07-Q4",
      "step": {
       "type": "numeric",
       "prompt": "כמה פניות לזיכרון (קריאות וכתיבות יחד) יש ב-`ISZ 300 I`, כולל שליפת ההוראה?",
       "answer": 4,
       "tol": 0,
       "explain": "שליפה (`T1`), קריאת הכתובת (`T3`), קריאת הנתון (`T4`) וכתיבה (`T6`): 4 פניות.",
       "promptHtml": "כמה פניות לזיכרון (קריאות וכתיבות יחד) יש ב-<code class=\"tok\" dir=\"ltr\">ISZ 300 I</code>, כולל שליפת ההוראה?",
       "explainHtml": "שליפה (<code class=\"tok\" dir=\"ltr\">T1</code>), קריאת הכתובת (<code class=\"tok\" dir=\"ltr\">T3</code>), קריאת הנתון (<code class=\"tok\" dir=\"ltr\">T4</code>) וכתיבה (<code class=\"tok\" dir=\"ltr\">T6</code>): 4 פניות."
      },
      "recap": "ISZ עקיף: 3 קריאות וכתיבה אחת.",
      "recapHtml": "ISZ עקיף: 3 קריאות וכתיבה אחת."
     },
     {
      "id": "C07-Q5",
      "step": {
       "type": "numeric",
       "prompt": "כמה פניות לזיכרון יש ב-`STA 300` (ישיר), כולל השליפה?",
       "answer": 2,
       "tol": 0,
       "explain": "שליפת ההוראה (קריאה) וכתיבת `AC` (`D3T4`). בישיר אין קריאה ב-`T3`.",
       "promptHtml": "כמה פניות לזיכרון יש ב-<code class=\"tok\" dir=\"ltr\">STA 300</code> (ישיר), כולל השליפה?",
       "explainHtml": "שליפת ההוראה (קריאה) וכתיבת <code class=\"tok\" dir=\"ltr\">AC</code> (<code class=\"tok\" dir=\"ltr\">D3T4</code>). בישיר אין קריאה ב-<code class=\"tok\" dir=\"ltr\">T3</code>."
      },
      "recap": "STA ישיר: קריאה וכתיבה.",
      "recapHtml": "STA ישיר: קריאה וכתיבה."
     },
     {
      "id": "C07-Q6",
      "question": "מעבד מבצע `BSA 200` ונמצא בשלב `T4`. איזה קו פעיל?",
      "options": [
       {
        "id": "a",
        "value": "READ בלבד",
        "type": "text",
        "html": "READ בלבד"
       },
       {
        "id": "b",
        "value": "WRITE בלבד",
        "type": "text",
        "html": "WRITE בלבד"
       },
       {
        "id": "c",
        "value": "READ וגם WRITE",
        "type": "text",
        "html": "READ וגם WRITE"
       },
       {
        "id": "d",
        "value": "אף אחד",
        "type": "text",
        "html": "אף אחד"
       }
      ],
      "correctId": "b",
      "explanation": "ב-`D5T4` שומרים את כתובת החזרה: `M[AR] ← PC`. זו כתיבה בלבד. `BSA` לא קוראת אופרנד, ואי אפשר לקרוא ולכתוב באותו שלב.",
      "recap": "BSA כותבת את PC ב-T4.",
      "questionHtml": "מעבד מבצע <code class=\"tok\" dir=\"ltr\">BSA 200</code> ונמצא בשלב <code class=\"tok\" dir=\"ltr\">T4</code>. איזה קו פעיל?",
      "explanationHtml": "ב-<code class=\"tok\" dir=\"ltr\">D5T4</code> שומרים את כתובת החזרה: <code class=\"tok\" dir=\"ltr\">M[AR] ← PC</code>. זו כתיבה בלבד. <code class=\"tok\" dir=\"ltr\">BSA</code> לא קוראת אופרנד, ואי אפשר לקרוא ולכתוב באותו שלב.",
      "recapHtml": "BSA כותבת את PC ב-T4."
     }
    ]
   },
   {
    "id": "C08",
    "order": 8,
    "icon": "🏆",
    "title": "שלב אחרון: שאלות ממבחנים",
    "goal": "אחרי השלב הזה אפשר לפתור שאלת תכנות ובקרה מלאה של המחשב הבסיסי.",
    "source": "ai-verified",
    "boss": true,
    "lesson": {
     "html": "\n    <p>סדר העבודה בשאלת תוכנית:</p>\n    <ol>\n      <li>מחליטים אילו תאים מחזיקים את הנתונים, ומה נמצא בסוף ואיפה.</li>\n      <li>חישוב: חיבור, או חיסור בעזרת <code>CMA</code> ו-<code>INC</code>.</li>\n      <li>לפני כל <code>CIR</code> או <code>CIL</code> קובעים את <code>E</code>.</li>\n      <li>תנאי: דילוג ואחריו <code>BUN</code>. לולאה: מצביע, מונה שלילי ושתי <code>ISZ</code>.</li>\n      <li>אם ביקשו פסיקות: <code>ION</code> בהתחלה, <code>IOF</code> ו-<code>ION</code> סביב כל <code>STA</code>.</li>\n      <li>מריצים על הנייר עם מספר חיובי, שלילי ואפס.</li>\n      <li>מחזורים: 4, 5, 6, 7, ורק להוראות שמתבצעות.</li>\n    </ol>\n    <div class=\"lesson-rule\">🔑 בכל שאלה נסו לכתוב על דף, ורק אז פתחו את הפתרון והשוו. יש יותר מתוכנית נכונה אחת, ולכן בדקו את שלכם בהרצה על הדוגמאות.</div>\n    <div class=\"lesson-trap\">⚠️ מלכודות: <code>E</code> שלא אופס, דילוג שמדלג רק על שורה אחת, ו-<code>ISZ PTR</code> שנשכחה.</div>"
    },
    "questions": [
     {
      "bankId": "16B-A-Q3a",
      "recap": "הזזה אריתמטית: E שווה לסימן לפני CIR.",
      "recapHtml": "הזזה אריתמטית: E שווה לסימן לפני CIR."
     },
     {
      "bankId": "20A-A-Q4a",
      "recap": "לולאה: מצביע, מונה שלילי, שתי ISZ.",
      "recapHtml": "לולאה: מצביע, מונה שלילי, שתי ISZ."
     },
     {
      "bankId": "25A-A-Q1a",
      "recap": "|A-B| עם IOF/ION, ספירת מחזורים וקווי RD ו-WR.",
      "recapHtml": "|A-B| עם IOF/ION, ספירת מחזורים וקווי RD ו-WR."
     },
     {
      "bankId": "26A-A-Q2a",
      "recap": "ממוצע: ADD, CIL לקבלת הסימן, CIR, ותיקון השארית.",
      "recapHtml": "ממוצע: ADD, CIL לקבלת הסימן, CIR, ותיקון השארית."
     },
     {
      "bankId": "20B-A-Q2a",
      "recap": "READ ו-WRITE: אוספים כל מיקרו-פעולה שפונה ל-M[AR].",
      "recapHtml": "READ ו-WRITE: אוספים כל מיקרו-פעולה שפונה ל-M[AR]."
     }
    ]
   }
  ]
 },
 "cache": {
  "levels": [
   {
    "id": "C01",
    "order": 1,
    "icon": "⚡",
    "title": "למה צריך Cache",
    "goal": "אחרי השלב הזה אפשר להסביר מה זה hit ו-miss ולחשב HIT RATE וזמן גישה ממוצע.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>הזיכרון הראשי גדול אבל <b>איטי</b>. ה-Cache (זיכרון מטמון) הוא זיכרון <b>קטן ומהיר</b> שיושב בין המעבד לזיכרון ושומר עותק של נתונים שכנראה נצטרך שוב.</p>\n    <ul>\n      <li><b>HIT</b> (פגיעה): הנתון שהמעבד ביקש כבר נמצא ב-Cache.</li>\n      <li><b>MISS</b> (החטאה): הנתון לא נמצא. מביאים מהזיכרון <b>בלוק שלם</b>, כלומר את הבית שביקשנו יחד עם השכנים שלו.</li>\n    </ul>\n    <p>למה זה עובד? בגלל <b>לוקאליות</b>: מה שהשתמשנו בו עכשיו נשתמש בו שוב (לוקאליות בזמן, למשל גוף של לולאה), ומה שסמוך אליו נצטרך בקרוב (לוקאליות במרחב, למשל איברים עוקבים במערך).</p>\n    <div class=\"lesson-rule\">🔑 <span class=\"math-block\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>H</mi><mi>I</mi><mi>T</mi><mtext> </mtext><mi>R</mi><mi>A</mi><mi>T</mi><mi>E</mi><mo>=</mo><mfrac><mtext>hits</mtext><mrow><mtext>hits</mtext><mo>+</mo><mtext>misses</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">HIT\\ RATE=\\frac{\\text{hits}}{\\text{hits}+\\text{misses}}</annotation></semantics></math></span></div>\n    <div class=\"lesson-formula\">זמן גישה ממוצע: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mrow><mi>a</mi><mi>v</mi><mi>e</mi></mrow></msub><mo>=</mo><mi>h</mi><mo>⋅</mo><mi>C</mi><mo>+</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>⋅</mo><mi>M</mi></mrow><annotation encoding=\"application/x-tex\">T_{ave}=h\\cdot C+(1-h)\\cdot M</annotation></semantics></math></span><br>כאן <code>h</code> הוא ה-HIT RATE, <code>C</code> זמן הגישה בפגיעה, <code>M</code> זמן הגישה בהחטאה.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> בלוק של 8 בתים, ה-Cache ריק, וקוראים 8 בתים עוקבים מתחילת בלוק. הקריאה הראשונה היא MISS ומביאה את כל הבלוק, ו-7 הבאות הן HIT. לכן <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>I</mi><mi>T</mi><mtext> </mtext><mi>R</mi><mi>A</mi><mi>T</mi><mi>E</mi><mo>=</mo><mn>7</mn><mi mathvariant=\"normal\">/</mi><mn>8</mn><mo>=</mo><mn>87.5</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">HIT\\ RATE=7/8=87.5\\%</annotation></semantics></math></span>.</div>\n    <div class=\"lesson-trap\">⚠️ מחלקים במספר <b>כל הגישות</b>, לא במספר ההחטאות ולא בגודל הבלוק.</div>"
    },
    "questions": [
     {
      "id": "C01-Q1",
      "question": "המעבד ביקש בית אחד ולא מצא אותו ב-Cache. מה מביאים מהזיכרון?",
      "options": [
       {
        "id": "a",
        "value": "את כל הבלוק שמכיל את הבית הזה",
        "type": "text",
        "html": "את כל הבלוק שמכיל את הבית הזה"
       },
       {
        "id": "b",
        "value": "רק את הבית שביקשו",
        "type": "text",
        "html": "רק את הבית שביקשו"
       },
       {
        "id": "c",
        "value": "את כל המערך שהבית שייך אליו",
        "type": "text",
        "html": "את כל המערך שהבית שייך אליו"
       },
       {
        "id": "d",
        "value": "בלוק שמתחיל בדיוק בכתובת של הבית",
        "type": "text",
        "html": "בלוק שמתחיל בדיוק בכתובת של הבית"
       }
      ],
      "correctId": "a",
      "explanation": "בהחטאה מביאים בלוק שלם, וגבולות הבלוקים בזיכרון קבועים מראש. לכן הבלוק לא מתחיל בהכרח בכתובת שביקשנו. ה-Cache לא יודע מה זה מערך, ובית בודד לא היה מנצל את הלוקאליות במרחב.",
      "recap": "בהחטאה מביאים את הבלוק השלם שמכיל את הכתובת.",
      "questionHtml": "המעבד ביקש בית אחד ולא מצא אותו ב-Cache. מה מביאים מהזיכרון?",
      "explanationHtml": "בהחטאה מביאים בלוק שלם, וגבולות הבלוקים בזיכרון קבועים מראש. לכן הבלוק לא מתחיל בהכרח בכתובת שביקשנו. ה-Cache לא יודע מה זה מערך, ובית בודד לא היה מנצל את הלוקאליות במרחב.",
      "recapHtml": "בהחטאה מביאים את הבלוק השלם שמכיל את הכתובת."
     },
     {
      "id": "C01-Q2",
      "step": {
       "type": "numeric",
       "prompt": "היו 20 גישות לזיכרון, מתוכן 3 החטאות. מהו ה-HIT RATE באחוזים?",
       "answer": 85,
       "tol": 0,
       "explain": "$17$ פגיעות מתוך $20$ גישות: $17/20=85\\%$.",
       "promptHtml": "היו 20 גישות לזיכרון, מתוכן 3 החטאות. מהו ה-HIT RATE באחוזים?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>17</mn></mrow><annotation encoding=\"application/x-tex\">17</annotation></semantics></math></span> פגיעות מתוך <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>20</mn></mrow><annotation encoding=\"application/x-tex\">20</annotation></semantics></math></span> גישות: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>17</mn><mi mathvariant=\"normal\">/</mi><mn>20</mn><mo>=</mo><mn>85</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">17/20=85\\%</annotation></semantics></math></span>."
      },
      "recap": "HIT RATE = פגיעות חלקי כל הגישות.",
      "recapHtml": "HIT RATE = פגיעות חלקי כל הגישות."
     },
     {
      "id": "C01-Q3",
      "step": {
       "type": "numeric",
       "prompt": "זמן גישה בפגיעה הוא 1, זמן גישה בהחטאה הוא 15, וה-HIT RATE הוא 90%. מהו זמן הגישה הממוצע?",
       "answer": 2.4,
       "tol": 0.001,
       "explain": "$T_{ave}=0.9\\cdot1+0.1\\cdot15=2.4$.",
       "promptHtml": "זמן גישה בפגיעה הוא 1, זמן גישה בהחטאה הוא 15, וה-HIT RATE הוא 90%. מהו זמן הגישה הממוצע?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mrow><mi>a</mi><mi>v</mi><mi>e</mi></mrow></msub><mo>=</mo><mn>0.9</mn><mo>⋅</mo><mn>1</mn><mo>+</mo><mn>0.1</mn><mo>⋅</mo><mn>15</mn><mo>=</mo><mn>2.4</mn></mrow><annotation encoding=\"application/x-tex\">T_{ave}=0.9\\cdot1+0.1\\cdot15=2.4</annotation></semantics></math></span>."
      },
      "recap": "פגיעות כפול C ועוד החטאות כפול M.",
      "recapHtml": "פגיעות כפול C ועוד החטאות כפול M."
     },
     {
      "id": "C01-Q4",
      "question": "לולאה קוראת את `a[0]`, אחר כך את `a[1]`, אחר כך את `a[2]`. איזו תכונה גורמת לכך שיהיו פגיעות?",
      "options": [
       {
        "id": "a",
        "value": "לוקאליות בזמן: אותה כתובת נקראת שוב",
        "type": "text",
        "html": "לוקאליות בזמן: אותה כתובת נקראת שוב"
       },
       {
        "id": "b",
        "value": "לוקאליות במרחב: כתובות סמוכות נמצאות באותו בלוק",
        "type": "text",
        "html": "לוקאליות במרחב: כתובות סמוכות נמצאות באותו בלוק"
       },
       {
        "id": "c",
        "value": "ה-Cache גדול יותר מהזיכרון הראשי",
        "type": "text",
        "html": "ה-Cache גדול יותר מהזיכרון הראשי"
       },
       {
        "id": "d",
        "value": "שיטת הכתיבה של ה-Cache",
        "type": "text",
        "html": "שיטת הכתיבה של ה-Cache"
       }
      ],
      "correctId": "b",
      "explanation": "האיברים סמוכים בזיכרון, ולכן ההחטאה על הראשון מביאה גם את הבאים. כאן אף כתובת לא נקראת פעמיים, אז זו לא לוקאליות בזמן. ה-Cache קטן בהרבה מהזיכרון, ושיטת הכתיבה לא רלוונטית לקריאה.",
      "recap": "כתובות סמוכות = לוקאליות במרחב.",
      "questionHtml": "לולאה קוראת את <code class=\"tok\" dir=\"ltr\">a[0]</code>, אחר כך את <code class=\"tok\" dir=\"ltr\">a[1]</code>, אחר כך את <code class=\"tok\" dir=\"ltr\">a[2]</code>. איזו תכונה גורמת לכך שיהיו פגיעות?",
      "explanationHtml": "האיברים סמוכים בזיכרון, ולכן ההחטאה על הראשון מביאה גם את הבאים. כאן אף כתובת לא נקראת פעמיים, אז זו לא לוקאליות בזמן. ה-Cache קטן בהרבה מהזיכרון, ושיטת הכתיבה לא רלוונטית לקריאה.",
      "recapHtml": "כתובות סמוכות = לוקאליות במרחב."
     },
     {
      "id": "C01-Q5",
      "step": {
       "type": "numeric",
       "prompt": "בלוק בגודל 16 בתים, ה-Cache ריק, והמערך של 8 איברים בגודל 4 בתים כל אחד מתחיל בתחילת בלוק. קוראים את כל האיברים לפי הסדר. מהו ה-HIT RATE באחוזים?",
       "answer": 75,
       "tol": 0,
       "explain": "בבלוק יש $16/4=4$ איברים. $8$ איברים תופסים $2$ בלוקים, כלומר $2$ החטאות ו-$6$ פגיעות: $6/8=75\\%$.",
       "promptHtml": "בלוק בגודל 16 בתים, ה-Cache ריק, והמערך של 8 איברים בגודל 4 בתים כל אחד מתחיל בתחילת בלוק. קוראים את כל האיברים לפי הסדר. מהו ה-HIT RATE באחוזים?",
       "explainHtml": "בבלוק יש <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>16</mn><mi mathvariant=\"normal\">/</mi><mn>4</mn><mo>=</mo><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">16/4=4</annotation></semantics></math></span> איברים. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> איברים תופסים <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span> בלוקים, כלומר <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span> החטאות ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn></mrow><annotation encoding=\"application/x-tex\">6</annotation></semantics></math></span> פגיעות: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mi mathvariant=\"normal\">/</mi><mn>8</mn><mo>=</mo><mn>75</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">6/8=75\\%</annotation></semantics></math></span>."
      },
      "recap": "החטאה אחת לכל בלוק חדש.",
      "recapHtml": "החטאה אחת לכל בלוק חדש."
     }
    ]
   },
   {
    "id": "C02",
    "order": 2,
    "icon": "🧱",
    "title": "בלוקים, sets וגודל ה-TAG",
    "goal": "אחרי השלב הזה אפשר לחשב כמה בלוקים וכמה sets יש, וכמה סיביות ל-TAG.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>ה-Cache מחולק ל<b>בלוקים</b> בגודל שווה. הבלוקים מקובצים לקבוצות שנקראות <b>sets</b>.</p>\n    <ul>\n      <li><b>Direct mapped</b>: בכל set בלוק אחד.</li>\n      <li><b>N-way set associative</b>: בכל set יש N בלוקים (4-way = ארבעה).</li>\n      <li><b>Fully associative</b>: set אחד שמכיל את כל הבלוקים.</li>\n    </ul>\n    <p>כתובת של 32 סיביות נחתכת לשלושה שדות:</p>\n<pre>|      TAG      |  set  |  byte  |</pre>\n    <div class=\"lesson-rule\">🔑 <b>המתכון (תמיד באותו סדר):</b><br>\n    1. מספר בלוקים = גודל ה-Cache חלקי גודל בלוק.<br>\n    2. מספר sets = מספר בלוקים חלקי N.<br>\n    3. סיביות byte = <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\log_2</annotation></semantics></math></span> של גודל הבלוק.<br>\n    4. סיביות set = <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\log_2</annotation></semantics></math></span> של מספר ה-sets.<br>\n    5. TAG = <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>32</mn></mrow><annotation encoding=\"application/x-tex\">32</annotation></semantics></math></span> פחות סיביות set פחות סיביות byte.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> 1KB, 32 בלוקים, 2-way. בלוק = <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1024</mn><mi mathvariant=\"normal\">/</mi><mn>32</mn><mo>=</mo><mn>32</mn></mrow><annotation encoding=\"application/x-tex\">1024/32=32</annotation></semantics></math></span> בתים, כלומר 5 סיביות byte. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>32</mn><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo>=</mo><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">32/2=16</annotation></semantics></math></span> sets, כלומר 4 סיביות set. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>T</mi><mi>A</mi><mi>G</mi><mo>=</mo><mn>32</mn><mo>−</mo><mn>4</mn><mo>−</mo><mn>5</mn><mo>=</mo><mn>23</mn></mrow><annotation encoding=\"application/x-tex\">TAG=32-4-5=23</annotation></semantics></math></span>.</div>\n    <div class=\"lesson-trap\">⚠️ סיביות ה-set נקבעות לפי מספר ה-<b>sets</b> ולא לפי מספר הבלוקים. רק ב-direct mapped שני המספרים שווים. ב-fully associative יש set אחד ולכן אפס סיביות set.</div>\n    <p>תזכורת: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>K</mi><mo>=</mo><mn>1024</mn></mrow><annotation encoding=\"application/x-tex\">1K=1024</annotation></semantics></math></span>, ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mn>8</mn><mo>=</mo><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">\\log_2 8=3</annotation></semantics></math></span>, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mn>16</mn><mo>=</mo><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">\\log_2 16=4</annotation></semantics></math></span>, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mn>32</mn><mo>=</mo><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">\\log_2 32=5</annotation></semantics></math></span>, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mn>64</mn><mo>=</mo><mn>6</mn></mrow><annotation encoding=\"application/x-tex\">\\log_2 64=6</annotation></semantics></math></span>.</p>"
    },
    "questions": [
     {
      "id": "C02-Q1",
      "step": {
       "type": "numeric",
       "prompt": "Cache בגודל 1KB עם בלוקים של 16 בתים. כמה בלוקים יש בו?",
       "answer": 64,
       "tol": 0,
       "explain": "$1024/16=64$.",
       "promptHtml": "Cache בגודל 1KB עם בלוקים של 16 בתים. כמה בלוקים יש בו?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1024</mn><mi mathvariant=\"normal\">/</mi><mn>16</mn><mo>=</mo><mn>64</mn></mrow><annotation encoding=\"application/x-tex\">1024/16=64</annotation></semantics></math></span>."
      },
      "recap": "בלוקים = גודל Cache חלקי גודל בלוק.",
      "recapHtml": "בלוקים = גודל Cache חלקי גודל בלוק."
     },
     {
      "id": "C02-Q2",
      "step": {
       "type": "numeric",
       "prompt": "Cache בגודל 1KB, בלוקים של 16 בתים, 4-way. כמה sets יש?",
       "answer": 16,
       "tol": 0,
       "explain": "$64$ בלוקים, $4$ בכל set: $64/4=16$.",
       "promptHtml": "Cache בגודל 1KB, בלוקים של 16 בתים, 4-way. כמה sets יש?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>64</mn></mrow><annotation encoding=\"application/x-tex\">64</annotation></semantics></math></span> בלוקים, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">4</annotation></semantics></math></span> בכל set: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>64</mn><mi mathvariant=\"normal\">/</mi><mn>4</mn><mo>=</mo><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">64/4=16</annotation></semantics></math></span>."
      },
      "recap": "sets = בלוקים חלקי N.",
      "recapHtml": "sets = בלוקים חלקי N."
     },
     {
      "id": "C02-Q3",
      "step": {
       "type": "numeric",
       "prompt": "כתובת של 32 סיביות. Cache בגודל 2KB, בלוקים של 32 בתים, 2-way. כמה סיביות ל-TAG?",
       "answer": 22,
       "tol": 0,
       "explain": "$2048/32=64$ בלוקים, $64/2=32$ sets. $5$ סיביות byte ו-$5$ סיביות set: $32-5-5=22$.",
       "promptHtml": "כתובת של 32 סיביות. Cache בגודל 2KB, בלוקים של 32 בתים, 2-way. כמה סיביות ל-TAG?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2048</mn><mi mathvariant=\"normal\">/</mi><mn>32</mn><mo>=</mo><mn>64</mn></mrow><annotation encoding=\"application/x-tex\">2048/32=64</annotation></semantics></math></span> בלוקים, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>64</mn><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo>=</mo><mn>32</mn></mrow><annotation encoding=\"application/x-tex\">64/2=32</annotation></semantics></math></span> sets. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> סיביות byte ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> סיביות set: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>32</mn><mo>−</mo><mn>5</mn><mo>−</mo><mn>5</mn><mo>=</mo><mn>22</mn></mrow><annotation encoding=\"application/x-tex\">32-5-5=22</annotation></semantics></math></span>."
      },
      "recap": "TAG = 32 פחות set פחות byte.",
      "recapHtml": "TAG = 32 פחות set פחות byte."
     },
     {
      "id": "C02-Q4",
      "question": "כתובת של 32 סיביות. Cache בגודל 512 בתים, 32 בלוקים, 4-way. מה גודל ה-TAG?",
      "options": [
       {
        "id": "a",
        "value": "23 סיביות",
        "type": "text",
        "html": "23 סיביות"
       },
       {
        "id": "b",
        "value": "28 סיביות",
        "type": "text",
        "html": "28 סיביות"
       },
       {
        "id": "c",
        "value": "25 סיביות",
        "type": "text",
        "html": "25 סיביות"
       },
       {
        "id": "d",
        "value": "29 סיביות",
        "type": "text",
        "html": "29 סיביות"
       }
      ],
      "correctId": "c",
      "explanation": "בלוק של $16$ בתים ($4$ סיביות) ו-$8$ sets ($3$ סיביות): $32-3-4=25$. מי שקיבל $23$ לקח $5$ סיביות לפי מספר הבלוקים (זה direct mapped). $28$ זה fully associative, בלי סיביות set. $29$ שכח את סיביות ה-byte.",
      "recap": "סיביות set לפי מספר ה-sets, לא הבלוקים.",
      "questionHtml": "כתובת של 32 סיביות. Cache בגודל 512 בתים, 32 בלוקים, 4-way. מה גודל ה-TAG?",
      "explanationHtml": "בלוק של <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">16</annotation></semantics></math></span> בתים (<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">4</annotation></semantics></math></span> סיביות) ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> sets (<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">3</annotation></semantics></math></span> סיביות): <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>32</mn><mo>−</mo><mn>3</mn><mo>−</mo><mn>4</mn><mo>=</mo><mn>25</mn></mrow><annotation encoding=\"application/x-tex\">32-3-4=25</annotation></semantics></math></span>. מי שקיבל <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>23</mn></mrow><annotation encoding=\"application/x-tex\">23</annotation></semantics></math></span> לקח <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> סיביות לפי מספר הבלוקים (זה direct mapped). <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>28</mn></mrow><annotation encoding=\"application/x-tex\">28</annotation></semantics></math></span> זה fully associative, בלי סיביות set. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>29</mn></mrow><annotation encoding=\"application/x-tex\">29</annotation></semantics></math></span> שכח את סיביות ה-byte.",
      "recapHtml": "סיביות set לפי מספר ה-sets, לא הבלוקים."
     },
     {
      "id": "C02-Q5",
      "step": {
       "type": "numeric",
       "prompt": "כתובת של 32 סיביות, Cache מסוג fully associative עם בלוקים של 16 בתים. כמה סיביות ל-TAG?",
       "answer": 28,
       "tol": 0,
       "explain": "אין sets, לכן אין סיביות set: $32-4=28$.",
       "promptHtml": "כתובת של 32 סיביות, Cache מסוג fully associative עם בלוקים של 16 בתים. כמה סיביות ל-TAG?",
       "explainHtml": "אין sets, לכן אין סיביות set: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>32</mn><mo>−</mo><mn>4</mn><mo>=</mo><mn>28</mn></mrow><annotation encoding=\"application/x-tex\">32-4=28</annotation></semantics></math></span>."
      },
      "recap": "fully associative: TAG = הכתובת בלי סיביות ה-byte.",
      "recapHtml": "fully associative: TAG = הכתובת בלי סיביות ה-byte."
     },
     {
      "id": "C02-Q6",
      "step": {
       "type": "order",
       "prompt": "סדרו את שלבי החישוב של גודל ה-TAG ב-cache מסוג N-way.",
       "lines": [
        "מחלקים את גודל ה-Cache בגודל הבלוק ומקבלים את מספר הבלוקים",
        "מחלקים את מספר הבלוקים ב-N ומקבלים את מספר ה-sets",
        "לוקחים $\\log_2$ של מספר ה-sets ומקבלים את סיביות ה-set",
        "מחסרים מ-32 את סיביות ה-set ואת סיביות ה-byte ומקבלים את ה-TAG"
       ],
       "explain": "כל שלב צריך את התוצאה של הקודם.",
       "promptHtml": "סדרו את שלבי החישוב של גודל ה-TAG ב-cache מסוג N-way.",
       "explainHtml": "כל שלב צריך את התוצאה של הקודם.",
       "linesHtml": [
        "מחלקים את גודל ה-Cache בגודל הבלוק ומקבלים את מספר הבלוקים",
        "מחלקים את מספר הבלוקים ב-N ומקבלים את מספר ה-sets",
        "לוקחים <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\log_2</annotation></semantics></math></span> של מספר ה-sets ומקבלים את סיביות ה-set",
        "מחסרים מ-32 את סיביות ה-set ואת סיביות ה-byte ומקבלים את ה-TAG"
       ]
      },
      "recap": "בלוקים, sets, סיביות, TAG.",
      "recapHtml": "בלוקים, sets, סיביות, TAG."
     }
    ]
   },
   {
    "id": "C03",
    "order": 3,
    "icon": "✂️",
    "title": "לאיזה בלוק הכתובת נכנסת",
    "goal": "אחרי השלב הזה אפשר לפרק כתובת ל-TAG, set ו-byte ולדעת באיזה בלוק היא תשב בכל אחת משלוש השיטות.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b><br>\n    1. <b>מספר הבלוק בזיכרון</b> = הכתובת חלקי גודל הבלוק (מעגלים למטה). בבלוק של 16 בתים פשוט מוחקים את ספרת ההקסה האחרונה: היא ה-byte.<br>\n    2. <b>set</b> = שארית החלוקה של מספר הבלוק במספר ה-sets.<br>\n    3. <b>TAG</b> = המנה של אותה חלוקה.</div>\n    <p><b>איפה זה יושב?</b></p>\n    <ul>\n      <li><b>Direct mapped</b>: מקום אחד בלבד, בלוק מספר = שארית החלוקה במספר הבלוקים.</li>\n      <li><b>N-way</b>: ב-set <code>s</code> נמצאים הבלוקים <code>s*N</code> עד <code>s*N+N-1</code>. נכנסים לפנוי הראשון.</li>\n      <li><b>Fully associative</b>: בכל בלוק פנוי, לפי הסדר: 0, 1, 2 וכו'. ה-TAG הוא כל מספר הבלוק.</li>\n    </ul>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> הכתובת <code>4E44H</code>, בלוקים של 8 בתים, 32 בלוקים, 2-way (16 sets). מספר הבלוק: <code>4E44H</code> חלקי 8 הוא 2504. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2504</mn><mo>=</mo><mn>156</mn><mo>⋅</mo><mn>16</mn><mo>+</mo><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">2504=156\\cdot16+8</annotation></semantics></math></span>, לכן set 8 ו-TAG <code>9CH</code>. ב-set 8 הבלוקים הם 16 ו-17, ונכנסים ל-16.</div>\n    <div class=\"lesson-trap\">⚠️ ב-N-way מספר ה-set איננו מספר הבלוק. כופלים ב-N.</div>\n    <p>טיפ: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mn>4</mn><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow><mn>16</mn></msub><mo>=</mo><mn>4</mn><mo>⋅</mo><mn>256</mn><mo>+</mo><mn>13</mn><mo>⋅</mo><mn>16</mn><mo>+</mo><mn>10</mn><mo>=</mo><mn>1242</mn></mrow><annotation encoding=\"application/x-tex\">\\mathrm{4DA}_{16}=4\\cdot256+13\\cdot16+10=1242</annotation></semantics></math></span>.</p>"
    },
    "questions": [
     {
      "id": "C03-Q1",
      "step": {
       "type": "numeric",
       "prompt": "Cache של 32 בלוקים בגודל 16 בתים, direct mapped. באיזה בלוק תשב הכתובת `4DA4H`?",
       "answer": 26,
       "tol": 0,
       "explain": "מספר הבלוק בזיכרון הוא $\\mathrm{4DA}_{16}=1242$. $1242=38\\cdot32+26$, לכן בלוק $26$.",
       "promptHtml": "Cache של 32 בלוקים בגודל 16 בתים, direct mapped. באיזה בלוק תשב הכתובת <code class=\"tok\" dir=\"ltr\">4DA4H</code>?",
       "explainHtml": "מספר הבלוק בזיכרון הוא <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mn>4</mn><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow><mn>16</mn></msub><mo>=</mo><mn>1242</mn></mrow><annotation encoding=\"application/x-tex\">\\mathrm{4DA}_{16}=1242</annotation></semantics></math></span>. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1242</mn><mo>=</mo><mn>38</mn><mo>⋅</mo><mn>32</mn><mo>+</mo><mn>26</mn></mrow><annotation encoding=\"application/x-tex\">1242=38\\cdot32+26</annotation></semantics></math></span>, לכן בלוק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>26</mn></mrow><annotation encoding=\"application/x-tex\">26</annotation></semantics></math></span>."
      },
      "recap": "direct: מספר הבלוק בזיכרון מודולו מספר הבלוקים.",
      "recapHtml": "direct: מספר הבלוק בזיכרון מודולו מספר הבלוקים."
     },
     {
      "id": "C03-Q2",
      "step": {
       "type": "numeric",
       "prompt": "אותו Cache (32 בלוקים של 16 בתים), והפעם 4-way. לאיזה set שייכת הכתובת `4DA4H`?",
       "answer": 2,
       "tol": 0,
       "explain": "$32/4=8$ sets. $1242=155\\cdot8+2$, לכן set $2$.",
       "promptHtml": "אותו Cache (32 בלוקים של 16 בתים), והפעם 4-way. לאיזה set שייכת הכתובת <code class=\"tok\" dir=\"ltr\">4DA4H</code>?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>32</mn><mi mathvariant=\"normal\">/</mi><mn>4</mn><mo>=</mo><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">32/4=8</annotation></semantics></math></span> sets. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1242</mn><mo>=</mo><mn>155</mn><mo>⋅</mo><mn>8</mn><mo>+</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">1242=155\\cdot8+2</annotation></semantics></math></span>, לכן set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span>."
      },
      "recap": "set = מספר הבלוק בזיכרון מודולו מספר ה-sets.",
      "recapHtml": "set = מספר הבלוק בזיכרון מודולו מספר ה-sets."
     },
     {
      "id": "C03-Q3",
      "step": {
       "type": "numeric",
       "prompt": "בהמשך (4-way, ה-Cache ריק): באיזה מספר בלוק ב-Cache תשב הכתובת `4DA4H`?",
       "answer": 8,
       "tol": 0,
       "explain": "ב-set $2$ הבלוקים הם $2\\cdot4=8$ עד $11$. כולם פנויים, לכן בלוק $8$.",
       "promptHtml": "בהמשך (4-way, ה-Cache ריק): באיזה מספר בלוק ב-Cache תשב הכתובת <code class=\"tok\" dir=\"ltr\">4DA4H</code>?",
       "explainHtml": "ב-set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span> הבלוקים הם <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mo>⋅</mo><mn>4</mn><mo>=</mo><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">2\\cdot4=8</annotation></semantics></math></span> עד <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>11</mn></mrow><annotation encoding=\"application/x-tex\">11</annotation></semantics></math></span>. כולם פנויים, לכן בלוק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span>."
      },
      "recap": "הבלוק הראשון של set s הוא s*N.",
      "recapHtml": "הבלוק הראשון של set s הוא s*N."
     },
     {
      "id": "C03-Q4",
      "question": "Cache ריק של 32 בלוקים בגודל 16 בתים, 2-way. לאן נכנסת הכתובת `4E56H`?",
      "options": [
       {
        "id": "a",
        "value": "set 5, block 5",
        "type": "text",
        "html": "set 5, block 5"
       },
       {
        "id": "b",
        "value": "set 6, block 12",
        "type": "text",
        "html": "set 6, block 12"
       },
       {
        "id": "c",
        "value": "set 5, block 20",
        "type": "text",
        "html": "set 5, block 20"
       },
       {
        "id": "d",
        "value": "set 5, block 10",
        "type": "text",
        "html": "set 5, block 10"
       }
      ],
      "correctId": "d",
      "explanation": "יש $16$ sets, ו-$\\mathrm{4E5}_{16}=1253$ נותן שארית $5$. ב-2-way הבלוקים של set $5$ הם $10$ ו-$11$. בלוק $5$ שוכח לכפול ב-$2$, בלוק $20$ כופל ב-$4$, ו-set $6$ לוקח את ספרת ה-byte במקום ספרת מספר הבלוק.",
      "recap": "2-way: set s מתחיל בבלוק 2s.",
      "questionHtml": "Cache ריק של 32 בלוקים בגודל 16 בתים, 2-way. לאן נכנסת הכתובת <code class=\"tok\" dir=\"ltr\">4E56H</code>?",
      "explanationHtml": "יש <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">16</annotation></semantics></math></span> sets, ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mn>4</mn><mi mathvariant=\"normal\">E</mi><mn>5</mn></mrow><mn>16</mn></msub><mo>=</mo><mn>1253</mn></mrow><annotation encoding=\"application/x-tex\">\\mathrm{4E5}_{16}=1253</annotation></semantics></math></span> נותן שארית <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span>. ב-2-way הבלוקים של set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> הם <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>10</mn></mrow><annotation encoding=\"application/x-tex\">10</annotation></semantics></math></span> ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>11</mn></mrow><annotation encoding=\"application/x-tex\">11</annotation></semantics></math></span>. בלוק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> שוכח לכפול ב-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span>, בלוק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>20</mn></mrow><annotation encoding=\"application/x-tex\">20</annotation></semantics></math></span> כופל ב-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">4</annotation></semantics></math></span>, ו-set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn></mrow><annotation encoding=\"application/x-tex\">6</annotation></semantics></math></span> לוקח את ספרת ה-byte במקום ספרת מספר הבלוק.",
      "recapHtml": "2-way: set s מתחיל בבלוק 2s."
     },
     {
      "id": "C03-Q5",
      "step": {
       "type": "text",
       "prompt": "Cache של 32 בלוקים בגודל 16 בתים, 4-way. מהו ה-TAG של הכתובת `4E56H`? כתבו בהקסה.",
       "accept": [
        "9c",
        "9ch",
        "0x9c"
       ],
       "normalize": "lower",
       "explain": "$8$ sets. $1253=156\\cdot8+5$, לכן set $5$ ו-TAG $156$, שהוא `9CH`.",
       "promptHtml": "Cache של 32 בלוקים בגודל 16 בתים, 4-way. מהו ה-TAG של הכתובת <code class=\"tok\" dir=\"ltr\">4E56H</code>? כתבו בהקסה.",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> sets. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1253</mn><mo>=</mo><mn>156</mn><mo>⋅</mo><mn>8</mn><mo>+</mo><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">1253=156\\cdot8+5</annotation></semantics></math></span>, לכן set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> ו-TAG <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>156</mn></mrow><annotation encoding=\"application/x-tex\">156</annotation></semantics></math></span>, שהוא <code class=\"tok\" dir=\"ltr\">9CH</code>."
      },
      "recap": "TAG = המנה אחרי חלוקה במספר ה-sets.",
      "recapHtml": "TAG = המנה אחרי חלוקה במספר ה-sets."
     },
     {
      "id": "C03-Q6",
      "question": "Cache מסוג fully associative, ריק, בלוקים של 16 בתים. קוראים מהכתובת `4E56H`. מה יקרה?",
      "options": [
       {
        "id": "a",
        "value": "הנתון ייכנס לבלוק 0, עם TAG `4E5H`",
        "type": "text",
        "html": "הנתון ייכנס לבלוק 0, עם TAG <code class=\"tok\" dir=\"ltr\">4E5H</code>"
       },
       {
        "id": "b",
        "value": "הנתון ייכנס לבלוק 5, עם TAG `4E5H`",
        "type": "text",
        "html": "הנתון ייכנס לבלוק 5, עם TAG <code class=\"tok\" dir=\"ltr\">4E5H</code>"
       },
       {
        "id": "c",
        "value": "הנתון ייכנס לבלוק 0, עם TAG `4E56H`",
        "type": "text",
        "html": "הנתון ייכנס לבלוק 0, עם TAG <code class=\"tok\" dir=\"ltr\">4E56H</code>"
       },
       {
        "id": "d",
        "value": "הנתון ייכנס לבלוק 6, עם TAG `4EH`",
        "type": "text",
        "html": "הנתון ייכנס לבלוק 6, עם TAG <code class=\"tok\" dir=\"ltr\">4EH</code>"
       }
      ],
      "correctId": "a",
      "explanation": "ב-fully associative אין sets: תופסים את הבלוק הפנוי הראשון, בלוק 0. ה-TAG הוא הכתובת בלי ספרת ה-byte. `4E56H` כ-TAG כולל בטעות את ה-byte, ובלוקים 5 או 6 נגזרים מסיביות של הכתובת, מה שקורה רק בשיטות עם set.",
      "recap": "fully associative: הבלוק הפנוי הראשון.",
      "questionHtml": "Cache מסוג fully associative, ריק, בלוקים של 16 בתים. קוראים מהכתובת <code class=\"tok\" dir=\"ltr\">4E56H</code>. מה יקרה?",
      "explanationHtml": "ב-fully associative אין sets: תופסים את הבלוק הפנוי הראשון, בלוק 0. ה-TAG הוא הכתובת בלי ספרת ה-byte. <code class=\"tok\" dir=\"ltr\">4E56H</code> כ-TAG כולל בטעות את ה-byte, ובלוקים 5 או 6 נגזרים מסיביות של הכתובת, מה שקורה רק בשיטות עם set.",
      "recapHtml": "fully associative: הבלוק הפנוי הראשון."
     }
    ]
   },
   {
    "id": "C04",
    "order": 4,
    "icon": "🔁",
    "title": "LRU: את מי זורקים",
    "goal": "אחרי השלב הזה אפשר לעדכן מוני LRU ולדעת איזה בלוק מפונה כשה-set מלא.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>ב-N-way וב-fully associative צריך להחליט את מי לזרוק. <b>LRU</b> (Least Recently Used) זורק את מי שלא נגעו בו הכי הרבה זמן. לכל בלוק מונה: <b>0 = נגעו בו הכי לאחרונה</b>, ומספר גדול יותר = ישן יותר.</p>\n    <div class=\"lesson-rule\">🔑 <b>עדכון אחרי כל גישה (רק בתוך ה-set):</b><br>\n    <b>HIT</b>: מי שהמונה שלו קטן מהמונה הישן של הבלוק שנגעו בו עולה ב-1, הבלוק עצמו הופך ל-0, והשאר לא משתנים.<br>\n    <b>MISS</b> עם מקום פנוי: נכנסים לבלוק הפנוי עם 0, וכל התפוסים עולים ב-1.<br>\n    <b>MISS</b> ב-set מלא: מפנים את בעל המונה הגדול ביותר, החדש מקבל 0, והשאר עולים ב-1.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> set של 4 בלוקים, קוראים A, B, C ואז שוב A:\n<pre>access   A  B  C\nread A   0  -  -\nread B   1  0  -\nread C   2  1  0\nread A   0  2  1   (hit)</pre></div>\n    <div class=\"lesson-trap\">⚠️ set מלא אפשרי גם כשיש ב-Cache בלוקים פנויים ב-sets אחרים. ב-N-way אסור לעבור ל-set אחר. ב-direct mapped אין מה לבחור: זורקים את מי שיושב שם.</div>"
    },
    "questions": [
     {
      "id": "C04-Q1",
      "question": "set מלא של 4 בלוקים עם המונים: A=2, B=0, C=3, D=1. מגיעה החטאה על בלוק חדש E. את מי מפנים?",
      "options": [
       {
        "id": "a",
        "value": "את B",
        "type": "text",
        "html": "את B"
       },
       {
        "id": "b",
        "value": "את C",
        "type": "text",
        "html": "את C"
       },
       {
        "id": "c",
        "value": "את A",
        "type": "text",
        "html": "את A"
       },
       {
        "id": "d",
        "value": "את D",
        "type": "text",
        "html": "את D"
       }
      ],
      "correctId": "b",
      "explanation": "מפנים את בעל המונה הגדול ביותר, C עם 3. B עם 0 הוא דווקא האחרון שנגעו בו. A ו-D חדשים יותר מ-C. האות לא קשורה לסדר הגישות, רק המונה.",
      "recap": "מפנים את המונה הגדול ביותר.",
      "questionHtml": "set מלא של 4 בלוקים עם המונים: A=2, B=0, C=3, D=1. מגיעה החטאה על בלוק חדש E. את מי מפנים?",
      "explanationHtml": "מפנים את בעל המונה הגדול ביותר, C עם 3. B עם 0 הוא דווקא האחרון שנגעו בו. A ו-D חדשים יותר מ-C. האות לא קשורה לסדר הגישות, רק המונה.",
      "recapHtml": "מפנים את המונה הגדול ביותר."
     },
     {
      "id": "C04-Q2",
      "question": "אותו set (A=2, B=0, C=3, D=1). E נכנס במקום C. מה המונים אחרי כן?",
      "options": [
       {
        "id": "a",
        "value": "A=2, B=0, E=0, D=1",
        "type": "text",
        "html": "A=2, B=0, E=0, D=1"
       },
       {
        "id": "b",
        "value": "A=2, B=0, E=3, D=1",
        "type": "text",
        "html": "A=2, B=0, E=3, D=1"
       },
       {
        "id": "c",
        "value": "A=3, B=1, E=0, D=2",
        "type": "text",
        "html": "A=3, B=1, E=0, D=2"
       },
       {
        "id": "d",
        "value": "A=1, B=3, E=0, D=2",
        "type": "text",
        "html": "A=1, B=3, E=0, D=2"
       }
      ],
      "correctId": "c",
      "explanation": "E מקבל 0 וכל השאר עולים ב-1. אם משאירים את השאר, מקבלים שני בלוקים עם 0, ואי אפשר. E=3 נותן לבלוק החדש את הגיל של זה שיצא. A=1, B=3 משנה את הסדר ביניהם בלי סיבה.",
      "recap": "חדש = 0, כל השאר ב-set עולים ב-1.",
      "questionHtml": "אותו set (A=2, B=0, C=3, D=1). E נכנס במקום C. מה המונים אחרי כן?",
      "explanationHtml": "E מקבל 0 וכל השאר עולים ב-1. אם משאירים את השאר, מקבלים שני בלוקים עם 0, ואי אפשר. E=3 נותן לבלוק החדש את הגיל של זה שיצא. A=1, B=3 משנה את הסדר ביניהם בלי סיבה.",
      "recapHtml": "חדש = 0, כל השאר ב-set עולים ב-1."
     },
     {
      "id": "C04-Q3",
      "question": "שוב A=2, B=0, C=3, D=1, אבל הפעם קוראים את A (פגיעה). מה המונים אחרי כן?",
      "options": [
       {
        "id": "a",
        "value": "A=0, B=1, C=3, D=2",
        "type": "text",
        "html": "A=0, B=1, C=3, D=2"
       },
       {
        "id": "b",
        "value": "A=0, B=1, C=4, D=2",
        "type": "text",
        "html": "A=0, B=1, C=4, D=2"
       },
       {
        "id": "c",
        "value": "A=0, B=0, C=3, D=1",
        "type": "text",
        "html": "A=0, B=0, C=3, D=1"
       },
       {
        "id": "d",
        "value": "A=3, B=0, C=2, D=1",
        "type": "text",
        "html": "A=3, B=0, C=2, D=1"
       }
      ],
      "correctId": "a",
      "explanation": "המונה הישן של A הוא 2. רק מי שמתחתיו (B ו-D) עולה ב-1, ו-C נשאר 3. ערך 4 לא קיים ב-4 בלוקים. השארת B=0 יוצרת שני אפסים. A=3 מסמן את A כישן ביותר, ההפך ממה שקרה.",
      "recap": "ב-HIT עולים רק המונים הקטנים מהישן.",
      "questionHtml": "שוב A=2, B=0, C=3, D=1, אבל הפעם קוראים את A (פגיעה). מה המונים אחרי כן?",
      "explanationHtml": "המונה הישן של A הוא 2. רק מי שמתחתיו (B ו-D) עולה ב-1, ו-C נשאר 3. ערך 4 לא קיים ב-4 בלוקים. השארת B=0 יוצרת שני אפסים. A=3 מסמן את A כישן ביותר, ההפך ממה שקרה.",
      "recapHtml": "ב-HIT עולים רק המונים הקטנים מהישן."
     },
     {
      "id": "C04-Q4",
      "step": {
       "type": "numeric",
       "prompt": "Cache fully associative של 4 בלוקים, ריק. ניגשים לבלוקים של הזיכרון לפי הסדר: `1, 2, 3, 4, 1, 5, 2`. כמה החטאות?",
       "answer": 6,
       "tol": 0,
       "explain": "1, 2, 3, 4 הן החטאות. 1 היא פגיעה. 5 היא החטאה ומפנה את 2 (הישן ביותר). 2 היא שוב החטאה ומפנה את 3. סך הכל 6.",
       "promptHtml": "Cache fully associative של 4 בלוקים, ריק. ניגשים לבלוקים של הזיכרון לפי הסדר: <code class=\"tok\" dir=\"ltr\">1, 2, 3, 4, 1, 5, 2</code>. כמה החטאות?",
       "explainHtml": "1, 2, 3, 4 הן החטאות. 1 היא פגיעה. 5 היא החטאה ומפנה את 2 (הישן ביותר). 2 היא שוב החטאה ומפנה את 3. סך הכל 6."
      },
      "recap": "אחרי פגיעה הסדר של הישנים משתנה.",
      "recapHtml": "אחרי פגיעה הסדר של הישנים משתנה."
     },
     {
      "id": "C04-Q5",
      "step": {
       "type": "numeric",
       "prompt": "Cache ריק של 8 בלוקים בגודל 8 בתים, 2-way (4 sets). קוראים מהכתובות (בהקסה) `00, 20, 00, 40, 20`. מהו ה-HIT RATE באחוזים?",
       "answer": 20,
       "tol": 0,
       "explain": "כל הכתובות נופלות ב-set 0. `00` החטאה, `20` החטאה, `00` פגיעה, `40` החטאה שמפנה את `20`, ו-`20` החטאה שמפנה את `00`. פגיעה אחת מתוך 5.",
       "promptHtml": "Cache ריק של 8 בלוקים בגודל 8 בתים, 2-way (4 sets). קוראים מהכתובות (בהקסה) <code class=\"tok\" dir=\"ltr\">00, 20, 00, 40, 20</code>. מהו ה-HIT RATE באחוזים?",
       "explainHtml": "כל הכתובות נופלות ב-set 0. <code class=\"tok\" dir=\"ltr\">00</code> החטאה, <code class=\"tok\" dir=\"ltr\">20</code> החטאה, <code class=\"tok\" dir=\"ltr\">00</code> פגיעה, <code class=\"tok\" dir=\"ltr\">40</code> החטאה שמפנה את <code class=\"tok\" dir=\"ltr\">20</code>, ו-<code class=\"tok\" dir=\"ltr\">20</code> החטאה שמפנה את <code class=\"tok\" dir=\"ltr\">00</code>. פגיעה אחת מתוך 5."
      },
      "recap": "רק הבלוקים של אותו set מתחרים.",
      "recapHtml": "רק הבלוקים של אותו set מתחרים."
     },
     {
      "id": "C04-Q6",
      "step": {
       "type": "order",
       "prompt": "סדרו את מה שקורה בהחטאה כשה-set מלא.",
       "lines": [
        "משווים את ה-TAG של הכתובת לכל הבלוקים ב-set ואין התאמה",
        "בוחרים לפינוי את הבלוק עם מונה ה-LRU הגדול ביותר",
        "מביאים את הבלוק החדש מהזיכרון לאותו מקום ורושמים את ה-TAG שלו",
        "מאפסים את המונה של החדש ומעלים ב-1 את השאר"
       ],
       "explain": "קודם מגלים שזו החטאה, אז בוחרים את מי לפנות, מביאים את הבלוק החדש למקומו, ולבסוף מעדכנים מונים.",
       "promptHtml": "סדרו את מה שקורה בהחטאה כשה-set מלא.",
       "explainHtml": "קודם מגלים שזו החטאה, אז בוחרים את מי לפנות, מביאים את הבלוק החדש למקומו, ולבסוף מעדכנים מונים.",
       "linesHtml": [
        "משווים את ה-TAG של הכתובת לכל הבלוקים ב-set ואין התאמה",
        "בוחרים לפינוי את הבלוק עם מונה ה-LRU הגדול ביותר",
        "מביאים את הבלוק החדש מהזיכרון לאותו מקום ורושמים את ה-TAG שלו",
        "מאפסים את המונה של החדש ומעלים ב-1 את השאר"
       ]
      },
      "recap": "מגלים, בוחרים, מביאים, מעדכנים.",
      "recapHtml": "מגלים, בוחרים, מביאים, מעדכנים."
     }
    ]
   },
   {
    "id": "C05",
    "order": 5,
    "icon": "🔄",
    "title": "טבלה ל-CODE CACHE של לולאה",
    "goal": "אחרי השלב הזה אפשר למלא טבלת Cache לתוכנית עם לולאה ולחשב HIT RATE.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>ב-<b>code cache</b> שומרים הוראות. ב-MIPS כל הוראה היא 4 בתים, ולכן בבלוק של 16 בתים יש 4 הוראות.</p>\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b><br>\n    1. כותבים כתובת לכל הוראה (קופצים ב-4).<br>\n    2. מקבצים לבלוקים של זיכרון, ולכל בלוק מחשבים set, בלוק ב-Cache ו-TAG.<br>\n    3. מספר השליפות = הוראות שלפני הלולאה + מספר האיטרציות כפול הוראות הלולאה.<br>\n    4. אם לאף set אין יותר בלוקים מ-N, שום דבר לא מפונה: החטאה אחת לכל בלוק.<br>\n    5. HIT RATE = (שליפות פחות החטאות) חלקי שליפות.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> 5 הוראות מכתובת <code>100CH</code>. הוראות 1 ו-2 לפני הלולאה, 3 עד 5 בלולאה, 4 איטרציות.\n<pre>address  instr\n100C     1\n1010     2\n1014     3   loop\n1018     4   loop\n101C     5   loop</pre>\n    בלוקים: <code>1000H</code> (הוראה 1) ו-<code>1010H</code> (הוראות 2 עד 5). שליפות: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mo>+</mo><mn>4</mn><mo>⋅</mo><mn>3</mn><mo>=</mo><mn>14</mn></mrow><annotation encoding=\"application/x-tex\">2+4\\cdot3=14</annotation></semantics></math></span>, החטאות: 2, ולכן <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>I</mi><mi>T</mi><mtext> </mtext><mi>R</mi><mi>A</mi><mi>T</mi><mi>E</mi><mo>=</mo><mn>12</mn><mi mathvariant=\"normal\">/</mi><mn>14</mn><mo>=</mo><mn>85.7</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">HIT\\ RATE=12/14=85.7\\%</annotation></semantics></math></span>.</div>\n    <div class=\"lesson-trap\">⚠️ הבלוק מתחיל בכתובת שמתחלקת ב-16, לא בתחילת התוכנית. כאן ההוראה הראשונה יושבת לבד בסוף בלוק. ב-code cache רק קוראים, אף פעם לא כותבים.</div>"
    },
    "questions": [
     {
      "id": "C05-Q1",
      "step": {
       "type": "text",
       "prompt": "תוכנית של 9 הוראות מתחילה בכתובת `3008H`. הוראות 1 עד 3 לפני הלולאה, הוראות 4 עד 9 הן הלולאה, והיא מתבצעת 8 פעמים. מה הכתובת של הוראה מספר 5 (בהקסה)?",
       "accept": [
        "3018",
        "3018h",
        "0x3018"
       ],
       "normalize": "lower",
       "explain": "הוראה 5 נמצאת 4 הוראות אחרי הראשונה, כלומר 16 בתים: `3008H + 10H = 3018H`.",
       "promptHtml": "תוכנית של 9 הוראות מתחילה בכתובת <code class=\"tok\" dir=\"ltr\">3008H</code>. הוראות 1 עד 3 לפני הלולאה, הוראות 4 עד 9 הן הלולאה, והיא מתבצעת 8 פעמים. מה הכתובת של הוראה מספר 5 (בהקסה)?",
       "explainHtml": "הוראה 5 נמצאת 4 הוראות אחרי הראשונה, כלומר 16 בתים: <code class=\"tok\" dir=\"ltr\">3008H + 10H = 3018H</code>."
      },
      "recap": "כתובת הוראה k: ההתחלה ועוד 4 כפול (k-1).",
      "recapHtml": "כתובת הוראה k: ההתחלה ועוד 4 כפול (k-1)."
     },
     {
      "id": "C05-Q2",
      "step": {
       "type": "numeric",
       "prompt": "אותה תוכנית (9 הוראות מכתובת `3008H`), בלוקים של 16 בתים. כמה בלוקים שונים של זיכרון היא תופסת?",
       "answer": 3,
       "tol": 0,
       "explain": "`3000H`: הוראות 1,2. `3010H`: הוראות 3 עד 6. `3020H`: הוראות 7 עד 9.",
       "promptHtml": "אותה תוכנית (9 הוראות מכתובת <code class=\"tok\" dir=\"ltr\">3008H</code>), בלוקים של 16 בתים. כמה בלוקים שונים של זיכרון היא תופסת?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">3000H</code>: הוראות 1,2. <code class=\"tok\" dir=\"ltr\">3010H</code>: הוראות 3 עד 6. <code class=\"tok\" dir=\"ltr\">3020H</code>: הוראות 7 עד 9."
      },
      "recap": "מקבצים לפי גבולות של 16.",
      "recapHtml": "מקבצים לפי גבולות של 16."
     },
     {
      "id": "C05-Q3",
      "question": "ה-Cache: 512 בתים, בלוקים של 16, 4-way, ריק. באיזה set ובלוק יושבות הוראות 7 עד 9 (הבלוק `3020H`)?",
      "options": [
       {
        "id": "a",
        "value": "set 2, block 2",
        "type": "text",
        "html": "set 2, block 2"
       },
       {
        "id": "b",
        "value": "set 1, block 4",
        "type": "text",
        "html": "set 1, block 4"
       },
       {
        "id": "c",
        "value": "set 2, block 8",
        "type": "text",
        "html": "set 2, block 8"
       },
       {
        "id": "d",
        "value": "set 0, block 2",
        "type": "text",
        "html": "set 0, block 2"
       }
      ],
      "correctId": "c",
      "explanation": "$8$ sets. $\\mathrm{302}_{16}=770$ נותן שארית $2$, והבלוק הראשון של set $2$ הוא $2\\cdot4=8$. בלוק $2$ שוכח לכפול ב-$4$, set $1$ הוא של הבלוק `3010H`, ו-set $0$ הוא של הבלוק `3000H`.",
      "recap": "בלוק ב-Cache = set כפול N ועוד המקום בתוך ה-set.",
      "questionHtml": "ה-Cache: 512 בתים, בלוקים של 16, 4-way, ריק. באיזה set ובלוק יושבות הוראות 7 עד 9 (הבלוק <code class=\"tok\" dir=\"ltr\">3020H</code>)?",
      "explanationHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> sets. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mn>302</mn><mn>16</mn></msub><mo>=</mo><mn>770</mn></mrow><annotation encoding=\"application/x-tex\">\\mathrm{302}_{16}=770</annotation></semantics></math></span> נותן שארית <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span>, והבלוק הראשון של set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span> הוא <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mo>⋅</mo><mn>4</mn><mo>=</mo><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">2\\cdot4=8</annotation></semantics></math></span>. בלוק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span> שוכח לכפול ב-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">4</annotation></semantics></math></span>, set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">1</annotation></semantics></math></span> הוא של הבלוק <code class=\"tok\" dir=\"ltr\">3010H</code>, ו-set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">0</annotation></semantics></math></span> הוא של הבלוק <code class=\"tok\" dir=\"ltr\">3000H</code>.",
      "recapHtml": "בלוק ב-Cache = set כפול N ועוד המקום בתוך ה-set."
     },
     {
      "id": "C05-Q4",
      "step": {
       "type": "numeric",
       "prompt": "כמה שליפות הוראה יש בסך הכל בתוכנית (3 לפני הלולאה, 6 בלולאה, 8 איטרציות)?",
       "answer": 51,
       "tol": 0,
       "explain": "$3+8\\cdot6=51$.",
       "promptHtml": "כמה שליפות הוראה יש בסך הכל בתוכנית (3 לפני הלולאה, 6 בלולאה, 8 איטרציות)?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mo>+</mo><mn>8</mn><mo>⋅</mo><mn>6</mn><mo>=</mo><mn>51</mn></mrow><annotation encoding=\"application/x-tex\">3+8\\cdot6=51</annotation></semantics></math></span>."
      },
      "recap": "לפני הלולאה ועוד איטרציות כפול אורך הלולאה.",
      "recapHtml": "לפני הלולאה ועוד איטרציות כפול אורך הלולאה."
     },
     {
      "id": "C05-Q5",
      "step": {
       "type": "numeric",
       "prompt": "מהו ה-HIT RATE של התוכנית הזו באחוזים? (ה-Cache ריק בהתחלה, עגלו לשתי ספרות אחרי הנקודה.)",
       "answer": 94.12,
       "tol": 0.01,
       "explain": "$3$ בלוקים, כל אחד ב-set אחר, לכן $3$ החטאות בלבד: $48/51=94.12\\%$.",
       "promptHtml": "מהו ה-HIT RATE של התוכנית הזו באחוזים? (ה-Cache ריק בהתחלה, עגלו לשתי ספרות אחרי הנקודה.)",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">3</annotation></semantics></math></span> בלוקים, כל אחד ב-set אחר, לכן <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">3</annotation></semantics></math></span> החטאות בלבד: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>48</mn><mi mathvariant=\"normal\">/</mi><mn>51</mn><mo>=</mo><mn>94.12</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">48/51=94.12\\%</annotation></semantics></math></span>."
      },
      "recap": "החטאה אחת לכל בלוק כשאין פינוי.",
      "recapHtml": "החטאה אחת לכל בלוק כשאין פינוי."
     }
    ]
   },
   {
    "id": "C06",
    "order": 6,
    "icon": "📊",
    "title": "DATA CACHE למערך",
    "goal": "אחרי השלב הזה אפשר לחשב HIT RATE לסריקה של מערך ולדעת מה נשאר ב-Cache בסוף.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <div class=\"lesson-rule\">🔑 <b>המתכון לסריקה אחת של מערך:</b><br>\n    1. איברים בבלוק = גודל בלוק חלקי גודל איבר.<br>\n    2. בודקים אם כתובת ההתחלה מתחלקת בגודל הבלוק. אם לא, בבלוק הראשון יש פחות איברים.<br>\n    3. החטאות = מספר הבלוקים שהמערך נוגע בהם.<br>\n    4. HIT RATE = (גישות פחות החטאות) חלקי גישות.<br>\n    5. מה נשאר בסוף: בלוקים עוקבים הולכים ל-sets עוקבים, ובכל set נשארים N האחרונים (LRU=0 לאחרון).</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> <code>float d[40]</code> (4 בתים) מהכתובת <code>3030H</code>, בלוקים של 64. הבלוק מתחיל ב-<code>3000H</code>, ולכן בבלוק הראשון רק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\">(</mo><mn>64</mn><mo>−</mo><mn>48</mn><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">/</mi><mn>4</mn><mo>=</mo><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">(64-48)/4=4</annotation></semantics></math></span> איברים. נשארו 36: שני בלוקים מלאים של 16 ועוד 4. סך הכל 4 החטאות, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>36</mn><mi mathvariant=\"normal\">/</mi><mn>40</mn><mo>=</mo><mn>90</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">36/40=90\\%</annotation></semantics></math></span>.</div>\n    <div class=\"lesson-trap\">⚠️ קוראים בשאלה מה גודל האיבר. <code>float</code> הוא 4 בתים, אבל בחלק מהשאלות WORD הוא 16 סיביות, כלומר 2 בתים. וגם: כשקוראים איבר ואז כותבים אותו, אלה <b>שתי</b> גישות.</div>"
    },
    "questions": [
     {
      "id": "C06-Q1",
      "step": {
       "type": "numeric",
       "prompt": "`float a[60]` (4 בתים לאיבר) מתחיל בכתובת `1000H`. בלוקים של 32 בתים, ה-Cache ריק. קוראים את כל המערך פעם אחת. כמה החטאות?",
       "answer": 8,
       "tol": 0,
       "explain": "$60\\cdot4=240$ בתים, והמערך מתחיל בתחילת בלוק: $240/32=7.5$, כלומר $8$ בלוקים.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">float a[60]</code> (4 בתים לאיבר) מתחיל בכתובת <code class=\"tok\" dir=\"ltr\">1000H</code>. בלוקים של 32 בתים, ה-Cache ריק. קוראים את כל המערך פעם אחת. כמה החטאות?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>60</mn><mo>⋅</mo><mn>4</mn><mo>=</mo><mn>240</mn></mrow><annotation encoding=\"application/x-tex\">60\\cdot4=240</annotation></semantics></math></span> בתים, והמערך מתחיל בתחילת בלוק: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>240</mn><mi mathvariant=\"normal\">/</mi><mn>32</mn><mo>=</mo><mn>7.5</mn></mrow><annotation encoding=\"application/x-tex\">240/32=7.5</annotation></semantics></math></span>, כלומר <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> בלוקים."
      },
      "recap": "בלוק חלקי בסוף גם הוא החטאה.",
      "recapHtml": "בלוק חלקי בסוף גם הוא החטאה."
     },
     {
      "id": "C06-Q2",
      "step": {
       "type": "numeric",
       "prompt": "מהו ה-HIT RATE של הסריקה הזו (60 קריאות) באחוזים? עגלו לשתי ספרות.",
       "answer": 86.67,
       "tol": 0.01,
       "explain": "$(60-8)/60=86.67\\%$.",
       "promptHtml": "מהו ה-HIT RATE של הסריקה הזו (60 קריאות) באחוזים? עגלו לשתי ספרות.",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\">(</mo><mn>60</mn><mo>−</mo><mn>8</mn><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">/</mi><mn>60</mn><mo>=</mo><mn>86.67</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">(60-8)/60=86.67\\%</annotation></semantics></math></span>."
      },
      "recap": "מחלקים במספר הגישות.",
      "recapHtml": "מחלקים במספר הגישות."
     },
     {
      "id": "C06-Q3",
      "step": {
       "type": "numeric",
       "prompt": "`float x[40]` מתחיל בכתובת `2010H`, בלוקים של 64 בתים. כמה איברים נמצאים בבלוק הראשון?",
       "answer": 12,
       "tol": 0,
       "explain": "הבלוק הוא `2000H` עד `203FH`. מ-`2010H` נשארים 48 בתים, כלומר 12 איברים.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">float x[40]</code> מתחיל בכתובת <code class=\"tok\" dir=\"ltr\">2010H</code>, בלוקים של 64 בתים. כמה איברים נמצאים בבלוק הראשון?",
       "explainHtml": "הבלוק הוא <code class=\"tok\" dir=\"ltr\">2000H</code> עד <code class=\"tok\" dir=\"ltr\">203FH</code>. מ-<code class=\"tok\" dir=\"ltr\">2010H</code> נשארים 48 בתים, כלומר 12 איברים."
      },
      "recap": "מערך לא מיושר: פחות איברים בבלוק הראשון.",
      "recapHtml": "מערך לא מיושר: פחות איברים בבלוק הראשון."
     },
     {
      "id": "C06-Q4",
      "step": {
       "type": "numeric",
       "prompt": "אותו מערך `x[40]` מ-`2010H`, בלוקים של 64. כמה החטאות בסריקה אחת (ה-Cache ריק)?",
       "answer": 3,
       "tol": 0,
       "explain": "$12$ איברים בבלוק הראשון, אחריו $16$, ובשלישי $12$. שלושה בלוקים.",
       "promptHtml": "אותו מערך <code class=\"tok\" dir=\"ltr\">x[40]</code> מ-<code class=\"tok\" dir=\"ltr\">2010H</code>, בלוקים של 64. כמה החטאות בסריקה אחת (ה-Cache ריק)?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>12</mn></mrow><annotation encoding=\"application/x-tex\">12</annotation></semantics></math></span> איברים בבלוק הראשון, אחריו <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">16</annotation></semantics></math></span>, ובשלישי <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>12</mn></mrow><annotation encoding=\"application/x-tex\">12</annotation></semantics></math></span>. שלושה בלוקים."
      },
      "recap": "סופרים בלוקים לפי גבולות אמיתיים.",
      "recapHtml": "סופרים בלוקים לפי גבולות אמיתיים."
     },
     {
      "id": "C06-Q5",
      "question": "`int a[20]` (4 בתים), מתחיל בתחילת בלוק, בלוקים של 16 בתים, ה-Cache ריק. הלולאה מבצעת לכל איבר `a[i] = a[i] + 1`. מה ה-HIT RATE?",
      "options": [
       {
        "id": "a",
        "value": "75%",
        "type": "text",
        "html": "75%"
       },
       {
        "id": "b",
        "value": "87.5%",
        "type": "text",
        "html": "87.5%"
       },
       {
        "id": "c",
        "value": "50%",
        "type": "text",
        "html": "50%"
       },
       {
        "id": "d",
        "value": "12.5%",
        "type": "text",
        "html": "12.5%"
       }
      ],
      "correctId": "b",
      "explanation": "לכל איבר קריאה וכתיבה, $40$ גישות. $5$ בלוקים, $5$ החטאות: $35/40=87.5\\%$. $75\\%$ סופר רק את הקריאות. $50\\%$ מניח שכל קריאה מחטיאה ורק הכתיבה פוגעת, אבל כל החטאה מביאה בלוק של $4$ איברים. $12.5\\%$ הוא שיעור ההחטאות.",
      "recap": "קריאה וכתיבה של אותו איבר הן שתי גישות, השנייה תמיד פגיעה.",
      "questionHtml": "<code class=\"tok\" dir=\"ltr\">int a[20]</code> (4 בתים), מתחיל בתחילת בלוק, בלוקים של 16 בתים, ה-Cache ריק. הלולאה מבצעת לכל איבר <code class=\"tok\" dir=\"ltr\">a[i] = a[i] + 1</code>. מה ה-HIT RATE?",
      "explanationHtml": "לכל איבר קריאה וכתיבה, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>40</mn></mrow><annotation encoding=\"application/x-tex\">40</annotation></semantics></math></span> גישות. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> בלוקים, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span> החטאות: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>35</mn><mi mathvariant=\"normal\">/</mi><mn>40</mn><mo>=</mo><mn>87.5</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">35/40=87.5\\%</annotation></semantics></math></span>. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>75</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">75\\%</annotation></semantics></math></span> סופר רק את הקריאות. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>50</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">50\\%</annotation></semantics></math></span> מניח שכל קריאה מחטיאה ורק הכתיבה פוגעת, אבל כל החטאה מביאה בלוק של <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">4</annotation></semantics></math></span> איברים. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>12.5</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">12.5\\%</annotation></semantics></math></span> הוא שיעור ההחטאות.",
      "recapHtml": "קריאה וכתיבה של אותו איבר הן שתי גישות, השנייה תמיד פגיעה."
     },
     {
      "id": "C06-Q6",
      "step": {
       "type": "numeric",
       "prompt": "`float d[100]` מ-`20155020H`. Cache של 256 בתים, 8 בלוקים של 32 בתים, 2-way, ריק. אחרי קריאת כל המערך לפי הסדר, ב-set 1 יש שני בלוקים. מה האינדקס של האיבר הראשון בבלוק עם LRU=1?",
       "answer": 64,
       "tol": 0,
       "explain": "המערך מיושר, $8$ איברים בבלוק, $13$ בלוקים (מספרים $0$ עד $12$). מספר הבלוק בזיכרון של `d[0]` נותן set $1$, ולכן ל-set $1$ הולכים בלוקים $0,4,8,12$. נשארים $12$ (LRU=0) ו-$8$ (LRU=1). בלוק $8$ מתחיל באיבר $8\\cdot8=64$.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">float d[100]</code> מ-<code class=\"tok\" dir=\"ltr\">20155020H</code>. Cache של 256 בתים, 8 בלוקים של 32 בתים, 2-way, ריק. אחרי קריאת כל המערך לפי הסדר, ב-set 1 יש שני בלוקים. מה האינדקס של האיבר הראשון בבלוק עם LRU=1?",
       "explainHtml": "המערך מיושר, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> איברים בבלוק, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>13</mn></mrow><annotation encoding=\"application/x-tex\">13</annotation></semantics></math></span> בלוקים (מספרים <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">0</annotation></semantics></math></span> עד <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>12</mn></mrow><annotation encoding=\"application/x-tex\">12</annotation></semantics></math></span>). מספר הבלוק בזיכרון של <code class=\"tok\" dir=\"ltr\">d[0]</code> נותן set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">1</annotation></semantics></math></span>, ולכן ל-set <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">1</annotation></semantics></math></span> הולכים בלוקים <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo separator=\"true\">,</mo><mn>4</mn><mo separator=\"true\">,</mo><mn>8</mn><mo separator=\"true\">,</mo><mn>12</mn></mrow><annotation encoding=\"application/x-tex\">0,4,8,12</annotation></semantics></math></span>. נשארים <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>12</mn></mrow><annotation encoding=\"application/x-tex\">12</annotation></semantics></math></span> (LRU=0) ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> (LRU=1). בלוק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn></mrow><annotation encoding=\"application/x-tex\">8</annotation></semantics></math></span> מתחיל באיבר <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn><mo>⋅</mo><mn>8</mn><mo>=</mo><mn>64</mn></mrow><annotation encoding=\"application/x-tex\">8\\cdot8=64</annotation></semantics></math></span>."
      },
      "recap": "בסוף נשארים N הבלוקים האחרונים של כל set.",
      "recapHtml": "בסוף נשארים N הבלוקים האחרונים של כל set."
     }
    ]
   },
   {
    "id": "C07",
    "order": 7,
    "icon": "✍️",
    "title": "כתיבה וסיבית Dirty",
    "goal": "אחרי השלב הזה אפשר להסביר write back מול write through ולדעת אילו סיביות יש בכל בלוק.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>כשהמעבד <b>כותב</b> נתון יש שתי שיטות:</p>\n    <ul>\n      <li><b>Write through</b>: כל כתיבה הולכת גם ל-Cache וגם לזיכרון. פשוט, אבל כל כתיבה איטית. אין צורך ב-dirty.</li>\n      <li><b>Write back</b>: כותבים רק ל-Cache ומדליקים סיבית <b>Dirty</b> (נקראת גם Modified). הבלוק נכתב לזיכרון רק כשמפנים אותו, ורק אם הוא dirty.</li>\n    </ul>\n    <p>בשאלות כאן מניחים שגם בכתיבה שמחטיאה מביאים קודם את הבלוק ל-Cache.</p>\n    <div class=\"lesson-rule\">🔑 <b>מה יש בכל בלוק חוץ מהנתונים:</b><br>\n    TAG, סיבית <b>Valid</b> (1 = יש בבלוק נתון אמיתי, 0 = הבלוק עדיין ריק), מונה LRU של <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">\\log_2 N</annotation></semantics></math></span> סיביות (ב-N-way), וסיבית Dirty רק ב-data cache בשיטת write back.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> כותבים 5 פעמים לאותו בלוק ואז הוא מפונה. write through: 5 כתיבות לזיכרון. write back: כתיבה אחת של הבלוק.</div>\n    <div class=\"lesson-trap\">⚠️ קריאה לא מדליקה dirty. ב-code cache לא כותבים בכלל, ולכן אין dirty.</div>"
    },
    "questions": [
     {
      "id": "C07-Q1",
      "question": "בשיטת write back, מתי נכתב לזיכרון בלוק שהשתנה?",
      "options": [
       {
        "id": "a",
        "value": "מיד עם כל כתיבה של המעבד",
        "type": "text",
        "html": "מיד עם כל כתיבה של המעבד"
       },
       {
        "id": "b",
        "value": "בקריאה הבאה מאותו בלוק",
        "type": "text",
        "html": "בקריאה הבאה מאותו בלוק"
       },
       {
        "id": "c",
        "value": "כשמפנים אותו מה-Cache",
        "type": "text",
        "html": "כשמפנים אותו מה-Cache"
       },
       {
        "id": "d",
        "value": "אף פעם, הזיכרון לא מתעדכן",
        "type": "text",
        "html": "אף פעם, הזיכרון לא מתעדכן"
       }
      ],
      "correctId": "c",
      "explanation": "ב-write back כותבים לזיכרון רק בפינוי. כתיבה מיידית היא write through. קריאה היא פגיעה ב-Cache ולא דורשת כתיבה. אם לא כותבים אף פעם, השינוי אובד כשהבלוק נדרס.",
      "recap": "write back: כותבים לזיכרון בפינוי.",
      "questionHtml": "בשיטת write back, מתי נכתב לזיכרון בלוק שהשתנה?",
      "explanationHtml": "ב-write back כותבים לזיכרון רק בפינוי. כתיבה מיידית היא write through. קריאה היא פגיעה ב-Cache ולא דורשת כתיבה. אם לא כותבים אף פעם, השינוי אובד כשהבלוק נדרס.",
      "recapHtml": "write back: כותבים לזיכרון בפינוי."
     },
     {
      "id": "C07-Q2",
      "step": {
       "type": "numeric",
       "prompt": "data cache בשיטת write through. המעבד כותב 10 פעמים לאותו בלוק. כמה כתיבות לזיכרון יהיו?",
       "answer": 10,
       "tol": 0,
       "explain": "כל כתיבה מגיעה מיד גם לזיכרון.",
       "promptHtml": "data cache בשיטת write through. המעבד כותב 10 פעמים לאותו בלוק. כמה כתיבות לזיכרון יהיו?",
       "explainHtml": "כל כתיבה מגיעה מיד גם לזיכרון."
      },
      "recap": "write through: כל כתיבה לזיכרון.",
      "recapHtml": "write through: כל כתיבה לזיכרון."
     },
     {
      "id": "C07-Q3",
      "step": {
       "type": "numeric",
       "prompt": "data cache בשיטת write back, direct mapped, ריק. X ו-Y הם שני בלוקים של זיכרון שנופלים על אותו בלוק ב-Cache. מבצעים: כתיבה ל-X, קריאה מ-Y, קריאה מ-X. כמה פעמים נכתב בלוק לזיכרון?",
       "answer": 1,
       "tol": 0,
       "explain": "X נטען ומסומן dirty. הקריאה מ-Y מפנה את X, ולכן כותבים אותו לזיכרון. Y רק נקרא, ולכן הקריאה מ-X מפנה אותו בלי כתיבה.",
       "promptHtml": "data cache בשיטת write back, direct mapped, ריק. X ו-Y הם שני בלוקים של זיכרון שנופלים על אותו בלוק ב-Cache. מבצעים: כתיבה ל-X, קריאה מ-Y, קריאה מ-X. כמה פעמים נכתב בלוק לזיכרון?",
       "explainHtml": "X נטען ומסומן dirty. הקריאה מ-Y מפנה את X, ולכן כותבים אותו לזיכרון. Y רק נקרא, ולכן הקריאה מ-X מפנה אותו בלי כתיבה."
      },
      "recap": "רק בלוק dirty נכתב בפינוי.",
      "recapHtml": "רק בלוק dirty נכתב בפינוי."
     },
     {
      "id": "C07-Q4",
      "question": "אילו נתונים נשמרים בכל בלוק (מלבד הנתונים עצמם) ב-data cache מסוג 4-way עם LRU ו-write back?",
      "options": [
       {
        "id": "a",
        "value": "TAG, Valid, מונה LRU של 2 סיביות, Dirty",
        "type": "text",
        "html": "TAG, Valid, מונה LRU של 2 סיביות, Dirty"
       },
       {
        "id": "b",
        "value": "TAG, Valid, מונה LRU של 4 סיביות, Dirty",
        "type": "text",
        "html": "TAG, Valid, מונה LRU של 4 סיביות, Dirty"
       },
       {
        "id": "c",
        "value": "TAG, Valid, מונה LRU של 2 סיביות",
        "type": "text",
        "html": "TAG, Valid, מונה LRU של 2 סיביות"
       },
       {
        "id": "d",
        "value": "הכתובת המלאה, Valid, Dirty",
        "type": "text",
        "html": "הכתובת המלאה, Valid, Dirty"
       }
      ],
      "correctId": "a",
      "explanation": "$4$ דרגות דורשות $\\log_2 4=2$ סיביות. $4$ סיביות מבלבלות בין מספר הבלוקים למספר הסיביות. בלי Dirty לא יודעים אם לכתוב את הבלוק בפינוי. את הכתובת המלאה לא שומרים, כי ה-set ידוע מהמקום, ורק ה-TAG נדרש.",
      "recap": "TAG, Valid, LRU, ו-Dirty ב-write back.",
      "questionHtml": "אילו נתונים נשמרים בכל בלוק (מלבד הנתונים עצמם) ב-data cache מסוג 4-way עם LRU ו-write back?",
      "explanationHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">4</annotation></semantics></math></span> דרגות דורשות <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mn>4</mn><mo>=</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">\\log_2 4=2</annotation></semantics></math></span> סיביות. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">4</annotation></semantics></math></span> סיביות מבלבלות בין מספר הבלוקים למספר הסיביות. בלי Dirty לא יודעים אם לכתוב את הבלוק בפינוי. את הכתובת המלאה לא שומרים, כי ה-set ידוע מהמקום, ורק ה-TAG נדרש.",
      "recapHtml": "TAG, Valid, LRU, ו-Dirty ב-write back."
     },
     {
      "id": "C07-Q5",
      "step": {
       "type": "numeric",
       "prompt": "data cache מסוג 8-way עם LRU ו-write back. כמה סיביות סטטוס יש בכל בלוק (בלי ה-TAG ובלי הנתונים)?",
       "answer": 5,
       "tol": 0,
       "explain": "Valid אחת, Dirty אחת, ו-$\\log_2 8=3$ סיביות LRU: סך הכל $5$.",
       "promptHtml": "data cache מסוג 8-way עם LRU ו-write back. כמה סיביות סטטוס יש בכל בלוק (בלי ה-TAG ובלי הנתונים)?",
       "explainHtml": "Valid אחת, Dirty אחת, ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mn>8</mn><mo>=</mo><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">\\log_2 8=3</annotation></semantics></math></span> סיביות LRU: סך הכל <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">5</annotation></semantics></math></span>."
      },
      "recap": "Valid + Dirty + log2 N.",
      "recapHtml": "Valid + Dirty + log2 N."
     }
    ]
   },
   {
    "id": "C08",
    "order": 8,
    "icon": "🏆",
    "title": "שלב אחרון: שאלות Cache ממבחנים",
    "goal": "אחרי השלב הזה אפשר לפתור שאלת Cache מלאה ממבחן: TAG, טבלה, LRU ו-HIT RATE.",
    "source": "ai-verified",
    "boss": true,
    "lesson": {
     "html": "\n    <p>כל מה שלמדתם, בסדר העבודה במבחן:</p>\n    <ol>\n      <li>גודל בלוק, מספר בלוקים, מספר sets, ואז סיביות TAG, set, byte.</li>\n      <li>רושמים את הגישות לפי הסדר (קוד או נתונים, לפי מה שנשאל), כולל גודל כל איבר.</li>\n      <li>לכל גישה: מספר בלוק, set, TAG. יש התאמה? HIT. אין? MISS, ומפנים לפי LRU אם ה-set מלא.</li>\n      <li>טבלה סופית: set, בלוק, TAG, תוכן, LRU (0 = האחרון).</li>\n      <li>HIT RATE = פגיעות חלקי כל הגישות. מוסיפים Valid, ו-Dirty אם זה data cache ב-write back.</li>\n    </ol>\n    <div class=\"lesson-rule\">🔑 בכל שאלה כאן: פתרו על דף, ורק אז פתחו את הפתרון.</div>\n    <div class=\"lesson-trap\">⚠️ מלכודות: סדר קריאה \"מימין לשמאל\", מערך שלא מתחיל בתחילת בלוק, תוכנית שלא מתחילה בתחילת בלוק, וגודל איבר.</div>"
    },
    "questions": [
     {
      "bankId": "15B-B-Q3b",
      "recap": "רצף כתובות ב-2-way: set לפי הכתובת, ושימו לב לסדר הקריאה.",
      "recapHtml": "רצף כתובות ב-2-way: set לפי הכתובת, ושימו לב לסדר הקריאה."
     },
     {
      "bankId": "20A-A-Q3a",
      "recap": "CODE CACHE ללולאה: בלוקים, שליפות, החטאה אחת לבלוק.",
      "recapHtml": "CODE CACHE ללולאה: בלוקים, שליפות, החטאה אחת לבלוק."
     },
     {
      "bankId": "15B-A-Q5a",
      "recap": "מערך לא מיושר: בלוק ראשון חלקי.",
      "recapHtml": "מערך לא מיושר: בלוק ראשון חלקי."
     },
     {
      "bankId": "20B-A-Q4b",
      "recap": "מערך ב-4-way: טבלה עם sets ו-LRU.",
      "recapHtml": "מערך ב-4-way: טבלה עם sets ו-LRU."
     },
     {
      "bankId": "26A-B-Q2a",
      "recap": "DATA CACHE עם קריאה וכתיבה: בתים, TAG, LRU ו-HIT RATE.",
      "recapHtml": "DATA CACHE עם קריאה וכתיבה: בתים, TAG, LRU ו-HIT RATE."
     }
    ]
   }
  ]
 },
 "numbers": {
  "levels": [
   {
    "id": "C01",
    "order": 1,
    "icon": "🔢",
    "title": "בינארי והקסה",
    "goal": "אחרי השלב הזה אפשר לעבור בין עשרוני, בינארי והקסה.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>בזיכרון יש רק אפסים ואחדות. כל ספרה בינארית היא <b>סיבית</b> (bit), ו-8 סיביות הן <b>בית</b> (byte). המשקלים מימין לשמאל הם <code>1, 2, 4, 8, 16, 32, 64, 128</code> וכן הלאה. הסיבית הימנית היא ה-LSB והשמאלית היא ה-MSB.</p>\n    <p><b>הקסה</b> (בסיס 16) היא קיצור של בינארי: כל 4 סיביות הן ספרה אחת. הספרות הן <code>0-9</code> ואחריהן <code>A=10, B=11, C=12, D=13, E=14, F=15</code>.</p>\n    <pre>0000=0  0100=4  1000=8  1100=C\n0001=1  0101=5  1001=9  1101=D\n0010=2  0110=6  1010=A  1110=E\n0011=3  0111=7  1011=B  1111=F</pre>\n    <div class=\"lesson-rule\">🔑 <b>מעשרוני:</b> מחלקים שוב ושוב ב-16 (או ב-2), ואת השאריות קוראים <b>מהאחרונה לראשונה</b>.</div>\n    <div class=\"lesson-ex\"><b>דוגמה: 2021.</b>\n<pre>2021 / 16 = 126  rest 5\n 126 / 16 =   7  rest 14 (E)\n   7 / 16 =   0  rest 7\n2021 = 7E5h = 0000 0111 1110 0101 (16 bits)</pre>\n    חזרה לעשרוני: <code>7·256 + 14·16 + 5 = 2021</code>.</div>\n    <div class=\"lesson-trap\">⚠️ כשמבקשים 16 או 32 סיביות, ממלאים אפסים <b>משמאל</b>. ומקבצים לרביעיות מימין.</div>"
    },
    "questions": [
     {
      "id": "C01-Q1",
      "question": "מהו הערך ההקסדצימלי של `10110110`?",
      "options": [
       {
        "id": "a",
        "value": "`6Bh`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">6Bh</code>"
       },
       {
        "id": "b",
        "value": "`B6h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">B6h</code>"
       },
       {
        "id": "c",
        "value": "`D6h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">D6h</code>"
       },
       {
        "id": "d",
        "value": "`182h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">182h</code>"
       }
      ],
      "correctId": "b",
      "explanation": "הרביעיות הן `1011` ו-`0110`, כלומר `B` ו-`6`. `6Bh` מתקבל כשקוראים את הרביעיות בסדר הפוך. `D6h` מתקבל כשקוראים את `1011` מימין לשמאל. `182` הוא הערך העשרוני, לא ההקסדצימלי.",
      "recap": "4 סיביות = ספרת הקסה אחת, והסדר נשמר.",
      "questionHtml": "מהו הערך ההקסדצימלי של <code class=\"tok\" dir=\"ltr\">10110110</code>?",
      "explanationHtml": "הרביעיות הן <code class=\"tok\" dir=\"ltr\">1011</code> ו-<code class=\"tok\" dir=\"ltr\">0110</code>, כלומר <code class=\"tok\" dir=\"ltr\">B</code> ו-<code class=\"tok\" dir=\"ltr\">6</code>. <code class=\"tok\" dir=\"ltr\">6Bh</code> מתקבל כשקוראים את הרביעיות בסדר הפוך. <code class=\"tok\" dir=\"ltr\">D6h</code> מתקבל כשקוראים את <code class=\"tok\" dir=\"ltr\">1011</code> מימין לשמאל. <code class=\"tok\" dir=\"ltr\">182</code> הוא הערך העשרוני, לא ההקסדצימלי.",
      "recapHtml": "4 סיביות = ספרת הקסה אחת, והסדר נשמר."
     },
     {
      "id": "C01-Q2",
      "step": {
       "type": "numeric",
       "prompt": "מהו הערך העשרוני של `2Ch`?",
       "answer": 44,
       "tol": 0,
       "explain": "`2·16 + 12 = 44`.",
       "promptHtml": "מהו הערך העשרוני של <code class=\"tok\" dir=\"ltr\">2Ch</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">2·16 + 12 = 44</code>."
      },
      "recap": "כל ספרת הקסה מוכפלת בחזקה של 16.",
      "recapHtml": "כל ספרת הקסה מוכפלת בחזקה של 16."
     },
     {
      "id": "C01-Q3",
      "step": {
       "type": "text",
       "prompt": "כתבו את 2026 (עשרוני) בהקסה.",
       "accept": [
        "7EA",
        "7EAh",
        "07EA",
        "07EAh",
        "0x7EA"
       ],
       "normalize": "lower",
       "explain": "`2026 / 16 = 126` שארית `10` (כלומר `A`), `126 / 16 = 7` שארית `14` (כלומר `E`), ונשאר `7`. קוראים מהסוף: `7EA`.",
       "promptHtml": "כתבו את 2026 (עשרוני) בהקסה.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">2026 / 16 = 126</code> שארית <code class=\"tok\" dir=\"ltr\">10</code> (כלומר <code class=\"tok\" dir=\"ltr\">A</code>), <code class=\"tok\" dir=\"ltr\">126 / 16 = 7</code> שארית <code class=\"tok\" dir=\"ltr\">14</code> (כלומר <code class=\"tok\" dir=\"ltr\">E</code>), ונשאר <code class=\"tok\" dir=\"ltr\">7</code>. קוראים מהסוף: <code class=\"tok\" dir=\"ltr\">7EA</code>."
      },
      "recap": "את השאריות קוראים מהאחרונה לראשונה.",
      "recapHtml": "את השאריות קוראים מהאחרונה לראשונה."
     },
     {
      "id": "C01-Q4",
      "question": "כיצד נכתב 45 (עשרוני) ב-16 סיביות?",
      "options": [
       {
        "id": "a",
        "value": "`0000 0000 0010 1101`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0000 0000 0010 1101</code>"
       },
       {
        "id": "b",
        "value": "`0010 1101 0000 0000`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0010 1101 0000 0000</code>"
       },
       {
        "id": "c",
        "value": "`0000 0000 1011 0100`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0000 0000 1011 0100</code>"
       },
       {
        "id": "d",
        "value": "`0000 0000 0100 0101`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0000 0000 0100 0101</code>"
       }
      ],
      "correctId": "a",
      "explanation": "`45 = 32+8+4+1 = 101101`, ומשלימים אפסים משמאל. ב-`0010 1101 0000 0000` האפסים נוספו מימין, ולכן הערך גדל פי 256. `10110100` הוא אותה סדרה שהוזזה שמאלה (180). `0100 0101` הוא קידוד ספרה-ספרה של 4 ו-5 (BCD), לא בינארי.",
      "recap": "השלמה באפסים תמיד משמאל.",
      "questionHtml": "כיצד נכתב 45 (עשרוני) ב-16 סיביות?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">45 = 32+8+4+1 = 101101</code>, ומשלימים אפסים משמאל. ב-<code class=\"tok\" dir=\"ltr\">0010 1101 0000 0000</code> האפסים נוספו מימין, ולכן הערך גדל פי 256. <code class=\"tok\" dir=\"ltr\">10110100</code> הוא אותה סדרה שהוזזה שמאלה (180). <code class=\"tok\" dir=\"ltr\">0100 0101</code> הוא קידוד ספרה-ספרה של 4 ו-5 (BCD), לא בינארי.",
      "recapHtml": "השלמה באפסים תמיד משמאל."
     },
     {
      "id": "C01-Q5",
      "step": {
       "type": "numeric",
       "prompt": "מהו הערך העשרוני של `3A7h`?",
       "answer": 935,
       "tol": 0,
       "explain": "`3·256 + 10·16 + 7 = 768 + 160 + 7 = 935`.",
       "promptHtml": "מהו הערך העשרוני של <code class=\"tok\" dir=\"ltr\">3A7h</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">3·256 + 10·16 + 7 = 768 + 160 + 7 = 935</code>."
      },
      "recap": "המשקלים בהקסה: 1, 16, 256, 4096.",
      "recapHtml": "המשקלים בהקסה: 1, 16, 256, 4096."
     }
    ]
   },
   {
    "id": "C02",
    "order": 2,
    "icon": "➖",
    "title": "מספרים שליליים: משלים ל-2",
    "goal": "אחרי השלב הזה אפשר לכתוב מספר שלילי ב-16 וב-32 סיביות, ולקרוא אותו בחזרה.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>מספר שלם עם סימן (signed) נשמר בשיטת <b>משלים ל-2</b>. ה-MSB הוא סיבית הסימן: <code>0</code> חיובי, <code>1</code> שלילי. בהקסה: אם הספרה השמאלית היא <code>8</code> עד <code>F</code>, המספר שלילי.</p>\n    <div class=\"lesson-rule\">🔑 <b>מתכון ל-<code>-n</code>:</b> (1) כותבים את <code>n</code> ברוחב הנדרש. (2) הופכים את כל הסיביות. (3) מוסיפים 1.</div>\n    <p>בהקסה זה מהיר יותר: כל ספרה <code>d</code> הופכת ל-<code>F-d</code>, ואז מוסיפים 1.</p>\n    <div class=\"lesson-ex\"><b>דוגמה: <code>-202</code> ב-16 סיביות.</b>\n<pre>  202 = 00CA\ninvert  FF35\n  +1    FF36</pre>\n    אותו מספר ב-32 סיביות: <code>FFFFFF36</code>.</div>\n    <p><b>קריאה:</b> אם המספר שלילי, עושים שוב היפוך ועוד 1, מקבלים את הגודל ושמים מינוס. דוגמה: <code>FF36</code> הופך ל-<code>00C9</code>, ועוד 1 הוא <code>00CA = 202</code>, לכן הערך <code>-202</code>.</p>\n    <div class=\"lesson-trap\">⚠️ קודם בודקים את הרוחב. בקורס הזה <b>word הוא 16 סיביות</b>, אלא אם השאלה אומרת אחרת (למשל \"int, 32 bits\"). ב-32 סיביות מספר שלילי קטן מתחיל בהרבה <code>F</code>.</div>"
    },
    "questions": [
     {
      "id": "C02-Q1",
      "question": "איך נשמר `-5` ב-word של 16 סיביות (בהקסה)?",
      "options": [
       {
        "id": "a",
        "value": "`FFFA`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">FFFA</code>"
       },
       {
        "id": "b",
        "value": "`8005`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">8005</code>"
       },
       {
        "id": "c",
        "value": "`00FB`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">00FB</code>"
       },
       {
        "id": "d",
        "value": "`FFFB`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">FFFB</code>"
       }
      ],
      "correctId": "d",
      "explanation": "`0005` בהיפוך הוא `FFFA`, ועוד 1 הוא `FFFB`. `FFFA` הוא רק ההיפוך (משלים ל-1). `8005` הוא ייצוג של סימן וגודל. `00FB` הוא משלים ל-2 של 8 סיביות בלי להרחיב את הסימן ל-16.",
      "recap": "היפוך ואז ועוד 1, ברוחב המלא.",
      "questionHtml": "איך נשמר <code class=\"tok\" dir=\"ltr\">-5</code> ב-word של 16 סיביות (בהקסה)?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">0005</code> בהיפוך הוא <code class=\"tok\" dir=\"ltr\">FFFA</code>, ועוד 1 הוא <code class=\"tok\" dir=\"ltr\">FFFB</code>. <code class=\"tok\" dir=\"ltr\">FFFA</code> הוא רק ההיפוך (משלים ל-1). <code class=\"tok\" dir=\"ltr\">8005</code> הוא ייצוג של סימן וגודל. <code class=\"tok\" dir=\"ltr\">00FB</code> הוא משלים ל-2 של 8 סיביות בלי להרחיב את הסימן ל-16.",
      "recapHtml": "היפוך ואז ועוד 1, ברוחב המלא."
     },
     {
      "id": "C02-Q2",
      "step": {
       "type": "text",
       "prompt": "כתבו את `-100` ב-16 סיביות, בהקסה.",
       "accept": [
        "FF9C",
        "FF9Ch",
        "0xFF9C"
       ],
       "normalize": "lower",
       "explain": "`100 = 0064`, היפוך `FF9B`, ועוד 1: `FF9C`.",
       "promptHtml": "כתבו את <code class=\"tok\" dir=\"ltr\">-100</code> ב-16 סיביות, בהקסה.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">100 = 0064</code>, היפוך <code class=\"tok\" dir=\"ltr\">FF9B</code>, ועוד 1: <code class=\"tok\" dir=\"ltr\">FF9C</code>."
      },
      "recap": "F פחות כל ספרה, ואז ועוד 1.",
      "recapHtml": "F פחות כל ספרה, ואז ועוד 1."
     },
     {
      "id": "C02-Q3",
      "step": {
       "type": "text",
       "prompt": "כתבו את `-300` ב-32 סיביות, בהקסה.",
       "accept": [
        "FFFFFED4",
        "FFFFFED4h",
        "0xFFFFFED4"
       ],
       "normalize": "lower",
       "explain": "`300 = 0000012C`, היפוך `FFFFFED3`, ועוד 1: `FFFFFED4`.",
       "promptHtml": "כתבו את <code class=\"tok\" dir=\"ltr\">-300</code> ב-32 סיביות, בהקסה.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">300 = 0000012C</code>, היפוך <code class=\"tok\" dir=\"ltr\">FFFFFED3</code>, ועוד 1: <code class=\"tok\" dir=\"ltr\">FFFFFED4</code>."
      },
      "recap": "ב-32 סיביות יש 8 ספרות הקסה.",
      "recapHtml": "ב-32 סיביות יש 8 ספרות הקסה."
     },
     {
      "id": "C02-Q4",
      "step": {
       "type": "numeric",
       "prompt": "ב-word של 16 סיביות עם סימן כתוב `FFF0`. מה ערכו העשרוני?",
       "answer": -16,
       "tol": 0,
       "explain": "ה-MSB הוא 1. היפוך: `000F`, ועוד 1: `0010 = 16`. לכן `-16`.",
       "promptHtml": "ב-word של 16 סיביות עם סימן כתוב <code class=\"tok\" dir=\"ltr\">FFF0</code>. מה ערכו העשרוני?",
       "explainHtml": "ה-MSB הוא 1. היפוך: <code class=\"tok\" dir=\"ltr\">000F</code>, ועוד 1: <code class=\"tok\" dir=\"ltr\">0010 = 16</code>. לכן <code class=\"tok\" dir=\"ltr\">-16</code>."
      },
      "recap": "שלילי: היפוך ועוד 1, ושמים מינוס.",
      "recapHtml": "שלילי: היפוך ועוד 1, ושמים מינוס."
     },
     {
      "id": "C02-Q5",
      "step": {
       "type": "numeric",
       "prompt": "`int` של 32 סיביות מכיל `FFFFFF85`. מה ערכו העשרוני?",
       "answer": -123,
       "tol": 0,
       "explain": "היפוך: `0000007A`, ועוד 1: `0000007B = 123`. לכן `-123`.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">int</code> של 32 סיביות מכיל <code class=\"tok\" dir=\"ltr\">FFFFFF85</code>. מה ערכו העשרוני?",
       "explainHtml": "היפוך: <code class=\"tok\" dir=\"ltr\">0000007A</code>, ועוד 1: <code class=\"tok\" dir=\"ltr\">0000007B = 123</code>. לכן <code class=\"tok\" dir=\"ltr\">-123</code>."
      },
      "recap": "אותו מתכון גם ב-32 סיביות.",
      "recapHtml": "אותו מתכון גם ב-32 סיביות."
     },
     {
      "id": "C02-Q6",
      "question": "איזה מהערכים הבאים, כ-signed word של 16 סיביות, הוא שלילי?",
      "options": [
       {
        "id": "a",
        "value": "`7FFF`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">7FFF</code>"
       },
       {
        "id": "b",
        "value": "`8001`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">8001</code>"
       },
       {
        "id": "c",
        "value": "`0FFF`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0FFF</code>"
       },
       {
        "id": "d",
        "value": "`1000`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">1000</code>"
       }
      ],
      "correctId": "b",
      "explanation": "רק ב-`8001` ה-MSB הוא 1 (הספרה השמאלית `8`). `7FFF` הוא המספר החיובי הגדול ביותר. ב-`0FFF` וב-`1000` הספרה השמאלית קטנה מ-8.",
      "recap": "ספרה שמאלית 8 עד F = שלילי.",
      "questionHtml": "איזה מהערכים הבאים, כ-signed word של 16 סיביות, הוא שלילי?",
      "explanationHtml": "רק ב-<code class=\"tok\" dir=\"ltr\">8001</code> ה-MSB הוא 1 (הספרה השמאלית <code class=\"tok\" dir=\"ltr\">8</code>). <code class=\"tok\" dir=\"ltr\">7FFF</code> הוא המספר החיובי הגדול ביותר. ב-<code class=\"tok\" dir=\"ltr\">0FFF</code> וב-<code class=\"tok\" dir=\"ltr\">1000</code> הספרה השמאלית קטנה מ-8.",
      "recapHtml": "ספרה שמאלית 8 עד F = שלילי."
     }
    ]
   },
   {
    "id": "C03",
    "order": 3,
    "icon": "🗄️",
    "title": "Little Endian ו-Big Endian",
    "goal": "אחרי השלב הזה אפשר למלא טבלת זיכרון ולקרוא ממנה מספר שלם.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>בזיכרון <b>byte addressable</b> לכל כתובת יש בית אחד (2 ספרות הקסה). מספר של 16 סיביות תופס 2 כתובות עוקבות, ומספר של 32 סיביות תופס 4.</p>\n    <div class=\"lesson-rule\">🔑 <b>Little Endian:</b> הבית <b>הנמוך</b> (הימני) בכתובת <b>הנמוכה</b>.<br><b>Big Endian:</b> הבית <b>הגבוה</b> (השמאלי) בכתובת הנמוכה.</div>\n    <div class=\"lesson-ex\"><b>דוגמה: <code>FF36</code> ואחריו <code>0A1B2C3D</code>, מכתובת <code>2000</code>.</b>\n<pre>Address  2000 2001 2002 2003 2004 2005\nLittle     36   FF   3D   2C   1B   0A\nBig        FF   36   0A   1B   2C   3D</pre>\n    שימו לב: סדר <b>הבתים</b> מתהפך, אבל שתי הספרות בתוך בית לא מתהפכות, וכל משתנה מתהפך לבדו.</div>\n    <p><b>קריאה:</b> לוקחים את הבתים מהכתובת שבשאלה (כמה שהטיפוס תופס). ב-Little Endian כותבים אותם <b>מהכתובת הגבוהה לנמוכה</b>, ואז מפרשים כמספר (עם משלים ל-2 אם צריך).</p>\n    <div class=\"lesson-ex\">בכתובות <code>3000, 3001</code> הבתים <code>36 FF</code>. ה-word הוא <code>FF36</code>, כלומר <code>-202</code>.</div>\n    <div class=\"lesson-trap\">⚠️ אם הנתון השני נשמר מיד אחרי הראשון, הכתובות ממשיכות ברצף: <code>2000, 2001, 2002...</code>. זו הנחה שכדאי לכתוב.</div>"
    },
    "questions": [
     {
      "id": "C03-Q1",
      "question": "הערך `12345678h` (32 סיביות) נשמר ב-Little Endian מכתובת `100h`. מה נמצא בכתובות `100h` עד `103h`, לפי הסדר?",
      "options": [
       {
        "id": "a",
        "value": "`12 34 56 78`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">12 34 56 78</code>"
       },
       {
        "id": "b",
        "value": "`87 65 43 21`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">87 65 43 21</code>"
       },
       {
        "id": "c",
        "value": "`78 56 34 12`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">78 56 34 12</code>"
       },
       {
        "id": "d",
        "value": "`56 78 12 34`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">56 78 12 34</code>"
       }
      ],
      "correctId": "c",
      "explanation": "הבית הנמוך `78` בכתובת `100h`, וכן הלאה עד `12` בכתובת `103h`. `12 34 56 78` הוא Big Endian. `87 65 43 21` הופך גם את הספרות בתוך הבית, וזה לא קורה. `56 78 12 34` מחליף רק בין שני חצאי המילה.",
      "recap": "Little Endian: הופכים סדר בתים, לא ספרות.",
      "questionHtml": "הערך <code class=\"tok\" dir=\"ltr\">12345678h</code> (32 סיביות) נשמר ב-Little Endian מכתובת <code class=\"tok\" dir=\"ltr\">100h</code>. מה נמצא בכתובות <code class=\"tok\" dir=\"ltr\">100h</code> עד <code class=\"tok\" dir=\"ltr\">103h</code>, לפי הסדר?",
      "explanationHtml": "הבית הנמוך <code class=\"tok\" dir=\"ltr\">78</code> בכתובת <code class=\"tok\" dir=\"ltr\">100h</code>, וכן הלאה עד <code class=\"tok\" dir=\"ltr\">12</code> בכתובת <code class=\"tok\" dir=\"ltr\">103h</code>. <code class=\"tok\" dir=\"ltr\">12 34 56 78</code> הוא Big Endian. <code class=\"tok\" dir=\"ltr\">87 65 43 21</code> הופך גם את הספרות בתוך הבית, וזה לא קורה. <code class=\"tok\" dir=\"ltr\">56 78 12 34</code> מחליף רק בין שני חצאי המילה.",
      "recapHtml": "Little Endian: הופכים סדר בתים, לא ספרות."
     },
     {
      "id": "C03-Q2",
      "step": {
       "type": "order",
       "prompt": "`C4FD4000h` נשמר ב-Little Endian. סדרו את הבתים מהכתובת הנמוכה (למעלה) לגבוהה (למטה).",
       "lines": [
        "`00`",
        "`40`",
        "`FD`",
        "`C4`"
       ],
       "explain": "הבתים מהנמוך לגבוה: `00, 40, FD, C4`.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">C4FD4000h</code> נשמר ב-Little Endian. סדרו את הבתים מהכתובת הנמוכה (למעלה) לגבוהה (למטה).",
       "explainHtml": "הבתים מהנמוך לגבוה: <code class=\"tok\" dir=\"ltr\">00, 40, FD, C4</code>.",
       "linesHtml": [
        "<code class=\"tok\" dir=\"ltr\">00</code>",
        "<code class=\"tok\" dir=\"ltr\">40</code>",
        "<code class=\"tok\" dir=\"ltr\">FD</code>",
        "<code class=\"tok\" dir=\"ltr\">C4</code>"
       ]
      },
      "recap": "הבית הימני ראשון בזיכרון.",
      "recapHtml": "הבית הימני ראשון בזיכרון."
     },
     {
      "id": "C03-Q3",
      "question": "`int x = -203;` כאשר `int` הוא word של 16 סיביות, והוא נשמר מכתובת `500h`. מה יופיע בכתובות `500h, 501h` ב-Little Endian?",
      "options": [
       {
        "id": "a",
        "value": "`35 FF`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">35 FF</code>"
       },
       {
        "id": "b",
        "value": "`FF 35`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">FF 35</code>"
       },
       {
        "id": "c",
        "value": "`CB 00`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">CB 00</code>"
       },
       {
        "id": "d",
        "value": "`34 FF`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">34 FF</code>"
       }
      ],
      "correctId": "a",
      "explanation": "`203 = 00CB`, היפוך ועוד 1: `FF35`. ב-Little Endian: `35` ואז `FF`. `FF 35` הוא Big Endian. `CB 00` הוא `+203` (שכחו את המינוס). `34 FF` הוא היפוך בלי להוסיף 1.",
      "recap": "קודם משלים ל-2, ורק אז סדר בתים.",
      "questionHtml": "<code class=\"tok\" dir=\"ltr\">int x = -203;</code> כאשר <code class=\"tok\" dir=\"ltr\">int</code> הוא word של 16 סיביות, והוא נשמר מכתובת <code class=\"tok\" dir=\"ltr\">500h</code>. מה יופיע בכתובות <code class=\"tok\" dir=\"ltr\">500h, 501h</code> ב-Little Endian?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">203 = 00CB</code>, היפוך ועוד 1: <code class=\"tok\" dir=\"ltr\">FF35</code>. ב-Little Endian: <code class=\"tok\" dir=\"ltr\">35</code> ואז <code class=\"tok\" dir=\"ltr\">FF</code>. <code class=\"tok\" dir=\"ltr\">FF 35</code> הוא Big Endian. <code class=\"tok\" dir=\"ltr\">CB 00</code> הוא <code class=\"tok\" dir=\"ltr\">+203</code> (שכחו את המינוס). <code class=\"tok\" dir=\"ltr\">34 FF</code> הוא היפוך בלי להוסיף 1.",
      "recapHtml": "קודם משלים ל-2, ורק אז סדר בתים."
     },
     {
      "id": "C03-Q4",
      "step": {
       "type": "numeric",
       "prompt": "Little Endian. בכתובות `200h, 201h` הבתים `0A 00`. מה ערך ה-signed word (16 סיביות)?",
       "answer": 10,
       "tol": 0,
       "explain": "ה-word הוא `000A`, כלומר `+10`. קריאה בסדר ההפוך הייתה נותנת `0A00 = 2560`.",
       "promptHtml": "Little Endian. בכתובות <code class=\"tok\" dir=\"ltr\">200h, 201h</code> הבתים <code class=\"tok\" dir=\"ltr\">0A 00</code>. מה ערך ה-signed word (16 סיביות)?",
       "explainHtml": "ה-word הוא <code class=\"tok\" dir=\"ltr\">000A</code>, כלומר <code class=\"tok\" dir=\"ltr\">+10</code>. קריאה בסדר ההפוך הייתה נותנת <code class=\"tok\" dir=\"ltr\">0A00 = 2560</code>."
      },
      "recap": "הכתובת הגבוהה נכתבת משמאל.",
      "recapHtml": "הכתובת הגבוהה נכתבת משמאל."
     },
     {
      "id": "C03-Q5",
      "step": {
       "type": "numeric",
       "prompt": "Little Endian. בכתובות `300h, 301h` הבתים `F6 FF`. מה ערך ה-signed word (16 סיביות)?",
       "answer": -10,
       "tol": 0,
       "explain": "ה-word הוא `FFF6`. שלילי: היפוך `0009`, ועוד 1: `000A = 10`. לכן `-10`.",
       "promptHtml": "Little Endian. בכתובות <code class=\"tok\" dir=\"ltr\">300h, 301h</code> הבתים <code class=\"tok\" dir=\"ltr\">F6 FF</code>. מה ערך ה-signed word (16 סיביות)?",
       "explainHtml": "ה-word הוא <code class=\"tok\" dir=\"ltr\">FFF6</code>. שלילי: היפוך <code class=\"tok\" dir=\"ltr\">0009</code>, ועוד 1: <code class=\"tok\" dir=\"ltr\">000A = 10</code>. לכן <code class=\"tok\" dir=\"ltr\">-10</code>."
      },
      "recap": "קודם מסדרים בתים, אחר כך בודקים סימן.",
      "recapHtml": "קודם מסדרים בתים, אחר כך בודקים סימן."
     },
     {
      "id": "C03-Q6",
      "step": {
       "type": "text",
       "prompt": "הפעם **Big Endian**. בכתובות `400h, 401h` הבתים `00 20`. מה ה-word בהקסה?",
       "accept": [
        "0020",
        "0020h",
        "20",
        "20h",
        "0x0020",
        "0x20"
       ],
       "normalize": "lower",
       "explain": "ב-Big Endian הכתובת הנמוכה היא הבית הגבוה, ולכן `0020h`. ב-Little Endian אותם בתים היו `2000h`.",
       "promptHtml": "הפעם <strong>Big Endian</strong>. בכתובות <code class=\"tok\" dir=\"ltr\">400h, 401h</code> הבתים <code class=\"tok\" dir=\"ltr\">00 20</code>. מה ה-word בהקסה?",
       "explainHtml": "ב-Big Endian הכתובת הנמוכה היא הבית הגבוה, ולכן <code class=\"tok\" dir=\"ltr\">0020h</code>. ב-Little Endian אותם בתים היו <code class=\"tok\" dir=\"ltr\">2000h</code>."
      },
      "recap": "Big Endian: קוראים לפי סדר הכתובות.",
      "recapHtml": "Big Endian: קוראים לפי סדר הכתובות."
     }
    ]
   },
   {
    "id": "C04",
    "order": 4,
    "icon": "🎈",
    "title": "מעשרוני ל-Float",
    "goal": "אחרי השלב הזה אפשר לכתוב מספר עשרוני כ-IEEE-754 single (32 סיביות).",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p><b>Floating point single precision</b> הוא 32 סיביות בשלושה שדות:</p>\n    <pre>S (1) | E (8) | F (23)</pre>\n    <p><code>S</code> הוא הסימן (1 = שלילי). <code>E</code> הוא המעריך <b>עם הטיה 127</b>. <code>F</code> הן הסיביות שאחרי הנקודה.</p>\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b> (1) סימן. (2) כותבים את הגודל בבינארי. (3) מנרמלים ל-<code>1.xxx × 2^e</code>. (4) <code>E = e + 127</code>. (5) <code>F</code> הוא מה שאחרי הנקודה, ומשלימים אפסים <b>מימין</b> עד 23. (6) מקבצים לרביעיות.</div>\n    <p><b>חלק שברי:</b> כופלים ב-2 שוב ושוב, והחלק השלם בכל פעם הוא הסיבית הבאה. <code>0.125</code>: <code>0.25, 0.5, 1.0</code> ולכן <code>.001</code>.</p>\n    <p><b>מספר קטן מ-1:</b> מזיזים את הנקודה <b>ימינה</b> עד אחרי ה-1 הראשון, ואז <code>e</code> שלילי. <code>0.125 = .001 = 1.0 × 2^-3</code>, ולכן <code>E = -3 + 127 = 124</code>.</p>\n    <div class=\"lesson-ex\"><b>דוגמה: 178.125.</b>\n<pre>178.125 = 10110010.001 = 1.0110010001 x 2^7\nS = 0\nE = 7 + 127 = 134 = 10000110\nF = 01100100010000000000000\n0 10000110 01100100010000000000000 = 43322000h</pre></div>\n    <p>ובשלילי: <code>-202.0</code> הוא <code>C34A0000h</code> (כי <code>202 = 1.100101 × 2^7</code>).</p>\n    <div class=\"lesson-trap\">⚠️ ה-<code>1</code> שלפני הנקודה <b>לא נשמר</b> ב-<code>F</code>. ומספר שלילי ב-float <b>אינו</b> משלים ל-2: רק <code>S</code> משתנה.</div>"
    },
    "questions": [
     {
      "id": "C04-Q1",
      "step": {
       "type": "numeric",
       "prompt": "מהו שדה המעריך `E` (כמספר עשרוני) של `2026.0`?",
       "answer": 137,
       "tol": 0,
       "explain": "`2026` נמצא בין `1024 = 2^10` ל-`2048`, לכן `e = 10` ו-`E = 10 + 127 = 137`.",
       "promptHtml": "מהו שדה המעריך <code class=\"tok\" dir=\"ltr\">E</code> (כמספר עשרוני) של <code class=\"tok\" dir=\"ltr\">2026.0</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">2026</code> נמצא בין <code class=\"tok\" dir=\"ltr\">1024 = 2^10</code> ל-<code class=\"tok\" dir=\"ltr\">2048</code>, לכן <code class=\"tok\" dir=\"ltr\">e = 10</code> ו-<code class=\"tok\" dir=\"ltr\">E = 10 + 127 = 137</code>."
      },
      "recap": "E = e + 127.",
      "recapHtml": "E = e + 127."
     },
     {
      "id": "C04-Q2",
      "question": "מהו הייצוג של `-5.75` ב-single precision?",
      "options": [
       {
        "id": "a",
        "value": "`40B80000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">40B80000h</code>"
       },
       {
        "id": "b",
        "value": "`C0DC0000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">C0DC0000h</code>"
       },
       {
        "id": "c",
        "value": "`81380000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">81380000h</code>"
       },
       {
        "id": "d",
        "value": "`C0B80000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">C0B80000h</code>"
       }
      ],
      "correctId": "d",
      "explanation": "`5.75 = 101.11 = 1.0111 × 2^2`, `S = 1`, `E = 129`, `F = 0111000...`. התוצאה `C0B80000h`. ב-`40B80000h` חסר הסימן. ב-`C0DC0000h` הוכנס ה-1 המוביל לתוך `F`. ב-`81380000h` שכחו להוסיף 127 למעריך.",
      "recap": "לא לשמור את ה-1 המוביל, ולא לשכוח את ההטיה.",
      "questionHtml": "מהו הייצוג של <code class=\"tok\" dir=\"ltr\">-5.75</code> ב-single precision?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">5.75 = 101.11 = 1.0111 × 2^2</code>, <code class=\"tok\" dir=\"ltr\">S = 1</code>, <code class=\"tok\" dir=\"ltr\">E = 129</code>, <code class=\"tok\" dir=\"ltr\">F = 0111000...</code>. התוצאה <code class=\"tok\" dir=\"ltr\">C0B80000h</code>. ב-<code class=\"tok\" dir=\"ltr\">40B80000h</code> חסר הסימן. ב-<code class=\"tok\" dir=\"ltr\">C0DC0000h</code> הוכנס ה-1 המוביל לתוך <code class=\"tok\" dir=\"ltr\">F</code>. ב-<code class=\"tok\" dir=\"ltr\">81380000h</code> שכחו להוסיף 127 למעריך.",
      "recapHtml": "לא לשמור את ה-1 המוביל, ולא לשכוח את ההטיה."
     },
     {
      "id": "C04-Q3",
      "step": {
       "type": "text",
       "prompt": "כתבו את `10.5` כ-single precision, בהקסה.",
       "accept": [
        "41280000",
        "41280000h",
        "0x41280000"
       ],
       "normalize": "lower",
       "explain": "`10.5 = 1010.1 = 1.0101 × 2^3`, `E = 130`. הסדרה `0 10000010 0101000...` היא `41280000`.",
       "promptHtml": "כתבו את <code class=\"tok\" dir=\"ltr\">10.5</code> כ-single precision, בהקסה.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">10.5 = 1010.1 = 1.0101 × 2^3</code>, <code class=\"tok\" dir=\"ltr\">E = 130</code>. הסדרה <code class=\"tok\" dir=\"ltr\">0 10000010 0101000...</code> היא <code class=\"tok\" dir=\"ltr\">41280000</code>."
      },
      "recap": "מנרמלים, מוסיפים 127, מקבצים.",
      "recapHtml": "מנרמלים, מוסיפים 127, מקבצים."
     },
     {
      "id": "C04-Q4",
      "step": {
       "type": "text",
       "prompt": "כתבו את `-2021.0` כ-single precision, בהקסה.",
       "accept": [
        "C4FCA000",
        "C4FCA000h",
        "0xC4FCA000"
       ],
       "normalize": "lower",
       "explain": "`2021 = 11111100101 = 1.1111100101 × 2^10`, `S = 1`, `E = 137`. התוצאה `C4FCA000`.",
       "promptHtml": "כתבו את <code class=\"tok\" dir=\"ltr\">-2021.0</code> כ-single precision, בהקסה.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">2021 = 11111100101 = 1.1111100101 × 2^10</code>, <code class=\"tok\" dir=\"ltr\">S = 1</code>, <code class=\"tok\" dir=\"ltr\">E = 137</code>. התוצאה <code class=\"tok\" dir=\"ltr\">C4FCA000</code>."
      },
      "recap": "אפסים משלימים את F מימין.",
      "recapHtml": "אפסים משלימים את F מימין."
     },
     {
      "id": "C04-Q5",
      "question": "מהו הייצוג של `0.375`?",
      "options": [
       {
        "id": "a",
        "value": "`3FC00000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">3FC00000h</code>"
       },
       {
        "id": "b",
        "value": "`3EC00000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">3EC00000h</code>"
       },
       {
        "id": "c",
        "value": "`40C00000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">40C00000h</code>"
       },
       {
        "id": "d",
        "value": "`BEC00000h`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">BEC00000h</code>"
       }
      ],
      "correctId": "b",
      "explanation": "`0.375 = .011 = 1.1 × 2^-2`, `E = 127 - 2 = 125`. `3FC00000h` הוא `1.5` (מעריך 0). `40C00000h` הוא `6` (מעריך 2 במקום מינוס 2). `BEC00000h` הוא `-0.375`.",
      "recap": "מספר קטן מ-1: e שלילי ו-E קטן מ-127.",
      "questionHtml": "מהו הייצוג של <code class=\"tok\" dir=\"ltr\">0.375</code>?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">0.375 = .011 = 1.1 × 2^-2</code>, <code class=\"tok\" dir=\"ltr\">E = 127 - 2 = 125</code>. <code class=\"tok\" dir=\"ltr\">3FC00000h</code> הוא <code class=\"tok\" dir=\"ltr\">1.5</code> (מעריך 0). <code class=\"tok\" dir=\"ltr\">40C00000h</code> הוא <code class=\"tok\" dir=\"ltr\">6</code> (מעריך 2 במקום מינוס 2). <code class=\"tok\" dir=\"ltr\">BEC00000h</code> הוא <code class=\"tok\" dir=\"ltr\">-0.375</code>.",
      "recapHtml": "מספר קטן מ-1: e שלילי ו-E קטן מ-127."
     }
    ]
   },
   {
    "id": "C05",
    "order": 5,
    "icon": "🔍",
    "title": "קוראים Float ו-int מהזיכרון",
    "goal": "אחרי השלב הזה אפשר לקרוא מתוך dump של זיכרון ערך כ-int וכ-float.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b> (1) לוקחים 4 בתים מהכתובת. (2) ב-Little Endian כותבים מהכתובת הגבוהה לנמוכה. (3) עוברים לבינארי ומפרקים <code>1 | 8 | 23</code>. (4) <code>e = E - 127</code>. (5) הערך: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>±</mo><mo stretchy=\"false\">(</mo><mn>1.</mn><mi>F</mi><mo stretchy=\"false\">)</mo><mo>×</mo><msup><mn>2</mn><mi>e</mi></msup></mrow><annotation encoding=\"application/x-tex\">\\pm(1.F)\\times 2^{e}</annotation></semantics></math></span>.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> מכתובת <code>4e50</code> הבתים <code>45 20 4C 49</code>.\n<pre>word = 494C2045h\n0 10010010 10011000010000001000101\nS = 0, E = 146, e = 19</pre>\n    הערך הוא <code>1.10011000010000001000101 × 2^19 = 836100.3125</code>.</div>\n    <p>כשהמעריך גדול או שלילי מאוד, לא מחשבים עד הסוף: כותבים <code>-1.F × 2^e</code> (ואפשר לפרט את <code>1.F</code> כסכום חזקות שליליות של 2, לפי מקומות האחדות).</p>\n    <p><b>כ-int</b> אותם 4 בתים נקראים אחרת לגמרי: פשוט משלים ל-2 על כל 32 הסיביות (ב-word של 16 סיביות לוקחים רק 2 בתים). לכן קודם קוראים את <b>טיפוס</b> הנתון בשאלה.</p>\n    <div class=\"lesson-trap\">⚠️ ב-dump עם 16 בתים בשורה, העמודה היא ההיסט: בשורה <code>4e50</code> הבית הראשון הוא <code>4e50</code> והשביעי הוא <code>4e56</code>.</div>"
    },
    "questions": [
     {
      "id": "C05-Q1",
      "step": {
       "type": "numeric",
       "prompt": "מה הערך העשרוני של ה-float `41C80000h`?",
       "answer": 25,
       "tol": 0,
       "explain": "`0 10000011 1001000...`: `E = 131`, `e = 4`, `1.1001 = 1.5625`, ולכן `1.5625·16 = 25`.",
       "promptHtml": "מה הערך העשרוני של ה-float <code class=\"tok\" dir=\"ltr\">41C80000h</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">0 10000011 1001000...</code>: <code class=\"tok\" dir=\"ltr\">E = 131</code>, <code class=\"tok\" dir=\"ltr\">e = 4</code>, <code class=\"tok\" dir=\"ltr\">1.1001 = 1.5625</code>, ולכן <code class=\"tok\" dir=\"ltr\">1.5625·16 = 25</code>."
      },
      "recap": "e = E - 127, ואז 1.F כפול 2 בחזקת e.",
      "recapHtml": "e = E - 127, ואז 1.F כפול 2 בחזקת e."
     },
     {
      "id": "C05-Q2",
      "step": {
       "type": "numeric",
       "prompt": "Little Endian. מכתובת `1000h` הבתים `00 00 C0 BF`. מה ערך ה-float?",
       "answer": -1.5,
       "tol": 0,
       "explain": "ה-word הוא `BFC00000`: `S = 1`, `E = 127`, `F = 100...`, ולכן `-1.5`.",
       "promptHtml": "Little Endian. מכתובת <code class=\"tok\" dir=\"ltr\">1000h</code> הבתים <code class=\"tok\" dir=\"ltr\">00 00 C0 BF</code>. מה ערך ה-float?",
       "explainHtml": "ה-word הוא <code class=\"tok\" dir=\"ltr\">BFC00000</code>: <code class=\"tok\" dir=\"ltr\">S = 1</code>, <code class=\"tok\" dir=\"ltr\">E = 127</code>, <code class=\"tok\" dir=\"ltr\">F = 100...</code>, ולכן <code class=\"tok\" dir=\"ltr\">-1.5</code>."
      },
      "recap": "קודם הופכים את הבתים, אחר כך מפרקים.",
      "recapHtml": "קודם הופכים את הבתים, אחר כך מפרקים."
     },
     {
      "id": "C05-Q3",
      "question": "Little Endian. מכתובת `2001h` הבתים `81 82 83 84` והם float. מה המעריך `e` (אחרי הורדת ההטיה)?",
      "options": [
       {
        "id": "a",
        "value": "`9`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">9</code>"
       },
       {
        "id": "b",
        "value": "`5`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">5</code>"
       },
       {
        "id": "c",
        "value": "`-118`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">-118</code>"
       },
       {
        "id": "d",
        "value": "`136`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">136</code>"
       }
      ],
      "correctId": "c",
      "explanation": "ה-word הוא `84838281`, והסיביות `1 00001001 ...`, לכן `E = 9` ו-`e = 9 - 127 = -118`. `9` הוא `E` לפני ההטיה. `5` מתקבל אם לוקחים את כל הבית הראשון `84h = 132` כמעריך, כלומר כוללים בו את סיבית הסימן: `132 - 127 = 5`. `136` מתקבל כשמוסיפים 127 במקום להחסיר.",
      "recap": "8 סיביות המעריך מתחילות מיד אחרי סיבית הסימן.",
      "questionHtml": "Little Endian. מכתובת <code class=\"tok\" dir=\"ltr\">2001h</code> הבתים <code class=\"tok\" dir=\"ltr\">81 82 83 84</code> והם float. מה המעריך <code class=\"tok\" dir=\"ltr\">e</code> (אחרי הורדת ההטיה)?",
      "explanationHtml": "ה-word הוא <code class=\"tok\" dir=\"ltr\">84838281</code>, והסיביות <code class=\"tok\" dir=\"ltr\">1 00001001 ...</code>, לכן <code class=\"tok\" dir=\"ltr\">E = 9</code> ו-<code class=\"tok\" dir=\"ltr\">e = 9 - 127 = -118</code>. <code class=\"tok\" dir=\"ltr\">9</code> הוא <code class=\"tok\" dir=\"ltr\">E</code> לפני ההטיה. <code class=\"tok\" dir=\"ltr\">5</code> מתקבל אם לוקחים את כל הבית הראשון <code class=\"tok\" dir=\"ltr\">84h = 132</code> כמעריך, כלומר כוללים בו את סיבית הסימן: <code class=\"tok\" dir=\"ltr\">132 - 127 = 5</code>. <code class=\"tok\" dir=\"ltr\">136</code> מתקבל כשמוסיפים 127 במקום להחסיר.",
      "recapHtml": "8 סיביות המעריך מתחילות מיד אחרי סיבית הסימן."
     },
     {
      "id": "C05-Q4",
      "step": {
       "type": "numeric",
       "prompt": "Little Endian. בכתובות `3000h` עד `3003h` הבתים `00 00 48 42`. מה ערך ה-float?",
       "answer": 50,
       "tol": 0,
       "explain": "`42480000`: `E = 132`, `e = 5`, `1.1001 = 1.5625`, ולכן `1.5625·32 = 50`.",
       "promptHtml": "Little Endian. בכתובות <code class=\"tok\" dir=\"ltr\">3000h</code> עד <code class=\"tok\" dir=\"ltr\">3003h</code> הבתים <code class=\"tok\" dir=\"ltr\">00 00 48 42</code>. מה ערך ה-float?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">42480000</code>: <code class=\"tok\" dir=\"ltr\">E = 132</code>, <code class=\"tok\" dir=\"ltr\">e = 5</code>, <code class=\"tok\" dir=\"ltr\">1.1001 = 1.5625</code>, ולכן <code class=\"tok\" dir=\"ltr\">1.5625·32 = 50</code>."
      },
      "recap": "1.F תמיד בין 1 ל-2.",
      "recapHtml": "1.F תמיד בין 1 ל-2."
     },
     {
      "id": "C05-Q5",
      "question": "Little Endian, 32 סיביות. הבתים `00 00 80 3F`. מה הערך כ-`int` ומה כ-`float`?",
      "options": [
       {
        "id": "a",
        "value": "`int`: `1065353216`, `float`: `1.0`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">int</code>: <code class=\"tok\" dir=\"ltr\">1065353216</code>, <code class=\"tok\" dir=\"ltr\">float</code>: <code class=\"tok\" dir=\"ltr\">1.0</code>"
       },
       {
        "id": "b",
        "value": "`int`: `32831`, `float`: `1.0`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">int</code>: <code class=\"tok\" dir=\"ltr\">32831</code>, <code class=\"tok\" dir=\"ltr\">float</code>: <code class=\"tok\" dir=\"ltr\">1.0</code>"
       },
       {
        "id": "c",
        "value": "`int`: `1065353216`, `float`: `1065353216.0`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">int</code>: <code class=\"tok\" dir=\"ltr\">1065353216</code>, <code class=\"tok\" dir=\"ltr\">float</code>: <code class=\"tok\" dir=\"ltr\">1065353216.0</code>"
       },
       {
        "id": "d",
        "value": "`int`: `1`, `float`: `1.0`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">int</code>: <code class=\"tok\" dir=\"ltr\">1</code>, <code class=\"tok\" dir=\"ltr\">float</code>: <code class=\"tok\" dir=\"ltr\">1.0</code>"
       }
      ],
      "correctId": "a",
      "explanation": "ה-word הוא `3F800000`. כ-`int` זה `3F800000h = 1065353216`. כ-`float`: `E = 127`, `F = 0`, ולכן `1.0`. `32831 = 0000803Fh` מתקבל בלי להפוך את הבתים. `float` אינו המרה של ה-int, אלא פירוש אחר של אותן סיביות. ערך ה-int אינו 1.",
      "recap": "אותם בתים, טיפוס אחר, ערך אחר.",
      "questionHtml": "Little Endian, 32 סיביות. הבתים <code class=\"tok\" dir=\"ltr\">00 00 80 3F</code>. מה הערך כ-<code class=\"tok\" dir=\"ltr\">int</code> ומה כ-<code class=\"tok\" dir=\"ltr\">float</code>?",
      "explanationHtml": "ה-word הוא <code class=\"tok\" dir=\"ltr\">3F800000</code>. כ-<code class=\"tok\" dir=\"ltr\">int</code> זה <code class=\"tok\" dir=\"ltr\">3F800000h = 1065353216</code>. כ-<code class=\"tok\" dir=\"ltr\">float</code>: <code class=\"tok\" dir=\"ltr\">E = 127</code>, <code class=\"tok\" dir=\"ltr\">F = 0</code>, ולכן <code class=\"tok\" dir=\"ltr\">1.0</code>. <code class=\"tok\" dir=\"ltr\">32831 = 0000803Fh</code> מתקבל בלי להפוך את הבתים. <code class=\"tok\" dir=\"ltr\">float</code> אינו המרה של ה-int, אלא פירוש אחר של אותן סיביות. ערך ה-int אינו 1.",
      "recapHtml": "אותם בתים, טיפוס אחר, ערך אחר."
     }
    ]
   },
   {
    "id": "C06",
    "order": 6,
    "icon": "🛡️",
    "title": "Parity ובניית קוד Hamming",
    "goal": "אחרי השלב הזה אפשר להוסיף סיבית זוגיות ולבנות code word של Hamming.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p><b>Parity:</b> סיבית אחת נוספת. ב-<b>even</b> מספר האחדות <b>כולל</b> סיבית הבקרה זוגי, וב-<b>odd</b> אי-זוגי. היא מגלה שגיאה אחת אבל לא יודעת איפה. לדוגמה ב-<code>41h = 01000001</code> יש שתי אחדות, לכן ב-even הסיבית היא 0 וב-odd היא 1.</p>\n    <p><b>Hamming</b> גם מתקן. מוסיפים <code>r</code> סיביות זוגיות לנתון של <code>m</code> סיביות, כך ש-<code>2^r ≥ m + r + 1</code>. ל-8 סיביות נתון צריך 4, ול-16 צריך 5.</p>\n    <div class=\"lesson-rule\">🔑 <b>המתכון (זוגיות זוגית):</b> (1) ממספרים מקומות מ-1. (2) מקומות <code>1, 2, 4, 8, 16</code> שמורים ל-<code>P</code>. (3) בשאר המקומות כותבים את הנתון, <code>D0</code> (ה-LSB) במקום 3. (4) <code>Pk</code> בודק את כל המקומות שבמספרם הבינארי יש <code>k</code>. (5) קובעים <code>Pk</code> כך שמספר האחדות זוגי.</div>\n    <pre>P1: 1,3,5,7,9,11,...\nP2: 2,3,6,7,10,11,...\nP4: 4,5,6,7,12,13,14,15,...\nP8: 8,9,...,15</pre>\n    <div class=\"lesson-ex\"><b>דוגמה: הנתון <code>C9h = 11001001</code>.</b> מה-LSB: <code>D0..D7 = 1,0,0,1,0,0,1,1</code>.\n<pre>pos    1  2  3  4  5  6  7  8  9 10 11 12\nrole  P1 P2 D0 P4 D1 D2 D3 P8 D4 D5 D6 D7\nbit    1  1  1  0  0  0  1  0  0  0  1  1</pre>\n    ה-code word (מקום 1 ראשון): <code>111000100011</code>.</div>\n    <div class=\"lesson-trap\">⚠️ כתבו תמיד באיזה סדר שמתם את הנתון ואיזה קצה של ה-code word הוא מקום 1. אם השאלה מגדירה סדר אחר, הולכים לפיו.</div>\n    <div class=\"lesson-ex\"><b>הסדר השני שמופיע בקורס:</b> בשקפים ובחלק מהמבחנים כותבים את הנתון כמו שהוא מודפס, משמאל לימין, ואז דווקא ה-MSB במקום 3. אותו <code>C9h</code> נותן מילה אחרת: <code>111010001001</code>. כאן, אם לא נאמר אחרת, <code>D0</code> במקום 3.</div>"
    },
    "questions": [
     {
      "id": "C06-Q1",
      "question": "מהי סיבית הזוגיות (even) של התו `'7' = 37h`?",
      "options": [
       {
        "id": "a",
        "value": "`0`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0</code>"
       },
       {
        "id": "b",
        "value": "`1`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">1</code>"
       },
       {
        "id": "c",
        "value": "`5`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">5</code>"
       },
       {
        "id": "d",
        "value": "תלוי במקום שבו התו שמור בזיכרון",
        "type": "text",
        "html": "תלוי במקום שבו התו שמור בזיכרון"
       }
      ],
      "correctId": "b",
      "explanation": "`37h = 00110111` ובו 5 אחדות. כדי להגיע למספר זוגי מוסיפים `1`. `0` היא התשובה ב-odd parity. `5` הוא מספר האחדות, לא סיבית. הזוגיות תלויה רק בסיביות הנתון.",
      "recap": "even: סך האחדות, כולל P, זוגי.",
      "questionHtml": "מהי סיבית הזוגיות (even) של התו <code class=\"tok\" dir=\"ltr\">'7' = 37h</code>?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">37h = 00110111</code> ובו 5 אחדות. כדי להגיע למספר זוגי מוסיפים <code class=\"tok\" dir=\"ltr\">1</code>. <code class=\"tok\" dir=\"ltr\">0</code> היא התשובה ב-odd parity. <code class=\"tok\" dir=\"ltr\">5</code> הוא מספר האחדות, לא סיבית. הזוגיות תלויה רק בסיביות הנתון.",
      "recapHtml": "even: סך האחדות, כולל P, זוגי."
     },
     {
      "id": "C06-Q2",
      "step": {
       "type": "numeric",
       "prompt": "כמה סיביות בקרה צריך קוד Hamming לנתון של 16 סיביות?",
       "answer": 5,
       "tol": 0,
       "explain": "`2^4 = 16 < 16+4+1`, אבל `2^5 = 32 ≥ 16+5+1 = 22`. לכן 5 (ובסך הכל 21 סיביות).",
       "promptHtml": "כמה סיביות בקרה צריך קוד Hamming לנתון של 16 סיביות?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">2^4 = 16 &lt; 16+4+1</code>, אבל <code class=\"tok\" dir=\"ltr\">2^5 = 32 ≥ 16+5+1 = 22</code>. לכן 5 (ובסך הכל 21 סיביות)."
      },
      "recap": "$2^r \\ge m+r+1$.",
      "recapHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>2</mn><mi>r</mi></msup><mo>≥</mo><mi>m</mi><mo>+</mo><mi>r</mi><mo>+</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">2^r \\ge m+r+1</annotation></semantics></math></span>."
     },
     {
      "id": "C06-Q3",
      "question": "ב-code word של 12 סיביות, אילו מקומות בודקת `P4`?",
      "options": [
       {
        "id": "a",
        "value": "`4, 8, 12`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">4, 8, 12</code>"
       },
       {
        "id": "b",
        "value": "`4, 5, 6, 7`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">4, 5, 6, 7</code>"
       },
       {
        "id": "c",
        "value": "`4, 5, 6, 7, 12`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">4, 5, 6, 7, 12</code>"
       },
       {
        "id": "d",
        "value": "`5, 6, 7, 8`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">5, 6, 7, 8</code>"
       }
      ],
      "correctId": "c",
      "explanation": "המקומות שבהם הסיבית של 4 דולקת: `4,5,6,7` וגם `12 = 8+4`. `4, 8, 12` הם כפולות של 4, וזה לא הכלל. בלי `12` שוכחים את הבלוק השני. `8` שייך ל-`P8` ואינו מכיל 4.",
      "recap": "Pk בודק לפי הפירוק הבינארי של מספר המקום.",
      "questionHtml": "ב-code word של 12 סיביות, אילו מקומות בודקת <code class=\"tok\" dir=\"ltr\">P4</code>?",
      "explanationHtml": "המקומות שבהם הסיבית של 4 דולקת: <code class=\"tok\" dir=\"ltr\">4,5,6,7</code> וגם <code class=\"tok\" dir=\"ltr\">12 = 8+4</code>. <code class=\"tok\" dir=\"ltr\">4, 8, 12</code> הם כפולות של 4, וזה לא הכלל. בלי <code class=\"tok\" dir=\"ltr\">12</code> שוכחים את הבלוק השני. <code class=\"tok\" dir=\"ltr\">8</code> שייך ל-<code class=\"tok\" dir=\"ltr\">P8</code> ואינו מכיל 4.",
      "recapHtml": "Pk בודק לפי הפירוק הבינארי של מספר המקום."
     },
     {
      "id": "C06-Q4",
      "step": {
       "type": "text",
       "prompt": "בנו code word (even, מקום 1 ראשון, `D0` במקום 3) לנתון בן 4 הסיביות `D3 D2 D1 D0 = 1011`. כתבו 7 סיביות.",
       "accept": [
        "1010101"
       ],
       "explain": "מקומות 3,5,6,7 מקבלים `D0..D3 = 1,1,0,1`. `P1` (1,3,5,7) = 1, `P2` (2,3,6,7) = 0, `P4` (4,5,6,7) = 0. התוצאה `1010101`.",
       "promptHtml": "בנו code word (even, מקום 1 ראשון, <code class=\"tok\" dir=\"ltr\">D0</code> במקום 3) לנתון בן 4 הסיביות <code class=\"tok\" dir=\"ltr\">D3 D2 D1 D0 = 1011</code>. כתבו 7 סיביות.",
       "explainHtml": "מקומות 3,5,6,7 מקבלים <code class=\"tok\" dir=\"ltr\">D0..D3 = 1,1,0,1</code>. <code class=\"tok\" dir=\"ltr\">P1</code> (1,3,5,7) = 1, <code class=\"tok\" dir=\"ltr\">P2</code> (2,3,6,7) = 0, <code class=\"tok\" dir=\"ltr\">P4</code> (4,5,6,7) = 0. התוצאה <code class=\"tok\" dir=\"ltr\">1010101</code>."
      },
      "recap": "קודם משבצים נתונים, אחר כך מחשבים P.",
      "recapHtml": "קודם משבצים נתונים, אחר כך מחשבים P."
     },
     {
      "id": "C06-Q5",
      "question": "מהו ה-code word (מקום 1 ראשון, even, `D0` = LSB במקום 3) של הנתון `53h`?",
      "options": [
       {
        "id": "a",
        "value": "`100110100011`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">100110100011</code>"
       },
       {
        "id": "b",
        "value": "`001010001010`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">001010001010</code>"
       },
       {
        "id": "c",
        "value": "`001110001011`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">001110001011</code>"
       },
       {
        "id": "d",
        "value": "`001110001010`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">001110001010</code>"
       }
      ],
      "correctId": "d",
      "explanation": "`53h = 01010011`, ולכן `D0..D7 = 1,1,0,0,1,0,1,0`. אחרי חישוב `P1, P2, P4, P8` מתקבל `001110001010`. `100110100011` שם את ה-MSB במקום 3. ב-`001010001010` נשארה `P4 = 0` בלי לחשב אותה. ב-`001110001011` הסיבית האחרונה (`D7`) שונה מהנתון ושוברת את הזוגיות של `P4` ו-`P8`.",
      "recap": "בדקו את עצמכם: כל קבוצת P עם מספר אחדות זוגי.",
      "questionHtml": "מהו ה-code word (מקום 1 ראשון, even, <code class=\"tok\" dir=\"ltr\">D0</code> = LSB במקום 3) של הנתון <code class=\"tok\" dir=\"ltr\">53h</code>?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">53h = 01010011</code>, ולכן <code class=\"tok\" dir=\"ltr\">D0..D7 = 1,1,0,0,1,0,1,0</code>. אחרי חישוב <code class=\"tok\" dir=\"ltr\">P1, P2, P4, P8</code> מתקבל <code class=\"tok\" dir=\"ltr\">001110001010</code>. <code class=\"tok\" dir=\"ltr\">100110100011</code> שם את ה-MSB במקום 3. ב-<code class=\"tok\" dir=\"ltr\">001010001010</code> נשארה <code class=\"tok\" dir=\"ltr\">P4 = 0</code> בלי לחשב אותה. ב-<code class=\"tok\" dir=\"ltr\">001110001011</code> הסיבית האחרונה (<code class=\"tok\" dir=\"ltr\">D7</code>) שונה מהנתון ושוברת את הזוגיות של <code class=\"tok\" dir=\"ltr\">P4</code> ו-<code class=\"tok\" dir=\"ltr\">P8</code>.",
      "recapHtml": "בדקו את עצמכם: כל קבוצת P עם מספר אחדות זוגי."
     }
    ]
   },
   {
    "id": "C07",
    "order": 7,
    "icon": "🩺",
    "title": "פענוח Hamming ותיקון שגיאה",
    "goal": "אחרי השלב הזה אפשר למצוא סיבית שגויה, לתקן אותה ולהחזיר את הנתון.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b> (1) כותבים את המילה שהתקבלה מתחת למספרי המקומות. (2) בודקים כל קבוצה <code>P1, P2, P4, P8</code> (כולל סיבית ה-<code>P</code> עצמה). (3) <b>תסמונת</b> = סכום המספרים של הבדיקות שנכשלו. (4) אם היא 0 אין שגיאה. אחרת הופכים את הסיבית במקום הזה. (5) קוראים את מקומות הנתון <code>3,5,6,7,9,...</code> כ-<code>D0, D1, D2...</code> וכותבים מ-<code>D7</code> ל-<code>D0</code>.</div>\n    <div class=\"lesson-ex\"><b>דוגמה:</b> התקבל <code>111100100011</code>.\n<pre>pos    1  2  3  4  5  6  7  8  9 10 11 12\nrecv   1  1  1  1  0  0  1  0  0  0  1  1</pre>\n    <code>P1</code> (1,3,5,7,9,11): ארבע אחדות, תקין. <code>P2</code> (2,3,6,7,10,11): ארבע, תקין. <code>P4</code> (4,5,6,7,12): שלוש, <b>נכשל</b>. <code>P8</code> (8-12): שתיים, תקין. התסמונת היא 4: השגיאה בסיבית <code>P4</code> עצמה, והנתון לא נפגע. <code>D0..D7 = 1,0,0,1,0,0,1,1</code>, כלומר <code>11001001 = C9h</code>.</div>\n    <div class=\"lesson-trap\">⚠️ תסמונת שהיא חזקה של 2 פירושה ששגתה סיבית בקרה, לא נתון. והקוד הזה מתקן שגיאה <b>אחת</b> בלבד. אם הנתון נכתב משמאל לימין (MSB במקום 3), התסמונת מחושבת אותו דבר, אבל בסוף קוראים את הנתון בלי להפוך את הסדר.</div>"
    },
    "questions": [
     {
      "id": "C07-Q1",
      "step": {
       "type": "numeric",
       "prompt": "התקבל `011010001010` (מקום 1 ראשון, even). מהי התסמונת?",
       "answer": 6,
       "tol": 0,
       "explain": "`P2` ו-`P4` נכשלות, `P1` ו-`P8` תקינות. `2 + 4 = 6`.",
       "promptHtml": "התקבל <code class=\"tok\" dir=\"ltr\">011010001010</code> (מקום 1 ראשון, even). מהי התסמונת?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">P2</code> ו-<code class=\"tok\" dir=\"ltr\">P4</code> נכשלות, <code class=\"tok\" dir=\"ltr\">P1</code> ו-<code class=\"tok\" dir=\"ltr\">P8</code> תקינות. <code class=\"tok\" dir=\"ltr\">2 + 4 = 6</code>."
      },
      "recap": "התסמונת = סכום מספרי הבדיקות שנכשלו.",
      "recapHtml": "התסמונת = סכום מספרי הבדיקות שנכשלו."
     },
     {
      "id": "C07-Q2",
      "question": "התסמונת יצאה `0`. מה המסקנה?",
      "options": [
       {
        "id": "a",
        "value": "לא התגלתה שגיאה, וקוראים את הנתון כמו שהוא",
        "type": "text",
        "html": "לא התגלתה שגיאה, וקוראים את הנתון כמו שהוא"
       },
       {
        "id": "b",
        "value": "השגיאה בסיבית מספר 1",
        "type": "text",
        "html": "השגיאה בסיבית מספר 1"
       },
       {
        "id": "c",
        "value": "כל הנתון שגוי",
        "type": "text",
        "html": "כל הנתון שגוי"
       },
       {
        "id": "d",
        "value": "כל סיביות הנתון הן 0",
        "type": "text",
        "html": "כל סיביות הנתון הן 0"
       }
      ],
      "correctId": "a",
      "explanation": "תסמונת 0 פירושה שכל הקבוצות זוגיות. שגיאה בסיבית 1 הייתה נותנת תסמונת 1. אין קשר לערך הנתון עצמו.",
      "recap": "0 = אין שגיאה.",
      "questionHtml": "התסמונת יצאה <code class=\"tok\" dir=\"ltr\">0</code>. מה המסקנה?",
      "explanationHtml": "תסמונת 0 פירושה שכל הקבוצות זוגיות. שגיאה בסיבית 1 הייתה נותנת תסמונת 1. אין קשר לערך הנתון עצמו.",
      "recapHtml": "0 = אין שגיאה."
     },
     {
      "id": "C07-Q3",
      "step": {
       "type": "order",
       "prompt": "סדרו את שלבי הפענוח.",
       "lines": [
        "כותבים את המילה תחת מספרי המקומות",
        "בודקים זוגיות לכל קבוצה",
        "מחברים את מספרי הבדיקות שנכשלו",
        "הופכים את הסיבית במקום שהתקבל",
        "קוראים את מקומות הנתון"
       ],
       "explain": "קודם מוצאים את מקום השגיאה, מתקנים, ורק אז מוציאים את הנתון.",
       "promptHtml": "סדרו את שלבי הפענוח.",
       "explainHtml": "קודם מוצאים את מקום השגיאה, מתקנים, ורק אז מוציאים את הנתון.",
       "linesHtml": [
        "כותבים את המילה תחת מספרי המקומות",
        "בודקים זוגיות לכל קבוצה",
        "מחברים את מספרי הבדיקות שנכשלו",
        "הופכים את הסיבית במקום שהתקבל",
        "קוראים את מקומות הנתון"
       ]
      },
      "recap": "מתקנים לפני שקוראים את הנתון.",
      "recapHtml": "מתקנים לפני שקוראים את הנתון."
     },
     {
      "id": "C07-Q4",
      "step": {
       "type": "text",
       "prompt": "התקבל `011010001010` (מקום 1 ראשון, even, `D0` במקום 3). תקנו וכתבו את הנתון בהקסה.",
       "accept": [
        "57",
        "57h",
        "0x57"
       ],
       "normalize": "lower",
       "explain": "התסמונת 6, הופכים את סיבית 6 ומקבלים `011011001010`. מקומות 3,5,6,7,9,10,11,12 נותנים `D0..D7 = 1,1,1,0,1,0,1,0`, כלומר `01010111 = 57h`.",
       "promptHtml": "התקבל <code class=\"tok\" dir=\"ltr\">011010001010</code> (מקום 1 ראשון, even, <code class=\"tok\" dir=\"ltr\">D0</code> במקום 3). תקנו וכתבו את הנתון בהקסה.",
       "explainHtml": "התסמונת 6, הופכים את סיבית 6 ומקבלים <code class=\"tok\" dir=\"ltr\">011011001010</code>. מקומות 3,5,6,7,9,10,11,12 נותנים <code class=\"tok\" dir=\"ltr\">D0..D7 = 1,1,1,0,1,0,1,0</code>, כלומר <code class=\"tok\" dir=\"ltr\">01010111 = 57h</code>."
      },
      "recap": "D7 נכתב ראשון (משמאל).",
      "recapHtml": "D7 נכתב ראשון (משמאל)."
     },
     {
      "id": "C07-Q5",
      "question": "התסמונת היא `8`. מה נכון?",
      "options": [
       {
        "id": "a",
        "value": "סיבית הנתון `D7` שגויה",
        "type": "text",
        "html": "סיבית הנתון <code class=\"tok\" dir=\"ltr\">D7</code> שגויה"
       },
       {
        "id": "b",
        "value": "יש 8 שגיאות",
        "type": "text",
        "html": "יש 8 שגיאות"
       },
       {
        "id": "c",
        "value": "שגתה סיבית הבקרה `P8`, והנתון תקין",
        "type": "text",
        "html": "שגתה סיבית הבקרה <code class=\"tok\" dir=\"ltr\">P8</code>, והנתון תקין"
       },
       {
        "id": "d",
        "value": "שגתה `D4`, כי היא אחרי `P8`",
        "type": "text",
        "html": "שגתה <code class=\"tok\" dir=\"ltr\">D4</code>, כי היא אחרי <code class=\"tok\" dir=\"ltr\">P8</code>"
       }
      ],
      "correctId": "c",
      "explanation": "התסמונת היא מספר המקום, ומקום 8 הוא `P8`. `D7` נמצאת במקום 12 ו-`D4` במקום 9. התסמונת אינה סופרת שגיאות.",
      "recap": "תסמונת שהיא חזקה של 2 = שגיאה בסיבית בקרה.",
      "questionHtml": "התסמונת היא <code class=\"tok\" dir=\"ltr\">8</code>. מה נכון?",
      "explanationHtml": "התסמונת היא מספר המקום, ומקום 8 הוא <code class=\"tok\" dir=\"ltr\">P8</code>. <code class=\"tok\" dir=\"ltr\">D7</code> נמצאת במקום 12 ו-<code class=\"tok\" dir=\"ltr\">D4</code> במקום 9. התסמונת אינה סופרת שגיאות.",
      "recapHtml": "תסמונת שהיא חזקה של 2 = שגיאה בסיבית בקרה."
     }
    ]
   },
   {
    "id": "C08",
    "order": 8,
    "icon": "🏆",
    "title": "בוס: שאלות ממבחנים",
    "goal": "לפתור שאלות זיכרון, Float ו-Hamming כמו במבחן.",
    "source": "ai-verified",
    "boss": true,
    "lesson": {
     "html": "\n    <p>עכשיו שאלות אמיתיות. פתרו על דף, ורק אז חשפו את הפתרון.</p>\n    <div class=\"lesson-rule\">🔑 <b>לפני שמתחילים, סמנו:</b> (1) כמה סיביות (16 או 32)? (2) Little או Big Endian? (3) הטיפוס: int או float? (4) ב-Hamming: איזה קצה הוא מקום 1?</div>"
    },
    "questions": [
     {
      "bankId": "26A-A-Q1a",
      "recap": "int: משלים ל-2. float: S, E, F. שניהם ל-Little Endian.",
      "recapHtml": "int: משלים ל-2. float: S, E, F. שניהם ל-Little Endian."
     },
     {
      "bankId": "26A-B-Q1a",
      "recap": "מסדרים 4 בתים, ואז קוראים לפי הטיפוס.",
      "recapHtml": "מסדרים 4 בתים, ואז קוראים לפי הטיפוס."
     },
     {
      "bankId": "17B-A-Q3a",
      "recap": "מוצאים את ההיסט בשורת ה-dump, ואז מפרשים.",
      "recapHtml": "מוצאים את ההיסט בשורת ה-dump, ואז מפרשים."
     },
     {
      "bankId": "15A-B-Q1a",
      "recap": "תסמונת, תיקון, ואז קריאת הנתון.",
      "recapHtml": "תסמונת, תיקון, ואז קריאת הנתון."
     },
     {
      "bankId": "15B-A-Q1a",
      "recap": "תסמונת שהיא חזקה של 2 לא פוגעת בנתון.",
      "recapHtml": "תסמונת שהיא חזקה של 2 לא פוגעת בנתון."
     }
    ]
   }
  ]
 },
 "pipeline": {
  "levels": [
   {
    "id": "C01",
    "order": 1,
    "icon": "📖",
    "title": "לקרוא תוכנית MIPS",
    "goal": "אחרי השלב הזה אפשר לעקוב שורה אחרי שורה אחרי תוכנית MIPS קצרה ולדעת מה יש בכל אוגר ובזיכרון.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n<p>במבחן נותנים תוכנית קצרה ב-MIPS. לפני ה-pipeline צריך פשוט להבין מה היא עושה. יש שני מקומות לשמור בהם מספרים: <b>אוגרים</b> (בתוך המעבד, שמותיהם מתחילים בסימן <code>&#36;</code>) ו<b>זיכרון</b> (מערכים ומשתנים). האוגר <code>&#36;zero</code> תמיד שווה 0.</p>\n<p>תחת <code>.data</code> מגדירים זיכרון: <code>x: .word 7</code> הוא מספר בן 4 בתים שערכו 7, <code>vec: .word 5, 8, 2</code> הוא מערך, ו-<code>.space 12</code> שומר 12 בתים ריקים. תחת <code>.text</code> נמצאות ההוראות.</p>\n<table>\n<tr><th>הוראה</th><th>מה היא עושה</th></tr>\n<tr><td><code>la &#36;t1, vec</code></td><td>שמה באוגר את <b>הכתובת</b> של <code>vec</code>, לא את התוכן</td></tr>\n<tr><td><code>lw &#36;t0, 4(&#36;t1)</code></td><td>טוענת מהזיכרון לאוגר, מהכתובת <code>&#36;t1</code> ועוד 4</td></tr>\n<tr><td><code>lw &#36;t0, x</code></td><td>טוענת ישר מהמשתנה ששמו <code>x</code>. כך גם <code>sw &#36;t0, x</code> שומרת אליו</td></tr>\n<tr><td><code>sw &#36;t0, 0(&#36;t1)</code></td><td>שומרת מהאוגר <b>לזיכרון</b></td></tr>\n<tr><td><code>add &#36;t2, &#36;t0, &#36;t1</code></td><td>התוצאה באוגר הראשון: <code>&#36;t2</code> מקבל <code>&#36;t0</code> ועוד <code>&#36;t1</code></td></tr>\n<tr><td><code>sub &#36;t2, &#36;t0, &#36;t1</code></td><td>חיסור, באותו סדר</td></tr>\n<tr><td><code>addi &#36;t2, &#36;t0, 3</code></td><td>חיבור עם מספר קבוע</td></tr>\n</table>\n<div class=\"lesson-rule\">🔑 כל מספר <code>.word</code> תופס 4 בתים, ולכן האיבר ה-i במערך (מתחילים מ-0) נמצא במרחק <code>4*i</code> מתחילתו.</div>\n<div class=\"lesson-ex\"><b>דוגמה.</b> <code>vec: .word 10, 20</code>\n<pre>la   &#36;t1, vec       # t1 = address of vec\nlw   &#36;t0, 4(&#36;t1)    # t0 = 20\naddi &#36;t0, &#36;t0, 1    # t0 = 21\nsw   &#36;t0, 0(&#36;t1)    # vec becomes 21, 20</pre></div>\n<div class=\"lesson-trap\">⚠️ ב-<code>sw</code> הכיוון הפוך: האוגר שמשמאל הוא המקור והזיכרון הוא היעד.</div>"
    },
    "questions": [
     {
      "id": "C01-Q1",
      "step": {
       "type": "numeric",
       "prompt": "נתון:\n```asm\n.data\n    x: .word 7\n    y: .word 0\n.text\n    lw   $t0, x\n    addi $t1, $t0, 3\n    add  $t2, $t1, $t0\n    sw   $t2, y\n```\nמה ערכו של `y` בסוף?",
       "answer": 17,
       "tol": 0,
       "explain": "`\\$t0` מקבל 7. `\\$t1` הוא 7 ועוד 3, כלומר 10. `\\$t2` הוא 10 ועוד 7, כלומר 17, ו-`sw` שומרת אותו ב-`y`.",
       "promptHtml": "נתון:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>.data\n    x: .word 7\n    y: .word 0\n.text\n    lw   $t0, x\n    addi $t1, $t0, 3\n    add  $t2, $t1, $t0\n    sw   $t2, y</code></pre>מה ערכו של <code class=\"tok\" dir=\"ltr\">y</code> בסוף?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">$t0</code> מקבל 7. <code class=\"tok\" dir=\"ltr\">$t1</code> הוא 7 ועוד 3, כלומר 10. <code class=\"tok\" dir=\"ltr\">$t2</code> הוא 10 ועוד 7, כלומר 17, ו-<code class=\"tok\" dir=\"ltr\">sw</code> שומרת אותו ב-<code class=\"tok\" dir=\"ltr\">y</code>."
      },
      "recap": "עוקבים שורה אחרי שורה ורושמים ליד כל אוגר את ערכו.",
      "recapHtml": "עוקבים שורה אחרי שורה ורושמים ליד כל אוגר את ערכו."
     },
     {
      "id": "C01-Q2",
      "question": "מה עושה `la \\$t1, vec`?",
      "options": [
       {
        "id": "a",
        "value": "שמה ב-`\\$t1` את הכתובת של `vec`",
        "type": "text",
        "html": "שמה ב-<code class=\"tok\" dir=\"ltr\">$t1</code> את הכתובת של <code class=\"tok\" dir=\"ltr\">vec</code>"
       },
       {
        "id": "b",
        "value": "שמה ב-`\\$t1` את האיבר הראשון של `vec`",
        "type": "text",
        "html": "שמה ב-<code class=\"tok\" dir=\"ltr\">$t1</code> את האיבר הראשון של <code class=\"tok\" dir=\"ltr\">vec</code>"
       },
       {
        "id": "c",
        "value": "שמה ב-`\\$t1` את מספר האיברים ב-`vec`",
        "type": "text",
        "html": "שמה ב-<code class=\"tok\" dir=\"ltr\">$t1</code> את מספר האיברים ב-<code class=\"tok\" dir=\"ltr\">vec</code>"
       },
       {
        "id": "d",
        "value": "שומרת את `\\$t1` בזיכרון בתוך `vec`",
        "type": "text",
        "html": "שומרת את <code class=\"tok\" dir=\"ltr\">$t1</code> בזיכרון בתוך <code class=\"tok\" dir=\"ltr\">vec</code>"
       }
      ],
      "correctId": "a",
      "explanation": "`la` היא load address: רק הכתובת. את האיבר עצמו מביאים אחר כך ב-`lw`. אין הוראה כזו שמחזירה את גודל המערך, ושמירה לזיכרון נעשית ב-`sw`.",
      "recap": "`la` = כתובת, `lw` = תוכן.",
      "questionHtml": "מה עושה <code class=\"tok\" dir=\"ltr\">la $t1, vec</code>?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">la</code> היא load address: רק הכתובת. את האיבר עצמו מביאים אחר כך ב-<code class=\"tok\" dir=\"ltr\">lw</code>. אין הוראה כזו שמחזירה את גודל המערך, ושמירה לזיכרון נעשית ב-<code class=\"tok\" dir=\"ltr\">sw</code>.",
      "recapHtml": "<code class=\"tok\" dir=\"ltr\">la</code> = כתובת, <code class=\"tok\" dir=\"ltr\">lw</code> = תוכן."
     },
     {
      "id": "C01-Q3",
      "step": {
       "type": "numeric",
       "prompt": "נתון `vec: .word 5, 8, 2` והקוד:\n```asm\n    la  $t1, vec\n    lw  $t0, 4($t1)\n    lw  $t2, 8($t1)\n    sub $t3, $t0, $t2\n```\nמה ערכו של `\\$t3`?",
       "answer": 6,
       "tol": 0,
       "explain": "היסט 4 הוא האיבר השני (8), היסט 8 הוא השלישי (2). `\\$t3` הוא 8 פחות 2, כלומר 6.",
       "promptHtml": "נתון <code class=\"tok\" dir=\"ltr\">vec: .word 5, 8, 2</code> והקוד:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>    la  $t1, vec\n    lw  $t0, 4($t1)\n    lw  $t2, 8($t1)\n    sub $t3, $t0, $t2</code></pre>מה ערכו של <code class=\"tok\" dir=\"ltr\">$t3</code>?",
       "explainHtml": "היסט 4 הוא האיבר השני (8), היסט 8 הוא השלישי (2). <code class=\"tok\" dir=\"ltr\">$t3</code> הוא 8 פחות 2, כלומר 6."
      },
      "recap": "היסט 0, 4, 8 הם איברים 0, 1, 2.",
      "recapHtml": "היסט 0, 4, 8 הם איברים 0, 1, 2."
     },
     {
      "id": "C01-Q4",
      "question": "המערך `vec` מתחיל בכתובת `0x1000`, וכל איבר הוא `.word`. באיזו כתובת מתחיל `vec[2]`?",
      "options": [
       {
        "id": "a",
        "value": "`0x1002`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0x1002</code>"
       },
       {
        "id": "b",
        "value": "`0x1008`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0x1008</code>"
       },
       {
        "id": "c",
        "value": "`0x1003`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0x1003</code>"
       },
       {
        "id": "d",
        "value": "`0x100C`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0x100C</code>"
       }
      ],
      "correctId": "b",
      "explanation": "כל איבר 4 בתים, ולכן `vec[2]` במרחק 8 מההתחלה: `0x1008`. `0x1002` מתקבלת אם שוכחים לכפול ב-4, `0x1003` היא בית בודד ולא תחילת מילה, ו-`0x100C` היא כבר `vec[3]`.",
      "recap": "כתובת האיבר: התחלה ועוד 4 כפול האינדקס.",
      "questionHtml": "המערך <code class=\"tok\" dir=\"ltr\">vec</code> מתחיל בכתובת <code class=\"tok\" dir=\"ltr\">0x1000</code>, וכל איבר הוא <code class=\"tok\" dir=\"ltr\">.word</code>. באיזו כתובת מתחיל <code class=\"tok\" dir=\"ltr\">vec[2]</code>?",
      "explanationHtml": "כל איבר 4 בתים, ולכן <code class=\"tok\" dir=\"ltr\">vec[2]</code> במרחק 8 מההתחלה: <code class=\"tok\" dir=\"ltr\">0x1008</code>. <code class=\"tok\" dir=\"ltr\">0x1002</code> מתקבלת אם שוכחים לכפול ב-4, <code class=\"tok\" dir=\"ltr\">0x1003</code> היא בית בודד ולא תחילת מילה, ו-<code class=\"tok\" dir=\"ltr\">0x100C</code> היא כבר <code class=\"tok\" dir=\"ltr\">vec[3]</code>.",
      "recapHtml": "כתובת האיבר: התחלה ועוד 4 כפול האינדקס."
     },
     {
      "id": "C01-Q5",
      "step": {
       "type": "fillblank",
       "code": true,
       "prompt": "השלימו את התוכנית כך שהמספר בזיכרון בשם `x` יגדל ב-1.",
       "lines": [
        "la   $t1, x",
        "lw   $t0, 0($t1)",
        "addi $t0, $t0, 1",
        "___"
       ],
       "blankIndex": 3,
       "options": [
        {
         "id": "a",
         "value": "lw   $t0, 0($t1)",
         "type": "text",
         "html": "lw   $t0, 0($t1)"
        },
        {
         "id": "b",
         "value": "sw   $t1, 0($t0)",
         "type": "text",
         "html": "sw   $t1, 0($t0)"
        },
        {
         "id": "c",
         "value": "sw   $t0, 0($t1)",
         "type": "text",
         "html": "sw   $t0, 0($t1)"
        },
        {
         "id": "d",
         "value": "addi $t1, $t1, 1",
         "type": "text",
         "html": "addi $t1, $t1, 1"
        }
       ],
       "correctId": "c",
       "explain": "צריך לשמור את הערך החדש (`\\$t0`) בכתובת (`\\$t1`): `sw \\$t0, 0(\\$t1)`. טעינה נוספת תדרוס את התוצאה, החלפת האוגרים תשמור כתובת במקום ערך, והגדלת `\\$t1` משנה את הכתובת ולא את הזיכרון.",
       "promptHtml": "השלימו את התוכנית כך שהמספר בזיכרון בשם <code class=\"tok\" dir=\"ltr\">x</code> יגדל ב-1.",
       "explainHtml": "צריך לשמור את הערך החדש (<code class=\"tok\" dir=\"ltr\">$t0</code>) בכתובת (<code class=\"tok\" dir=\"ltr\">$t1</code>): <code class=\"tok\" dir=\"ltr\">sw $t0, 0($t1)</code>. טעינה נוספת תדרוס את התוצאה, החלפת האוגרים תשמור כתובת במקום ערך, והגדלת <code class=\"tok\" dir=\"ltr\">$t1</code> משנה את הכתובת ולא את הזיכרון.",
       "linesHtml": [
        "la   $t1, x",
        "lw   $t0, 0($t1)",
        "addi $t0, $t0, 1",
        "___"
       ]
      },
      "recap": "אחרי שינוי באוגר חייבים `sw`, אחרת הזיכרון לא משתנה.",
      "recapHtml": "אחרי שינוי באוגר חייבים <code class=\"tok\" dir=\"ltr\">sw</code>, אחרת הזיכרון לא משתנה."
     }
    ]
   },
   {
    "id": "C02",
    "order": 2,
    "icon": "🔁",
    "title": "לולאה על מערך",
    "goal": "אחרי השלב הזה אפשר לעקוב אחרי לולאת MIPS על מערך ולספור כמה הוראות בוצעו.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n<p>כמעט כל תוכנית במבחן היא לולאה שעוברת על מערך. יש בה שלושה דברים:</p>\n<ul>\n<li><b>מצביע</b>: אוגר עם כתובת האיבר הנוכחי. מתחיל ב-<code>la</code> ומתקדם ב-<code>addi &#36;t1, &#36;t1, 4</code>.</li>\n<li><b>מונה</b>: כמה איברים נשארו. יורד ב-<code>addi &#36;t4, &#36;t4, -1</code>.</li>\n<li><b>קפיצה</b>: <code>bne &#36;t4, &#36;zero, Loop</code> אומרת: אם <code>&#36;t4</code> <b>שונה</b> מ-0, קפצו ל-<code>Loop</code>. אחרת ממשיכים לשורה הבאה.</li>\n</ul>\n<div class=\"lesson-ex\"><b>דוגמה: סכום.</b> <code>vec: .word 2, 4, 6</code>\n<pre>      la   &#36;t1, vec\n      addi &#36;t4, &#36;zero, 3     # counter\n      add  &#36;t3, &#36;zero, &#36;zero # sum\nLoop: lw   &#36;t0, 0(&#36;t1)\n      add  &#36;t3, &#36;t3, &#36;t0\n      addi &#36;t1, &#36;t1, 4\n      addi &#36;t4, &#36;t4, -1\n      bne  &#36;t4, &#36;zero, Loop</pre>\nשלושה סיבובים, <code>&#36;t3</code> הוא 2, 6, 12. הוראות שבוצעו: 3 לפני הלולאה ועוד 3 כפול 5, כלומר 18.</div>\n<div class=\"lesson-rule\">🔑 מספר ההוראות = הוראות לפני הלולאה + (הוראות בגוף הלולאה) כפול (מספר הסיבובים) + הוראות אחריה.</div>\n<div class=\"lesson-trap\">⚠️ עם N סיבובים ה-<code>bne</code> מבוצעת N פעמים אבל קופצת רק N-1 פעמים. בסיבוב האחרון היא לא קופצת.</div>"
    },
    "questions": [
     {
      "id": "C02-Q1",
      "step": {
       "type": "numeric",
       "prompt": "שימו לב לתוכנית הזו, היא משמשת בשלוש השאלות הראשונות:\n```asm\n.data\n    vec: .word 3, 1, 4, 1, 5\n    sum: .word 0\n.text\n      la   $t1, vec\n      addi $t4, $zero, 5\n      add  $t3, $zero, $zero\nLoop: lw   $t0, 0($t1)\n      add  $t3, $t3, $t0\n      addi $t1, $t1, 4\n      addi $t4, $t4, -1\n      bne  $t4, $zero, Loop\n      sw   $t3, sum\n```\nמה ערכו של `sum` בסוף?",
       "answer": 14,
       "tol": 0,
       "explain": "הלולאה מחברת את כל חמשת האיברים: 3+1+4+1+5 שווה 14.",
       "promptHtml": "שימו לב לתוכנית הזו, היא משמשת בשלוש השאלות הראשונות:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>.data\n    vec: .word 3, 1, 4, 1, 5\n    sum: .word 0\n.text\n      la   $t1, vec\n      addi $t4, $zero, 5\n      add  $t3, $zero, $zero\nLoop: lw   $t0, 0($t1)\n      add  $t3, $t3, $t0\n      addi $t1, $t1, 4\n      addi $t4, $t4, -1\n      bne  $t4, $zero, Loop\n      sw   $t3, sum</code></pre>מה ערכו של <code class=\"tok\" dir=\"ltr\">sum</code> בסוף?",
       "explainHtml": "הלולאה מחברת את כל חמשת האיברים: 3+1+4+1+5 שווה 14."
      },
      "recap": "אוגר שמצטבר בתוך לולאה הוא סכום.",
      "recapHtml": "אוגר שמצטבר בתוך לולאה הוא סכום."
     },
     {
      "id": "C02-Q2",
      "step": {
       "type": "numeric",
       "prompt": "באותה תוכנית סכום (מערך של 5 איברים, מונה שמתחיל ב-5): כמה פעמים ה-`bne` באמת קופצת?",
       "answer": 4,
       "tol": 0,
       "explain": "המונה אחרי כל סיבוב: 4, 3, 2, 1, 0. בארבע הפעמים הראשונות הוא שונה מ-0 ויש קפיצה, ובחמישית אין.",
       "promptHtml": "באותה תוכנית סכום (מערך של 5 איברים, מונה שמתחיל ב-5): כמה פעמים ה-<code class=\"tok\" dir=\"ltr\">bne</code> באמת קופצת?",
       "explainHtml": "המונה אחרי כל סיבוב: 4, 3, 2, 1, 0. בארבע הפעמים הראשונות הוא שונה מ-0 ויש קפיצה, ובחמישית אין."
      },
      "recap": "N סיבובים, N-1 קפיצות.",
      "recapHtml": "N סיבובים, N-1 קפיצות."
     },
     {
      "id": "C02-Q3",
      "step": {
       "type": "numeric",
       "prompt": "באותה תוכנית: 3 הוראות לפני הלולאה, 5 הוראות בגוף הלולאה שרצה 5 פעמים, והוראה אחת (`sw`) אחריה. כמה הוראות מבוצעות בסך הכול?",
       "answer": 29,
       "tol": 0,
       "explain": "3 ועוד 5 כפול 5 ועוד 1, כלומר 29.",
       "promptHtml": "באותה תוכנית: 3 הוראות לפני הלולאה, 5 הוראות בגוף הלולאה שרצה 5 פעמים, והוראה אחת (<code class=\"tok\" dir=\"ltr\">sw</code>) אחריה. כמה הוראות מבוצעות בסך הכול?",
       "explainHtml": "3 ועוד 5 כפול 5 ועוד 1, כלומר 29."
      },
      "recap": "לפני + גוף כפול סיבובים + אחרי.",
      "recapHtml": "לפני + גוף כפול סיבובים + אחרי."
     },
     {
      "id": "C02-Q4",
      "step": {
       "type": "numeric",
       "prompt": "נתון `vec: .word 10, 10, 10, 10` והתוכנית:\n```asm\n      la   $t1, vec\n      addi $t4, $zero, 4\n      add  $t3, $zero, $zero\nLoop: lw   $t0, 0($t1)\n      addi $t3, $t3, 1\n      add  $t0, $t0, $t3\n      sw   $t0, 0($t1)\n      addi $t1, $t1, 4\n      addi $t4, $t4, -1\n      bne  $t4, $zero, Loop\n```\nמה ערכו של `vec[3]` בסוף?",
       "answer": 14,
       "tol": 0,
       "explain": "`\\$t3` הוא מספר הסיבוב: 1, 2, 3, 4. לכל איבר מוסיפים את מספר הסיבוב, ולכן `vec[3]` (הסיבוב הרביעי) הוא 10 ועוד 4.",
       "promptHtml": "נתון <code class=\"tok\" dir=\"ltr\">vec: .word 10, 10, 10, 10</code> והתוכנית:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>      la   $t1, vec\n      addi $t4, $zero, 4\n      add  $t3, $zero, $zero\nLoop: lw   $t0, 0($t1)\n      addi $t3, $t3, 1\n      add  $t0, $t0, $t3\n      sw   $t0, 0($t1)\n      addi $t1, $t1, 4\n      addi $t4, $t4, -1\n      bne  $t4, $zero, Loop</code></pre>מה ערכו של <code class=\"tok\" dir=\"ltr\">vec[3]</code> בסוף?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">$t3</code> הוא מספר הסיבוב: 1, 2, 3, 4. לכל איבר מוסיפים את מספר הסיבוב, ולכן <code class=\"tok\" dir=\"ltr\">vec[3]</code> (הסיבוב הרביעי) הוא 10 ועוד 4."
      },
      "recap": "בדקו איזה אוגר משתנה מסיבוב לסיבוב.",
      "recapHtml": "בדקו איזה אוגר משתנה מסיבוב לסיבוב."
     },
     {
      "id": "C02-Q5",
      "question": "בלולאה על מערך של `.word` כתבו בטעות `addi \\$t1, \\$t1, 1` במקום `addi \\$t1, \\$t1, 4`. מה קורה בסיבוב השני ב-`lw \\$t0, 0(\\$t1)`?",
      "options": [
       {
        "id": "a",
        "value": "נקרא האיבר הבא כרגיל",
        "type": "text",
        "html": "נקרא האיבר הבא כרגיל"
       },
       {
        "id": "b",
        "value": "הכתובת מתקדמת בבית אחד בלבד, זו לא תחילת מילה והטעינה שגויה",
        "type": "text",
        "html": "הכתובת מתקדמת בבית אחד בלבד, זו לא תחילת מילה והטעינה שגויה"
       },
       {
        "id": "c",
        "value": "הלולאה מדלגת על איבר אחד",
        "type": "text",
        "html": "הלולאה מדלגת על איבר אחד"
       },
       {
        "id": "d",
        "value": "הלולאה רצה פי 4 יותר סיבובים",
        "type": "text",
        "html": "הלולאה רצה פי 4 יותר סיבובים"
       }
      ],
      "correctId": "b",
      "explanation": "כתובות סופרים בבתים, ומילה היא 4 בתים. צעד של 1 נוחת באמצע המילה הראשונה (ב-MIPS זו שגיאת יישור). הוא לא מביא את האיבר הבא ולא מדלג, ומספר הסיבובים נקבע רק לפי המונה.",
      "recap": "מצביע על מילים מתקדם ב-4.",
      "questionHtml": "בלולאה על מערך של <code class=\"tok\" dir=\"ltr\">.word</code> כתבו בטעות <code class=\"tok\" dir=\"ltr\">addi $t1, $t1, 1</code> במקום <code class=\"tok\" dir=\"ltr\">addi $t1, $t1, 4</code>. מה קורה בסיבוב השני ב-<code class=\"tok\" dir=\"ltr\">lw $t0, 0($t1)</code>?",
      "explanationHtml": "כתובות סופרים בבתים, ומילה היא 4 בתים. צעד של 1 נוחת באמצע המילה הראשונה (ב-MIPS זו שגיאת יישור). הוא לא מביא את האיבר הבא ולא מדלג, ומספר הסיבובים נקבע רק לפי המונה.",
      "recapHtml": "מצביע על מילים מתקדם ב-4."
     },
     {
      "id": "C02-Q6",
      "step": {
       "type": "text",
       "prompt": "המערך `vec` מתחיל בכתובת `0x2000`, ויש בו 5 איברי `.word`. המצביע מתקדם ב-4 בכל אחד מ-5 הסיבובים. מה ערכו בסוף הלולאה (ב-HEX)?",
       "accept": [
        "0x2014",
        "2014",
        "0x00002014",
        "2014H"
       ],
       "normalize": "lower",
       "explain": "חמישה צעדים של 4 הם 20 בתים, וב-HEX זה `14`. לכן `0x2014`, כתובת אחת אחרי סוף המערך.",
       "promptHtml": "המערך <code class=\"tok\" dir=\"ltr\">vec</code> מתחיל בכתובת <code class=\"tok\" dir=\"ltr\">0x2000</code>, ויש בו 5 איברי <code class=\"tok\" dir=\"ltr\">.word</code>. המצביע מתקדם ב-4 בכל אחד מ-5 הסיבובים. מה ערכו בסוף הלולאה (ב-HEX)?",
       "explainHtml": "חמישה צעדים של 4 הם 20 בתים, וב-HEX זה <code class=\"tok\" dir=\"ltr\">14</code>. לכן <code class=\"tok\" dir=\"ltr\">0x2014</code>, כתובת אחת אחרי סוף המערך."
      },
      "recap": "20 עשרוני הוא `0x14`.",
      "recapHtml": "20 עשרוני הוא <code class=\"tok\" dir=\"ltr\">0x14</code>."
     }
    ]
   },
   {
    "id": "C03",
    "order": 3,
    "icon": "⏱️",
    "title": "חמשת השלבים וזמן אידיאלי",
    "goal": "אחרי השלב הזה אפשר לחשב זמן ביצוע עם pipeline בלי עיכובים, ופי כמה הוא מהיר.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n<p>כל הוראה עוברת 5 שלבים, תמיד באותו סדר:</p>\n<table>\n<tr><th>שלב</th><th>מה קורה</th></tr>\n<tr><td><b>F</b></td><td>שליפת ההוראה מהזיכרון</td></tr>\n<tr><td><b>D</b></td><td>פיענוח וקריאת האוגרים</td></tr>\n<tr><td><b>E</b></td><td>ביצוע החישוב ב-ALU</td></tr>\n<tr><td><b>M</b></td><td>גישה לזיכרון</td></tr>\n<tr><td><b>W</b></td><td>כתיבת התוצאה לאוגר</td></tr>\n</table>\n<p>pipeline הוא פס ייצור: בזמן שהוראה אחת בשלב D, הבאה כבר בשלב F. כל <b>מחזור שעון</b> נכנסת הוראה חדשה.</p>\n<pre>clock  1  2  3  4  5  6  7\ni1     F  D  E  M  W\ni2        F  D  E  M  W\ni3           F  D  E  M  W</pre>\n<div class=\"lesson-formula\"><span class=\"math-block\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>c</mi><mi>l</mi><mi>o</mi><mi>c</mi><mi>k</mi><mi>s</mi><mo>=</mo><mn>5</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mi>n</mi><mo>+</mo><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">clocks = 5 + (n-1) = n+4</annotation></semantics></math></span></div>\n<p>אם הוראה בלי pipeline לוקחת <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">t</annotation></semantics></math></span>, אז כשהשלבים מאוזנים (<b>Perfectly balanced</b>) כל מחזור הוא <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">t/5</annotation></semantics></math></span>:</p>\n<div class=\"lesson-formula\"><span class=\"math-block\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>T</mi><mrow><mi>p</mi><mi>i</mi><mi>p</mi><mi>e</mi></mrow></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mo>+</mo><mn>4</mn><mo stretchy=\"false\">)</mo><mo>⋅</mo><mfrac><mi>t</mi><mn>5</mn></mfrac><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msub><mi>T</mi><mrow><mi>n</mi><mi>o</mi></mrow></msub><mo>=</mo><mi>n</mi><mo>⋅</mo><mi>t</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>s</mi><mi>p</mi><mi>e</mi><mi>e</mi><mi>d</mi><mi>u</mi><mi>p</mi><mo>=</mo><mfrac><msub><mi>T</mi><mrow><mi>n</mi><mi>o</mi></mrow></msub><msub><mi>T</mi><mrow><mi>p</mi><mi>i</mi><mi>p</mi><mi>e</mi></mrow></msub></mfrac></mrow><annotation encoding=\"application/x-tex\">T_{pipe}=(n+4)\\cdot\\frac{t}{5}, \\quad T_{no}=n\\cdot t, \\quad speedup=\\frac{T_{no}}{T_{pipe}}</annotation></semantics></math></span></div>\n<p>אם השלבים <b>לא מאוזנים</b>, אורך המחזור הוא זמן <b>השלב האיטי ביותר</b>, וכל השלבים מחכים לו.</p>\n<div class=\"lesson-ex\"><b>דוגמה.</b> 6 הוראות, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>10</mn><mi>n</mi><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">t=10ns</annotation></semantics></math></span>, מאוזן: מחזור של <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>n</mi><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">2ns</annotation></semantics></math></span>, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>10</mn></mrow><annotation encoding=\"application/x-tex\">10</annotation></semantics></math></span> מחזורים, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>20</mn><mi>n</mi><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">20ns</annotation></semantics></math></span>. בלי pipeline <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>60</mn><mi>n</mi><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">60ns</annotation></semantics></math></span>. פי <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">3</annotation></semantics></math></span>.</div>\n<div class=\"lesson-trap\">⚠️ pipeline לא מקצר הוראה בודדת. הוא מגדיל את <b>קצב</b> ההוראות. לכן פי 5 מתקבל רק כשיש המון הוראות.</div>"
    },
    "questions": [
     {
      "id": "C03-Q1",
      "step": {
       "type": "order",
       "prompt": "סדרו את שלבי ה-pipeline של MIPS מהראשון לאחרון.",
       "lines": [
        "שליפת ההוראה מהזיכרון",
        "פיענוח וקריאת האוגרים",
        "חישוב ב-ALU",
        "גישה לזיכרון הנתונים",
        "כתיבת התוצאה לאוגר"
       ],
       "explain": "F, D, E, M, W: שליפה, פיענוח, ביצוע, זיכרון, כתיבה.",
       "promptHtml": "סדרו את שלבי ה-pipeline של MIPS מהראשון לאחרון.",
       "explainHtml": "F, D, E, M, W: שליפה, פיענוח, ביצוע, זיכרון, כתיבה.",
       "linesHtml": [
        "שליפת ההוראה מהזיכרון",
        "פיענוח וקריאת האוגרים",
        "חישוב ב-ALU",
        "גישה לזיכרון הנתונים",
        "כתיבת התוצאה לאוגר"
       ]
      },
      "recap": "F D E M W.",
      "recapHtml": "F D E M W."
     },
     {
      "id": "C03-Q2",
      "step": {
       "type": "numeric",
       "prompt": "כמה מחזורי שעון לוקחות 8 הוראות בלתי תלויות ב-pipeline של 5 שלבים?",
       "answer": 12,
       "tol": 0,
       "explain": "הראשונה לוקחת 5 מחזורים, וכל אחת מ-7 הנוספות מוסיפה מחזור: 12.",
       "promptHtml": "כמה מחזורי שעון לוקחות 8 הוראות בלתי תלויות ב-pipeline של 5 שלבים?",
       "explainHtml": "הראשונה לוקחת 5 מחזורים, וכל אחת מ-7 הנוספות מוסיפה מחזור: 12."
      },
      "recap": "n הוראות בלי עיכובים: n+4 מחזורים.",
      "recapHtml": "n הוראות בלי עיכובים: n+4 מחזורים."
     },
     {
      "id": "C03-Q3",
      "step": {
       "type": "numeric",
       "prompt": "16 הוראות בלתי תלויות. בלי pipeline כל הוראה לוקחת `10ns`. ה-pipeline של 5 שלבים מאוזן. כמה `ns` לוקח הביצוע עם pipeline?",
       "answer": 40,
       "tol": 0,
       "explain": "מחזור הוא 10 חלקי 5, כלומר `2ns`. מספר המחזורים 20, ולכן `40ns`.",
       "promptHtml": "16 הוראות בלתי תלויות. בלי pipeline כל הוראה לוקחת <code class=\"tok\" dir=\"ltr\">10ns</code>. ה-pipeline של 5 שלבים מאוזן. כמה <code class=\"tok\" dir=\"ltr\">ns</code> לוקח הביצוע עם pipeline?",
       "explainHtml": "מחזור הוא 10 חלקי 5, כלומר <code class=\"tok\" dir=\"ltr\">2ns</code>. מספר המחזורים 20, ולכן <code class=\"tok\" dir=\"ltr\">40ns</code>."
      },
      "recap": "(n+4) מחזורים כפול t/5.",
      "recapHtml": "(n+4) מחזורים כפול t/5."
     },
     {
      "id": "C03-Q4",
      "step": {
       "type": "numeric",
       "prompt": "באותו מקרה (16 הוראות, `10ns` להוראה, בלי pipeline לעומת `40ns` עם pipeline): פי כמה מהיר הביצוע עם pipeline?",
       "answer": 4,
       "tol": 0,
       "explain": "בלי pipeline 16 כפול 10, כלומר `160ns`. 160 חלקי 40 הוא 4, ולא 5, כי מספר ההוראות קטן.",
       "promptHtml": "באותו מקרה (16 הוראות, <code class=\"tok\" dir=\"ltr\">10ns</code> להוראה, בלי pipeline לעומת <code class=\"tok\" dir=\"ltr\">40ns</code> עם pipeline): פי כמה מהיר הביצוע עם pipeline?",
       "explainHtml": "בלי pipeline 16 כפול 10, כלומר <code class=\"tok\" dir=\"ltr\">160ns</code>. 160 חלקי 40 הוא 4, ולא 5, כי מספר ההוראות קטן."
      },
      "recap": "speedup = זמן בלי חלקי זמן עם.",
      "recapHtml": "speedup = זמן בלי חלקי זמן עם."
     },
     {
      "id": "C03-Q5",
      "question": "השלבים לא מאוזנים: `2, 2, 3, 2, 1` ננו-שניות. כמה זמן לוקחות 16 הוראות בלתי תלויות עם pipeline?",
      "options": [
       {
        "id": "a",
        "value": "`40ns`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">40ns</code>"
       },
       {
        "id": "b",
        "value": "`200ns`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">200ns</code>"
       },
       {
        "id": "c",
        "value": "`160ns`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">160ns</code>"
       },
       {
        "id": "d",
        "value": "`60ns`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">60ns</code>"
       }
      ],
      "correctId": "d",
      "explanation": "המחזור נקבע לפי השלב האיטי, `3ns`, ויש 20 מחזורים: `60ns`. `40ns` מניח איזון של `2ns`, `160ns` הוא הזמן בלי pipeline, ו-`200ns` מתקבל אם מחזור הוא כל ההוראה (`10ns`).",
      "recap": "לא מאוזן: מחזור = השלב האיטי ביותר.",
      "questionHtml": "השלבים לא מאוזנים: <code class=\"tok\" dir=\"ltr\">2, 2, 3, 2, 1</code> ננו-שניות. כמה זמן לוקחות 16 הוראות בלתי תלויות עם pipeline?",
      "explanationHtml": "המחזור נקבע לפי השלב האיטי, <code class=\"tok\" dir=\"ltr\">3ns</code>, ויש 20 מחזורים: <code class=\"tok\" dir=\"ltr\">60ns</code>. <code class=\"tok\" dir=\"ltr\">40ns</code> מניח איזון של <code class=\"tok\" dir=\"ltr\">2ns</code>, <code class=\"tok\" dir=\"ltr\">160ns</code> הוא הזמן בלי pipeline, ו-<code class=\"tok\" dir=\"ltr\">200ns</code> מתקבל אם מחזור הוא כל ההוראה (<code class=\"tok\" dir=\"ltr\">10ns</code>).",
      "recapHtml": "לא מאוזן: מחזור = השלב האיטי ביותר."
     },
     {
      "id": "C03-Q6",
      "question": "pipeline מאוזן של 5 שלבים בלי עיכובים. לאיזה ערך שואף ה-speedup כשמספר ההוראות גדול מאוד?",
      "options": [
       {
        "id": "a",
        "value": "`1`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">1</code>"
       },
       {
        "id": "b",
        "value": "`4`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">4</code>"
       },
       {
        "id": "c",
        "value": "`5`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">5</code>"
       },
       {
        "id": "d",
        "value": "למספר ההוראות `n`",
        "type": "text",
        "html": "למספר ההוראות <code class=\"tok\" dir=\"ltr\">n</code>"
       }
      ],
      "correctId": "c",
      "explanation": "$\\frac{n\\cdot t}{(n+4)t/5}=\\frac{5n}{n+4}$, וכש-`n` גדול זה מתקרב ל-5, מספר השלבים. 1 היה אומר שאין שיפור, 4 הוא מספר המחזורים העודפים, והשיפור לעולם לא עובר את מספר השלבים.",
      "recap": "ה-speedup המקסימלי = מספר השלבים.",
      "questionHtml": "pipeline מאוזן של 5 שלבים בלי עיכובים. לאיזה ערך שואף ה-speedup כשמספר ההוראות גדול מאוד?",
      "explanationHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><mi>n</mi><mo>⋅</mo><mi>t</mi></mrow><mrow><mo stretchy=\"false\">(</mo><mi>n</mi><mo>+</mo><mn>4</mn><mo stretchy=\"false\">)</mo><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>5</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>5</mn><mi>n</mi></mrow><mrow><mi>n</mi><mo>+</mo><mn>4</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{n\\cdot t}{(n+4)t/5}=\\frac{5n}{n+4}</annotation></semantics></math></span>, וכש-<code class=\"tok\" dir=\"ltr\">n</code> גדול זה מתקרב ל-5, מספר השלבים. 1 היה אומר שאין שיפור, 4 הוא מספר המחזורים העודפים, והשיפור לעולם לא עובר את מספר השלבים.",
      "recapHtml": "ה-speedup המקסימלי = מספר השלבים."
     }
    ]
   },
   {
    "id": "C04",
    "order": 4,
    "icon": "🔗",
    "title": "לזהות תלויות בנתונים",
    "goal": "אחרי השלב הזה אפשר לסמן בתוכנית אילו הוראות יצטרכו לחכות, ולכמה מחזורים.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n<p><b>תלות בנתונים</b>: הוראה צריכה לקרוא אוגר שהוראה קודמת עוד לא כתבה. הראשונה היא ה<b>יצרן</b>, השנייה ה<b>צרכן</b>.</p>\n<p>בכל הוראה שואלים: מה היא <b>כותבת</b> ומה היא <b>קוראת</b>?</p>\n<table>\n<tr><th>הוראה</th><th>כותבת</th><th>קוראת</th></tr>\n<tr><td><code>add &#36;t2, &#36;t0, &#36;t1</code></td><td><code>&#36;t2</code></td><td><code>&#36;t0, &#36;t1</code></td></tr>\n<tr><td><code>addi &#36;t2, &#36;t0, 1</code></td><td><code>&#36;t2</code></td><td><code>&#36;t0</code></td></tr>\n<tr><td><code>lw &#36;t0, 0(&#36;t1)</code></td><td><code>&#36;t0</code></td><td><code>&#36;t1</code></td></tr>\n<tr><td><code>sw &#36;t0, 0(&#36;t1)</code></td><td>שום אוגר</td><td><code>&#36;t0, &#36;t1</code></td></tr>\n<tr><td><code>bne &#36;t4, &#36;zero, L</code></td><td>שום אוגר</td><td><code>&#36;t4</code></td></tr>\n<tr><td><code>la &#36;t1, vec</code></td><td><code>&#36;t1</code></td><td>שום אוגר</td></tr>\n</table>\n<p><code>addu</code> מתנהגת כאן בדיוק כמו <code>add</code>: אותם אוגרים נקראים ונכתבים.</p>\n<p>בקורס <b>אין forwarding</b>: הצרכן יכול להגיע לשלב E רק <b>אחרי</b> שהיצרן סיים את W. מזה יוצא כלל קצר:</p>\n<div class=\"lesson-rule\">🔑 צרכן צמוד ליצרן (מרחק 1): 2 מחזורי עיכוב. הוראה אחת ביניהם (מרחק 2): מחזור אחד. שתי הוראות או יותר ביניהם: אין עיכוב.</div>\n<div class=\"lesson-ex\"><b>דוגמה.</b>\n<pre>1  lw   &#36;t0, 0(&#36;t1)\n2  addi &#36;t2, &#36;t0, 1    # needs t0 from 1: distance 1, 2 stalls\n3  sw   &#36;t2, 4(&#36;t1)    # needs t2 from 2: distance 1, 2 stalls</pre></div>\n<div class=\"lesson-trap\">⚠️ עיכוב שכבר קרה \"מרחיק\" גם את ההוראות שאחריו, ולכן ייתכן שתלות מאוחרת יותר כבר לא תעכב. בשלב הבא משרטטים ורואים את זה.</div>"
    },
    "questions": [
     {
      "id": "C04-Q1",
      "question": "מה קוראת ומה כותבת ההוראה `sw \\$t0, 0(\\$t1)`?",
      "options": [
       {
        "id": "a",
        "value": "קוראת את `\\$t1` וכותבת את `\\$t0`",
        "type": "text",
        "html": "קוראת את <code class=\"tok\" dir=\"ltr\">$t1</code> וכותבת את <code class=\"tok\" dir=\"ltr\">$t0</code>"
       },
       {
        "id": "b",
        "value": "קוראת את `\\$t0` ואת `\\$t1` ולא כותבת שום אוגר",
        "type": "text",
        "html": "קוראת את <code class=\"tok\" dir=\"ltr\">$t0</code> ואת <code class=\"tok\" dir=\"ltr\">$t1</code> ולא כותבת שום אוגר"
       },
       {
        "id": "c",
        "value": "קוראת את `\\$t0` וכותבת את `\\$t1`",
        "type": "text",
        "html": "קוראת את <code class=\"tok\" dir=\"ltr\">$t0</code> וכותבת את <code class=\"tok\" dir=\"ltr\">$t1</code>"
       },
       {
        "id": "d",
        "value": "לא קוראת שום אוגר, רק כותבת לזיכרון",
        "type": "text",
        "html": "לא קוראת שום אוגר, רק כותבת לזיכרון"
       }
      ],
      "correctId": "b",
      "explanation": "`sw` צריכה גם את הערך לשמירה (`\\$t0`) וגם את הכתובת (`\\$t1`), והיעד הוא הזיכרון. לחשוב ש-`\\$t0` נכתב זה לבלבל עם `lw`. `\\$t1` לא משתנה.",
      "recap": "`sw` קוראת שני אוגרים ולא כותבת אוגר.",
      "questionHtml": "מה קוראת ומה כותבת ההוראה <code class=\"tok\" dir=\"ltr\">sw $t0, 0($t1)</code>?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">sw</code> צריכה גם את הערך לשמירה (<code class=\"tok\" dir=\"ltr\">$t0</code>) וגם את הכתובת (<code class=\"tok\" dir=\"ltr\">$t1</code>), והיעד הוא הזיכרון. לחשוב ש-<code class=\"tok\" dir=\"ltr\">$t0</code> נכתב זה לבלבל עם <code class=\"tok\" dir=\"ltr\">lw</code>. <code class=\"tok\" dir=\"ltr\">$t1</code> לא משתנה.",
      "recapHtml": "<code class=\"tok\" dir=\"ltr\">sw</code> קוראת שני אוגרים ולא כותבת אוגר."
     },
     {
      "id": "C04-Q2",
      "question": "נתון:\n```asm\n1  lw   $t0, 0($t1)\n2  addi $t2, $t3, 1\n3  add  $t4, $t0, $t2\n```\nאילו תלויות יש להוראה 3?",
      "options": [
       {
        "id": "a",
        "value": "רק בהוראה 1, דרך `\\$t0`",
        "type": "text",
        "html": "רק בהוראה 1, דרך <code class=\"tok\" dir=\"ltr\">$t0</code>"
       },
       {
        "id": "b",
        "value": "רק בהוראה 2, דרך `\\$t2`",
        "type": "text",
        "html": "רק בהוראה 2, דרך <code class=\"tok\" dir=\"ltr\">$t2</code>"
       },
       {
        "id": "c",
        "value": "בהוראה 1 דרך `\\$t0` ובהוראה 2 דרך `\\$t2`",
        "type": "text",
        "html": "בהוראה 1 דרך <code class=\"tok\" dir=\"ltr\">$t0</code> ובהוראה 2 דרך <code class=\"tok\" dir=\"ltr\">$t2</code>"
       },
       {
        "id": "d",
        "value": "בהוראה 2 דרך `\\$t3`",
        "type": "text",
        "html": "בהוראה 2 דרך <code class=\"tok\" dir=\"ltr\">$t3</code>"
       }
      ],
      "correctId": "c",
      "explanation": "הוראה 3 קוראת את `\\$t0` ואת `\\$t2`, ושניהם נכתבים בהוראות שלפניה. לעצור אחרי האוגר הראשון זו טעות נפוצה. `\\$t3` רק נקרא בהוראה 2 ואף אחד לא כותב אותו.",
      "recap": "בדקו כל אוגר שההוראה קוראת.",
      "questionHtml": "נתון:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>1  lw   $t0, 0($t1)\n2  addi $t2, $t3, 1\n3  add  $t4, $t0, $t2</code></pre>אילו תלויות יש להוראה 3?",
      "explanationHtml": "הוראה 3 קוראת את <code class=\"tok\" dir=\"ltr\">$t0</code> ואת <code class=\"tok\" dir=\"ltr\">$t2</code>, ושניהם נכתבים בהוראות שלפניה. לעצור אחרי האוגר הראשון זו טעות נפוצה. <code class=\"tok\" dir=\"ltr\">$t3</code> רק נקרא בהוראה 2 ואף אחד לא כותב אותו.",
      "recapHtml": "בדקו כל אוגר שההוראה קוראת."
     },
     {
      "id": "C04-Q3",
      "step": {
       "type": "numeric",
       "prompt": "`add \\$t2, \\$t0, \\$t3` באה מיד אחרי `lw \\$t0, 0(\\$t1)`. כמה מחזורי עיכוב (בלי forwarding)?",
       "answer": 2,
       "tol": 0,
       "explain": "מרחק 1: ה-E של ה-`add` חייב לבוא אחרי ה-W של ה-`lw`, ולכן 2 מחזורי עיכוב.",
       "promptHtml": "<code class=\"tok\" dir=\"ltr\">add $t2, $t0, $t3</code> באה מיד אחרי <code class=\"tok\" dir=\"ltr\">lw $t0, 0($t1)</code>. כמה מחזורי עיכוב (בלי forwarding)?",
       "explainHtml": "מרחק 1: ה-E של ה-<code class=\"tok\" dir=\"ltr\">add</code> חייב לבוא אחרי ה-W של ה-<code class=\"tok\" dir=\"ltr\">lw</code>, ולכן 2 מחזורי עיכוב."
      },
      "recap": "מרחק 1: שני מחזורים.",
      "recapHtml": "מרחק 1: שני מחזורים."
     },
     {
      "id": "C04-Q4",
      "step": {
       "type": "numeric",
       "prompt": "נתון:\n```asm\nlw   $t0, 0($t1)\naddi $t5, $t5, 1\nadd  $t2, $t0, $t3\n```\nכמה מחזורי עיכוב יש?",
       "answer": 1,
       "tol": 0,
       "explain": "מרחק 2: ההוראה שבאמצע כבר ממלאת מחזור אחד, ונשאר עיכוב של מחזור אחד.",
       "promptHtml": "נתון:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>lw   $t0, 0($t1)\naddi $t5, $t5, 1\nadd  $t2, $t0, $t3</code></pre>כמה מחזורי עיכוב יש?",
       "explainHtml": "מרחק 2: ההוראה שבאמצע כבר ממלאת מחזור אחד, ונשאר עיכוב של מחזור אחד."
      },
      "recap": "מרחק 2: מחזור אחד.",
      "recapHtml": "מרחק 2: מחזור אחד."
     },
     {
      "id": "C04-Q5",
      "step": {
       "type": "numeric",
       "prompt": "נתון:\n```asm\n1  la   $t1, vec\n2  lw   $t0, 0($t1)\n3  addi $t3, $t3, 1\n4  addu $t0, $t0, $t3\n5  sw   $t0, 0($t1)\n```\nכמה זוגות של יצרן וצרכן נמצאים במרחק 1 או 2 זה מזה?",
       "answer": 4,
       "tol": 0,
       "explain": "1 ל-2 (`\\$t1`), 2 ל-4 (`\\$t0`), 3 ל-4 (`\\$t3`), 4 ל-5 (`\\$t0`): ארבעה זוגות. ה-`\\$t1` של `sw` נכתב בהוראה 1, מרחק 4, ולכן לא נספר.",
       "promptHtml": "נתון:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>1  la   $t1, vec\n2  lw   $t0, 0($t1)\n3  addi $t3, $t3, 1\n4  addu $t0, $t0, $t3\n5  sw   $t0, 0($t1)</code></pre>כמה זוגות של יצרן וצרכן נמצאים במרחק 1 או 2 זה מזה?",
       "explainHtml": "1 ל-2 (<code class=\"tok\" dir=\"ltr\">$t1</code>), 2 ל-4 (<code class=\"tok\" dir=\"ltr\">$t0</code>), 3 ל-4 (<code class=\"tok\" dir=\"ltr\">$t3</code>), 4 ל-5 (<code class=\"tok\" dir=\"ltr\">$t0</code>): ארבעה זוגות. ה-<code class=\"tok\" dir=\"ltr\">$t1</code> של <code class=\"tok\" dir=\"ltr\">sw</code> נכתב בהוראה 1, מרחק 4, ולכן לא נספר."
      },
      "recap": "רק תלויות במרחק 1 או 2 יכולות לעכב.",
      "recapHtml": "רק תלויות במרחק 1 או 2 יכולות לעכב."
     }
    ]
   },
   {
    "id": "C05",
    "order": 5,
    "icon": "📊",
    "title": "לשרטט תרשים עם עיכובים",
    "goal": "אחרי השלב הזה אפשר לשרטט את תרשים ה-pipeline של קטע קוד ולספור מחזורי שעון.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n<p>המתכון: ממלאים שורה אחרי שורה, ובכל שורה שלוש החלטות.</p>\n<ol>\n<li><b>F</b> של הוראה = המחזור שבו ההוראה הקודמת נמצאת ב-<b>D</b> (הראשונה ב-1).</li>\n<li><b>D</b> = המחזור שאחרי F, אבל לא לפני שהקודמת עברה ל-<b>E</b> (בתחנה D יש מקום להוראה אחת).</li>\n<li><b>E</b> = המוקדם ביותר שהוא גם: אחרי D, אחרי ה-E של הקודמת, ו<b>אחרי ה-W של כל יצרן</b>.</li>\n</ol>\n<p>ואז M ו-W באים צמודים אחרי E. <b>זמן התוכנית</b> = המחזור של ה-W האחרון.</p>\n<div class=\"lesson-rule\">🔑 קיצור: E של הראשונה הוא 3. לכל הוראה אחר כך, E הוא הגדול מבין \"E של הקודמת ועוד 1\" ו-\"E של היצרן ועוד 3\". בסוף מוסיפים 2 (M ו-W).</div>\n<div class=\"lesson-ex\"><b>דוגמה.</b>\n<pre>clock              1  2  3  4  5  6  7  8\nadd &#36;t0, &#36;t1, &#36;t2  F  D  E  M  W\nsub &#36;t3, &#36;t0, &#36;t4     F  D        E  M  W</pre>\n<code>sub</code> מחכה ב-D, וה-E שלה ב-6, מחזור אחד אחרי ה-W של <code>add</code>. סך הכול 8 מחזורים, 2 יותר מהאידיאלי.</div>\n<div class=\"lesson-trap\">⚠️ עיכוב של הוראה אחת מזיז את כל מי שאחריה. אף הוראה לא עוקפת.</div>"
    },
    "questions": [
     {
      "id": "C05-Q1",
      "step": {
       "type": "numeric",
       "prompt": "התוכנית הזו משמשת בשלוש השאלות הראשונות:\n```asm\n1  lw   $t0, 0($t1)\n2  addi $t2, $t0, 1\n3  sw   $t2, 0($t1)\n```\nבאיזה מחזור `addi` נמצאת בשלב E?",
       "answer": 6,
       "tol": 0,
       "explain": "ה-`lw` ב-E במחזור 3 וב-W במחזור 5. ה-E של `addi` חייב להיות אחריו: 6.",
       "promptHtml": "התוכנית הזו משמשת בשלוש השאלות הראשונות:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>1  lw   $t0, 0($t1)\n2  addi $t2, $t0, 1\n3  sw   $t2, 0($t1)</code></pre>באיזה מחזור <code class=\"tok\" dir=\"ltr\">addi</code> נמצאת בשלב E?",
       "explainHtml": "ה-<code class=\"tok\" dir=\"ltr\">lw</code> ב-E במחזור 3 וב-W במחזור 5. ה-E של <code class=\"tok\" dir=\"ltr\">addi</code> חייב להיות אחריו: 6."
      },
      "recap": "E של צרכן = E של יצרן ועוד 3 לפחות.",
      "recapHtml": "E של צרכן = E של יצרן ועוד 3 לפחות."
     },
     {
      "id": "C05-Q2",
      "step": {
       "type": "numeric",
       "prompt": "באותה תוכנית (`lw` ל-`\\$t0`, אחריה `addi` שקוראת אותו, ואחריה `sw` ששומרת את תוצאת ה-`addi`): באיזה מחזור `sw` נמצאת בשלב D?",
       "answer": 6,
       "tol": 0,
       "explain": "ה-F של `sw` הוא ב-3 (כש-`addi` ב-D). היא לא יכולה לעבור ל-D לפני ש-`addi` עזבה אותו, וזה קורה ב-6 כש-`addi` נכנסת ל-E.",
       "promptHtml": "באותה תוכנית (<code class=\"tok\" dir=\"ltr\">lw</code> ל-<code class=\"tok\" dir=\"ltr\">$t0</code>, אחריה <code class=\"tok\" dir=\"ltr\">addi</code> שקוראת אותו, ואחריה <code class=\"tok\" dir=\"ltr\">sw</code> ששומרת את תוצאת ה-<code class=\"tok\" dir=\"ltr\">addi</code>): באיזה מחזור <code class=\"tok\" dir=\"ltr\">sw</code> נמצאת בשלב D?",
       "explainHtml": "ה-F של <code class=\"tok\" dir=\"ltr\">sw</code> הוא ב-3 (כש-<code class=\"tok\" dir=\"ltr\">addi</code> ב-D). היא לא יכולה לעבור ל-D לפני ש-<code class=\"tok\" dir=\"ltr\">addi</code> עזבה אותו, וזה קורה ב-6 כש-<code class=\"tok\" dir=\"ltr\">addi</code> נכנסת ל-E."
      },
      "recap": "D מתפנה רק כשהקודמת עוברת ל-E.",
      "recapHtml": "D מתפנה רק כשהקודמת עוברת ל-E."
     },
     {
      "id": "C05-Q3",
      "step": {
       "type": "numeric",
       "prompt": "כמה מחזורי שעון לוקחת אותה תוכנית של 3 הוראות (`lw`, `addi` שתלויה בה, `sw` שתלויה ב-`addi`)?",
       "answer": 11,
       "tol": 0,
       "explain": "E של שלוש ההוראות: 3, 6, 9. ה-W של `sw` הוא 9 ועוד 2, כלומר 11. האידיאלי היה 7, ויש 4 מחזורי עיכוב.",
       "promptHtml": "כמה מחזורי שעון לוקחת אותה תוכנית של 3 הוראות (<code class=\"tok\" dir=\"ltr\">lw</code>, <code class=\"tok\" dir=\"ltr\">addi</code> שתלויה בה, <code class=\"tok\" dir=\"ltr\">sw</code> שתלויה ב-<code class=\"tok\" dir=\"ltr\">addi</code>)?",
       "explainHtml": "E של שלוש ההוראות: 3, 6, 9. ה-W של <code class=\"tok\" dir=\"ltr\">sw</code> הוא 9 ועוד 2, כלומר 11. האידיאלי היה 7, ויש 4 מחזורי עיכוב."
      },
      "recap": "זמן = E האחרון ועוד 2.",
      "recapHtml": "זמן = E האחרון ועוד 2."
     },
     {
      "id": "C05-Q4",
      "question": "כמה מחזורים לוקח הקטע?\n```asm\naddi $t0, $t0, 1\nadd  $t5, $t6, $t7\nsw   $t0, 0($t1)\n```",
      "options": [
       {
        "id": "a",
        "value": "`7`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">7</code>"
       },
       {
        "id": "b",
        "value": "`9`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">9</code>"
       },
       {
        "id": "c",
        "value": "`11`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">11</code>"
       },
       {
        "id": "d",
        "value": "`8`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">8</code>"
       }
      ],
      "correctId": "d",
      "explanation": "E: 3, 4, ואז `sw` מחכה ל-`addi` (3 ועוד 3, כלומר 6). W ב-8. `7` מתעלם מהתלות, `9` מוסיף 2 מחזורי עיכוב כאילו ההוראות צמודות, ו-`11` הוא ערך של שתי תלויות צמודות שלא קיימות כאן.",
      "recap": "הוראה זרה באמצע חוסכת מחזור עיכוב.",
      "questionHtml": "כמה מחזורים לוקח הקטע?<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>addi $t0, $t0, 1\nadd  $t5, $t6, $t7\nsw   $t0, 0($t1)</code></pre>",
      "explanationHtml": "E: 3, 4, ואז <code class=\"tok\" dir=\"ltr\">sw</code> מחכה ל-<code class=\"tok\" dir=\"ltr\">addi</code> (3 ועוד 3, כלומר 6). W ב-8. <code class=\"tok\" dir=\"ltr\">7</code> מתעלם מהתלות, <code class=\"tok\" dir=\"ltr\">9</code> מוסיף 2 מחזורי עיכוב כאילו ההוראות צמודות, ו-<code class=\"tok\" dir=\"ltr\">11</code> הוא ערך של שתי תלויות צמודות שלא קיימות כאן.",
      "recapHtml": "הוראה זרה באמצע חוסכת מחזור עיכוב."
     },
     {
      "id": "C05-Q5",
      "step": {
       "type": "numeric",
       "prompt": "כמה מחזורי שעון לוקח הקטע?\n```asm\n1  lw   $t4, cnt\n2  la   $t1, vec\n3  add  $t3, $t4, $zero\n4  lw   $t0, 0($t1)\n5  addi $t3, $t3, 1\n```",
       "answer": 11,
       "tol": 0,
       "explain": "E: 3, 4, 6 (מחכה ל-`\\$t4`), 7 (ה-`\\$t1` כבר מוכן, 4 ועוד 3), 9 (מחכה ל-`\\$t3`, 6 ועוד 3). W האחרון: 11.",
       "promptHtml": "כמה מחזורי שעון לוקח הקטע?<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>1  lw   $t4, cnt\n2  la   $t1, vec\n3  add  $t3, $t4, $zero\n4  lw   $t0, 0($t1)\n5  addi $t3, $t3, 1</code></pre>",
       "explainHtml": "E: 3, 4, 6 (מחכה ל-<code class=\"tok\" dir=\"ltr\">$t4</code>), 7 (ה-<code class=\"tok\" dir=\"ltr\">$t1</code> כבר מוכן, 4 ועוד 3), 9 (מחכה ל-<code class=\"tok\" dir=\"ltr\">$t3</code>, 6 ועוד 3). W האחרון: 11."
      },
      "recap": "מחשבים רק את טור ה-E, ומוסיפים 2 בסוף.",
      "recapHtml": "מחשבים רק את טור ה-E, ומוסיפים 2 בסוף."
     },
     {
      "id": "C05-Q6",
      "question": "הוראה שצמודה ליצרן שלה, כשהיצרן היא ההוראה הראשונה בתוכנית. מה השורה שלה בתרשים?",
      "options": [
       {
        "id": "a",
        "value": "F=2, D=3, E=4, M=5, W=6",
        "type": "text",
        "html": "F=2, D=3, E=4, M=5, W=6"
       },
       {
        "id": "b",
        "value": "F=2, D=3, E=5, M=6, W=7",
        "type": "text",
        "html": "F=2, D=3, E=5, M=6, W=7"
       },
       {
        "id": "c",
        "value": "F=2, D=3, E=6, M=7, W=8",
        "type": "text",
        "html": "F=2, D=3, E=6, M=7, W=8"
       },
       {
        "id": "d",
        "value": "F=4, D=5, E=6, M=7, W=8",
        "type": "text",
        "html": "F=4, D=5, E=6, M=7, W=8"
       }
      ],
      "correctId": "c",
      "explanation": "היא נשלפת ומפוענחת כרגיל ומחכה ב-D עד אחרי ה-W של היצרן (5), ולכן E=6. E=4 מתעלם מהתלות, E=5 שם את E יחד עם ה-W (כאן זה אסור), ו-F=4 מעכב את השליפה במקום את הביצוע.",
      "recap": "ההמתנה היא בין D ל-E.",
      "questionHtml": "הוראה שצמודה ליצרן שלה, כשהיצרן היא ההוראה הראשונה בתוכנית. מה השורה שלה בתרשים?",
      "explanationHtml": "היא נשלפת ומפוענחת כרגיל ומחכה ב-D עד אחרי ה-W של היצרן (5), ולכן E=6. E=4 מתעלם מהתלות, E=5 שם את E יחד עם ה-W (כאן זה אסור), ו-F=4 מעכב את השליפה במקום את הביצוע.",
      "recapHtml": "ההמתנה היא בין D ל-E."
     }
    ]
   },
   {
    "id": "C06",
    "order": 6,
    "icon": "🔀",
    "title": "לסדר מחדש ולחסוך עיכובים",
    "goal": "אחרי השלב הזה אפשר לשנות את סדר ההוראות כך שיהיו פחות עיכובים בלי לשנות את התוצאה.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n<p>הרעיון: במקום שהמעבד יחכה, מכניסים בין היצרן לצרכן הוראה אחרת שממילא צריך לבצע.</p>\n<p>מותר להזיז הוראה רק אם:</p>\n<ul>\n<li>היא לא עוברת את מי ש<b>מייצר</b> לה ערך, ולא את מי ש<b>צורך</b> ממנה.</li>\n<li>היא לא דורסת אוגר שהוראה שעקפה עוד הייתה צריכה לקרוא את ערכו הישן.</li>\n<li>היא לא יוצאת מהלולאה ולא עוברת את ה-<code>bne</code>.</li>\n</ul>\n<div class=\"lesson-ex\"><b>דוגמה.</b>\n<pre>before: E = 3, 6, 7, 8   -> 10 clocks\nlw   &#36;t0, 0(&#36;t1)\nadd  &#36;t2, &#36;t0, &#36;t3\naddi &#36;t4, &#36;t4, 1\naddi &#36;t5, &#36;t5, 1\n\nafter:  E = 3, 4, 5, 6   -> 8 clocks\nlw   &#36;t0, 0(&#36;t1)\naddi &#36;t4, &#36;t4, 1\naddi &#36;t5, &#36;t5, 1\nadd  &#36;t2, &#36;t0, &#36;t3</pre></div>\n<div class=\"lesson-rule\">🔑 טריק קבוע במבחן: להקדים את <code>addi &#36;t1, &#36;t1, 4</code> לפני ה-<code>sw</code>. אז המצביע כבר זז, ולכן ה-<code>sw</code> חייבת להשתנות ל-<code>sw &#36;t0, -4(&#36;t1)</code>.</div>\n<div class=\"lesson-trap\">⚠️ סדר שמוריד עיכובים אבל משנה את התוצאה שווה אפס. אחרי כל הזזה בודקים מה כל הוראה קוראת.</div>"
    },
    "questions": [
     {
      "id": "C06-Q1",
      "step": {
       "type": "numeric",
       "prompt": "התוכנית הזו משמשת בשלוש השאלות הראשונות:\n```asm\n1  lw   $t0, 0($t1)\n2  add  $t2, $t0, $t0\n3  lw   $t3, 4($t1)\n4  addi $t5, $t5, 1\n```\nכמה מחזורים היא לוקחת בסדר המקורי?",
       "answer": 10,
       "tol": 0,
       "explain": "E: 3, 6, 7, 8. ה-W האחרון ב-10.",
       "promptHtml": "התוכנית הזו משמשת בשלוש השאלות הראשונות:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>1  lw   $t0, 0($t1)\n2  add  $t2, $t0, $t0\n3  lw   $t3, 4($t1)\n4  addi $t5, $t5, 1</code></pre>כמה מחזורים היא לוקחת בסדר המקורי?",
       "explainHtml": "E: 3, 6, 7, 8. ה-W האחרון ב-10."
      },
      "recap": "קודם מחשבים את המצב ההתחלתי.",
      "recapHtml": "קודם מחשבים את המצב ההתחלתי."
     },
     {
      "id": "C06-Q2",
      "question": "בתוכנית שבה הוראה 1 היא `lw \\$t0, 0(\\$t1)`, הוראה 2 היא `add \\$t2, \\$t0, \\$t0`, הוראה 3 היא `lw \\$t3, 4(\\$t1)` והוראה 4 היא `addi \\$t5, \\$t5, 1`: איזה סדר נכון וגם הכי מהיר?",
      "options": [
       {
        "id": "a",
        "value": "`2, 1, 3, 4`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">2, 1, 3, 4</code>"
       },
       {
        "id": "b",
        "value": "`1, 3, 4, 2`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">1, 3, 4, 2</code>"
       },
       {
        "id": "c",
        "value": "`1, 2, 4, 3`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">1, 2, 4, 3</code>"
       },
       {
        "id": "d",
        "value": "`3, 1, 2, 4`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">3, 1, 2, 4</code>"
       }
      ],
      "correctId": "b",
      "explanation": "בסדר `1, 3, 4, 2` יש שתי הוראות בלתי תלויות בין ה-`lw` ל-`add`, ו-E הוא 3, 4, 5, 6: שמונה מחזורים. `2, 1, 3, 4` משנה תוצאה כי ה-`add` קוראת את `\\$t0` לפני שנטען. בשני הסדרים האחרים ה-`add` נשארת צמודה ל-`lw` של `\\$t0` ויש 10 מחזורים.",
      "recap": "ממלאים את הרווח בהוראות שלא קשורות.",
      "questionHtml": "בתוכנית שבה הוראה 1 היא <code class=\"tok\" dir=\"ltr\">lw $t0, 0($t1)</code>, הוראה 2 היא <code class=\"tok\" dir=\"ltr\">add $t2, $t0, $t0</code>, הוראה 3 היא <code class=\"tok\" dir=\"ltr\">lw $t3, 4($t1)</code> והוראה 4 היא <code class=\"tok\" dir=\"ltr\">addi $t5, $t5, 1</code>: איזה סדר נכון וגם הכי מהיר?",
      "explanationHtml": "בסדר <code class=\"tok\" dir=\"ltr\">1, 3, 4, 2</code> יש שתי הוראות בלתי תלויות בין ה-<code class=\"tok\" dir=\"ltr\">lw</code> ל-<code class=\"tok\" dir=\"ltr\">add</code>, ו-E הוא 3, 4, 5, 6: שמונה מחזורים. <code class=\"tok\" dir=\"ltr\">2, 1, 3, 4</code> משנה תוצאה כי ה-<code class=\"tok\" dir=\"ltr\">add</code> קוראת את <code class=\"tok\" dir=\"ltr\">$t0</code> לפני שנטען. בשני הסדרים האחרים ה-<code class=\"tok\" dir=\"ltr\">add</code> נשארת צמודה ל-<code class=\"tok\" dir=\"ltr\">lw</code> של <code class=\"tok\" dir=\"ltr\">$t0</code> ויש 10 מחזורים.",
      "recapHtml": "ממלאים את הרווח בהוראות שלא קשורות."
     },
     {
      "id": "C06-Q3",
      "step": {
       "type": "numeric",
       "prompt": "כמה מחזורים נחסכים כשעוברים מ-`lw \\$t0`, `add` (קוראת `\\$t0`), `lw \\$t3`, `addi \\$t5` לסדר `lw \\$t0`, `lw \\$t3`, `addi \\$t5`, `add`?",
       "answer": 2,
       "tol": 0,
       "explain": "10 מחזורים לפני, 8 אחרי: נחסכו 2.",
       "promptHtml": "כמה מחזורים נחסכים כשעוברים מ-<code class=\"tok\" dir=\"ltr\">lw $t0</code>, <code class=\"tok\" dir=\"ltr\">add</code> (קוראת <code class=\"tok\" dir=\"ltr\">$t0</code>), <code class=\"tok\" dir=\"ltr\">lw $t3</code>, <code class=\"tok\" dir=\"ltr\">addi $t5</code> לסדר <code class=\"tok\" dir=\"ltr\">lw $t0</code>, <code class=\"tok\" dir=\"ltr\">lw $t3</code>, <code class=\"tok\" dir=\"ltr\">addi $t5</code>, <code class=\"tok\" dir=\"ltr\">add</code>?",
       "explainHtml": "10 מחזורים לפני, 8 אחרי: נחסכו 2."
      },
      "recap": "שתי הוראות באמצע מבטלות את העיכוב כולו.",
      "recapHtml": "שתי הוראות באמצע מבטלות את העיכוב כולו."
     },
     {
      "id": "C06-Q4",
      "step": {
       "type": "fillblank",
       "code": true,
       "prompt": "הקדימו את קידום המצביע לפני השמירה. מה צריכה להיות השורה החסרה כדי שהתוצאה לא תשתנה?",
       "lines": [
        "lw   $t0, 0($t1)",
        "addi $t0, $t0, 1",
        "addi $t1, $t1, 4",
        "___"
       ],
       "blankIndex": 3,
       "options": [
        {
         "id": "a",
         "value": "sw   $t0, 0($t1)",
         "type": "text",
         "html": "sw   $t0, 0($t1)"
        },
        {
         "id": "b",
         "value": "sw   $t0, 4($t1)",
         "type": "text",
         "html": "sw   $t0, 4($t1)"
        },
        {
         "id": "c",
         "value": "sw   $t0, -4($t1)",
         "type": "text",
         "html": "sw   $t0, -4($t1)"
        }
       ],
       "correctId": "c",
       "explain": "`\\$t1` כבר גדל ב-4, אז כדי לשמור באותו איבר מחסרים 4. היסט 0 שומר באיבר הבא, והיסט 4 שומר שני איברים קדימה.",
       "promptHtml": "הקדימו את קידום המצביע לפני השמירה. מה צריכה להיות השורה החסרה כדי שהתוצאה לא תשתנה?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">$t1</code> כבר גדל ב-4, אז כדי לשמור באותו איבר מחסרים 4. היסט 0 שומר באיבר הבא, והיסט 4 שומר שני איברים קדימה.",
       "linesHtml": [
        "lw   $t0, 0($t1)",
        "addi $t0, $t0, 1",
        "addi $t1, $t1, 4",
        "___"
       ]
      },
      "recap": "הקדמתם `addi` של המצביע: מתקנים את ההיסט ב-4 לכיוון ההפוך.",
      "recapHtml": "הקדמתם <code class=\"tok\" dir=\"ltr\">addi</code> של המצביע: מתקנים את ההיסט ב-4 לכיוון ההפוך."
     },
     {
      "id": "C06-Q5",
      "question": "נתון:\n```asm\nlw   $t0, 0($t1)\naddu $t0, $t0, $t3\naddi $t3, $t3, 1\nsw   $t0, 0($t1)\n```\nמציעים להעביר את `addi \\$t3, \\$t3, 1` לבין ה-`lw` ל-`addu`. מה נכון?",
      "options": [
       {
        "id": "a",
        "value": "אסור: ה-`addu` תקרא את הערך החדש של `\\$t3` והתוצאה תשתנה",
        "type": "text",
        "html": "אסור: ה-<code class=\"tok\" dir=\"ltr\">addu</code> תקרא את הערך החדש של <code class=\"tok\" dir=\"ltr\">$t3</code> והתוצאה תשתנה"
       },
       {
        "id": "b",
        "value": "מותר: ה-`addi` לא קוראת את `\\$t0`",
        "type": "text",
        "html": "מותר: ה-<code class=\"tok\" dir=\"ltr\">addi</code> לא קוראת את <code class=\"tok\" dir=\"ltr\">$t0</code>"
       },
       {
        "id": "c",
        "value": "מותר, בתנאי שמשנים את ההיסט של ה-`sw`",
        "type": "text",
        "html": "מותר, בתנאי שמשנים את ההיסט של ה-<code class=\"tok\" dir=\"ltr\">sw</code>"
       },
       {
        "id": "d",
        "value": "אסור: אין להזיז הוראות `addi`",
        "type": "text",
        "html": "אסור: אין להזיז הוראות <code class=\"tok\" dir=\"ltr\">addi</code>"
       }
      ],
      "correctId": "a",
      "explanation": "ה-`addu` צריכה את `\\$t3` הישן, וה-`addi` דורסת אותו. זה שה-`addi` לא קשורה ל-`\\$t0` לא מספיק. ההיסט של `sw` תלוי רק במצביע `\\$t1`. ובעיקרון `addi` אפשר להזיז, כשהיא לא דורסת ערך שעוד צריך.",
      "recap": "אסור להקדים הוראה שכותבת אוגר שההוראה שנעקפה קוראת.",
      "questionHtml": "נתון:<pre class=\"code-block\" dir=\"ltr\" data-lang=\"asm\"><code>lw   $t0, 0($t1)\naddu $t0, $t0, $t3\naddi $t3, $t3, 1\nsw   $t0, 0($t1)</code></pre>מציעים להעביר את <code class=\"tok\" dir=\"ltr\">addi $t3, $t3, 1</code> לבין ה-<code class=\"tok\" dir=\"ltr\">lw</code> ל-<code class=\"tok\" dir=\"ltr\">addu</code>. מה נכון?",
      "explanationHtml": "ה-<code class=\"tok\" dir=\"ltr\">addu</code> צריכה את <code class=\"tok\" dir=\"ltr\">$t3</code> הישן, וה-<code class=\"tok\" dir=\"ltr\">addi</code> דורסת אותו. זה שה-<code class=\"tok\" dir=\"ltr\">addi</code> לא קשורה ל-<code class=\"tok\" dir=\"ltr\">$t0</code> לא מספיק. ההיסט של <code class=\"tok\" dir=\"ltr\">sw</code> תלוי רק במצביע <code class=\"tok\" dir=\"ltr\">$t1</code>. ובעיקרון <code class=\"tok\" dir=\"ltr\">addi</code> אפשר להזיז, כשהיא לא דורסת ערך שעוד צריך.",
      "recapHtml": "אסור להקדים הוראה שכותבת אוגר שההוראה שנעקפה קוראת."
     }
    ]
   },
   {
    "id": "C07",
    "order": 7,
    "icon": "🚧",
    "title": "Cache miss וחיזוי הסתעפות",
    "goal": "אחרי השלב הזה אפשר להוסיף לחישוב את העיכובים שלא באים מתלות בנתונים.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n<p><b>Cache miss</b>: מה שמבקשים לא נמצא בזיכרון המהיר, וצריך להביא אותו מהזיכרון הראשי. ה-pipeline עוצר. ב-<b>code cache</b> זה מעכב את F, ב-<b>data cache</b> זה מעכב את M (ב-<code>lw</code> או <code>sw</code>). בחישוב פשוט: מוסיפים לסך הכול את מחזורי ההמתנה שנתונים בשאלה.</p>\n<p><b>הסתעפות</b>: ב-<code>bne</code> יודעים לאן הולכים רק בשלב E. בלי חיזוי השליפה הבאה מתחילה אחרי ה-E:</p>\n<pre>clock       1  2  3  4  5  6  7  8\nbne         F  D  E  M  W\nnext          (lost) F  D  E  M  W</pre>\n<p>במקום F במחזור 2 קיבלנו F במחזור 4: <b>הפסד של 2 מחזורים</b>.</p>\n<p><b>חיזוי (branch prediction)</b>: המעבד מנחש ושולף מיד. ניחוש נכון: אין הפסד. ניחוש שגוי: זורקים את מה שנשלף והפסד של 2 מחזורים.</p>\n<p>בחיזוי <b>סטטי</b> הנפוץ: קפיצה <b>אחורה</b> (לולאה) מנוחשת כ\"קופצת\". בלולאה של N סיבובים זה טועה פעם אחת בלבד, ביציאה.</p>\n<div class=\"lesson-ex\"><b>דוגמה.</b> לולאה של 4 סיבובים. חיזוי \"קופצת\": טעות אחת, 2 מחזורים. חיזוי \"לא קופצת\": 3 טעויות, 6 מחזורים. בלי חיזוי: כל 4 ה-<code>bne</code> עולות, 8 מחזורים.</div>\n<div class=\"lesson-rule\">🔑 זמן = (מספר ההוראות ועוד 4) + עיכובי נתונים + 2 לכל חיזוי שגוי + מחזורי cache miss.</div>"
    },
    "questions": [
     {
      "id": "C07-Q1",
      "question": "איזה שלב מתעכב כשיש miss ב-code cache?",
      "options": [
       {
        "id": "a",
        "value": "`F`, שליפת ההוראה",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">F</code>, שליפת ההוראה"
       },
       {
        "id": "b",
        "value": "`M`, גישה לנתון",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">M</code>, גישה לנתון"
       },
       {
        "id": "c",
        "value": "`W`, כתיבה לאוגר",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">W</code>, כתיבה לאוגר"
       },
       {
        "id": "d",
        "value": "`E`, חישוב ב-ALU",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">E</code>, חישוב ב-ALU"
       }
      ],
      "correctId": "a",
      "explanation": "code cache מחזיק הוראות, והן נקראות בשלב F. miss בנתונים היה מעכב את M. `W` ו-`E` עובדים רק עם אוגרים ו-ALU ולא ניגשים ל-cache.",
      "recap": "code miss מעכב F, data miss מעכב M.",
      "questionHtml": "איזה שלב מתעכב כשיש miss ב-code cache?",
      "explanationHtml": "code cache מחזיק הוראות, והן נקראות בשלב F. miss בנתונים היה מעכב את M. <code class=\"tok\" dir=\"ltr\">W</code> ו-<code class=\"tok\" dir=\"ltr\">E</code> עובדים רק עם אוגרים ו-ALU ולא ניגשים ל-cache.",
      "recapHtml": "code miss מעכב F, data miss מעכב M."
     },
     {
      "id": "C07-Q2",
      "step": {
       "type": "numeric",
       "prompt": "10 הוראות בלתי תלויות. אחת מהן `lw` שיש לה data cache miss שמוסיף 20 מחזורים. כמה מחזורים בסך הכול?",
       "answer": 34,
       "tol": 0,
       "explain": "בלי miss: 10 ועוד 4, כלומר 14. עם 20 מחזורי המתנה: 34.",
       "promptHtml": "10 הוראות בלתי תלויות. אחת מהן <code class=\"tok\" dir=\"ltr\">lw</code> שיש לה data cache miss שמוסיף 20 מחזורים. כמה מחזורים בסך הכול?",
       "explainHtml": "בלי miss: 10 ועוד 4, כלומר 14. עם 20 מחזורי המתנה: 34."
      },
      "recap": "מחזורי ה-miss מתווספים לסך הכול.",
      "recapHtml": "מחזורי ה-miss מתווספים לסך הכול."
     },
     {
      "id": "C07-Q3",
      "step": {
       "type": "numeric",
       "prompt": "לולאה שרצה 10 סיבובים ונגמרת ב-`bne` אחורה. בחיזוי סטטי \"אחורה קופצת\", כמה חיזויים שגויים יהיו?",
       "answer": 1,
       "tol": 0,
       "explain": "תשע הפעמים הראשונות באמת קופצות, כמו שנוחש. רק ביציאה הניחוש שגוי.",
       "promptHtml": "לולאה שרצה 10 סיבובים ונגמרת ב-<code class=\"tok\" dir=\"ltr\">bne</code> אחורה. בחיזוי סטטי \"אחורה קופצת\", כמה חיזויים שגויים יהיו?",
       "explainHtml": "תשע הפעמים הראשונות באמת קופצות, כמו שנוחש. רק ביציאה הניחוש שגוי."
      },
      "recap": "חיזוי \"אחורה קופצת\" טועה רק ביציאה.",
      "recapHtml": "חיזוי \"אחורה קופצת\" טועה רק ביציאה."
     },
     {
      "id": "C07-Q4",
      "question": "אותה לולאה של 10 סיבובים, אבל המעבד מנחש תמיד \"לא קופצת\". כמה מחזורים אובדים בגלל ה-`bne`?",
      "options": [
       {
        "id": "a",
        "value": "`2`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">2</code>"
       },
       {
        "id": "b",
        "value": "`9`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">9</code>"
       },
       {
        "id": "c",
        "value": "`20`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">20</code>"
       },
       {
        "id": "d",
        "value": "`18`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">18</code>"
       }
      ],
      "correctId": "d",
      "explanation": "הניחוש שגוי בכל 9 הפעמים שהקפיצה מתבצעת, 2 מחזורים כל אחת: 18. `2` מתאים לחיזוי ההפוך, `9` הוא מספר הטעויות ולא המחזורים, ו-`20` סופר גם את הפעם האחרונה, שבה הניחוש נכון.",
      "recap": "אובדים 2 מחזורים לכל טעות.",
      "questionHtml": "אותה לולאה של 10 סיבובים, אבל המעבד מנחש תמיד \"לא קופצת\". כמה מחזורים אובדים בגלל ה-<code class=\"tok\" dir=\"ltr\">bne</code>?",
      "explanationHtml": "הניחוש שגוי בכל 9 הפעמים שהקפיצה מתבצעת, 2 מחזורים כל אחת: 18. <code class=\"tok\" dir=\"ltr\">2</code> מתאים לחיזוי ההפוך, <code class=\"tok\" dir=\"ltr\">9</code> הוא מספר הטעויות ולא המחזורים, ו-<code class=\"tok\" dir=\"ltr\">20</code> סופר גם את הפעם האחרונה, שבה הניחוש נכון.",
      "recapHtml": "אובדים 2 מחזורים לכל טעות."
     },
     {
      "id": "C07-Q5",
      "step": {
       "type": "numeric",
       "prompt": "2 הוראות הכנה, לולאה של 5 הוראות (כולל `bne`) שרצה 10 פעמים, ואחריה עוד הוראה אחת. אין עיכובי נתונים ואין cache miss. חיזוי \"אחורה קופצת\". כמה מחזורי שעון?",
       "answer": 59,
       "tol": 0,
       "explain": "מספר ההוראות: 2 ועוד 50 ועוד 1, כלומר 53. אידיאלי: 57. טעות אחת ביציאה מוסיפה 2: בסך הכול 59.",
       "promptHtml": "2 הוראות הכנה, לולאה של 5 הוראות (כולל <code class=\"tok\" dir=\"ltr\">bne</code>) שרצה 10 פעמים, ואחריה עוד הוראה אחת. אין עיכובי נתונים ואין cache miss. חיזוי \"אחורה קופצת\". כמה מחזורי שעון?",
       "explainHtml": "מספר ההוראות: 2 ועוד 50 ועוד 1, כלומר 53. אידיאלי: 57. טעות אחת ביציאה מוסיפה 2: בסך הכול 59."
      },
      "recap": "הוראות + 4 + 2 לכל טעות.",
      "recapHtml": "הוראות + 4 + 2 לכל טעות."
     }
    ]
   },
   {
    "id": "C08",
    "order": 8,
    "icon": "🏆",
    "title": "שלב אחרון: שאלות ממבחנים",
    "goal": "אחרי השלב הזה אפשר לפתור שאלת pipeline מלאה ממבחן.",
    "source": "ai-verified",
    "boss": true,
    "lesson": {
     "html": "\n<p>סדר העבודה במבחן:</p>\n<ol>\n<li>מבינים מה התוכנית עושה וכמה פעמים הלולאה רצה.</li>\n<li>סופרים הוראות שבוצעו. בלי עיכובים: הוראות ועוד 4 מחזורים. זמן: מחזורים כפול <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">t/5</annotation></semantics></math></span>.</li>\n<li>מסמנים תלויות: מה כל הוראה כותבת וקוראת.</li>\n<li>משרטטים: F כשהקודמת ב-D, ו-E רק אחרי W של היצרן.</li>\n<li>אם ביקשו לשפר: מזיזים הוראה בלתי תלויה לרווח, ומתקנים היסט אם צריך.</li>\n<li>כותבים את <b>סיבת</b> כל עיכוב: תלות בנתונים, הסתעפות, cache miss.</li>\n</ol>\n<p><b>סיבות נוספות לעיכוב</b> שאפשר להזכיר: הוראת ALU שאורכת כמה מחזורים (למשל כפל או חילוק), ו-<code>jump</code>.</p>\n<p>שני מושגים שמופיעים לעיתים באותה שאלה: <b>Barrel shifter</b> מזיז כמה סיביות במחזור אחד, ולכן משפיע רק על תוכניות עם הוראות הזזה. אלגוריתם <b>Booth</b> צריך הזזה <b>אריתמטית ימינה</b> (שומרת את סיבית הסימן).</p>\n<div class=\"lesson-trap\">⚠️ בפתרון של אחת השאלות נוסף גם עיכוב שאינו נובע מתלות, וזה מוסבר בהערה בסופו. במבחן כתבו איזו הנחה הנחתם.</div>\n<div class=\"lesson-rule\">🔑 נסו קודם על דף, ורק אז פתחו את הפתרון והשוו שורה שורה.</div>"
    },
    "questions": [
     {
      "bankId": "17B-A-Q2b",
      "recap": "n הוראות בלתי תלויות: (n+4) כפול t/5, ומשווים לאחוז המבוקש.",
      "recapHtml": "n הוראות בלתי תלויות: (n+4) כפול t/5, ומשווים לאחוז המבוקש."
     },
     {
      "bankId": "20A-A-Q3c",
      "recap": "סופרים הוראות כולל כל הסיבובים, ובודקים תלויות וחיזוי.",
      "recapHtml": "סופרים הוראות כולל כל הסיבובים, ובודקים תלויות וחיזוי."
     },
     {
      "bankId": "25A-A-Q1b",
      "recap": "תרשים עם עיכובי נתונים והסתעפות, בשני מסלולים.",
      "recapHtml": "תרשים עם עיכובי נתונים והסתעפות, בשני מסלולים."
     },
     {
      "bankId": "26A-A-Q3c",
      "recap": "מזיזים טעינה בלתי תלויה כדי למלא את הרווח.",
      "recapHtml": "מזיזים טעינה בלתי תלויה כדי למלא את הרווח."
     },
     {
      "bankId": "26A-B-Q2c",
      "recap": "תרשים מלא של לולאה, סיבות העיכוב וחיזוי הסתעפות.",
      "recapHtml": "תרשים מלא של לולאה, סיבות העיכוב וחיזוי הסתעפות."
     }
    ]
   }
  ]
 },
 "serial": {
  "levels": [
   {
    "id": "C01",
    "order": 1,
    "icon": "📨",
    "title": "מסגרת RS232 ו-Parity",
    "goal": "אחרי השלב הזה אפשר לכתוב את סדרת הסיביות של תו אחד ב-RS232.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>בתקשורת <b>טורית</b> שולחים סיבית אחרי סיבית על קו אחד. יש שני סוגים:</p>\n    <ul>\n      <li><b>סינכרונית</b>: יש קו שעון שמסנכרן את הצדדים. כך עובדים I²C ו-SPI.</li>\n      <li><b>אסינכרונית</b>: אין קו שעון. כך עובדים RS232 ו-USB.</li>\n    </ul>\n    <h3>המסגרת של RS232</h3>\n    <p>כשלא שולחים כלום הקו ב-<code>1</code>. כל נתון נשלח במסגרת, משמאל לימין בסדר הזמן:</p>\n    <table>\n      <tr><th>Start</th><th>Data</th><th>Parity</th><th>Stop</th></tr>\n      <tr><td>תמיד <code>0</code></td><td>7 או 8 סיביות, <b>LSB ראשון</b></td><td>סיבית אחת, או בלי</td><td>תמיד <code>1</code>, אחת או שתיים</td></tr>\n    </table>\n    <p><b>Parity</b> היא סיבית ביקורת. סופרים את ה-<code>1</code> בנתון, ובוחרים את הסיבית כך שהמספר הכולל (נתון + parity) יהיה:</p>\n    <ul>\n      <li>זוגי (Even parity).</li>\n      <li>אי-זוגי (Odd parity).</li>\n    </ul>\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b> כותבים את הבית בבינארי, <b>הופכים את הסדר</b>, מוסיפים <code>0</code> בהתחלה, אחרי הנתון את ה-parity, ובסוף <code>1</code> לכל סיבית stop.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> התו <code>A</code> הוא <code>41H</code>, עם parity זוגי וסיבית stop אחת.\n    בבינארי <code>01000001</code>, ומה-LSB: <code>10000010</code>. יש שתי אחדות, ולכן ה-parity הוא <code>0</code>.\n    <pre>start  data      parity  stop\n0      10000010  0       1</pre></div>\n    <div class=\"lesson-trap\">⚠️ הטעות הנפוצה ביותר: לכתוב את הנתון כמו שהוא, מה-MSB. ב-RS232 שולחים קודם את הסיבית הימנית.</div>"
    },
    "questions": [
     {
      "id": "C01-Q1",
      "question": "איזה זוג מכיל רק פרוטוקולים אסינכרוניים (בלי קו שעון)?",
      "options": [
       {
        "id": "a",
        "value": "RS232 ו-USB",
        "type": "text",
        "html": "RS232 ו-USB"
       },
       {
        "id": "b",
        "value": "I²C ו-SPI",
        "type": "text",
        "html": "I²C ו-SPI"
       },
       {
        "id": "c",
        "value": "RS232 ו-I²C",
        "type": "text",
        "html": "RS232 ו-I²C"
       },
       {
        "id": "d",
        "value": "USB ו-SPI",
        "type": "text",
        "html": "USB ו-SPI"
       }
      ],
      "correctId": "a",
      "explanation": "ב-RS232 וב-USB אין קו שעון, והמקלט מסתנכרן לפי האות עצמו. ל-I²C יש קו SCL ול-SPI יש קו SCLK, ולכן שניהם סינכרוניים, וכל זוג שמכיל אחד מהם שגוי.",
      "recap": "RS232 ו-USB אסינכרוניים, I²C ו-SPI סינכרוניים.",
      "questionHtml": "איזה זוג מכיל רק פרוטוקולים אסינכרוניים (בלי קו שעון)?",
      "explanationHtml": "ב-RS232 וב-USB אין קו שעון, והמקלט מסתנכרן לפי האות עצמו. ל-I²C יש קו SCL ול-SPI יש קו SCLK, ולכן שניהם סינכרוניים, וכל זוג שמכיל אחד מהם שגוי.",
      "recapHtml": "RS232 ו-USB אסינכרוניים, I²C ו-SPI סינכרוניים."
     },
     {
      "id": "C01-Q2",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "באיזה סדר יוצאות 8 סיביות הנתון של הבית `53H` ב-RS232? כתבו 8 סיביות, השמאלית היא הראשונה על הקו.",
       "accept": [
        "11001010",
        "1100 1010"
       ],
       "explain": "`53H` בבינארי הוא `01010011`. שולחים מה-LSB, כלומר קוראים מימין לשמאל: `11001010`.",
       "promptHtml": "באיזה סדר יוצאות 8 סיביות הנתון של הבית <code class=\"tok\" dir=\"ltr\">53H</code> ב-RS232? כתבו 8 סיביות, השמאלית היא הראשונה על הקו.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">53H</code> בבינארי הוא <code class=\"tok\" dir=\"ltr\">01010011</code>. שולחים מה-LSB, כלומר קוראים מימין לשמאל: <code class=\"tok\" dir=\"ltr\">11001010</code>."
      },
      "recap": "ב-RS232 הנתון יוצא LSB ראשון.",
      "recapHtml": "ב-RS232 הנתון יוצא LSB ראשון."
     },
     {
      "id": "C01-Q3",
      "step": {
       "type": "numeric",
       "prompt": "מהי סיבית ה-parity (0 או 1) של הבית `53H` כאשר ה-parity אי-זוגי (Odd)?",
       "answer": 1,
       "tol": 0,
       "explain": "בבית `01010011` יש ארבע אחדות. ב-Odd parity המספר הכולל צריך להיות אי-זוגי, ולכן מוסיפים `1` ומקבלים חמש.",
       "promptHtml": "מהי סיבית ה-parity (0 או 1) של הבית <code class=\"tok\" dir=\"ltr\">53H</code> כאשר ה-parity אי-זוגי (Odd)?",
       "explainHtml": "בבית <code class=\"tok\" dir=\"ltr\">01010011</code> יש ארבע אחדות. ב-Odd parity המספר הכולל צריך להיות אי-זוגי, ולכן מוסיפים <code class=\"tok\" dir=\"ltr\">1</code> ומקבלים חמש."
      },
      "recap": "Odd: סך האחדות כולל ה-parity אי-זוגי.",
      "recapHtml": "Odd: סך האחדות כולל ה-parity אי-זוגי."
     },
     {
      "id": "C01-Q4",
      "question": "שולחים את הבית `35H` ב-RS232 עם parity זוגי וסיבית stop אחת. מהי המסגרת (start, data, parity, stop)?",
      "options": [
       {
        "id": "a",
        "value": "`0 00110101 0 1`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0 00110101 0 1</code>"
       },
       {
        "id": "b",
        "value": "`0 10101100 1 1`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0 10101100 1 1</code>"
       },
       {
        "id": "c",
        "value": "`0 10101100 0 1`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0 10101100 0 1</code>"
       },
       {
        "id": "d",
        "value": "`1 10101100 0 0`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">1 10101100 0 0</code>"
       }
      ],
      "correctId": "c",
      "explanation": "`35H` = `00110101`, ומה-LSB: `10101100`. יש ארבע אחדות ולכן ה-parity הזוגי הוא `0`. המסגרת עם `00110101` שלחה מה-MSB. המסגרת עם parity `1` חישבה Odd. המסגרת שמתחילה ב-`1` הפכה בין start ל-stop.",
      "recap": "start=0, נתון LSB ראשון, parity, stop=1.",
      "questionHtml": "שולחים את הבית <code class=\"tok\" dir=\"ltr\">35H</code> ב-RS232 עם parity זוגי וסיבית stop אחת. מהי המסגרת (start, data, parity, stop)?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">35H</code> = <code class=\"tok\" dir=\"ltr\">00110101</code>, ומה-LSB: <code class=\"tok\" dir=\"ltr\">10101100</code>. יש ארבע אחדות ולכן ה-parity הזוגי הוא <code class=\"tok\" dir=\"ltr\">0</code>. המסגרת עם <code class=\"tok\" dir=\"ltr\">00110101</code> שלחה מה-MSB. המסגרת עם parity <code class=\"tok\" dir=\"ltr\">1</code> חישבה Odd. המסגרת שמתחילה ב-<code class=\"tok\" dir=\"ltr\">1</code> הפכה בין start ל-stop.",
      "recapHtml": "start=0, נתון LSB ראשון, parity, stop=1."
     },
     {
      "id": "C01-Q5",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "כתבו את כל המסגרת של התו `K` (`4BH`) ב-RS232: 8 סיביות נתון, parity אי-זוגי, **שתי** סיביות stop. אפשר עם רווחים בין השדות או בלי.",
       "accept": [
        "011010010111",
        "0 11010010 1 11"
       ],
       "explain": "```\nstart  data      parity  stop\n0      11010010  1       11\n```\n`4BH` = `01001011`, ומה-LSB `11010010`. בנתון ארבע אחדות, ולכן ה-parity האי-זוגי הוא `1`.",
       "promptHtml": "כתבו את כל המסגרת של התו <code class=\"tok\" dir=\"ltr\">K</code> (<code class=\"tok\" dir=\"ltr\">4BH</code>) ב-RS232: 8 סיביות נתון, parity אי-זוגי, <strong>שתי</strong> סיביות stop. אפשר עם רווחים בין השדות או בלי.",
       "explainHtml": "<pre class=\"code-block\" dir=\"ltr\"><code>start  data      parity  stop\n0      11010010  1       11</code></pre><code class=\"tok\" dir=\"ltr\">4BH</code> = <code class=\"tok\" dir=\"ltr\">01001011</code>, ומה-LSB <code class=\"tok\" dir=\"ltr\">11010010</code>. בנתון ארבע אחדות, ולכן ה-parity האי-זוגי הוא <code class=\"tok\" dir=\"ltr\">1</code>."
      },
      "recap": "שתי סיביות stop הן `11`.",
      "recapHtml": "שתי סיביות stop הן <code class=\"tok\" dir=\"ltr\">11</code>."
     }
    ]
   },
   {
    "id": "C02",
    "order": 2,
    "icon": "⏱️",
    "title": "זמן שידור ושגיאות קליטה",
    "goal": "אחרי השלב הזה אפשר לחשב זמן שידור, לפענח מסגרת שהתקבלה ולזהות איזו שגיאה קרתה.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <h3>זמן שידור</h3>\n    <p><b>Baud rate</b> כאן הוא מספר הסיביות בשנייה על הקו, כולל start, parity ו-stop. לכן:</p>\n    <div class=\"lesson-formula\"><span class=\"math-block\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><mtext>frames</mtext><mo>×</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>+</mo><mi>D</mi><mo>+</mo><mi>P</mi><mo>+</mo><mi>S</mi><mo stretchy=\"false\">)</mo></mrow><mtext>baud</mtext></mfrac></mrow><annotation encoding=\"application/x-tex\">T=\\frac{\\text{frames}\\times(1+D+P+S)}{\\text{baud}}</annotation></semantics></math></span></div>\n    <p>כאשר <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>D</mi></mrow><annotation encoding=\"application/x-tex\">D</annotation></semantics></math></span> הוא מספר סיביות הנתון, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>P</mi></mrow><annotation encoding=\"application/x-tex\">P</annotation></semantics></math></span> הוא <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">1</annotation></semantics></math></span> אם יש parity ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">0</annotation></semantics></math></span> אם אין, ו-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">S</annotation></semantics></math></span> מספר סיביות ה-stop. <code>19.2 KBaud</code> הם <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>19200</mn></mrow><annotation encoding=\"application/x-tex\">19200</annotation></semantics></math></span>.</p>\n    <p>נתון של 16 סיביות הוא <b>שתי מסגרות</b>. בפתרונות הקורס, כשהנתון יושב בזיכרון ב-Little Endian, שולחים ב-RS232 קודם את הבית הנמוך.</p>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> שני תווים, 8 סיביות, parity, stop אחת, ב-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>19200</mn></mrow><annotation encoding=\"application/x-tex\">19200</annotation></semantics></math></span>: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>T</mi><mo>=</mo><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mfrac><mrow><mn>2</mn><mo>×</mo><mn>11</mn></mrow><mn>19200</mn></mfrac></mstyle><mo>≈</mo><mn>1.146</mn><mtext> </mtext><mi>m</mi><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">T=\\dfrac{2\\times 11}{19200}\\approx 1.146\\ ms</annotation></semantics></math></span>.</div>\n    <h3>קליטה: איך בודקים מסגרת</h3>\n    <ol>\n      <li>מחלקים את הסדרה לשדות לפי הפרמטרים: start, נתון, parity, stop.</li>\n      <li><b>Frame error</b> (FE): סיבית stop שאינה <code>1</code>.</li>\n      <li><b>Parity error</b> (PE): מספר האחדות בנתון ובסיבית ה-parity לא מתאים למה שסוכם.</li>\n      <li>אם אין שגיאה, הופכים את סדר סיביות הנתון כדי לקבל את הבית.</li>\n    </ol>\n    <p>יש גם <b>Overrun error</b> (OE): הגיע נתון חדש לפני שהמעבד קרא את הקודם מה-UART (רכיב התקשורת הטורית), והוא נדרס.</p>\n    <div class=\"lesson-rule\">🔑 כשיש שגיאה, אי אפשר לסמוך על הנתון. Parity <b>מזהה</b> מספר אי-זוגי של סיביות שהתהפכו, ו<b>לא מתקן</b> כלום.</div>\n    <div class=\"lesson-trap\">⚠️ אם שתי סיביות התהפכו, הזוגיות נשארת כמו שהייתה והשגיאה עוברת בשקט.</div>"
    },
    "questions": [
     {
      "id": "C02-Q1",
      "step": {
       "type": "numeric",
       "prompt": "שולחים 3 תווים ב-RS232: 8 סיביות נתון, parity זוגי, stop אחת, `9600` baud. כמה זמן לוקח השידור, במילי-שניות?",
       "answer": 3.4375,
       "tol": 0.05,
       "explain": "כל מסגרת היא $1+8+1+1=11$ סיביות, ושלוש מסגרות הן $33$. $33/9600\\approx 3.44\\ ms$.",
       "promptHtml": "שולחים 3 תווים ב-RS232: 8 סיביות נתון, parity זוגי, stop אחת, <code class=\"tok\" dir=\"ltr\">9600</code> baud. כמה זמן לוקח השידור, במילי-שניות?",
       "explainHtml": "כל מסגרת היא <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>+</mo><mn>8</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>11</mn></mrow><annotation encoding=\"application/x-tex\">1+8+1+1=11</annotation></semantics></math></span> סיביות, ושלוש מסגרות הן <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>33</mn></mrow><annotation encoding=\"application/x-tex\">33</annotation></semantics></math></span>. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>33</mn><mi mathvariant=\"normal\">/</mi><mn>9600</mn><mo>≈</mo><mn>3.44</mn><mtext> </mtext><mi>m</mi><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">33/9600\\approx 3.44\\ ms</annotation></semantics></math></span>."
      },
      "recap": "זמן = סך כל הסיביות על הקו / baud.",
      "recapHtml": "זמן = סך כל הסיביות על הקו / baud."
     },
     {
      "id": "C02-Q2",
      "step": {
       "type": "numeric",
       "prompt": "שולחים מילה של 16 סיביות ב-RS232: 8 סיביות נתון, parity אי-זוגי, stop אחת, `38400` baud. כמה מיקרו-שניות לוקח השידור?",
       "answer": 572.9,
       "tol": 1,
       "explain": "16 סיביות הן שתי מסגרות של 11 סיביות, בסך הכל $22$. $22/38400\\approx 573\\ \\mu s$. מי שחילק $16$ ב-baud שכח את start, parity ו-stop.",
       "promptHtml": "שולחים מילה של 16 סיביות ב-RS232: 8 סיביות נתון, parity אי-זוגי, stop אחת, <code class=\"tok\" dir=\"ltr\">38400</code> baud. כמה מיקרו-שניות לוקח השידור?",
       "explainHtml": "16 סיביות הן שתי מסגרות של 11 סיביות, בסך הכל <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>22</mn></mrow><annotation encoding=\"application/x-tex\">22</annotation></semantics></math></span>. <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>22</mn><mi mathvariant=\"normal\">/</mi><mn>38400</mn><mo>≈</mo><mn>573</mn><mtext> </mtext><mi>μ</mi><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">22/38400\\approx 573\\ \\mu s</annotation></semantics></math></span>. מי שחילק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">16</annotation></semantics></math></span> ב-baud שכח את start, parity ו-stop."
      },
      "recap": "16 סיביות = שתי מסגרות מלאות.",
      "recapHtml": "16 סיביות = שתי מסגרות מלאות."
     },
     {
      "id": "C02-Q3",
      "question": "התקבלה הסדרה `001010011011` (השמאלית ראשונה). הפרמטרים: 8 סיביות נתון, parity אי-זוגי, 2 סיביות stop. מה נכון?",
      "options": [
       {
        "id": "a",
        "value": "Frame error בלבד",
        "type": "text",
        "html": "Frame error בלבד"
       },
       {
        "id": "b",
        "value": "Parity error בלבד",
        "type": "text",
        "html": "Parity error בלבד"
       },
       {
        "id": "c",
        "value": "גם Parity error וגם Frame error",
        "type": "text",
        "html": "גם Parity error וגם Frame error"
       },
       {
        "id": "d",
        "value": "אין שגיאה, והנתון הוא `CAH`",
        "type": "text",
        "html": "אין שגיאה, והנתון הוא <code class=\"tok\" dir=\"ltr\">CAH</code>"
       }
      ],
      "correctId": "b",
      "explanation": "```\nstart  data      parity  stop\n0      01010011  0       11\n```\nבנתון ארבע אחדות וה-parity הוא `0`, כלומר סך זוגי, בעוד שנדרש אי-זוגי: Parity error. שתי סיביות ה-stop הן `11` ולכן אין Frame error. מי שקבע שאין שגיאה בדק Even במקום Odd.",
      "recap": "קודם מחלקים לשדות ואז בודקים parity ו-stop.",
      "questionHtml": "התקבלה הסדרה <code class=\"tok\" dir=\"ltr\">001010011011</code> (השמאלית ראשונה). הפרמטרים: 8 סיביות נתון, parity אי-זוגי, 2 סיביות stop. מה נכון?",
      "explanationHtml": "<pre class=\"code-block\" dir=\"ltr\"><code>start  data      parity  stop\n0      01010011  0       11</code></pre>בנתון ארבע אחדות וה-parity הוא <code class=\"tok\" dir=\"ltr\">0</code>, כלומר סך זוגי, בעוד שנדרש אי-זוגי: Parity error. שתי סיביות ה-stop הן <code class=\"tok\" dir=\"ltr\">11</code> ולכן אין Frame error. מי שקבע שאין שגיאה בדק Even במקום Odd.",
      "recapHtml": "קודם מחלקים לשדות ואז בודקים parity ו-stop."
     },
     {
      "id": "C02-Q4",
      "question": "התקבלה הסדרה `010110100010` (השמאלית ראשונה). הפרמטרים: 8 סיביות נתון, parity זוגי, 2 סיביות stop. מה נכון?",
      "options": [
       {
        "id": "a",
        "value": "Parity error בלבד",
        "type": "text",
        "html": "Parity error בלבד"
       },
       {
        "id": "b",
        "value": "אין שגיאה",
        "type": "text",
        "html": "אין שגיאה"
       },
       {
        "id": "c",
        "value": "Overrun error",
        "type": "text",
        "html": "Overrun error"
       },
       {
        "id": "d",
        "value": "Frame error בלבד",
        "type": "text",
        "html": "Frame error בלבד"
       }
      ],
      "correctId": "d",
      "explanation": "```\nstart  data      parity  stop\n0      10110100  0       10\n```\nבנתון ארבע אחדות וה-parity `0`, כך שהזוגיות תקינה. סיביות ה-stop צריכות להיות `11` והתקבל `10`, ולכן Frame error. Overrun לא נראה בסדרת הסיביות: הוא קורה כשהמעבד לא קרא את הנתון בזמן.",
      "recap": "stop שאינו 1 = Frame error.",
      "questionHtml": "התקבלה הסדרה <code class=\"tok\" dir=\"ltr\">010110100010</code> (השמאלית ראשונה). הפרמטרים: 8 סיביות נתון, parity זוגי, 2 סיביות stop. מה נכון?",
      "explanationHtml": "<pre class=\"code-block\" dir=\"ltr\"><code>start  data      parity  stop\n0      10110100  0       10</code></pre>בנתון ארבע אחדות וה-parity <code class=\"tok\" dir=\"ltr\">0</code>, כך שהזוגיות תקינה. סיביות ה-stop צריכות להיות <code class=\"tok\" dir=\"ltr\">11</code> והתקבל <code class=\"tok\" dir=\"ltr\">10</code>, ולכן Frame error. Overrun לא נראה בסדרת הסיביות: הוא קורה כשהמעבד לא קרא את הנתון בזמן.",
      "recapHtml": "stop שאינו 1 = Frame error."
     },
     {
      "id": "C02-Q5",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "התקבלה המסגרת התקינה `010011010011` (8 סיביות נתון, parity זוגי, 2 סיביות stop, השמאלית ראשונה). מהו הבית שנשלח, בהקסדצימלי?",
       "accept": [
        "59H",
        "59",
        "0x59",
        "H59"
       ],
       "explain": "```\nstart  data      parity  stop\n0      10011010  0       11\n```\nהנתון הגיע מה-LSB, לכן הופכים: `01011001` = `59H`. מי שלא הפך מקבל `9AH`.",
       "promptHtml": "התקבלה המסגרת התקינה <code class=\"tok\" dir=\"ltr\">010011010011</code> (8 סיביות נתון, parity זוגי, 2 סיביות stop, השמאלית ראשונה). מהו הבית שנשלח, בהקסדצימלי?",
       "explainHtml": "<pre class=\"code-block\" dir=\"ltr\"><code>start  data      parity  stop\n0      10011010  0       11</code></pre>הנתון הגיע מה-LSB, לכן הופכים: <code class=\"tok\" dir=\"ltr\">01011001</code> = <code class=\"tok\" dir=\"ltr\">59H</code>. מי שלא הפך מקבל <code class=\"tok\" dir=\"ltr\">9AH</code>."
      },
      "recap": "בקליטה הופכים את סדר סיביות הנתון.",
      "recapHtml": "בקליטה הופכים את סדר סיביות הנתון."
     },
     {
      "id": "C02-Q6",
      "question": "שידרו מסגרת עם parity, ובדרך התהפכו בדיוק **שתי** סיביות נתון. מה יקרה במקלט?",
      "options": [
       {
        "id": "a",
        "value": "ה-parity יזהה את השגיאה ויתקן אותה",
        "type": "text",
        "html": "ה-parity יזהה את השגיאה ויתקן אותה"
       },
       {
        "id": "b",
        "value": "ה-parity יזהה שגיאה אבל לא יתקן",
        "type": "text",
        "html": "ה-parity יזהה שגיאה אבל לא יתקן"
       },
       {
        "id": "c",
        "value": "ה-parity לא יזהה את השגיאה",
        "type": "text",
        "html": "ה-parity לא יזהה את השגיאה"
       },
       {
        "id": "d",
        "value": "תמיד תתקבל Frame error",
        "type": "text",
        "html": "תמיד תתקבל Frame error"
       }
      ],
      "correctId": "c",
      "explanation": "שני היפוכים משנים את מספר האחדות ב-$0$ או ב-$2$, כך שהזוגיות לא משתנה והשגיאה לא מזוהה. parity אף פעם לא מתקן. היפוך בסיביות נתון לא נוגע בסיביות ה-stop, ולכן אין Frame error.",
      "recap": "parity מזהה רק מספר אי-זוגי של היפוכים.",
      "questionHtml": "שידרו מסגרת עם parity, ובדרך התהפכו בדיוק <strong>שתי</strong> סיביות נתון. מה יקרה במקלט?",
      "explanationHtml": "שני היפוכים משנים את מספר האחדות ב-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">0</annotation></semantics></math></span> או ב-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">2</annotation></semantics></math></span>, כך שהזוגיות לא משתנה והשגיאה לא מזוהה. parity אף פעם לא מתקן. היפוך בסיביות נתון לא נוגע בסיביות ה-stop, ולכן אין Frame error.",
      "recapHtml": "parity מזהה רק מספר אי-זוגי של היפוכים."
     }
    ]
   },
   {
    "id": "C03",
    "order": 3,
    "icon": "✍️",
    "title": "I²C: כתיבה לאוגר",
    "goal": "אחרי השלב הזה אפשר לכתוב את רצף הסיביות של כתיבה ב-I²C לרכיב עם כתובת של 7 סיביות.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>ל-I²C שני קווים: <b>SDA</b> לנתונים ו-<b>SCL</b> לשעון. ה-<b>Master</b> יוצר את השעון ופותח כל העברה. ה-<b>Slave</b> עונה כשפונים לכתובת שלו.</p>\n    <ul>\n      <li><b>S</b> (Start): SDA יורד מ-1 ל-0 בזמן ש-SCL ב-1.</li>\n      <li><b>P</b> (Stop): SDA עולה מ-0 ל-1 בזמן ש-SCL ב-1.</li>\n      <li>בכל שאר הזמן SDA משתנה רק כש-SCL ב-0, והמקלט דוגם כש-SCL ב-1.</li>\n    </ul>\n    <p>הכל נשלח בבתים, <b>MSB ראשון</b>. אחרי כל בית מגיעה סיבית <b>ACK</b> (A): הצד שקיבל את הבית מושך את SDA ל-0. אם SDA נשאר 1 זה NACK.</p>\n    <h3>מתכון הכתיבה</h3>\n    <pre>S  address(7 bits) W=0  A  register  A  data  A  P</pre>\n    <p>אם הנתון ארוך מבית אחד, בפתרונות הקורס שולחים את <b>הבית העליון ראשון</b>, ואחרי כל בית יש A.</p>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> כותבים <code>2FH</code> לאוגר <code>3</code> של רכיב בכתובת <code>50H</code>. הכתובת בשבע סיביות היא <code>1010000</code>, ומוסיפים <code>0</code> לכתיבה:\n    <pre>S 10100000 A 00000011 A 00101111 A P</pre></div>\n    <div class=\"lesson-trap\">⚠️ כתובת 7 סיביות תופסת את שבע הסיביות <b>העליונות</b> של הבית הראשון. הסיבית הימנית היא R/W. אסור לרפד את הכתובת באפס משמאל.</div>"
    },
    "questions": [
     {
      "id": "C03-Q1",
      "question": "ה-Master כותב בית ל-Slave. מי שולח את ה-ACK אחרי הבית?",
      "options": [
       {
        "id": "a",
        "value": "ה-Master",
        "type": "text",
        "html": "ה-Master"
       },
       {
        "id": "b",
        "value": "ה-Slave",
        "type": "text",
        "html": "ה-Slave"
       },
       {
        "id": "c",
        "value": "שניהם יחד",
        "type": "text",
        "html": "שניהם יחד"
       },
       {
        "id": "d",
        "value": "אף אחד, ב-I²C אין אישור",
        "type": "text",
        "html": "אף אחד, ב-I²C אין אישור"
       }
      ],
      "correctId": "b",
      "explanation": "את ה-ACK שולח תמיד הצד ש**קיבל** את הבית. בכתיבה המקבל הוא ה-Slave. ה-Master שלח את הבית ולכן הוא רק קורא את הקו.",
      "recap": "ACK שולח מי שקיבל את הבית.",
      "questionHtml": "ה-Master כותב בית ל-Slave. מי שולח את ה-ACK אחרי הבית?",
      "explanationHtml": "את ה-ACK שולח תמיד הצד ש<strong>קיבל</strong> את הבית. בכתיבה המקבל הוא ה-Slave. ה-Master שלח את הבית ולכן הוא רק קורא את הקו.",
      "recapHtml": "ACK שולח מי שקיבל את הבית."
     },
     {
      "id": "C03-Q2",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "מהו הבית הראשון (8 סיביות) כאשר ה-Master **כותב** ל-Slave בכתובת `22H`?",
       "accept": [
        "01000100",
        "0100 0100",
        "0100010 0"
       ],
       "explain": "`22H` בשבע סיביות הוא `0100010`, ואחריו `W=0`: `01000100`.",
       "promptHtml": "מהו הבית הראשון (8 סיביות) כאשר ה-Master <strong>כותב</strong> ל-Slave בכתובת <code class=\"tok\" dir=\"ltr\">22H</code>?",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">22H</code> בשבע סיביות הוא <code class=\"tok\" dir=\"ltr\">0100010</code>, ואחריו <code class=\"tok\" dir=\"ltr\">W=0</code>: <code class=\"tok\" dir=\"ltr\">01000100</code>."
      },
      "recap": "בית ראשון = 7 סיביות כתובת ואז R/W.",
      "recapHtml": "בית ראשון = 7 סיביות כתובת ואז R/W."
     },
     {
      "id": "C03-Q3",
      "question": "כותבים את הבית `C5H` לאוגר `7` של Slave בכתובת `3AH`. מה עובר על SDA?",
      "options": [
       {
        "id": "a",
        "value": "`S 01110101 A 00000111 A 11000101 A P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 01110101 A 00000111 A 11000101 A P</code>"
       },
       {
        "id": "b",
        "value": "`S 01110100 A 00000111 A 10100011 A P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 01110100 A 00000111 A 10100011 A P</code>"
       },
       {
        "id": "c",
        "value": "`S 00111010 A 00000111 A 11000101 A P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 00111010 A 00000111 A 11000101 A P</code>"
       },
       {
        "id": "d",
        "value": "`S 01110100 A 00000111 A 11000101 A P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 01110100 A 00000111 A 11000101 A P</code>"
       }
      ],
      "correctId": "d",
      "explanation": "`3AH` = `0111010`, ועם `W=0` הבית הוא `01110100`. האוגר `00000111`, והנתון MSB ראשון `11000101`. הרצף שמתחיל ב-`01110101` ביקש קריאה. הרצף עם `10100011` שלח את הנתון מה-LSB כמו ב-RS232. הרצף שמתחיל ב-`00111010` ריפד את הכתובת באפס ושכח את R/W.",
      "recap": "I²C: MSB ראשון, כתובת, W=0, אוגר, נתון.",
      "questionHtml": "כותבים את הבית <code class=\"tok\" dir=\"ltr\">C5H</code> לאוגר <code class=\"tok\" dir=\"ltr\">7</code> של Slave בכתובת <code class=\"tok\" dir=\"ltr\">3AH</code>. מה עובר על SDA?",
      "explanationHtml": "<code class=\"tok\" dir=\"ltr\">3AH</code> = <code class=\"tok\" dir=\"ltr\">0111010</code>, ועם <code class=\"tok\" dir=\"ltr\">W=0</code> הבית הוא <code class=\"tok\" dir=\"ltr\">01110100</code>. האוגר <code class=\"tok\" dir=\"ltr\">00000111</code>, והנתון MSB ראשון <code class=\"tok\" dir=\"ltr\">11000101</code>. הרצף שמתחיל ב-<code class=\"tok\" dir=\"ltr\">01110101</code> ביקש קריאה. הרצף עם <code class=\"tok\" dir=\"ltr\">10100011</code> שלח את הנתון מה-LSB כמו ב-RS232. הרצף שמתחיל ב-<code class=\"tok\" dir=\"ltr\">00111010</code> ריפד את הכתובת באפס ושכח את R/W.",
      "recapHtml": "I²C: MSB ראשון, כתובת, W=0, אוגר, נתון."
     },
     {
      "id": "C03-Q4",
      "step": {
       "type": "order",
       "prompt": "כותבים מילה של 16 סיביות לאוגר של Slave עם כתובת 7 סיביות. סדרו את מה שעובר על SDA.",
       "lines": [
        "S (Start)",
        "7 סיביות כתובת ו-`W=0`",
        "A",
        "מספר האוגר",
        "A",
        "הבית העליון של המילה",
        "A",
        "הבית התחתון של המילה",
        "A",
        "P (Stop)"
       ],
       "explain": "Start, כתובת עם W, אוגר, ואז הנתון מהבית העליון לתחתון. אחרי כל בית יש A, ובסוף Stop.",
       "promptHtml": "כותבים מילה של 16 סיביות לאוגר של Slave עם כתובת 7 סיביות. סדרו את מה שעובר על SDA.",
       "explainHtml": "Start, כתובת עם W, אוגר, ואז הנתון מהבית העליון לתחתון. אחרי כל בית יש A, ובסוף Stop.",
       "linesHtml": [
        "S (Start)",
        "7 סיביות כתובת ו-<code class=\"tok\" dir=\"ltr\">W=0</code>",
        "A",
        "מספר האוגר",
        "A",
        "הבית העליון של המילה",
        "A",
        "הבית התחתון של המילה",
        "A",
        "P (Stop)"
       ]
      },
      "recap": "S, כתובת+W, אוגר, בתים מהעליון, P, ו-A אחרי כל בית.",
      "recapHtml": "S, כתובת+W, אוגר, בתים מהעליון, P, ו-A אחרי כל בית."
     },
     {
      "id": "C03-Q5",
      "step": {
       "type": "numeric",
       "prompt": "כמה סיביות עוברות על SDA (כולל R/W וסיביות ה-ACK, בלי S ו-P) כשכותבים שני בתי נתון לאוגר, עם כתובת של 7 סיביות?",
       "answer": 36,
       "tol": 0,
       "explain": "ארבעה בתים (כתובת+W, אוגר, שני בתי נתון), וכל בית תופס $8+1=9$ סיביות: $4\\times 9=36$.",
       "promptHtml": "כמה סיביות עוברות על SDA (כולל R/W וסיביות ה-ACK, בלי S ו-P) כשכותבים שני בתי נתון לאוגר, עם כתובת של 7 סיביות?",
       "explainHtml": "ארבעה בתים (כתובת+W, אוגר, שני בתי נתון), וכל בית תופס <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>9</mn></mrow><annotation encoding=\"application/x-tex\">8+1=9</annotation></semantics></math></span> סיביות: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><mo>×</mo><mn>9</mn><mo>=</mo><mn>36</mn></mrow><annotation encoding=\"application/x-tex\">4\\times 9=36</annotation></semantics></math></span>."
      },
      "recap": "כל בית ב-I²C עולה 9 פעימות שעון.",
      "recapHtml": "כל בית ב-I²C עולה 9 פעימות שעון."
     },
     {
      "id": "C03-Q6",
      "question": "בזמן ש-SCL ב-1, הקו SDA עולה מ-0 ל-1. מה זה אומר?",
      "options": [
       {
        "id": "a",
        "value": "Start",
        "type": "text",
        "html": "Start"
       },
       {
        "id": "b",
        "value": "Stop",
        "type": "text",
        "html": "Stop"
       },
       {
        "id": "c",
        "value": "נשלחה סיבית נתון `1`",
        "type": "text",
        "html": "נשלחה סיבית נתון <code class=\"tok\" dir=\"ltr\">1</code>"
       },
       {
        "id": "d",
        "value": "ACK",
        "type": "text",
        "html": "ACK"
       }
      ],
      "correctId": "b",
      "explanation": "שינוי ב-SDA בזמן ש-SCL ב-1 הוא סימן מיוחד: עלייה היא Stop, וירידה היא Start. סיבית נתון משתנה רק כש-SCL ב-0. ACK הוא SDA ב-0 בפעימה התשיעית.",
      "recap": "SCL=1 ו-SDA עולה: Stop. יורד: Start.",
      "questionHtml": "בזמן ש-SCL ב-1, הקו SDA עולה מ-0 ל-1. מה זה אומר?",
      "explanationHtml": "שינוי ב-SDA בזמן ש-SCL ב-1 הוא סימן מיוחד: עלייה היא Stop, וירידה היא Start. סיבית נתון משתנה רק כש-SCL ב-0. ACK הוא SDA ב-0 בפעימה התשיעית.",
      "recapHtml": "SCL=1 ו-SDA עולה: Stop. יורד: Start."
     }
    ]
   },
   {
    "id": "C04",
    "order": 4,
    "icon": "🔟",
    "title": "I²C: כתובת 10 סיביות וקריאה",
    "goal": "אחרי השלב הזה אפשר לשלוח כתובת של 10 סיביות ולכתוב את הרצף של קריאה מאוגר.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <h3>כתובת של 10 סיביות</h3>\n    <p>בשבע סיביות אפשר לכתוב כתובות עד <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>127</mn></mrow><annotation encoding=\"application/x-tex\">127</annotation></semantics></math></span>. כתובת גדולה מ-<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>127</mn></mrow><annotation encoding=\"application/x-tex\">127</annotation></semantics></math></span> נשלחת בפתרונות הקורס כ-<b>10 סיביות</b>, בשני בתים:</p>\n    <pre>1st byte: 11110 a9 a8 R/W\n2nd byte: a7 a6 a5 a4 a3 a2 a1 a0</pre>\n    <p>אחרי כל אחד מהם יש A.</p>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> כתובת <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>300</mn></mrow><annotation encoding=\"application/x-tex\">300</annotation></semantics></math></span>. בעשר סיביות: <code>01 00101100</code>. כלומר <code>a9 a8 = 01</code>, והשאר <code>00101100</code>:\n    <pre>S 11110010 A 00101100 A ...</pre></div>\n    <h3>קריאה מאוגר</h3>\n    <p>קודם צריך <b>לכתוב</b> לרכיב איזה אוגר רוצים, ורק אז לבקש קריאה. בין השניים שולחים <b>Sr</b> (Repeated Start) בלי Stop:</p>\n    <pre>S addr W  A  register  A  Sr  addr R  A  data  NACK  P</pre>\n    <ul>\n      <li>את בתי הנתון שולח ה-Slave, ולכן ה-ACK עליהם מגיע מה-Master.</li>\n      <li>אחרי הבית <b>האחרון</b> ה-Master עונה NACK, כדי להגיד \"מספיק\", ואז Stop.</li>\n      <li>בכתובת 10 סיביות שולחים בהתחלה את שני בתי הכתובת עם W, ואחרי Sr רק את הבית הראשון (<code>11110 a9 a8 1</code>).</li>\n    </ul>\n    <div class=\"lesson-trap\">⚠️ <code>11110</code> הוא קידומת קבועה. אלה לא חלק מהכתובת. ו-<code>a9 a8</code> הן שתי הסיביות העליונות, גם כשהן <code>00</code>.</div>"
    },
    "questions": [
     {
      "id": "C04-Q1",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "מהו הבית **הראשון** כשה-Master כותב ל-Slave בכתובת העשרונית $700$?",
       "accept": [
        "11110100",
        "1111 0100",
        "11110 10 0"
       ],
       "explain": "$700$ בעשר סיביות הוא `10 10111100`, כלומר `a9 a8 = 10`. הבית: `11110`, `10`, `W=0`, ויחד `11110100`.",
       "promptHtml": "מהו הבית <strong>הראשון</strong> כשה-Master כותב ל-Slave בכתובת העשרונית <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>700</mn></mrow><annotation encoding=\"application/x-tex\">700</annotation></semantics></math></span>?",
       "explainHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>700</mn></mrow><annotation encoding=\"application/x-tex\">700</annotation></semantics></math></span> בעשר סיביות הוא <code class=\"tok\" dir=\"ltr\">10 10111100</code>, כלומר <code class=\"tok\" dir=\"ltr\">a9 a8 = 10</code>. הבית: <code class=\"tok\" dir=\"ltr\">11110</code>, <code class=\"tok\" dir=\"ltr\">10</code>, <code class=\"tok\" dir=\"ltr\">W=0</code>, ויחד <code class=\"tok\" dir=\"ltr\">11110100</code>."
      },
      "recap": "בית ראשון: 11110 a9 a8 R/W.",
      "recapHtml": "בית ראשון: 11110 a9 a8 R/W."
     },
     {
      "id": "C04-Q2",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "ומהו הבית **השני** עבור אותה כתובת, $700$?",
       "accept": [
        "10111100",
        "1011 1100"
       ],
       "explain": "הבית השני הוא `a7..a0`, שמונה הסיביות התחתונות של `10 10111100`.",
       "promptHtml": "ומהו הבית <strong>השני</strong> עבור אותה כתובת, <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>700</mn></mrow><annotation encoding=\"application/x-tex\">700</annotation></semantics></math></span>?",
       "explainHtml": "הבית השני הוא <code class=\"tok\" dir=\"ltr\">a7..a0</code>, שמונה הסיביות התחתונות של <code class=\"tok\" dir=\"ltr\">10 10111100</code>."
      },
      "recap": "בית שני: a7..a0.",
      "recapHtml": "בית שני: a7..a0."
     },
     {
      "id": "C04-Q3",
      "step": {
       "type": "numeric",
       "prompt": "על הקו עברו `11110110` ואחריו `01010101`. מהי הכתובת העשרונית של ה-Slave?",
       "answer": 853,
       "tol": 0,
       "explain": "מהבית הראשון: `a9 a8 = 11` (והסיבית האחרונה היא W). מצרפים לבית השני: `11 01010101` = $768+85=853$.",
       "promptHtml": "על הקו עברו <code class=\"tok\" dir=\"ltr\">11110110</code> ואחריו <code class=\"tok\" dir=\"ltr\">01010101</code>. מהי הכתובת העשרונית של ה-Slave?",
       "explainHtml": "מהבית הראשון: <code class=\"tok\" dir=\"ltr\">a9 a8 = 11</code> (והסיבית האחרונה היא W). מצרפים לבית השני: <code class=\"tok\" dir=\"ltr\">11 01010101</code> = <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>768</mn><mo>+</mo><mn>85</mn><mo>=</mo><mn>853</mn></mrow><annotation encoding=\"application/x-tex\">768+85=853</annotation></semantics></math></span>."
      },
      "recap": "הכתובת = a9 a8 ואחריהן הבית השני.",
      "recapHtml": "הכתובת = a9 a8 ואחריהן הבית השני."
     },
     {
      "id": "C04-Q4",
      "question": "איך מתחילה כתיבה ל-Slave שכתובתו העשרונית $130$?",
      "options": [
       {
        "id": "a",
        "value": "`S 10000010 0 A`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 10000010 0 A</code>"
       },
       {
        "id": "b",
        "value": "`S 11110001 A 10000010 A`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 11110001 A 10000010 A</code>"
       },
       {
        "id": "c",
        "value": "`S 11110000 A 10000010 A`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 11110000 A 10000010 A</code>"
       },
       {
        "id": "d",
        "value": "`S 11110100 A 00000010 A`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 11110100 A 00000010 A</code>"
       }
      ],
      "correctId": "c",
      "explanation": "$130>127$, ולכן 10 סיביות: `00 10000010`. הבית הראשון `11110 00 0` והשני `10000010`. שליחת שמונה סיביות ואז `0` מתאימה לכתובת 7 סיביות שלא יכולה להכיל $130$. `11110001` ביקש קריאה. `11110100` לקח את `a9 a8` מהסיביות הלא נכונות.",
      "recap": "מעל 127: כתובת 10 סיביות, גם אם a9 a8 = 00.",
      "questionHtml": "איך מתחילה כתיבה ל-Slave שכתובתו העשרונית <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>130</mn></mrow><annotation encoding=\"application/x-tex\">130</annotation></semantics></math></span>?",
      "explanationHtml": "<span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>130</mn><mo>&gt;</mo><mn>127</mn></mrow><annotation encoding=\"application/x-tex\">130&gt;127</annotation></semantics></math></span>, ולכן 10 סיביות: <code class=\"tok\" dir=\"ltr\">00 10000010</code>. הבית הראשון <code class=\"tok\" dir=\"ltr\">11110 00 0</code> והשני <code class=\"tok\" dir=\"ltr\">10000010</code>. שליחת שמונה סיביות ואז <code class=\"tok\" dir=\"ltr\">0</code> מתאימה לכתובת 7 סיביות שלא יכולה להכיל <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>130</mn></mrow><annotation encoding=\"application/x-tex\">130</annotation></semantics></math></span>. <code class=\"tok\" dir=\"ltr\">11110001</code> ביקש קריאה. <code class=\"tok\" dir=\"ltr\">11110100</code> לקח את <code class=\"tok\" dir=\"ltr\">a9 a8</code> מהסיביות הלא נכונות.",
      "recapHtml": "מעל 127: כתובת 10 סיביות, גם אם a9 a8 = 00."
     },
     {
      "id": "C04-Q5",
      "question": "קוראים בית אחד מאוגר `5` של Slave בכתובת `68H`. איזה רצף נכון?",
      "options": [
       {
        "id": "a",
        "value": "`S 11010000 A 00000101 A Sr 11010001 A data NACK P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 11010000 A 00000101 A Sr 11010001 A data NACK P</code>"
       },
       {
        "id": "b",
        "value": "`S 11010001 A 00000101 A data NACK P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 11010001 A 00000101 A data NACK P</code>"
       },
       {
        "id": "c",
        "value": "`S 11010000 A 00000101 A Sr 11010001 A data ACK P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 11010000 A 00000101 A Sr 11010001 A data ACK P</code>"
       },
       {
        "id": "d",
        "value": "`S 11010000 A 00000101 A data NACK P`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">S 11010000 A 00000101 A data NACK P</code>"
       }
      ],
      "correctId": "a",
      "explanation": "קודם כותבים את מספר האוגר (`11010000` עם W), אחר כך Sr, ושוב הכתובת עם R (`11010001`). על הבית האחרון ה-Master עונה NACK. הרצף שמתחיל ב-R לא יכול לשלוח מספר אוגר. הרצף עם ACK בסוף מבקש מה-Slave עוד בית. הרצף בלי Sr נשאר בכיוון כתיבה.",
      "recap": "קריאה: כתיבת מספר אוגר, Sr, כתובת+R, נתון, NACK, P.",
      "questionHtml": "קוראים בית אחד מאוגר <code class=\"tok\" dir=\"ltr\">5</code> של Slave בכתובת <code class=\"tok\" dir=\"ltr\">68H</code>. איזה רצף נכון?",
      "explanationHtml": "קודם כותבים את מספר האוגר (<code class=\"tok\" dir=\"ltr\">11010000</code> עם W), אחר כך Sr, ושוב הכתובת עם R (<code class=\"tok\" dir=\"ltr\">11010001</code>). על הבית האחרון ה-Master עונה NACK. הרצף שמתחיל ב-R לא יכול לשלוח מספר אוגר. הרצף עם ACK בסוף מבקש מה-Slave עוד בית. הרצף בלי Sr נשאר בכיוון כתיבה.",
      "recapHtml": "קריאה: כתיבת מספר אוגר, Sr, כתובת+R, נתון, NACK, P."
     },
     {
      "id": "C04-Q6",
      "step": {
       "type": "numeric",
       "prompt": "ה-Master קורא 4 בתים מאוגר. כמה פעמים **ה-Master** עונה ACK (לא כולל NACK)?",
       "answer": 3,
       "tol": 0,
       "explain": "על כל בית נתון ה-Master עונה ACK חוץ מהאחרון, שעליו NACK: $4-1=3$. ה-ACK על בתי הכתובת והאוגר מגיע מה-Slave.",
       "promptHtml": "ה-Master קורא 4 בתים מאוגר. כמה פעמים <strong>ה-Master</strong> עונה ACK (לא כולל NACK)?",
       "explainHtml": "על כל בית נתון ה-Master עונה ACK חוץ מהאחרון, שעליו NACK: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><mo>−</mo><mn>1</mn><mo>=</mo><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">4-1=3</annotation></semantics></math></span>. ה-ACK על בתי הכתובת והאוגר מגיע מה-Slave."
      },
      "recap": "בקריאה: ACK מה-Master על כל בית חוץ מהאחרון.",
      "recapHtml": "בקריאה: ACK מה-Master על כל בית חוץ מהאחרון."
     }
    ]
   },
   {
    "id": "C05",
    "order": 5,
    "icon": "🔄",
    "title": "SPI והשוואה בין פרוטוקולים",
    "goal": "אחרי השלב הזה אפשר להסביר את ההבדל בין SPI ל-I²C ולומר איך כל אחד מזהה שגיאות.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>ל-<b>SPI</b> ארבעה קווים:</p>\n    <ul>\n      <li><b>SCLK</b>: שעון, מה-Master.</li>\n      <li><b>MOSI</b>: נתונים מה-Master ל-Slave.</li>\n      <li><b>MISO</b>: נתונים מה-Slave ל-Master.</li>\n      <li><b>SS</b>: בחירת Slave, פעיל ב-<code>0</code>. קו נפרד לכל Slave.</li>\n    </ul>\n    <p>SPI הוא <b>Full Duplex</b>: בכל פעימת שעון יוצאת סיבית בכל כיוון, בדרך כלל MSB ראשון. שני אוגרי ההזזה של ה-Master ושל ה-Slave מחוברים בטבעת, ולכן אחרי 8 פעימות הם <b>החליפו</b> ביניהם את התוכן.</p>\n    <p>צורת השעון נקבעת בשתי סיביות: <b>CPOL</b> הוא רמת השעון במנוחה, ו-<b>CPHA</b> קובע באיזה קצה דוגמים. המצב (mode) הוא המספר הבינארי <code>CPOL CPHA</code>.</p>\n    <h3>ההבדל מול I²C</h3>\n    <table>\n      <tr><th></th><th>I²C</th><th>SPI</th></tr>\n      <tr><td>מי Master</td><td>מי שמייצר את השעון ופותח העברה</td><td>מי שמייצר את השעון ופותח העברה</td></tr>\n      <tr><td>בחירת רכיב</td><td>כתובת על קו SDA</td><td>קו SS בחומרה, אין כתובת</td></tr>\n      <tr><td>כיוון</td><td>סיבית R/W, קו נתונים אחד</td><td>שני קווים, שני הכיוונים יחד</td></tr>\n    </table>\n    <h3>איך מזהים שגיאות</h3>\n    <ul>\n      <li><b>RS232</b>: ‏parity, ‏Frame error, ‏Overrun.</li>\n      <li><b>I²C</b>: ‏ACK/NACK אחרי כל בית. זה מאשר שהבית התקבל, אבל <b>לא</b> בודק את תוכנו.</li>\n      <li><b>SPI</b>: אין שום בדיקה בפרוטוקול, וגם אין אישור. ה-Master יכול לשדר לאף אחד ולא לדעת.</li>\n      <li><b>USB</b>: בדיקת שגיאות על הנתון, והמקבל שולח בסוף חבילת אישור. הפרטים בשלבים הבאים.</li>\n    </ul>\n    <div class=\"lesson-rule\">🔑 שאלת השוואה פותרים בשלוש שורות: מי ה-Master, איך בוחרים רכיב, איך נקבע הכיוון.</div>"
    },
    "questions": [
     {
      "id": "C05-Q1",
      "step": {
       "type": "numeric",
       "prompt": "Master ב-SPI מחובר ל-3 רכיבים, לכל אחד קו SS משלו. כמה קווי אות (בלי מתח ואדמה) יוצאים מה-Master או נכנסים אליו?",
       "answer": 6,
       "tol": 0,
       "explain": "SCLK, MOSI ו-MISO משותפים לכולם, ועוד שלושה קווי SS: $3+3=6$.",
       "promptHtml": "Master ב-SPI מחובר ל-3 רכיבים, לכל אחד קו SS משלו. כמה קווי אות (בלי מתח ואדמה) יוצאים מה-Master או נכנסים אליו?",
       "explainHtml": "SCLK, MOSI ו-MISO משותפים לכולם, ועוד שלושה קווי SS: <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>6</mn></mrow><annotation encoding=\"application/x-tex\">3+3=6</annotation></semantics></math></span>."
      },
      "recap": "SPI: שלושה קווים משותפים ועוד SS לכל רכיב.",
      "recapHtml": "SPI: שלושה קווים משותפים ועוד SS לכל רכיב."
     },
     {
      "id": "C05-Q2",
      "question": "באוגר ההזזה של ה-Master יש `A5H` ובזה של ה-Slave `3CH`. מה יהיה בהם אחרי 8 פעימות שעון?",
      "options": [
       {
        "id": "a",
        "value": "Master: `A5H`, Slave: `A5H`",
        "type": "text",
        "html": "Master: <code class=\"tok\" dir=\"ltr\">A5H</code>, Slave: <code class=\"tok\" dir=\"ltr\">A5H</code>"
       },
       {
        "id": "b",
        "value": "Master: `A5H`, Slave: `3CH`",
        "type": "text",
        "html": "Master: <code class=\"tok\" dir=\"ltr\">A5H</code>, Slave: <code class=\"tok\" dir=\"ltr\">3CH</code>"
       },
       {
        "id": "c",
        "value": "Master: `3CH`, Slave: `3CH`",
        "type": "text",
        "html": "Master: <code class=\"tok\" dir=\"ltr\">3CH</code>, Slave: <code class=\"tok\" dir=\"ltr\">3CH</code>"
       },
       {
        "id": "d",
        "value": "Master: `3CH`, Slave: `A5H`",
        "type": "text",
        "html": "Master: <code class=\"tok\" dir=\"ltr\">3CH</code>, Slave: <code class=\"tok\" dir=\"ltr\">A5H</code>"
       }
      ],
      "correctId": "d",
      "explanation": "שני האוגרים מחוברים בטבעת, ולכן אחרי 8 הזזות התוכן מתחלף. אם שניהם `A5H` היה רק כיוון אחד (העתקה מה-Master), ו-`3CH` בשניהם הוא העתקה מה-Slave. אם שום דבר לא השתנה, לא עברו סיביות.",
      "recap": "אחרי 8 פעימות SPI האוגרים מחליפים תוכן.",
      "questionHtml": "באוגר ההזזה של ה-Master יש <code class=\"tok\" dir=\"ltr\">A5H</code> ובזה של ה-Slave <code class=\"tok\" dir=\"ltr\">3CH</code>. מה יהיה בהם אחרי 8 פעימות שעון?",
      "explanationHtml": "שני האוגרים מחוברים בטבעת, ולכן אחרי 8 הזזות התוכן מתחלף. אם שניהם <code class=\"tok\" dir=\"ltr\">A5H</code> היה רק כיוון אחד (העתקה מה-Master), ו-<code class=\"tok\" dir=\"ltr\">3CH</code> בשניהם הוא העתקה מה-Slave. אם שום דבר לא השתנה, לא עברו סיביות.",
      "recapHtml": "אחרי 8 פעימות SPI האוגרים מחליפים תוכן."
     },
     {
      "id": "C05-Q3",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "אותם אוגרים (`A5H` ב-Master ו-`3CH` ב-Slave), MSB ראשון. מה יש באוגר של ה-**Master** אחרי 4 פעימות בלבד? כתבו בהקסדצימלי.",
       "accept": [
        "53H",
        "53",
        "0x53",
        "H53"
       ],
       "explain": "ה-Master `10100101` מזיז שמאלה: ארבע הסיביות העליונות יוצאות, ומימין נכנסות ארבע העליונות של ה-Slave (`0011`). מתקבל `01010011` = `53H`.",
       "promptHtml": "אותם אוגרים (<code class=\"tok\" dir=\"ltr\">A5H</code> ב-Master ו-<code class=\"tok\" dir=\"ltr\">3CH</code> ב-Slave), MSB ראשון. מה יש באוגר של ה-<strong>Master</strong> אחרי 4 פעימות בלבד? כתבו בהקסדצימלי.",
       "explainHtml": "ה-Master <code class=\"tok\" dir=\"ltr\">10100101</code> מזיז שמאלה: ארבע הסיביות העליונות יוצאות, ומימין נכנסות ארבע העליונות של ה-Slave (<code class=\"tok\" dir=\"ltr\">0011</code>). מתקבל <code class=\"tok\" dir=\"ltr\">01010011</code> = <code class=\"tok\" dir=\"ltr\">53H</code>."
      },
      "recap": "בכל פעימה: יוצאת MSB ונכנסת סיבית מהצד השני.",
      "recapHtml": "בכל פעימה: יוצאת MSB ונכנסת סיבית מהצד השני."
     },
     {
      "id": "C05-Q4",
      "question": "שעון SPI נמצא במנוחה ב-`1`, ו-`CPHA=1`. באיזה mode מדובר?",
      "options": [
       {
        "id": "a",
        "value": "mode 0",
        "type": "text",
        "html": "mode 0"
       },
       {
        "id": "b",
        "value": "mode 3",
        "type": "text",
        "html": "mode 3"
       },
       {
        "id": "c",
        "value": "mode 1",
        "type": "text",
        "html": "mode 1"
       },
       {
        "id": "d",
        "value": "mode 2",
        "type": "text",
        "html": "mode 2"
       }
      ],
      "correctId": "b",
      "explanation": "מנוחה ב-`1` פירושה `CPOL=1`. המספר `CPOL CPHA` הוא `11`, כלומר mode 3. mode 2 הוא `10`, mode 1 הוא `01` ו-mode 0 הוא `00`.",
      "recap": "mode = CPOL CPHA בבינארי.",
      "questionHtml": "שעון SPI נמצא במנוחה ב-<code class=\"tok\" dir=\"ltr\">1</code>, ו-<code class=\"tok\" dir=\"ltr\">CPHA=1</code>. באיזה mode מדובר?",
      "explanationHtml": "מנוחה ב-<code class=\"tok\" dir=\"ltr\">1</code> פירושה <code class=\"tok\" dir=\"ltr\">CPOL=1</code>. המספר <code class=\"tok\" dir=\"ltr\">CPOL CPHA</code> הוא <code class=\"tok\" dir=\"ltr\">11</code>, כלומר mode 3. mode 2 הוא <code class=\"tok\" dir=\"ltr\">10</code>, mode 1 הוא <code class=\"tok\" dir=\"ltr\">01</code> ו-mode 0 הוא <code class=\"tok\" dir=\"ltr\">00</code>.",
      "recapHtml": "mode = CPOL CPHA בבינארי."
     },
     {
      "id": "C05-Q5",
      "question": "באיזה פרוטוקול אין שום מנגנון שמודיע למשדר שמישהו בצד השני קיבל את הנתון?",
      "options": [
       {
        "id": "a",
        "value": "I²C",
        "type": "text",
        "html": "I²C"
       },
       {
        "id": "b",
        "value": "USB",
        "type": "text",
        "html": "USB"
       },
       {
        "id": "c",
        "value": "SPI",
        "type": "text",
        "html": "SPI"
       }
      ],
      "correctId": "c",
      "explanation": "ב-SPI אין ACK ואין בדיקת שגיאות. ב-I²C יש ACK אחרי כל בית. ב-USB המקבל עונה בחבילת אישור (handshake).",
      "recap": "SPI: בלי ACK ובלי בדיקת שגיאות.",
      "questionHtml": "באיזה פרוטוקול אין שום מנגנון שמודיע למשדר שמישהו בצד השני קיבל את הנתון?",
      "explanationHtml": "ב-SPI אין ACK ואין בדיקת שגיאות. ב-I²C יש ACK אחרי כל בית. ב-USB המקבל עונה בחבילת אישור (handshake).",
      "recapHtml": "SPI: בלי ACK ובלי בדיקת שגיאות."
     },
     {
      "id": "C05-Q6",
      "question": "מה **לא** אומר לנו ACK ב-I²C?",
      "options": [
       {
        "id": "a",
        "value": "שיש רכיב שענה לכתובת",
        "type": "text",
        "html": "שיש רכיב שענה לכתובת"
       },
       {
        "id": "b",
        "value": "שהמקבל לקח את הבית",
        "type": "text",
        "html": "שהמקבל לקח את הבית"
       },
       {
        "id": "c",
        "value": "ששום סיבית בבית לא התהפכה בדרך",
        "type": "text",
        "html": "ששום סיבית בבית לא התהפכה בדרך"
       },
       {
        "id": "d",
        "value": "שאפשר להמשיך לבית הבא",
        "type": "text",
        "html": "שאפשר להמשיך לבית הבא"
       }
      ],
      "correctId": "c",
      "explanation": "ACK הוא רק משיכת הקו ל-0 בפעימה התשיעית. אין ב-I²C סיבית parity או בדיקה אחרת של הנתון, כך שתוכן הבית לא נבדק. שלושת הדברים האחרים אכן נלמדים מה-ACK.",
      "recap": "ACK מאשר קבלה, לא נכונות.",
      "questionHtml": "מה <strong>לא</strong> אומר לנו ACK ב-I²C?",
      "explanationHtml": "ACK הוא רק משיכת הקו ל-0 בפעימה התשיעית. אין ב-I²C סיבית parity או בדיקה אחרת של הנתון, כך שתוכן הבית לא נבדק. שלושת הדברים האחרים אכן נלמדים מה-ACK.",
      "recapHtml": "ACK מאשר קבלה, לא נכונות."
     }
    ]
   },
   {
    "id": "C06",
    "order": 6,
    "icon": "〰️",
    "title": "USB: קוד NRZI ו-Bit Stuffing",
    "goal": "אחרי השלב הזה אפשר לכתוב את הקו ב-USB עבור נתון של 16 סיביות, ולפענח קו שהתקבל.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>ב-USB אין קו שעון, והנתון לא נשלח כרמה ישירה אלא כ<b>שינויים</b> ברמה. זה קוד <b>NRZI</b>:</p>\n    <ul>\n      <li>נתון <code>0</code>: הקו <b>מתהפך</b>.</li>\n      <li>נתון <code>1</code>: הקו <b>נשאר</b>.</li>\n    </ul>\n    <p>הרמה לפני הסיבית הראשונה היא <code>1</code> (הסוף של ה-SYNC). כותבים אותה בצד, והיא <b>לא</b> חלק מהנתון.</p>\n    <p><b>סדר:</b> כל בית LSB ראשון. במילה של 16 סיביות שולחים את <b>הבית הנמוך</b> קודם.</p>\n    <p><b>Bit stuffing:</b> אחרי <b>שש</b> אחדות רצופות בנתון מוסיפים <code>0</code>, ורק אחר כך מקודדים ב-NRZI. בלי זה הקו לא היה משתנה והמקלט היה מאבד סנכרון. המקלט מוחק את ה-<code>0</code> הזה.</p>\n    <div class=\"lesson-rule\">🔑 <b>המתכון:</b> (1) בתים מה-LSB, הנמוך קודם. (2) מוסיפים <code>0</code> אחרי כל שש <code>1</code>. (3) מתחילים מרמה <code>1</code> והופכים בכל <code>0</code>.</div>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> הבית <code>FCH</code>. מה-LSB: <code>00111111</code>. יש שש אחדות רצופות, ולכן מוסיפים <code>0</code>:\n    <pre>data     0 0 1 1 1 1 1 1\nstuffed  0 0 1 1 1 1 1 1 0\nline (1) 0 1 1 1 1 1 1 1 0</pre></div>\n    <h3>פענוח</h3>\n    <p>משווים כל רמה לרמה שלפניה (לראשונה: ל-<code>1</code>). <b>אותה</b> רמה היא <code>1</code>, רמה <b>שונה</b> היא <code>0</code>. אחר כך מוחקים את ה-<code>0</code> שבא אחרי שש אחדות, ובסוף הופכים כל 8 סיביות כדי לקרוא את הבית.</p>\n    <div class=\"lesson-trap\">⚠️ סופרים אחדות על <b>הנתון</b>, לא על הקו. הרצף יכול לעבור מבית לבית.</div>"
    },
    "questions": [
     {
      "id": "C06-Q1",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "מה עובר על הקו (NRZI, רמה קודמת `1`) עבור הבית `4AH`? כתבו 8 רמות.",
       "accept": [
        "00110110",
        "0011 0110"
       ],
       "explain": "`4AH` מה-LSB: `01010010`. מתחילים ב-`1`: בכל `0` מתהפכים ובכל `1` נשארים, ומתקבל `00110110`.",
       "promptHtml": "מה עובר על הקו (NRZI, רמה קודמת <code class=\"tok\" dir=\"ltr\">1</code>) עבור הבית <code class=\"tok\" dir=\"ltr\">4AH</code>? כתבו 8 רמות.",
       "explainHtml": "<code class=\"tok\" dir=\"ltr\">4AH</code> מה-LSB: <code class=\"tok\" dir=\"ltr\">01010010</code>. מתחילים ב-<code class=\"tok\" dir=\"ltr\">1</code>: בכל <code class=\"tok\" dir=\"ltr\">0</code> מתהפכים ובכל <code class=\"tok\" dir=\"ltr\">1</code> נשארים, ומתקבל <code class=\"tok\" dir=\"ltr\">00110110</code>."
      },
      "recap": "0 מתהפך, 1 נשאר, רמה קודמת 1.",
      "recapHtml": "0 מתהפך, 1 נשאר, רמה קודמת 1."
     },
     {
      "id": "C06-Q2",
      "step": {
       "type": "numeric",
       "prompt": "כמה סיביות stuffing מתווספות כששולחים את המילה `FFFFH` (16 סיביות נתון)?",
       "answer": 2,
       "tol": 0,
       "explain": "יש 16 אחדות רצופות. מוסיפים `0` אחרי השישית ואחרי השתים-עשרה. ארבע האחרונות לא מגיעות לשש.",
       "promptHtml": "כמה סיביות stuffing מתווספות כששולחים את המילה <code class=\"tok\" dir=\"ltr\">FFFFH</code> (16 סיביות נתון)?",
       "explainHtml": "יש 16 אחדות רצופות. מוסיפים <code class=\"tok\" dir=\"ltr\">0</code> אחרי השישית ואחרי השתים-עשרה. ארבע האחרונות לא מגיעות לשש."
      },
      "recap": "אחרי כל שש אחדות רצופות מוסיפים 0 ומתחילים לספור מחדש.",
      "recapHtml": "אחרי כל שש אחדות רצופות מוסיפים 0 ומתחילים לספור מחדש."
     },
     {
      "id": "C06-Q3",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "הנתון לפי סדר השידור הוא `0111111101`. כתבו את הסדרה אחרי bit stuffing (לפני NRZI).",
       "accept": [
        "01111110101",
        "0111111 0 101",
        "0111 1110 101"
       ],
       "explain": "אחרי ה-`0` הראשון באות שש אחדות, ושם מוסיפים `0`: `0 111111 0 101`.",
       "promptHtml": "הנתון לפי סדר השידור הוא <code class=\"tok\" dir=\"ltr\">0111111101</code>. כתבו את הסדרה אחרי bit stuffing (לפני NRZI).",
       "explainHtml": "אחרי ה-<code class=\"tok\" dir=\"ltr\">0</code> הראשון באות שש אחדות, ושם מוסיפים <code class=\"tok\" dir=\"ltr\">0</code>: <code class=\"tok\" dir=\"ltr\">0 111111 0 101</code>."
      },
      "recap": "ה-0 נכנס מיד אחרי ה-1 השישי.",
      "recapHtml": "ה-0 נכנס מיד אחרי ה-1 השישי."
     },
     {
      "id": "C06-Q4",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "על הקו התקבל `00001001` (רמה קודמת `1`, אין stuffing). מהו הבית, בהקסדצימלי?",
       "accept": [
        "4EH",
        "4E",
        "0x4E",
        "H4E"
       ],
       "explain": "השוואה לרמה הקודמת נותנת את הנתון `01110010` (אותה רמה `1`, שינוי `0`). הנתון הגיע מה-LSB, ולכן הבית הוא `01001110` = `4EH`.",
       "promptHtml": "על הקו התקבל <code class=\"tok\" dir=\"ltr\">00001001</code> (רמה קודמת <code class=\"tok\" dir=\"ltr\">1</code>, אין stuffing). מהו הבית, בהקסדצימלי?",
       "explainHtml": "השוואה לרמה הקודמת נותנת את הנתון <code class=\"tok\" dir=\"ltr\">01110010</code> (אותה רמה <code class=\"tok\" dir=\"ltr\">1</code>, שינוי <code class=\"tok\" dir=\"ltr\">0</code>). הנתון הגיע מה-LSB, ולכן הבית הוא <code class=\"tok\" dir=\"ltr\">01001110</code> = <code class=\"tok\" dir=\"ltr\">4EH</code>."
      },
      "recap": "פענוח: אותה רמה 1, שינוי 0, ואז להפוך את הסדר.",
      "recapHtml": "פענוח: אותה רמה 1, שינוי 0, ואז להפוך את הסדר."
     },
     {
      "id": "C06-Q5",
      "question": "שולחים ב-USB את המילה `0FF8H`. מה עובר על הקו, ברמה קודמת `1`?",
      "options": [
       {
        "id": "a",
        "value": "`0100 0000 0000 1010`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">0100 0000 0000 1010</code>"
       },
       {
        "id": "b",
        "value": "`01011111110000101`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">01011111110000101</code>"
       },
       {
        "id": "c",
        "value": "`01000000011110101`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">01000000011110101</code>"
       },
       {
        "id": "d",
        "value": "`1111 0101 0100 0000`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">1111 0101 0100 0000</code>"
       }
      ],
      "correctId": "c",
      "explanation": "שולחים את `F8H` ואחריו `0FH`, כל בית מה-LSB:\n```\ndata     00011111 11110000\nstuffed  00011111 101110000\nline     01000000 011110101\n```\n`0100000000001010` שכחה את ה-stuffed bit. `01011111110000101` שלחה מה-MSB. `1111010101000000` שלחה קודם את הבית הגבוה.",
      "recap": "מילה ב-USB: הבית הנמוך קודם, stuffing, ואז NRZI.",
      "questionHtml": "שולחים ב-USB את המילה <code class=\"tok\" dir=\"ltr\">0FF8H</code>. מה עובר על הקו, ברמה קודמת <code class=\"tok\" dir=\"ltr\">1</code>?",
      "explanationHtml": "שולחים את <code class=\"tok\" dir=\"ltr\">F8H</code> ואחריו <code class=\"tok\" dir=\"ltr\">0FH</code>, כל בית מה-LSB:<pre class=\"code-block\" dir=\"ltr\"><code>data     00011111 11110000\nstuffed  00011111 101110000\nline     01000000 011110101</code></pre><code class=\"tok\" dir=\"ltr\">0100000000001010</code> שכחה את ה-stuffed bit. <code class=\"tok\" dir=\"ltr\">01011111110000101</code> שלחה מה-MSB. <code class=\"tok\" dir=\"ltr\">1111010101000000</code> שלחה קודם את הבית הגבוה.",
      "recapHtml": "מילה ב-USB: הבית הנמוך קודם, stuffing, ואז NRZI."
     },
     {
      "id": "C06-Q6",
      "step": {
       "type": "order",
       "prompt": "סדרו את שלבי **הפענוח** של קו USB שהתקבל.",
       "lines": [
        "משווים כל רמה לקודמת: אותה רמה `1`, שינוי `0`",
        "מוחקים את ה-`0` שבא אחרי שש אחדות רצופות",
        "מחלקים לקבוצות של 8 סיביות",
        "הופכים את הסדר בכל קבוצה וקוראים את הבית"
       ],
       "explain": "ה-stuffing נעשה על הנתון לפני NRZI, ולכן קודם מפענחים NRZI ואז מוחקים. רק אחרי המחיקה גבולות הבתים נכונים.",
       "promptHtml": "סדרו את שלבי <strong>הפענוח</strong> של קו USB שהתקבל.",
       "explainHtml": "ה-stuffing נעשה על הנתון לפני NRZI, ולכן קודם מפענחים NRZI ואז מוחקים. רק אחרי המחיקה גבולות הבתים נכונים.",
       "linesHtml": [
        "משווים כל רמה לקודמת: אותה רמה <code class=\"tok\" dir=\"ltr\">1</code>, שינוי <code class=\"tok\" dir=\"ltr\">0</code>",
        "מוחקים את ה-<code class=\"tok\" dir=\"ltr\">0</code> שבא אחרי שש אחדות רצופות",
        "מחלקים לקבוצות של 8 סיביות",
        "הופכים את הסדר בכל קבוצה וקוראים את הבית"
       ]
      },
      "recap": "פענוח: NRZI, מחיקת stuffing, בתים, היפוך.",
      "recapHtml": "פענוח: NRZI, מחיקת stuffing, בתים, היפוך."
     }
    ]
   },
   {
    "id": "C07",
    "order": 7,
    "icon": "📦",
    "title": "USB: חבילות, PID, CRC ו-Transaction",
    "goal": "אחרי השלב הזה אפשר לכתוב את שלוש החבילות של Transaction, עם ה-PID וסוג ה-CRC, ולבדוק אם PID תקין.",
    "source": "ai-verified",
    "boss": false,
    "lesson": {
     "html": "\n    <p>ב-USB ה-<b>Host</b> יוזם כל העברה. <b>Transaction</b> בנויה משלוש חבילות (packets):</p>\n    <table>\n      <tr><th>שלב</th><th>מי שולח</th><th>תוכן</th><th>CRC</th></tr>\n      <tr><td>Token</td><td>תמיד ה-Host</td><td>PID, ‏ADDR (7), ‏ENDP (4)</td><td>CRC5</td></tr>\n      <tr><td>Data</td><td>ב-OUT ה-Host, ב-IN ההתקן</td><td>PID, נתונים</td><td>CRC16</td></tr>\n      <tr><td>Handshake</td><td>הצד שקיבל את הנתון</td><td>PID בלבד</td><td>אין</td></tr>\n    </table>\n    <p>כל חבילה נפתחת ב-<b>SYNC</b> (סדרת סנכרון) ואחריו ה-PID, אחר כך השדות שבטבלה ואז ה-CRC (אם יש), ונסגרת ב-<b>EOP</b> (End Of Packet, סוף חבילה).</p>\n    <ul>\n      <li>ה-Host <b>כותב</b> להתקן: <code>OUT</code>, אחר כך <code>DATA0</code>, אחר כך <code>ACK</code> מההתקן.</li>\n      <li>ה-Host <b>קורא</b> מההתקן: <code>IN</code>, אחר כך <code>DATA0</code> מההתקן, אחר כך <code>ACK</code> מה-Host.</li>\n    </ul>\n    <h3>PID</h3>\n    <p>8 סיביות: 4 סיביות סוג ו-4 סיביות שהן <b>המשלים</b> שלהן. לפי טבלת הקורס: <code>OUT 1E</code>, ‏<code>IN 96</code>, ‏<code>SOF 5A</code>, ‏<code>SETUP D2</code>, ‏<code>DATA0 3C</code>, ‏<code>DATA1 B4</code>, ‏<code>ACK 2D</code>, ‏<code>NAK A5</code>, ‏<code>STALL E1</code>. בכל PID תקין שתי ספרות ה-hex מסתכמות ל-15.</p>\n    <p><b>על הקו</b> (לפי טבלת השידור בשקפים) יוצאות קודם 4 סיביות הסוג מה-LSB ואז המשלים מה-LSB. למשל <code>DATA0</code> (סוג <code>0011</code>) יוצא <code>1100 0011</code>, ו-<code>ACK</code> (סוג <code>0010</code>) יוצא <code>0100 1011</code>.</p>\n    <div class=\"lesson-trap\">⚠️ הערה: ב-hex של הטבלה ספרת הסוג משמאל, ולכן שליחת <code>3CH</code> כבית רגיל מה-LSB לא נותנת את <code>1100 0011</code>. ל-PID כותבים את הסדר שבטבלת השידור.</div>\n    <h3>איך USB מזהה שגיאות</h3>\n    <ul>\n      <li>בדיקת ה-PID מול המשלים שלו.</li>\n      <li><b>CRC5</b> <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><msup><mi>x</mi><mn>5</mn></msup><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">=x^5+x^2+1</annotation></semantics></math></span> ב-Token (וב-SOF), <b>CRC16</b> <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><msup><mi>x</mi><mn>16</mn></msup><mo>+</mo><msup><mi>x</mi><mn>15</mn></msup><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">=x^{16}+x^{15}+x^2+1</annotation></semantics></math></span> בנתונים.</li>\n      <li>אישור: <code>ACK</code> התקבל תקין, <code>NAK</code> ההתקן לא מוכן, <code>STALL</code> נדרשת התערבות.</li>\n    </ul>\n    <p><b>איך מחשבים CRC:</b> מוסיפים לנתון אפסים כמספר דרגת הפולינום, ומחלקים בחיבור XOR בלי נשא. השארית היא ה-CRC. כאן מתרגלים את העיקרון על פולינום קטן. (ב-USB עצמו החישוב מתחיל מאוגר מלא באחדות, ושולחים את המשלים של השארית.)</p>\n    <div class=\"lesson-ex\"><b>דוגמה.</b> נתון <code>1101</code>, מחלק <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mi>x</mi><mo>+</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">x^3+x+1</annotation></semantics></math></span> שהוא <code>1011</code>:\n    <pre>1101000\n1011\n0110000\n 1011\n0011100\n  1011\n0001010\n   1011\n0000001   remainder 001</pre></div>"
    },
    "questions": [
     {
      "id": "C07-Q1",
      "question": "ה-Host **קורא** נתון מההתקן והכל תקין. מהן שלוש החבילות, לפי הסדר?",
      "options": [
       {
        "id": "a",
        "value": "OUT מה-Host, אחר כך DATA0 מה-Host, אחר כך ACK מההתקן",
        "type": "text",
        "html": "OUT מה-Host, אחר כך DATA0 מה-Host, אחר כך ACK מההתקן"
       },
       {
        "id": "b",
        "value": "IN מה-Host, אחר כך DATA0 מההתקן, אחר כך ACK מה-Host",
        "type": "text",
        "html": "IN מה-Host, אחר כך DATA0 מההתקן, אחר כך ACK מה-Host"
       },
       {
        "id": "c",
        "value": "IN מה-Host, אחר כך DATA0 מההתקן, אחר כך ACK מההתקן",
        "type": "text",
        "html": "IN מה-Host, אחר כך DATA0 מההתקן, אחר כך ACK מההתקן"
       },
       {
        "id": "d",
        "value": "IN מההתקן, אחר כך DATA0 מההתקן, אחר כך ACK מה-Host",
        "type": "text",
        "html": "IN מההתקן, אחר כך DATA0 מההתקן, אחר כך ACK מה-Host"
       }
      ],
      "correctId": "b",
      "explanation": "ה-Token תמיד מה-Host, ובקריאה הוא `IN`. את הנתון שולח מי שמחזיק אותו, כאן ההתקן. את ה-ACK שולח מי שקיבל את הנתון, כאן ה-Host. רצף ה-`OUT` מתאים לכתיבה.",
      "recap": "IN, ‏DATA0 מההתקן, ‏ACK מה-Host.",
      "questionHtml": "ה-Host <strong>קורא</strong> נתון מההתקן והכל תקין. מהן שלוש החבילות, לפי הסדר?",
      "explanationHtml": "ה-Token תמיד מה-Host, ובקריאה הוא <code class=\"tok\" dir=\"ltr\">IN</code>. את הנתון שולח מי שמחזיק אותו, כאן ההתקן. את ה-ACK שולח מי שקיבל את הנתון, כאן ה-Host. רצף ה-<code class=\"tok\" dir=\"ltr\">OUT</code> מתאים לכתיבה.",
      "recapHtml": "IN, ‏DATA0 מההתקן, ‏ACK מה-Host."
     },
     {
      "id": "C07-Q2",
      "step": {
       "type": "order",
       "prompt": "סדרו את השדות של חבילת **Token**.",
       "lines": [
        "SYNC",
        "PID",
        "ADDR",
        "ENDP",
        "CRC5",
        "EOP"
       ],
       "explain": "כל חבילה מתחילה ב-SYNC ו-PID ומסתיימת ב-EOP. ב-Token יש באמצע כתובת התקן, מספר endpoint ו-CRC5.",
       "promptHtml": "סדרו את השדות של חבילת <strong>Token</strong>.",
       "explainHtml": "כל חבילה מתחילה ב-SYNC ו-PID ומסתיימת ב-EOP. ב-Token יש באמצע כתובת התקן, מספר endpoint ו-CRC5.",
       "linesHtml": [
        "SYNC",
        "PID",
        "ADDR",
        "ENDP",
        "CRC5",
        "EOP"
       ]
      },
      "recap": "Token: SYNC, PID, ADDR, ENDP, CRC5, EOP.",
      "recapHtml": "Token: SYNC, PID, ADDR, ENDP, CRC5, EOP."
     },
     {
      "id": "C07-Q3",
      "question": "איזה מהבתים הבאים **אינו** יכול להיות PID תקין?",
      "options": [
       {
        "id": "a",
        "value": "`2DH`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">2DH</code>"
       },
       {
        "id": "b",
        "value": "`96H`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">96H</code>"
       },
       {
        "id": "c",
        "value": "`3CH`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">3CH</code>"
       },
       {
        "id": "d",
        "value": "`48H`",
        "type": "text",
        "html": "<code class=\"tok\" dir=\"ltr\">48H</code>"
       }
      ],
      "correctId": "d",
      "explanation": "ב-PID תקין ספרה אחת היא המשלים של השנייה, ולכן הסכום 15. ב-`48H` הסכום $4+8=12$. ב-`2DH` הסכום $2+13$, ב-`96H` הסכום $9+6$ וב-`3CH` הסכום $3+12$, ושלושתם 15.",
      "recap": "PID תקין: סכום שתי ספרות ה-hex הוא 15.",
      "questionHtml": "איזה מהבתים הבאים <strong>אינו</strong> יכול להיות PID תקין?",
      "explanationHtml": "ב-PID תקין ספרה אחת היא המשלים של השנייה, ולכן הסכום 15. ב-<code class=\"tok\" dir=\"ltr\">48H</code> הסכום <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><mo>+</mo><mn>8</mn><mo>=</mo><mn>12</mn></mrow><annotation encoding=\"application/x-tex\">4+8=12</annotation></semantics></math></span>. ב-<code class=\"tok\" dir=\"ltr\">2DH</code> הסכום <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mo>+</mo><mn>13</mn></mrow><annotation encoding=\"application/x-tex\">2+13</annotation></semantics></math></span>, ב-<code class=\"tok\" dir=\"ltr\">96H</code> הסכום <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>9</mn><mo>+</mo><mn>6</mn></mrow><annotation encoding=\"application/x-tex\">9+6</annotation></semantics></math></span> וב-<code class=\"tok\" dir=\"ltr\">3CH</code> הסכום <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mo>+</mo><mn>12</mn></mrow><annotation encoding=\"application/x-tex\">3+12</annotation></semantics></math></span>, ושלושתם 15.",
      "recapHtml": "PID תקין: סכום שתי ספרות ה-hex הוא 15."
     },
     {
      "id": "C07-Q4",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "מהו ה-PID לפי טבלת הקורס (hex) של החבילה שבה ההתקן מאשר שקיבל את הנתון בשלמותו?",
       "accept": [
        "2DH",
        "2D",
        "0x2D",
        "H2D"
       ],
       "explain": "זו חבילת Handshake מסוג ACK, וה-PID שלה `2DH`.",
       "promptHtml": "מהו ה-PID לפי טבלת הקורס (hex) של החבילה שבה ההתקן מאשר שקיבל את הנתון בשלמותו?",
       "explainHtml": "זו חבילת Handshake מסוג ACK, וה-PID שלה <code class=\"tok\" dir=\"ltr\">2DH</code>."
      },
      "recap": "ACK = 2D.",
      "recapHtml": "ACK = 2D."
     },
     {
      "id": "C07-Q5",
      "step": {
       "type": "text",
       "normalize": "complexity",
       "prompt": "חשבו CRC לנתון `110101` עם המחלק `1011` (כלומר $x^3+x+1$). כתבו את 3 סיביות השארית.",
       "accept": [
        "111"
       ],
       "explain": "מוסיפים שלושה אפסים, `110101000`, ומחלקים ב-XOR:\n```\n110101000\n1011\n011001000\n 1011\n001111000\n  1011\n000100000\n   1011\n000001100\n     1011\n000000111\n```\nהשארית `111`.",
       "promptHtml": "חשבו CRC לנתון <code class=\"tok\" dir=\"ltr\">110101</code> עם המחלק <code class=\"tok\" dir=\"ltr\">1011</code> (כלומר <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mi>x</mi><mo>+</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">x^3+x+1</annotation></semantics></math></span>). כתבו את 3 סיביות השארית.",
       "explainHtml": "מוסיפים שלושה אפסים, <code class=\"tok\" dir=\"ltr\">110101000</code>, ומחלקים ב-XOR:<pre class=\"code-block\" dir=\"ltr\"><code>110101000\n1011\n011001000\n 1011\n001111000\n  1011\n000100000\n   1011\n000001100\n     1011\n000000111</code></pre>השארית <code class=\"tok\" dir=\"ltr\">111</code>."
      },
      "recap": "CRC = שארית חלוקת XOR של הנתון עם אפסים.",
      "recapHtml": "CRC = שארית חלוקת XOR של הנתון עם אפסים."
     },
     {
      "id": "C07-Q6",
      "question": "איזה זוג של סוג CRC וחבילה נכון?",
      "options": [
       {
        "id": "a",
        "value": "CRC5 בחבילת Data, ‏CRC16 בחבילת Token",
        "type": "text",
        "html": "CRC5 בחבילת Data, ‏CRC16 בחבילת Token"
       },
       {
        "id": "b",
        "value": "CRC16 בחבילת Data, ‏CRC5 בחבילת Token",
        "type": "text",
        "html": "CRC16 בחבילת Data, ‏CRC5 בחבילת Token"
       },
       {
        "id": "c",
        "value": "CRC16 בחבילת Data, ‏CRC5 בחבילת Handshake",
        "type": "text",
        "html": "CRC16 בחבילת Data, ‏CRC5 בחבילת Handshake"
       },
       {
        "id": "d",
        "value": "CRC15 בחבילת Data, בלי CRC ב-Token",
        "type": "text",
        "html": "CRC15 בחבילת Data, בלי CRC ב-Token"
       }
      ],
      "correctId": "b",
      "explanation": "ה-Token קצר (כתובת ו-endpoint) ומוגן ב-CRC5. הנתון יכול להיות ארוך ומוגן ב-CRC16. ב-Handshake יש PID בלבד, ואין CRC15 בקורס.",
      "recap": "Token: CRC5. ‏Data: CRC16. ‏Handshake: בלי.",
      "questionHtml": "איזה זוג של סוג CRC וחבילה נכון?",
      "explanationHtml": "ה-Token קצר (כתובת ו-endpoint) ומוגן ב-CRC5. הנתון יכול להיות ארוך ומוגן ב-CRC16. ב-Handshake יש PID בלבד, ואין CRC15 בקורס.",
      "recapHtml": "Token: CRC5. ‏Data: CRC16. ‏Handshake: בלי."
     }
    ]
   },
   {
    "id": "C08",
    "order": 8,
    "icon": "🏆",
    "title": "שלב אחרון: שאלות ממבחנים",
    "goal": "אחרי השלב הזה אפשר לענות על סעיף תקשורת מלא ממבחן: RS232, ‏I²C ו-USB.",
    "source": "ai-verified",
    "boss": true,
    "lesson": {
     "html": "\n    <p>לפני כל סעיף, שאלו ארבע שאלות:</p>\n    <ol>\n      <li><b>מה הנתון?</b> לתרגם ל-hex (מספר שלילי במשלים ל-2) ולחלק לבתים.</li>\n      <li><b>איזה בית קודם?</b> RS232 ו-USB: הנמוך. I²C: העליון.</li>\n      <li><b>איזו סיבית קודמת?</b> RS232 ו-USB: ה-LSB. I²C: ה-MSB.</li>\n      <li><b>מה עוטף את הנתון?</b> RS232: start, parity, stop. I²C: S, כתובת, אוגר, A, P. USB: stuffing, NRZI, ו-Token/Data/Handshake.</li>\n    </ol>\n    <div class=\"lesson-rule\">🔑 כתבו את הסדרה על דף לפני שפותחים את הפתרון.</div>\n    <div class=\"lesson-trap\">⚠️ כתובת I²C מעל 127 היא כתובת של 10 סיביות. <code>H88</code> הוא <span class=\"math-inline\"><math dir=\"ltr\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>136</mn></mrow><annotation encoding=\"application/x-tex\">136</annotation></semantics></math></span>.</div>"
    },
    "questions": [
     {
      "bankId": "15B-A-Q1b",
      "recap": "פענוח מסגרת: לחלק לשדות ולבדוק parity ו-stop.",
      "recapHtml": "פענוח מסגרת: לחלק לשדות ולבדוק parity ו-stop."
     },
     {
      "bankId": "20A-A-Q1b",
      "recap": "16 סיביות ב-RS232: שתי מסגרות, הנמוך קודם.",
      "recapHtml": "16 סיביות ב-RS232: שתי מסגרות, הנמוך קודם."
     },
     {
      "bankId": "26A-A-Q1b",
      "recap": "I²C: כתובת מעל 127, מספר אוגר, בתים מה-MSB.",
      "recapHtml": "I²C: כתובת מעל 127, מספר אוגר, בתים מה-MSB."
     },
     {
      "bankId": "20B-A-Q1b",
      "recap": "USB עם stuffing ו-I²C בכתובת 10 סיביות.",
      "recapHtml": "USB עם stuffing ו-I²C בכתובת 10 סיביות."
     },
     {
      "bankId": "26A-B-Q1b",
      "recap": "NRZI לארבעה בתים ו-PID/CRC בקריאה.",
      "recapHtml": "NRZI לארבעה בתים ו-PID/CRC בקריאה."
     }
    ]
   }
  ]
 }
};
