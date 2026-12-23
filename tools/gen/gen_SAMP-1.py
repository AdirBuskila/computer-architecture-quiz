# -*- coding: utf-8 -*-
"""Generator for tools/raw/SAMP-1.json. Run: PYTHONUTF8=1 py tools/gen/gen_SAMP-1.py"""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / "SAMP-1.json"
IDS = "abcdefgh"
questions = []


def opts(vals):
    return [{"id": IDS[i], "type": "text", "value": v} for i, v in enumerate(vals)]


def ch(prompt, right, wrong, explain):
    return {"type": "choice", "prompt": prompt, "options": opts([right] + list(wrong)), "correctId": "a", "explain": explain}


def num(prompt, answer, explain, tol=0):
    return {"type": "numeric", "prompt": prompt, "answer": answer, "tol": tol, "explain": explain}


def txt(prompt, accept, explain):
    return {"type": "text", "prompt": prompt, "accept": accept, "normalize": "lower", "explain": explain}


def order(prompt, lines, explain, code=False):
    s = {"type": "order", "prompt": prompt, "lines": lines, "explain": explain}
    if code: s["code"] = True
    return s


def bug(prompt, lines, i, explain, code=False):
    s = {"type": "findbug", "prompt": prompt, "lines": lines, "bugIndex": i, "explain": explain}
    if code: s["code"] = True
    return s


def fill(prompt, lines, i, right, wrong, explain, code=True):
    s = {"type": "fillblank", "prompt": prompt, "lines": lines, "blankIndex": i,
         "options": opts([right] + list(wrong)), "correctId": "a", "explain": explain}
    if code: s["code"] = True
    return s


def Q(n, part, kind, topic, question, solution, rub, pit, steps, points=None, official=True, ctx=None, conf="high"):
    q = {"num": n, "kind": kind, "topic": topic, "question": question, "solution": solution,
         "solutionSource": "official-pdf" if official else "solved", "official": official, "confidence": conf,
         "rubric": [{"text": t, "points": p} for t, p in rub], "rubricSource": "ai-verified",
         "pitfalls": pit, "steps": steps, "stepsSource": "ai-verified"}
    if part: q["part"] = part
    if points is not None: q["points"] = points
    if ctx: q["contextId"] = ctx
    questions.append(q)


def write(contexts):
    exam = {"examCode": "SAMP-1", "examLabel": "בוחן 18.4.2021", "year": 2021, "examDate": "18.4.2021",
            "sourceFile": "SAMP-1 exam", "solutionFile": "SAMP-1 solution", "contexts": contexts, "questions": questions}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(exam, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"wrote {OUT.name}: {len(questions)} questions")

MEM = """```
4da0  4e 47 0d 0a 00 20 56 61 6c 75 65 20 3d 20 00 20
4db0  57 72 6f 6e 67 21 21 21 43 68 6f 6f 73 65 20 66
4dc0  72 6f 6d 20 74 68 65 20 4d 45 4e 55 0d 0a 00 20
4dd0  47 53 4d 20 4d 4f 44 45 4d 3a 0d 0a 00 20 31 2e
4de0  20 47 53 4d 20 4d 4f 44 45 4d 20 3a 20 41 44 44
4df0  20 54 45 4c 45 50 48 4f 4e 45 20 4e 55 4d 42 45
4e00  52 0d 0a 00 20 32 2e 20 47 53 4d 20 4d 4f 44 45
4e10  4d 20 3a 20 44 45 4c 45 54 45 20 54 45 4c 45 50
4e20  48 4f 4e 45 20 4e 55 4d 42 45 52 20 46 52 4f 4d
4e30  20 4c 49 53 54 0d 0a 00 20 33 2e 20 47 53 4d 20
4e40  4d 4f 44 45 4d 20 3a 20 47 45 54 20 50 48 4f 4e
4e50  45 20 4c 49 53 54 0d 0a 00 20 34 2e 20 47 53 4d
4e60  20 4d 4f 44 45 4d 20 3a 20 44 45 4c 45 54 45 20
4e70  41 4c 4c 20 4c 49 53 54 0d 0a 00 54 79 70 65 20
4e80  61 20 74 65 6c 65 70 68 6f 6e 65 20 6e 75 6d 62
4e90  65 72 20 26 20 70 72 65 73 73 20 3c 45 4e 54 45
```"""

c1 = ("הנח שלמחשב עם מעבד בעל 32 סיביות כתובת וזיכרון BYTE ADDRESSABLE יש DATA CACHE בגודל 512 BYTES הכולל 32 בלוקים. "
      "ה-CACHE הוא מסוג FOUR WAYS SET ASSOCIATIVE עם LRU REPLACEMENT.\n"
      "בזמן ביצוע התוכנית המעבד צריך לקרוא נתונים (בגודל 16 סיביות כל אחד) מסדרת הכתובות בזיכרון (משמאל לימין):\n"
      "```\n4e0C, 4e0A, 4e3C, 4e38, 4e04, 4e02, 4e08, 4e3A, 4e04, 4e00\n```\n"
      "(הערה: כל הכתובות 32 סיביות: 00004e0C, ...)\n"
      "נתון תוכן הזיכרון:\n" + MEM + "\nהערה: בהתחלת ריצת התוכנית ה-CACHE ריק.")

Q(1, "א", "computation", "cache", "חשב את גודל ה-TAG.",
  "גודל בלוק: $512/32=16$ בתים, לכן 4 סיביות למספר הבית בבלוק.\n"
  "מספר ה-sets: $32/4=8$, לכן 3 סיביות למספר ה-set.\n"
  "**TAG** $=32-3-4=25$ סיביות.\n```\n| tag 25 | set 3 | byte 4 |\n```",
  [("גודל בלוק ו-4 סיביות offset", 3), ("8 sets ו-3 סיביות index", 3), ("TAG של 25 סיביות", 4)],
  ["לחלק את הזיכרון ל-32 sets ולא ל-8: ב-4-way כל set מכיל 4 בלוקים."],
  [num("מה גודל בלוק בבתים?", 16, "$512/32=16$."),
   num("כמה sets יש?", 8, "$32/4=8$."),
   num("כמה סיביות ב-TAG?", 25, "$32-3-4=25$.")],
  points=10, ctx="c1")

Q(1, "ב", "computation", "cache", "תאר את תוכן ה-CACHE בסוף ביצוע התוכנית.",
  "כל הכתובות מתחלקות לשתי קבוצות: `4e0x` ו-`4e3x`.\n"
  "- `00004e0C`: סיביות ה-set הן 000, כלומר set 0. הבלוק הראשון של set 0 הוא בלוק 0.\n"
  "- `00004e3C`: סיביות ה-set הן 011, כלומר set 3. הבלוק הראשון של set 3 הוא בלוק 12.\n"
  "לשניהם אותו TAG: `0000...010011100` (ערכו `9C` בהקסה).\n"
  "```\nblock  set  valid  tag  LRU  data (16 bytes)\n"
  "  0     0     1    9C    0   52 0d 0a 00 20 32 2e 20 47 53 4d 20 4d 4f 44 45\n"
  " 12     3     1    9C    0   20 4c 49 53 54 0d 0a 00 20 33 2e 20 47 53 4d 20\n```\n"
  "שאר הבלוקים ריקים (valid=0). זהו DATA CACHE שרק נקרא, ולכן אם יש סיבית Dirty היא 0.",
  [("זיהוי set 0 ו-set 3", 3), ("מספרי הבלוקים 0 ו-12", 4), ("16 הבתים של כל בלוק", 8), ("TAG, Valid ו-LRU", 5)],
  ["לכתוב בבלוק רק את המילה שנקראה: בהחטאה נטען בלוק שלם של 16 בתים.", "לבלבל בין מספר ה-set למספר הבלוק."],
  [num("לאיזה set ממופה הכתובת `4e3C`?", 3, "סיביות 4-6 של הכתובת הן 011."),
   num("באיזה מספר בלוק ב-CACHE יישמר הבלוק של `4e3C`?", 12, "ב-set 3 הבלוקים הם 12 עד 15, והראשון פנוי."),
   txt("מהו הבית הראשון (בהקסה) בבלוק שנטען ל-set 3?", ["20"], "הבלוק מתחיל בכתובת `4e30`."),
   num("מה ערך מונה ה-LRU של הבלוק ב-set 0 בסוף?", 0, "הוא הבלוק היחיד ב-set שלו, ולכן האחרון שנעשה בו שימוש.")],
  points=20, ctx="c1")

Q(1, "ג", "computation", "cache", "חשב את ה-HIT RATE בסוף ביצוע התוכנית.",
  "```\n4e0C 4e0A 4e3C 4e38 4e04 4e02 4e08 4e3A 4e04 4e00\nmiss hit  miss hit  hit  hit  hit  hit  hit  hit\n```\n"
  "**HIT RATE** $=\\frac{8}{10}\\cdot 100\\%=80\\%$",
  [("זיהוי שתי ההחטאות", 4), ("8 פגיעות", 3), ("80 אחוז", 3)],
  ["לספור החטאה על כל כתובת חדשה: כתובות באותו בלוק כבר נמצאות ב-CACHE."],
  [num("כמה החטאות (miss) יש?", 2, "אחת לכל בלוק: `4e0C` ו-`4e3C`."),
   num("מה ה-HIT RATE באחוזים?", 80, "8 פגיעות מתוך 10 גישות.")],
  points=10, ctx="c1")

Q(2, None, "computation", "floating_point",
  "במערכת מחשב עם זיכרון BYTE ADDRESSABLE נתון תוכן הזיכרון (DATA MEMORY):\n"
  "```\nAddress (HEX)            Data (HEX)\n00002010 ... 0000201F    90,91,92,93,94,...9F\n00002020 ... 0000202F    80,81,82,83,84,...8F\n```\n"
  "חשב את הערך הדצימלי של הנתון מסוג FLOATING POINT SINGLE PRECISION הנמצא בכתובת `00002021H`.\n"
  "הערה: ייצוג המספרים: LITTLE ENDIAN.",
  "הנתון תופס 4 בתים, מכתובת 2021 (LSB) עד 2024 (MSB): `81 82 83 84`. ב-Little Endian המילה היא `84838281`.\n"
  "```\n1 00001001 00000111000001010000001\n```\n"
  "- Sign = 1 (שלילי).\n- Biased exponent: `00001001` $=9$, לכן $exp=9-127=-118$.\n"
  "- Mantissa: `1.00000111000001010000001`.\n\n"
  "$$N=-2^{-118}(1+2^{-6}+2^{-7}+2^{-8}+2^{-14}+2^{-16}+2^{-23})$$\nבקירוב $N\\approx -3.09\\times10^{-36}$.",
  [("בחירת 4 הבתים וסדר Little Endian", 4), ("סימן ומעריך $-118$", 5), ("המנטיסה", 4), ("הערך הסופי", 2)],
  ["לקרוא את הבתים בסדר `81828384`: ב-Little Endian הבית בכתובת הנמוכה הוא ה-LSB.", "לשכוח את ה-1 המובלע לפני הנקודה."],
  [txt("מהי המילה בת 32 הסיביות (8 ספרות הקסה)?", ["84838281"], "הבית בכתובת 2021 הוא ה-LSB."),
   num("מהו ה-biased exponent בעשרוני?", 9, "8 הסיביות שאחרי סיבית הסימן הן `00001001`."),
   num("מהו המעריך האמיתי?", -118, "$9-127=-118$."),
   ch("מהו סימן המספר?", "שלילי", ["חיובי"], "סיבית 31 היא 1.")],
  points=15)

Q(3, "א", "code", "basic_prog",
  "עבור מחשב הבסיסי HARDWIRED: בעזרת **ההוראות הקיימות** כתוב תוכנית המאפשרת להגדיל ב-1 את תוכן הזיכרון בכתובת 400.",
  "```asm\nLDA 400\nINC\nSTA 400\nHLT\n```\nטוענים את התא ל-AC, מקדמים ב-1 ושומרים חזרה באותה כתובת.\n"
  "הערה: אפשר גם להשתמש בהוראה `ISZ 400`, אבל היא מדלגת על ההוראה הבאה אם התוצאה 0, ולכן צריך להתחשב בכך.",
  [("טעינת התא ל-AC", 3), ("הגדלה ב-1", 3), ("שמירה חזרה לכתובת 400", 4)],
  ["לבצע `INC` בלי לטעון קודם את התא: `INC` פועל על AC ולא על הזיכרון.", "לשכוח את `STA`, ואז הזיכרון לא משתנה."],
  [order("סדרו את התוכנית.", ["LDA 400", "INC", "STA 400", "HLT"], "טעינה, הגדלה, שמירה ועצירה.", code=True),
   fill("השלימו את ההוראה החסרה.", ["LDA 400", "___", "STA 400"], 1, "INC", ["CMA", "CME", "CLA"], "רק `INC` מוסיף 1 ל-AC.")],
  points=10)

Q(3, "ב", "algorithm", "basic_control",
  "הנח ש**במקום** ההוראה הקיימת ISZ יש צורך **להגדיר הוראה חדשה** INCM המאפשרת להגדיל ב-1 את תוכן הזיכרון בכתובת לבחירה.\n"
  "- כתוב את רצף ה-control functions בכל מחזור שעון.\n- ציין אילו שינויים יהיו בחומרת המחשב.",
  "ההוראה החדשה היא הוראת Memory Reference, ואין קו D פנוי, לכן היא מקבלת את $D_6$ של ISZ.\n"
  "```\nT0:       AR <- PC\nT1:       IR <- M[AR], PC <- PC+1\nT2:       D0..D7 <- decode IR(12-14), AR <- IR(0-11), I <- IR(15)\n"
  "D7'IT3:   AR <- M[AR]\nD6T4:     DR <- M[AR]\nD6T5:     DR <- DR+1\nD6T6:     M[AR] <- DR, SC <- 0\n```\n"
  "**שינוי בחומרה:** מבטלים את הקידום (INR) של PC במקרה ש-`DR=0`, כלומר מסירים את האיבר $D_6T_6(DR=0)$ מהבקרה של PC. שאר המסלולים נשארים כמו ב-ISZ.",
  [("מחזורי fetch, decode ו-indirect", 4), ("$D_6T_4$ עד $D_6T_6$", 10), ("איפוס SC", 2), ("ביטול קידום PC", 4)],
  ["להשאיר את הדילוג של ISZ: אז ההוראה אינה רק מגדילה את התא.", "להגדיל ישירות ב-AC: זה הורס את תוכן AC."],
  [order("סדרו את מחזורי הביצוע של INCM.",
         [r"$D_6T_4$: `DR <- M[AR]`", r"$D_6T_5$: `DR <- DR+1`", r"$D_6T_6$: `M[AR] <- DR, SC <- 0`"],
         "קוראים, מגדילים ב-DR וכותבים חזרה."),
   ch("איזה שינוי בחומרה נדרש לעומת ISZ?", "מבטלים את קידום PC כאשר `DR=0`",
      ["מוסיפים מחבר נפרד לזיכרון", "מוסיפים קו $D_8$ למפענח", "מבטלים את ה-increment של DR"],
      "המסלולים של ISZ מספיקים; רק הדילוג מיותר."),
   num("באיזה קו $D$ משתמשת ההוראה החדשה (המספר)?", 6, "היא מחליפה את ISZ, שהיא $D_6$.")],
  points=20)

Q(4, None, "algorithm", "alu_arith",
  "הנח שהמחשב מבצע את הכפל של מספרים שלמים 32 סיביות, עם סימן, בעזרת BOOTH ALGORITHM.\n- ציין מה החומרה הנדרשת ב-ALU.",
  "- Arithmetic shift register בן $64+1$ סיביות (המכפלה P).\n- אוגר בן $64+1$ סיביות (הנכפל Md).\n"
  "- Full adder בן 65 סיביות (משלים ומחבר מקבילי: `a+b`, `a-b`).\n- מונה 5 סיביות (sequence counter ל-32 צעדים).\n"
  "- משווה 2 סיביות (פלט: `<`, `>`, `=`).\n\n"
  "הערה: זה המימוש שבשקפי הקורס: שם אוגרי הנכפל והמכפלה הם באורך $x+y+1$, כלומר $32+32+1=65$, כשהנכפל מיושר לחצי העליון. יש מימוש חסכוני יותר, שבו הנכפל והמחבר הם ברוחב 32 בלבד.",
  [("אוגר הזזה אריתמטית למכפלה ואוגר לנכפל", 5), ("מחבר ומשלים (חיבור וחיסור)", 5), ("מונה ל-32 צעדים", 3), ("השוואת זוג הסיביות", 2)],
  ["להשתמש בהזזה לוגית: ב-Booth ההזזה אריתמטית כדי לשמור את הסימן.", "לשכוח את הסיבית הנוספת $Q_{n+1}$."],
  [ch("אילו שתי סיביות נבדקות בכל צעד?", "$Q_n$ ו-$Q_{n+1}$ (הסיבית האחרונה שהוזזה)",
      ["שתי הסיביות העליונות של AC", "סיביות הסימן של שני האופרנדים", "שתי הסיביות העליונות של הנכפל"],
      "זוג הסיביות הנמוך של הכופל קובע אם לחבר, לחסר או לא לעשות דבר."),
   ch("מה עושים כאשר הזוג הוא `10`?", "מחסרים את הנכפל ואז מזיזים אריתמטית ימינה",
      ["מחברים את הנכפל ואז מזיזים", "רק מזיזים", "מזיזים שמאלה"], "`10` הוא תחילת רצף אחדות, ולכן מחסרים."),
   num("כמה צעדי הזזה מתבצעים?", 32, "צעד לכל סיבית של הכופל."),
   num("כמה סיביות צריך מונה הצעדים?", 5, "$2^5=32$.")],
  points=15)

write({"c1": {"kind": "text", "title": "שאלה 1: נתונים", "text": c1}})
