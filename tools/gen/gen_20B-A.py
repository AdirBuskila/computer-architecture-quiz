# -*- coding: utf-8 -*-
"""Generator for tools/raw/20B-A.json. Run: PYTHONUTF8=1 py tools/gen/gen_20B-A.py"""
CODE = "20B-A"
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

FIX = "הפתרון הרשמי עם תיקון: "
PROG = r"""```asm
.data
Vec:  .space 100              # 25 integers
.text
      la   $a0, Vec
      li   $a1, 25
      move $t0, $zero         # i = 0
loop: sll  $t1, $t0, 2        # i*4
      add  $t2, $a0, $t1      # address of Vec[i]
      addi $t1, $t0, 1        # value i+1
      sw   $t1, 0($t2)
      addi $t0, $t0, 1        # i++
      slt  $t3, $t0, $a1
      bne  $t3, $zero, loop
```"""

contexts = {
    "c1": {"kind": "text", "title": "נתוני שאלה 1",
           "text": "בזיכרון של מחשב (BYTE addressable), החל מכתובת `10204030H`, נמצאים הנתונים `x, y` שהוגדרו (ערך דצימלי):\n```c\nint   x = -203;    // word signed integer (16 bits)\nfloat y = -203.0;  // floating point single precision (32 bits)\n```\nייצוג המספרים: LITTLE ENDIAN."},
    "c4": {"kind": "code", "title": "קטע התוכנית של שאלה 4", "code": """#define N 120
void main ()
{
  int a [N], b [N], sumab [N], prodab [N];
  float c [N], d [N], sumcd [N], prodcd [N];   // every item is 32 bits
  int i, j;
  ...
  for (i=0; i<N; i++)        // 1
  {
    sumab [i] = a[i] + b[i];
    prodab [i] = a[i] * b[i];
    sumcd [i] = c[i] + d[i];
    prodcd [i] = c[i] * d[i];
  }
  ...
  for (j=0; j < N; j++)      // 2
  {
    if (sumcd[j] > 1234.5) printf ("\\n GT ");
    else printf ("\\n LE ");
  }
}"""},
}

questions = [
    Q(1, "א", "computation", "number_rep", 10,
      "כתבו את תוכן הזיכרון (בקוד HEX או בבינארי) בהתאם לערכים של `x` ו-`y`. יש להוסיף כתובות לטבלה לפי הצורך.\n```\nAddress (hex)     10204030  10204031  ...\nData (hex/bin)    ...       ...       ...\n```",
      "**x:** $203 = 00CB_{16}$, ומשלים ל-2 ב-16 סיביות: `FF35`.\n"
      r"**y:** $203 = 11001011_2 = 1.1001011_2 \cdot 2^7$. סימן 1, אקספוננט מוטה $127+7=134=10000110_2$, ולכן `y = C34B0000`." "\n"
      "LITTLE ENDIAN, כש-`y` נשמר מיד אחרי `x`:\n"
      "```\nAddress   10204030 10204031 10204032 10204033 10204034 10204035\nData      35       FF       00       00       4B       C3\nvar       x        x        y        y        y        y\n```\n"
      "הערה: בטופס המודפס ובפתרון הרשמי כותרות הכתובות הן `10204030, 10204130, ...`, כלומר קפיצה של `100H`. זו טעות דפוס בטופס: בזיכרון שממוען לפי בתים הכתובות עוקבות, וכך הן כתובות כאן. הבתים וסדרם זהים לפתרון הרשמי.",
      [("ייצוג x: FF35", 3), ("ייצוג y: C34B0000", 4), ("סדר LITTLE ENDIAN בכתובות עוקבות", 3)],
      ["לכתוב את הבית העליון בכתובת הנמוכה.", "להמציא כתובות שקופצות ב-`100H` במקום ב-1."],
      [txt("כתבו את `x` כ-4 ספרות hex.", ["ff35", "ff35h", "0xff35"], "$10000_{16}-00CB_{16}=FF35_{16}$."),
       num("מהו האקספוננט המוטה של `y`?", 134, "$127+7=134$."),
       txt("כתבו את `y` כ-8 ספרות hex.", ["c34b0000", "c34b0000h", "0xc34b0000"], "סימן 1, אקספוננט 134, מנטיסה 1001011."),
       ch("איזה בית נמצא בכתובת `10204035`?", ["`C3`", "`4B`", "`00`"], "הבית העליון של `y` בכתובת הגבוהה.")],
      official=True, contextId="c1", conf="high"),

    Q(1, "ב", "computation", "serial_comm", 10,
      "הניחו שיש לשדר את הנתון `x`.\n- כתבו את סדרת הסיביות שיש לשלוח בתקשורת USB (בפורמט NRZI). הסבירו מתי ולמה יש צורך בהוספת סיבית (STUFFED BIT).\n- כתבו את סדרת הסיביות שיש לשלוח בתקשורת I²C על ידי ה-MASTER ל-SLAVE בכתובת `H88`.",
      "**USB:** שולחים את `35` ואחריו `FF`, כל בית LSB ראשון. רמת ההתחלה היא 1; 0 הופך את הרמה ו-1 משאיר אותה.\n"
      "```\nDATA (LSB first)       10101100 11111111\nwith stuffed bit       10101100 11111101 1\nNRZI (start level 1)   10011101 11111100 0\n```\n"
      "**STUFFED BIT:** אחרי שש סיביות `1` רצופות מוסיפים `0`, כי רצף אחדות לא יוצר מעבר בקו והמקלט מאבד סנכרון. המקלט מסיר את ה-`0` המוסף.\n"
      "**I²C:** `88H = 136 > 127`, ולכן משתמשים בכתובת של 10 סיביות, `00 1000 1000`. שולחים MSB ראשון, הבית `FF` ואחריו `35`:\n"
      "```\nS 11110000 A 10001000 A 11111111 A 00110101 A P\n```",
      [("DATA ב-LSB first", 2), ("סיבית מוספת במקום הנכון וההסבר", 3), ("NRZI", 2), ("רצף I2C עם כתובת 10 סיביות", 3)],
      ["להוסיף את ה-0 אחרי חמש אחדות (זה ב-CAN), במקום אחרי שש.", "להתייחס ל-`88H` ככתובת של 7 סיביות."],
      [txt("כתבו את סיביות הנתון ב-USB אחרי הוספת ה-STUFFED BIT (ללא רווחים).", ["10101100111111011", "10101100 11111101 1"], "ה-0 נוסף אחרי שש האחדות הראשונות של הבית `FF`."),
       txt("כתבו את אות ה-NRZI (רמת התחלה 1, ללא רווחים).", ["10011101111111000", "10011101 11111100 0"], "0 הופך, 1 משאיר."),
       txt("מהו הבית הראשון שנשלח ב-I²C אחרי START?", ["11110000"], "`11110`, אחריו `a9 a8 = 00` ו-`W = 0`."),
       ch("איזה בית נתון נשלח ראשון ב-I²C?", ["`FF`", "`35`"], "ה-MSB קודם, כמו בפתרון.")],
      official=True, contextId="c1"),

    Q(2, "א", "computation", "basic_control", 10,
      "עבור המחשב הבסיסי מסוג HARDWIRED: תכננו את המעגל להפעלת קווי הבקרה READ ו-WRITE של הזיכרון. כתבו את הנוסחאות או שרטטו את המעגל.",
      FIX + "ביטוי ה-READ הרשמי נכון, אבל ביטוי ה-WRITE הרשמי הוא העתק של ביטוי ה-READ ואינו מתאר כתיבה.\n"
      r"$$READ = R'T_1 + D_7'IT_3 + (D_0+D_1+D_2+D_6)T_4$$" "\n"
      r"$$WRITE = RT_1 + (D_3+D_5)T_4 + D_6T_6$$" "\n"
      "**READ:** שליפת הוראה (`IR <- M[AR]`), קריאת כתובת בעקיפין (`AR <- M[AR]`), וקריאת אופרנד ב-AND, ADD, LDA, ISZ (`DR <- M[AR]`).\n"
      "**WRITE:** שמירת כתובת החזרה במחזור הפסיקה (`M[AR] <- TR`), STA (`M[AR] <- AC`), BSA (`M[AR] <- PC`) ו-ISZ (`M[AR] <- DR`).\n"
      "המעגל: שערי AND לכל מכפלה ושער OR אחד לכל קו.",
      [("ביטוי READ", 4), ("ביטוי WRITE", 5), ("הסבר או שרטוט שערים", 1)],
      ["לשכוח את הכתיבה במחזור הפסיקה.", "לשייך את הכתיבה של ISZ ל-`T4` במקום ל-`T6`."],
      [ch("איזה ביטוי מפעיל את WRITE?", [r"$RT_1 + (D_3+D_5)T_4 + D_6T_6$", r"$R'T_1 + D_7'IT_3 + (D_0+D_1+D_2+D_6)T_4$", r"$RT_1 + (D_3+D_5+D_6)T_4$"], "STA ו-BSA כותבות ב-`T4`, ISZ ב-`T6`, והפסיקה ב-`RT1`."),
       ch("אילו הוראות קוראות אופרנד מהזיכרון ב-`T4`?", ["AND, ADD, LDA, ISZ", "STA, BSA, BUN", "AND, ADD, STA, BSA"], "אלה ההוראות שצריכות את ערך האופרנד."),
       ch("איזו מיקרו-פעולה היא כתיבה של ISZ?", ["`M[AR] <- DR` בזמן `T6`", "`DR <- M[AR]` בזמן `T4`", "`DR <- DR+1` בזמן `T5`"], "רק היא כותבת לזיכרון.")]),

    Q(2, "ב", "computation", "io_interrupts", 5,
      "עבור המחשב הבסיסי: הסבירו בקצרה את התהליך לטיפול בפסיקות.",
      "1. מסיימים את ההוראה הנוכחית.\n2. שומרים את ה-PC (כתובת ההוראה הבאה); במחשב הבסיסי ב-`M[0]`, וקופצים לכתובת 1.\n3. חוסמים קבלת פסיקה חדשה (`IEN <- 0`).\n4. מבצעים את השגרה המטפלת בפסיקה.\n5. מאפשרים פסיקות (`ION`) וחוזרים לתוכנית הראשית (`BUN 0 I`).",
      [("סיום ההוראה ושמירת PC", 2), ("חסימת פסיקות ושגרת טיפול", 2), ("חזרה לתוכנית", 1)],
      ["לחשוב שהפסיקה קוטעת הוראה באמצע."],
      [order("סדרו את שלבי הטיפול בפסיקה.", ["סיום ההוראה הנוכחית", "שמירת ה-PC", "ביצוע השגרה המטפלת", "חזרה לתוכנית הראשית"], "זה הסדר בפתרון."),
       num("באיזו כתובת במחשב הבסיסי נשמרת כתובת החזרה?", 0, "`M[0]`.")],
      official=True),

    Q(2, "ג", "computation", "parallel", 5,
      "ציינו מהו סוג המחשב הבסיסי לפי FLYNN TAXONOMY.",
      "**SISD** (Single Instruction, Single Data): זרם הוראות אחד וזרם נתונים אחד, ושום דבר לא מתבצע במקביל.",
      [("SISD", 3), ("נימוק", 2)],
      ["להתבלבל עם סיווג RISC/CISC, שאינו חלק מ-Flynn."],
      [ch("מהו הסוג?", ["SISD", "SIMD", "MISD", "MIMD"], "מעבד אחד, הוראה אחת על נתון אחד."),
       ch("מה פירוש SISD?", ["Single Instruction, Single Data", "Single Input, Single Device", "Simple Instruction Set Design"], "הסיווג של Flynn לפי זרמי הוראות ונתונים.")],
      official=True),

    Q(3, "א", "code", "mips_prog", 10,
      "עבור מחשב MIPS: כתבו קטע תוכנית המאפשרת עדכון של 25 נתונים מסוג INTEGER מווקטור `Vec` בזיכרון כדלקמן:\n```\nVec     Vec[0]  Vec[1]  Vec[2]  ...  Vec[24]\nתוכן    1       2       3       ...  25\n```",
      FIX + "בתוכנית הרשמית כתוב `addi $t1, $t1, 1` כש-`$t1 = 4i`, ולכן נשמרים הערכים 1, 5, 9, ... במקום 1, 2, 3, .... התיקון: `addi $t1, $t0, 1`.\n" + PROG,
      [("חישוב כתובת האיבר", 3), ("שמירת הערך i+1", 4), ("בקרת הלולאה ל-25 איברים", 3)],
      ["להוסיף 1 לאוגר שמחזיק את ההיסט `i*4`, ולשמור 1, 5, 9 וכן הלאה."],
      [fill("השלימו את ההוראה שמכינה את הערך לשמירה.", ["sll  $t1, $t0, 2", "add  $t2, $a0, $t1", "___", "sw   $t1, 0($t2)"], 2,
            ["addi $t1, $t0, 1", "addi $t1, $t1, 1", "addi $t1, $t0, 0"], "הערך הוא `i+1`."),
       bug("איזו שורה שגויה?", ["sll $t1, $t0, 2", "add $t2, $a0, $t1", "addi $t1, $t1, 1", "sw $t1, 0($t2)", "addi $t0, $t0, 1"], 2, "כאן `$t1 = 4i`, ולכן נשמר `4i+1`."),
       num("מה יישמר ב-`Vec[2]` אם משתמשים ב-`addi $t1, $t1, 1`?", 9, r"$4\cdot 2+1=9$.")]),

    Q(3, "ב", "computation", "pipeline", 10,
      "תארו את שלבי ה-PIPELINE לביצוע הוראה במעבד MIPS, והסבירו בעזרת התוכנית שלכם את הבעיות בעבודה עם PIPELINE.",
      "השלבים: Fetch (F), Decode וקריאת אוגרים (D), Execute (E), Memory (M), Write back (W).\n"
      "הבעיות:\n- **תלות בנתונים:** למשל `add` צריכה את `$t1` מ-`sll`, ו-`sw` צריכה את `$t1` מ-`addi`. בלי forwarding זה 2 מחזורי השהיה.\n- **הסתעפות:** ב-`bne` צריך לחזות מה ההוראה הבאה; חיזוי שגוי עולה במחזורים.\n- **החטאת CACHE:** גישה לזיכרון שמפספסת את ה-CACHE עוצרת את ה-PIPELINE.",
      [("חמשת השלבים", 4), ("תלות בנתונים עם דוגמה", 3), ("הסתעפות והחטאת cache", 3)],
      ["לתאר את הבעיות בלי להצביע על הוראות בתוכנית."],
      [order("סדרו את שלבי ה-PIPELINE.", ["F", "D", "E", "M", "W"], "שליפה, פיענוח, ביצוע, זיכרון, כתיבה."),
       num("בלי forwarding, כמה מחזורי השהיה יש בין `sll $t1` ל-`add` שאחריה?", 2, "E של `add` מחכה ל-W של `sll`."),
       ch("איזו בעיה יוצרת `bne`?", ["בעיית הסתעפות (חיזוי)", "תלות בזיכרון", "החטאת CACHE של נתונים"], "היא משנה את רצף השליפה.")],
      official=True),

    Q(4, "א", "computation", "parallel", 15,
      "נתון שזמן ביצוע הלולאה `for (i=0; i<N; i++) // 1` הוא 80% מזמן ביצוע התוכנית. תנו פתרון, בעזרת PARALLEL COMPUTING, כדי שזמן ביצוע התוכנית יהיה פחות משליש הזמן בלי שימוש ב-PARALLEL COMPUTING.\n- הסבירו האם ניתן להשתמש ב-DOMAIN DECOMPOSITION או ב-FUNCTIONAL DECOMPOSITION.\n- חשבו את מספר המעבדים שעובדים במקביל. הסבירו האם החישוב הוא לפי החוק של Amdahl או לפי Gustafson.\n**הערה:** אין להתייחס לזמן הסנכרון בין המעבדים.",
      FIX + "עם 6 מעבדים הזמן הוא בדיוק שליש, ונדרש **פחות** משליש. לכן צריך 7 מעבדים.\n"
      "אפשר **domain decomposition** (האיטרציות בלתי תלויות, ומחלקים את 120 האינדקסים בין המעבדים), ואפשר גם **functional decomposition** (ארבע הפעולות בגוף הלולאה בלתי תלויות), וגם שילוב שלהם.\n"
      "לפי **Amdahl** (גודל הבעיה קבוע), עם חלק סדרתי 0.2:\n"
      r"$$0.2+\frac{0.8}{N} < \frac13 \Rightarrow N > 6 \Rightarrow N = 7$$" "\n"
      r"עם $N=7$ הזמן הוא בערך $0.314$ מהזמן המקורי.",
      [("פירוק אפשרי והסבר אי-התלות", 5), ("נוסחת Amdahl ונימוק", 5), ("N = 7", 5)],
      ["לענות 6: אז הזמן שווה לשליש ולא קטן ממנו.", "להשתמש ב-Gustafson כשגודל הבעיה קבוע."],
      [ch("למה אפשר domain decomposition בלולאה 1?", ["האיטרציות בלתי תלויות זו בזו", "כל איטרציה משתמשת בתוצאת הקודמת", "יש בלולאה הדפסה"], "כל אינדקס מחושב לבדו."),
       num("כמה מעבדים נותנים בדיוק שליש מהזמן?", 6, r"$0.2+\frac{0.8}{6}=\frac13$."),
       num("מה מספר המעבדים המינימלי כדי שהזמן יהיה פחות משליש?", 7, "צריך יותר מ-6."),
       ch("לפי איזה חוק החישוב?", ["Amdahl", "Gustafson"], "התוכנית קבועה ומקצרים את זמנה.")],
      contextId="c4"),

    Q(4, "ב", "computation", "cache", 25,
      "הניחו שמעבד בעל זיכרון 4GB (BYTE addressable) עם DATA CACHE מסוג 4 ways set associative, בגודל כולל 1024 bytes המחולקים לשמונה BLOCK-ים, מבצע את לולאה 2:\n```c\nfor (j=0; j < N; j++) // 2\n{\n  if (sumcd[j] > 1234.5) printf (\"\\n GT \");\n  else printf (\"\\n LE \");\n}\n```\nחשבו את ה-HIT RATE ותארו את תוכן ה-CACHE (כולל ערך המונה של LRU) בסוף ביצוע הלולאה.\n- הניחו שלפני ביצוע הלולאה ה-CACHE ריק.\n- כתובת ההתחלה של המערך `sumcd` היא `10203040H`.\n- העתיקו ומלאו את הטבלה:\n```\n# Block   0  1  2  3  4  5  6  7\nData\nLRU\n```\n- הסבירו האם ב-CACHE יהיו עוד נתונים (חוץ מ-DATA ומונה LRU), ואם כן, אילו.",
      "בלוק: $1024/8=128$ בתים (32 מספרי float). $8/4=2$ קבוצות. כתובת: 24 סיביות TAG, סיבית קבוצה אחת, 7 סיביות היסט.\n"
      "`sumcd` תופס 480 בתים, `10203040` עד `1020321F`:\n"
      "```\nrange                 set  block  elements\n10203000-1020307F     0    0      16\n10203080-102030FF     1    4      32\n10203100-1020317F     0    1      32\n10203180-102031FF     1    5      32\n10203200-1020327F     0    2       8\n```\n"
      "בכל בלוק הגישה הראשונה היא החטאה: 5 החטאות, 115 פגיעות.\n"
      r"$$HIT\ RATE = \frac{115}{120} = 95.83\%$$" "\n"
      "```\nset       0                                   1\n# Block   0         1         2         3     4         5         6   7\nData      10203000  10203100  10203200  -     10203080  10203180  -   -\nLRU       2         1         0         -     1         0         -   -\n```\n"
      "(בטבלה מצוינת כתובת ההתחלה של כל בלוק.) בנוסף יש בכל בלוק **TAG** וסיבית **valid**, וסיבית **dirty** אם הכתיבה היא WRITE BACK.\n"
      "מניחים ש-`j` נמצא באוגר, כך שהגישות היחידות ל-DATA CACHE הן ל-`sumcd`.",
      [("חלוקת הכתובת: בלוק 128, שתי קבוצות, TAG 24", 6), ("HIT RATE = 115/120", 8), ("תוכן הבלוקים ו-LRU", 8), ("מידע נוסף: tag, valid, dirty", 3)],
      ["להניח שהמערך מתחיל בתחילת בלוק: בבלוק הראשון יש רק 16 איברים.", "לכתוב את ה-LRU הגבוה לבלוק החדש; 0 הוא האחרון שהיה בשימוש."],
      [num("כמה קבוצות (sets) יש?", 2, "$8/4=2$."),
       num("כמה איברים של `sumcd` נמצאים בבלוק הראשון?", 16, "`10203040` נמצאת באמצע בלוק של 128 בתים."),
       num("כמה החטאות יש בלולאה?", 5, "חמישה בלוקים שונים."),
       num("מה ה-HIT RATE באחוזים (שתי ספרות אחרי הנקודה)?", 95.83, "$115/120$.", tol=0.01),
       num("מה ערך ה-LRU של בלוק 0 בסוף?", 2, "הוא הוותיק ביותר מבין שלושת הבלוקים בקבוצה 0.")],
      official=True, contextId="c4"),
]

emit("2020 סמסטר ב' מועד א'", 2020, "17.6.2020", contexts, questions)
