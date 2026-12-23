# -*- coding: utf-8 -*-
"""Generator for tools/raw/20A-C.json. Run: PYTHONUTF8=1 py tools/gen/gen_20A-C.py"""
CODE = "20A-C"
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / (CODE + ".json")


def opts(*vals):
    return [{"id": "abcdef"[i], "type": "text", "value": v} for i, v in enumerate(vals)]


def num(prompt, answer, explain, tol=0):
    return {"type": "numeric", "prompt": prompt, "answer": answer, "tol": tol, "explain": explain}


def txt(prompt, accept, explain):
    return {"type": "text", "prompt": prompt, "accept": accept, "normalize": "lower", "explain": explain}


def ch(prompt, options, explain, correct="a"):
    return {"type": "choice", "prompt": prompt, "options": opts(*options), "correctId": correct, "explain": explain}


def order(prompt, lines, explain, code=False):
    s = {"type": "order", "prompt": prompt, "lines": lines, "explain": explain}
    if code:
        s["code"] = True
    return s


def bug(prompt, lines, index, explain, code=True):
    s = {"type": "findbug", "prompt": prompt, "lines": lines, "bugIndex": index, "explain": explain}
    if code:
        s["code"] = True
    return s


def fill(prompt, lines, index, options, explain, code=True):
    s = {"type": "fillblank", "prompt": prompt, "lines": lines, "blankIndex": index,
         "options": opts(*options), "correctId": "a", "explain": explain}
    if code:
        s["code"] = True
    return s


def Q(n, part, kind, topic, points, question, solution, rubric, pitfalls, steps, official=False, conf="high", **kw):
    q = {"num": n, "kind": kind, "topic": topic, "points": points, "question": question, "solution": solution,
         "solutionSource": "official-pdf" if official else "solved", "official": official, "confidence": conf,
         "rubric": [{"text": t, "points": p} for t, p in rubric], "rubricSource": "ai-verified",
         "pitfalls": pitfalls, "steps": steps, "stepsSource": "ai-verified"}
    if part:
        q["part"] = part
    q.update(kw)
    return q


def emit(label, year, date, contexts, questions):
    exam = {"examCode": CODE, "examLabel": label, "year": year, "examDate": date,
            "sourceFile": CODE + " exam", "contexts": contexts, "questions": questions}
    if any(q["official"] or q["solution"].startswith("הפתרון הרשמי") for q in questions):
        exam["solutionFile"] = CODE + " solution"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(exam, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("wrote %s: %d questions" % (OUT.name, len(questions)))

ABS = r"""```asm
        ORG 100
        LDA ADR         / address of the first number
        STA PTR
        LDA M10
        STA CNT         / counter = -10
LOOP,   LDA PTR I       / AC = current number
        SNA             / skip if negative
        BUN NEXT        / non-negative: nothing to do
        CMA
        INC             / AC = -AC
        STA PTR I
NEXT,   ISZ PTR
        ISZ CNT         / skip when the counter reaches 0
        BUN LOOP
        HLT
ADR,    HEX 300
PTR,    HEX 0
M10,    DEC -10
CNT,    HEX 0
        END
```"""

contexts = {
    "c1": {"kind": "text", "title": "נתוני שאלה 1",
           "text": "במחשב עם זיכרון 4GB (BYTE addressable), החל מכתובת `22002020H` נמצאים הנתונים `x, y` שהוגדרו (ערך דצימלי):\n```c\nint   x = -202;    // word signed integer\nfloat y = -202.0;  // floating point single precision\n```\nייצוג המספרים: LITTLE ENDIAN."},
    "c4": {"kind": "text", "title": "נתוני שאלה 4",
           "text": "במחשב עם זיכרון 4GB (BYTE addressable) יש DATA CACHE בגודל כולל 1K bytes המחולק לשמונה BLOCK-ים.\n```c\nfloat res[120];     // every item is 32 bits\n...\nint k;\nfor (k=0; k < 120; k++)\n{\n  if (res[k] > 2200.0) printf (\"\\n OK \");\n  else printf (\"\\n NO\");\n}\n```\nלפני ביצוע הלולאה ה-CACHE ריק, וכתובת ההתחלה של המערך `res` היא `22002020H`."},
    "c5": {"kind": "code", "title": "קטע התוכנית של שאלה 5", "code": """#define N 120
void main ()
{
  int a [N], b [N], c [N], d [N], sumcd [N], difcd [N];
  int i, j, suma = 0, sumb = 0;
  ...
  for (i=0; i<N; i++)
  {
    suma += a[i];
    sumb += b[i];
    sumcd[i] = c[i] + d[i];
    difcd[i] = c[i] - d[i];
  }
  ...
  suma = suma/N;
  sumb = sumb/N;
  ...
  printf ("\\n suma = %d ", suma);
  printf ("\\n sumb = %d ", sumb);
}"""},
}

questions = [
    Q(1, "א", "computation", "number_rep", 10,
      "כתבו את תוכן הזיכרון (בקוד HEX או בבינארי) בהתאם לערכים של `x` ו-`y`. יש להוסיף כתובות לטבלה לפי הצורך.\n```\nAddress (hex)  22002020  22002021  ...\nData (hex)     ...       ...       ...\n```",
      "מניחים ש-`word` הוא 16 סיביות (כמו בשאר המבחנים בקורס) ו-`y` נשמר מיד אחרי `x`.\n"
      "**x:** $202 = 00CA_{16}$, ומשלים ל-2: `FF36`.\n"
      r"**y:** $202 = 11001010_2 = 1.100101_2 \cdot 2^7$. סימן 1, אקספוננט מוטה $134=10000110_2$, ולכן `y = C34A0000`." "\n"
      "```\nAddress  22002020 22002021 22002022 22002023 22002024 22002025\nData     36       FF       00       00       4A       C3\nvar      x        x        y        y        y        y\n```",
      [("x = FF36", 3), ("y = C34A0000", 4), ("LITTLE ENDIAN בכתובות עוקבות", 3)],
      ["לשמור את הבית העליון בכתובת הנמוכה.", "לשכוח את ה-1 המובלע במנטיסה."],
      [txt("כתבו את `x` כ-4 ספרות hex.", ["ff36", "ff36h", "0xff36"], "$10000_{16}-00CA_{16}=FF36_{16}$."),
       txt("כתבו את `y` כ-8 ספרות hex.", ["c34a0000", "c34a0000h", "0xc34a0000"], "סימן 1, אקספוננט 134, מנטיסה 100101."),
       ch("איזה בית נמצא בכתובת `22002024`?", ["`4A`", "`C3`", "`36`"], "בתי `y` לפי הסדר: `00 00 4A C3`.")],
      contextId="c1"),

    Q(1, "ב", "computation", "serial_comm", 10,
      "הניחו שיש לשדר את הנתון `x` באמצעות תקשורת טורית.\n- כתבו את סדרת הסיביות שיש לשלוח בתקשורת USB (פורמט NRZI). הסבירו מתי ולמה יש צורך בהוספת סיבית (STUFFED BIT).\n- כתבו את סדרת הסיביות שיש לשלוח בתקשורת I²C על ידי ה-MASTER ל-SLAVE בכתובת `H22`.",
      "**USB:** שולחים את `36` ואחריו `FF`, כל בית LSB ראשון; רמת התחלה 1.\n"
      "```\nDATA (LSB first)       01101100 11111111\nwith stuffed bit       01101100 11111101 1\nNRZI (start level 1)   00011101 11111100 0\n```\n"
      "**STUFFED BIT:** אחרי שש `1` רצופות מוסיפים `0`. ב-NRZI אחדות לא משנות את הקו, ובלי מעבר המקלט מאבד סנכרון.\n"
      "**I²C:** `22H` קטן מ-128, ולכן כתובת של 7 סיביות `0100010` וסיבית `W = 0`. MSB ראשון, הבית `FF` ואחריו `36` (אותו סדר בתים כמו בפתרונות הקורס):\n"
      "```\nS 01000100 A 11111111 A 00110110 A P\n```",
      [("DATA ב-LSB first", 2), ("STUFFED BIT והסבר", 3), ("NRZI", 2), ("רצף I2C", 3)],
      ["לשלוח MSB ראשון ב-USB.", "להשתמש בכתובת של 10 סיביות כשהכתובת נכנסת ב-7."],
      [txt("כתבו את סיביות הנתון ב-USB אחרי ה-STUFFED BIT (ללא רווחים).", ["01101100111111011", "01101100 11111101 1"], "0 נוסף אחרי שש אחדות."),
       txt("כתבו את אות ה-NRZI (רמת התחלה 1, ללא רווחים).", ["00011101111111000", "00011101 11111100 0"], "0 הופך, 1 משאיר."),
       txt("מהו הבית הראשון ב-I²C (כתובת וסיבית W)?", ["01000100"], "`0100010` ואחריה `0`.")],
      contextId="c1"),

    Q(2, "א", "code", "basic_prog", 12,
      "עבור המחשב הבסיסי מסוג HARDWIRED או עבור מחשב MIPS (לבחירתכם), כתבו קטע תוכנית להחלפת תוכן הזיכרון בערך המוחלט שלו. כל הכתובות לבחירתכם.",
      "בוחרים במחשב הבסיסי, ובבלוק של 10 מספרים החל מכתובת `300H`.\n" + ABS + "\nלכל מספר שלילי מחשבים משלים ל-2 (`CMA`, `INC`) וכותבים חזרה. (`8000H`, כלומר $-32768$, נשאר כפי שהוא, כי אין לו ערך מוחלט ב-16 סיביות.)",
      [("מצביע ומונה ואתחולם", 3), ("בדיקת סימן", 3), ("שלילה וכתיבה חזרה", 3), ("קידום המצביע וסגירת הלולאה", 3)],
      ["לשכוח `ISZ PTR` ולטפל 10 פעמים באותו תא.", "לבלבל בין `SPA` ל-`SNA`: `SNA` מדלגת כשהמספר שלילי."],
      [fill("השלימו את ההוראה החסרה.", ["LOOP, LDA PTR I", "___", "BUN NEXT", "CMA", "INC", "STA PTR I"], 1, ["SNA", "SPA", "SZA"],
            "מספר שלילי מדלג על `BUN NEXT` ומגיע לשלילה."),
       order("סדרו את שלבי השלילה של מספר שלילי.", ["LDA PTR I", "CMA", "INC", "STA PTR I"], "טעינה, משלים ל-1, הוספת 1, שמירה.", code=True),
       bug("איזו שורה שגויה?", ["CMA", "INC", "STA PTR", "ISZ PTR", "ISZ CNT", "BUN LOOP"], 2, "חסר `I`: התוצאה תדרוס את המצביע במקום את הנתון.")]),

    Q(2, "ב", "computation", "io_interrupts", 8,
      "הניחו שהמעבד מקבל פסיקה בזמן ביצוע התוכנית. הסבירו בקצרה את התהליך לטיפול בפסיקה.",
      "1. המעבד משלים את ההוראה הנוכחית.\n2. אם `IEN = 1` הוא נכנס למחזור פסיקה: שומר את ה-PC (במחשב הבסיסי ב-`M[0]`), קופץ לכתובת 1 ומאפס את `IEN`.\n3. שגרת הטיפול שומרת את האוגרים (`AC`, `E`), מזהה את מקור הפסיקה (`FGI`/`FGO`) ומטפלת בו.\n4. משחזרים את האוגרים, מפעילים `ION` וחוזרים (`BUN 0 I`).",
      [("סיום ההוראה ושמירת PC", 3), ("שגרת טיפול ושמירת אוגרים", 3), ("שחזור וחזרה", 2)],
      ["לשכוח לשמור ולשחזר את `AC` ו-`E`."],
      [order("סדרו את שלבי הטיפול.", ["השלמת ההוראה הנוכחית", "שמירת ה-PC ואיפוס `IEN`", "שמירת אוגרים וטיפול בהתקן", "שחזור אוגרים, `ION` וחזרה"], "מסיימים, שומרים, מטפלים, חוזרים."),
       num("באיזו כתובת נמצאת ההוראה הראשונה שמתבצעת אחרי מחזור הפסיקה?", 1, "`PC <- 1`.")]),

    Q(3, "א", "computation", "pipeline", 8,
      "תארו את שלבי ה-PIPELINE לביצוע הוראה במעבד MIPS.",
      "- **F** - שליפת ההוראה מהזיכרון וקידום PC.\n- **D** - פיענוח וקריאת האוגרים.\n- **E** - פעולת ALU או חישוב כתובת.\n- **M** - גישה לזיכרון הנתונים.\n- **W** - כתיבת התוצאה לאוגר.",
      [("חמשת השלבים בסדר הנכון", 5), ("תפקיד כל שלב", 3)],
      ["להחליף בין M ל-W."],
      [order("סדרו את השלבים.", ["F", "D", "E", "M", "W"], "שליפה, פיענוח, ביצוע, זיכרון, כתיבה."),
       ch("באיזה שלב מחשבים את כתובת הזיכרון של `lw`?", ["E", "M", "D"], "ה-ALU מחשב את הכתובת, והגישה עצמה ב-M.")]),

    Q(3, "ב", "computation", "pipeline", 12,
      r"חשבו את זמן הביצוע של תוכנית בעלת $n$ הוראות במעבד RISC עם PIPELINE (Perfectly balanced) הכולל $p$ שלבים, בהנחה שאין תלות בין הוראות וזמן הביצוע של כל הוראה בנפרד הוא $t$.",
      r"כל שלב נמשך $t/p$. ההוראה הראשונה מסתיימת אחרי $p$ מחזורים, ואחריה מסתיימת הוראה בכל מחזור:" "\n"
      r"$$T = (p + n - 1)\cdot \frac{t}{p}$$" "\n"
      r"עבור $n \gg p$ מתקבל $T \approx n t / p$, כלומר האצה של בערך $p$ לעומת $nt$ בלי pipeline.",
      [("זמן שלב t/p", 3), ("מספר מחזורים p+n-1", 6), ("הביטוי הסופי", 3)],
      [r"לכתוב $n\cdot p$ מחזורים.", r"לשכוח את $p-1$ המחזורים של מילוי ה-pipeline."],
      [ch("כמה זמן נמשך כל שלב?", ["$t/p$", "$t$", "$t \\cdot p$"], "השלבים מאוזנים."),
       num("כמה מחזורים נדרשים עבור 100 הוראות ו-5 שלבים?", 104, "$5+100-1=104$."),
       ch("מהו זמן הביצוע?", ["$(p+n-1)t/p$", "$(p+n)t$", "$n t / p - p$"], "מספר המחזורים כפול זמן מחזור.")]),

    Q(4, "א", "computation", "cache", 7,
      "חשבו את גודל ה-TAG.",
      "בלוק: $1024/8 = 128$ בתים, ולכן 7 סיביות היסט. השאלה לא מציינת את שיטת המיפוי. מניחים **fully associative** (טבלה של 8 בלוקים עם מונה LRU בלי חלוקה לקבוצות):\n"
      "**TAG** = $32-7 = 25$ סיביות.\n"
      "הערה: בהנחת 4-way set associative (כמו במבחנים אחרים בקורס) יש 2 קבוצות וה-TAG הוא 24 סיביות.",
      [("גודל בלוק 128", 2), ("ציון ההנחה על המיפוי", 2), ("TAG מתאים להנחה", 3)],
      ["לשכוח לציין הנחה על המיפוי.", "לחשב היסט לפי מספר האיברים (32) במקום לפי בתים (128)."],
      [num("מה גודל הבלוק בבתים?", 128, "$1024/8$."),
       num("כמה סיביות ב-TAG ב-fully associative?", 25, "$32-7$."),
       num("וכמה ב-4-way set associative?", 24, "סיבית אחת הולכת לאינדקס.")],
      contextId="c4", conf="med"),

    Q(4, "ב", "computation", "cache", 18,
      "חשבו את ה-HIT RATE ותארו את תוכן ה-CACHE (כולל ערך המונה של LRU) בסוף ביצוע הלולאה. מלאו את הטבלה:\n```\n# Block   0  1  2  3  4  5  6  7\nData\nLRU\n```",
      "המערך תופס 480 בתים, `22002020` עד `220021FF`. מניחים fully associative ו-`k` באוגר.\n"
      "```\nrange                 block  elements\n22002000-2200207F     0      24\n22002080-220020FF     1      32\n22002100-2200217F     2      32\n22002180-220021FF     3      32\n```\n"
      "4 החטאות ו-116 פגיעות:\n"
      r"$$HIT\ RATE = \frac{116}{120} = 96.67\%$$" "\n"
      "```\n# Block  0         1         2         3         4  5  6  7\nData     22002000  22002080  22002100  22002180  -  -  -  -\nLRU      3         2         1         0         -  -  -  -\n```\n"
      "הערה: ב-4-way set associative ה-HIT RATE זהה, והבלוקים נמצאים במקומות 0, 4, 1, 5 (קבוצה 0: `22002000`, `22002100`; קבוצה 1: `22002080`, `22002180`) עם LRU של 1, 1, 0, 0 בהתאמה.",
      [("חלוקת המערך לבלוקים", 6), ("HIT RATE = 116/120", 6), ("תוכן ה-CACHE ו-LRU", 6)],
      ["להניח שהמערך מתחיל בתחילת בלוק: בבלוק הראשון יש רק 24 איברים."],
      [num("כמה איברים של `res` נמצאים בבלוק הראשון?", 24, "$(128-32)/4=24$."),
       num("כמה החטאות יש?", 4, "ארבעה בלוקים."),
       num("מה ה-HIT RATE באחוזים (שתי ספרות אחרי הנקודה)?", 96.67, "$116/120$.", tol=0.01),
       ch("בהנחת fully associative, איזה בלוק קיבל LRU = 0 בסוף?", ["הבלוק של `22002180`", "הבלוק של `22002000`", "הבלוק של `22002100`"], "הוא האחרון שניגשו אליו.")],
      contextId="c4", conf="med"),

    Q(5, None, "computation", "parallel", 15,
      "זמן ביצוע הלולאה הוא 80% מזמן ביצוע התוכנית. תנו פתרון, בעזרת PARALLEL COMPUTING, כדי שזמן ביצוע התוכנית יהיה 40% מהזמן בלי שימוש ב-PARALLEL COMPUTING.\n- הסבירו האם השתמשתם ב-DOMAIN DECOMPOSITION או ב-FUNCTIONAL DECOMPOSITION.\n- חשבו את מספר המעבדים שעובדים במקביל. הסבירו האם החישוב הוא לפי החוק של Amdahl או לפי Gustafson.\n**הערה:** אין להתייחס לזמן הסנכרון בין המעבדים.",
      r"לפי **Amdahl** (גודל הבעיה קבוע): $0.2 + \frac{0.8}{N} = 0.4$, ולכן $N = 4$." "\n"
      "**Domain decomposition:** כל מעבד מקבל 30 אינדקסים. את `suma` ו-`sumb` צוברים בסכום חלקי לכל מעבד ומחברים בסוף.\n"
      "אפשר גם **functional decomposition**: ארבע הפעולות בלולאה בלתי תלויות, מעבד אחד לכל פעולה (בהנחה שזמניהן שווים).\n"
      "Gustafson לא מתאים כאן, כי הוא מניח שגודל הבעיה גדל עם מספר המעבדים.",
      [("סוג הפירוק והסבר", 5), ("נוסחת Amdahl", 5), ("N = 4", 5)],
      ["לחשב $0.8/N = 0.4$ ולשכוח את החלק הסדרתי.", "לעדכן את `suma` מכמה מעבדים בלי סכומים חלקיים."],
      [num("מה החלק הסדרתי של התוכנית (כשבר עשרוני)?", 0.2, "$1-0.8$.", tol=0.001),
       num("כמה מעבדים נדרשים?", 4, "$0.2+0.8/4=0.4$."),
       ch("איך מטפלים ב-`suma` בפירוק domain?", ["סכום חלקי לכל מעבד וחיבור בסוף", "כל המעבדים כותבים לאותו משתנה בלי תיאום", "מדלגים על `suma`"], "כך נמנעת התנגשות.")],
      contextId="c5"),
]

emit("2020 סמסטר א' מועד ג'", 2020, "1.6.2020", contexts, questions)
