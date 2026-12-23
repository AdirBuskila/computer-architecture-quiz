# -*- coding: utf-8 -*-
"""Generator for tools/raw/SAMP-2.json. Run: PYTHONUTF8=1 py tools/gen/gen_SAMP-2.py"""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / "SAMP-2.json"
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


def Q(n, part, kind, topic, question, solution, rub, pit, steps, points=None, official=False, ctx=None, conf="high"):
    q = {"num": n, "kind": kind, "topic": topic, "question": question, "solution": solution,
         "solutionSource": "official-pdf" if official else "solved", "official": official, "confidence": conf,
         "rubric": [{"text": t, "points": p} for t, p in rub], "rubricSource": "ai-verified",
         "pitfalls": pit, "steps": steps, "stepsSource": "ai-verified"}
    if part: q["part"] = part
    if points is not None: q["points"] = points
    if ctx: q["contextId"] = ctx
    questions.append(q)


def write(contexts):
    exam = {"examCode": "SAMP-2", "examLabel": "בוחן 24.12.2019", "year": 2019, "examDate": "24.12.2019",
            "sourceFile": "SAMP-2 exam", "solutionFile": "none", "contexts": contexts, "questions": questions}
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
c1 = "הנח שלמעבד יש את האוגרים AX, BX (16 סיביות כל אחד)."
c3 = ("במערכת עם מיקרו-מעבד בעל 32 סיביות כתובת, נתון תוכן הזיכרון (DATA MEMORY) מכתובת `00004da0` עד `00004e9F`:\n" + MEM +
      "\nהנח שלמערכת יש DATA CACHE בגודל 512 בתים, עם בלוקים בגודל 16 בתים. ה-CACHE הוא מסוג FOUR WAYS SET ASSOCIATIVE MAPPED CACHE. "
      "בהתחלה כל הבלוקים ב-CACHE פנויים.\nהתוכנית קוראת:\n- נתון X מסוג SIGNED INTEGER WORD הנמצא בכתובת `4da8`.\n"
      "- נתון Y מסוג FLOATING POINT SINGLE PRECISION הנמצא בכתובת `4e5E`.")

Q(1, "א", "code", "memory_org", "בעזרת הוראות PUSH, POP בלבד כתוב קטע תוכנית להחלפת הערך בין האוגרים.",
  "```asm\nPUSH AX\nPUSH BX\nPOP  AX\nPOP  BX\n```\nהמחסנית עובדת בשיטת LIFO: הערך שנדחף אחרון (BX) נשלף ראשון לתוך AX, ואז הערך המקורי של AX נשלף לתוך BX.",
  [("שתי הוראות PUSH", 3), ("POP בסדר שמחליף את הערכים", 5)],
  ["לשלוף קודם ל-BX ורק אחר כך ל-AX (`POP BX` ואז `POP AX`): כל אוגר מקבל בחזרה את ערכו."],
  [order("סדרו את ההוראות כך שקודם נדחף AX.", ["PUSH AX", "PUSH BX", "POP AX", "POP BX"], "LIFO: מה שנדחף אחרון נשלף ראשון.", code=True),
   fill("השלימו את ההוראה השלישית.", ["PUSH AX", "PUSH BX", "___", "POP BX"], 2, "POP AX", ["POP BX", "PUSH AX", "PUSH BX"], "BX המקורי נמצא בראש המחסנית וצריך להגיע ל-AX.")],
  points=8, ctx="c1")

Q(1, "ב", "algorithm", "memory_org", "הסבר את הבדל בין ההוראות PUSH, POP וההוראות READ, WRITE.",
  "- **PUSH / POP** ניגשות למחסנית: הכתובת אינה כתובה בהוראה, היא נתונה על ידי Stack Pointer (SP) שמתעדכן אוטומטית. הסדר הוא LIFO.\n"
  "- **READ / WRITE** ניגשות לכל כתובת בזיכרון: צריך לציין את הכתובת במפורש, והגישה אקראית (Random Access) בלי לשנות את SP.",
  [("PUSH/POP בלי כתובת מפורשת, דרך SP", 3), ("SP מתעדכן ו-LIFO", 1), ("READ/WRITE עם כתובת מפורשת", 2)],
  ["לומר ש-PUSH/POP עובדות על זיכרון אחר לגמרי: המחסנית היא אזור בזיכרון, ההבדל הוא בדרך המיעון."],
  [ch("איך נקבעת הכתובת ב-PUSH?", "לפי ה-Stack Pointer, שמתעדכן אוטומטית",
      ["לפי כתובת שכתובה בהוראה", "לפי ה-Program Counter", "לפי ערך AC"], "ההוראה לא כוללת כתובת זיכרון."),
   ch("מה נדרש בהוראת WRITE ולא נדרש ב-PUSH?", "כתובת יעד מפורשת", ["נתון לכתיבה", "שעון", "קו בקרה של כתיבה"], "בשתיהן יש נתון וכתיבה; רק ב-WRITE נותנים כתובת.")],
  points=6, ctx="c1")

Q(1, "ג", "algorithm", "memory_org", "הסבר בקצרה את הצורך ב-STACK MEMORY.",
  "המחסנית שומרת נתונים זמניים בסדר LIFO:\n- כתובות חזרה מקריאות לפונקציות (כולל קריאות מקוננות ורקורסיה).\n"
  "- שמירת PC ואוגרים בזמן טיפול בפסיקה.\n- העברת פרמטרים ומשתנים מקומיים.\n- שמירה זמנית של אוגרים.",
  [("כתובות חזרה וקינון", 3), ("פסיקות ושמירת אוגרים", 2), ("LIFO, פרמטרים או משתנים מקומיים", 1)],
  ["להציג את המחסנית כזיכרון מהיר כמו CACHE: תפקידה הוא ניהול סדר LIFO."],
  [ch("למה מחסנית מתאימה לקריאות מקוננות?", "הקריאה האחרונה היא הראשונה שחוזרת (LIFO)",
      ["היא מהירה יותר מאוגרים", "היא נשמרת ב-ROM", "היא מאפשרת גישה לפי תוכן"], "סדר החזרה הפוך לסדר הקריאה."),
   ch("מה נשמר במחסנית בעת טיפול בפסיקה?", "כתובת החזרה ואוגרים שצריך לשחזר", ["קוד שגרת הפסיקה", "טבלת ה-TAG של ה-CACHE", "התוכנית כולה"], "כדי להמשיך מאותה נקודה.")],
  points=6, ctx="c1")

PROG = """        ORG 100
        LDA NUM     / load the number
        CLE         / E = 0
        CIR         / E = bit 0, AC = logical shift right
        SZE         / skip if E = 0 (even)
        BUN SAVE    / odd: logical shift is the result
        LDA NUM     / even: arithmetic shift
        SPA         / skip CME if number is positive
        CME         / negative: E = 1
        CIR         / E (the sign) enters bit 15
SAVE,   STA NUM
        HLT
NUM,    DEC 10
        END"""
Q(2, None, "code", "basic_prog",
  "עבור המחשב הבסיסי (HARDWIRED) כתוב תוכנית לביצוע:\n- בדיקת נתון מזיכרון (כתובת לבחירתך): האם הוא זוגי או אי זוגי.\n"
  "- הזזה **אריתמטית** ימינה 1 bit של **הנתון** במקרה שהוא **זוגי**.\n- הזזה **לוגית** ימינה 1 bit של **הנתון** במקרה שהוא **אי זוגי**.\n"
  "התוצאה: בזיכרון במקום הנתון הנבדק.",
  "הנתון בתא `NUM`.\n```asm\n" + PROG + "\n```\n"
  "1. `CLE` ואז `CIR`: ה-LSB עובר ל-E, ול-AC נכנס 0 משמאל (הזזה לוגית).\n"
  "2. אם `E=1` (אי זוגי) קופצים ל-`SAVE` עם התוצאה הלוגית.\n"
  "3. אם `E=0` (זוגי) `SZE` מדלג על הקפיצה, טוענים שוב, ואם המספר שלילי `CME` הופך את E ל-1, כך ש-`CIR` משכפל את סיבית הסימן.",
  [("בדיקת זוגיות לפי ה-LSB", 8), ("הזזה לוגית לאי זוגי", 8), ("הזזה אריתמטית עם שימור הסימן לזוגי", 10), ("שמירה במקום הנתון ו-HLT", 4)],
  ["לבצע `CIR` בלי `CLE`: ערך E הקודם נכנס לסיבית 15.", "לשכוח שבהזזה אריתמטית צריך להכניס את סיבית הסימן, גם כשהמספר שלילי."],
  [ch("איך בודקים אם המספר זוגי?", "מסובבים ימינה דרך E ובודקים את E",
      ["בודקים את `AC(15)` עם `SPA`", "בודקים אם AC שווה 0 עם `SZA`", "מקדמים ב-1 ובודקים את E"], "הזוגיות נקבעת לפי ה-LSB, והוא עובר ל-E."),
   fill("השלימו את ההוראה שמדלגת כשהמספר זוגי.", ["LDA NUM", "CLE", "CIR", "___", "BUN SAVE"], 3, "SZE", ["SZA", "SPA", "SNA"], "`SZE` מדלג כאשר `E=0`."),
   bug("איזו שורה שגויה בענף הזוגי?", ["LDA NUM", "SNA", "CME", "CIR", "STA NUM"], 1,
       "צריך `SPA`: מדלגים על `CME` רק כשהמספר חיובי.", code=True),
   txt("איזה ערך (4 ספרות הקסה) יישמר עבור הנתון `FFFC` (מספר זוגי)?", ["FFFE"], "הזזה אריתמטית של $-4$ נותנת $-2$.")],
  points=30)

Q(3, "א", "computation", "number_rep", "חשב את הערך הדצימלי של הנתונים X, Y.",
  "ההנחה: Little Endian (כמו במעבדי Intel), ו-WORD הוא 16 סיביות.\n"
  "**X:** בכתובות `4da8`, `4da9` הבתים `6c 75`, לכן המילה `756C`. הסימן 0:\n$$X=30060$$\n"
  "**Y:** בכתובות `4e5E` עד `4e61` הבתים `53 4d 20 4d`, לכן המילה `4D204D53`.\n"
  "- Sign = 0.\n- Biased exponent $=154$, לכן $exp=27$.\n- Fraction: `01000000100110101010011`.\n\n"
  "$$Y=+2^{27}\\cdot 1.01000000100110101010011_2=168088880$$",
  [("הבתים והסדר של X", 3), ("ערך X", 3), ("הבתים והמילה של Y", 4), ("סימן ומעריך של Y", 3), ("ערך Y", 3)],
  ["לקרוא את Y רק מהשורה `4e50`: הוא ממשיך לשורה `4e60`.", "לקרוא את המילה בסדר Big Endian."],
  [txt("מהי המילה (4 ספרות הקסה) של X?", ["756C"], "`4da9` הוא הבית העליון."),
   num("מה ערכו העשרוני של X?", 30060, "`756C` חיובי."),
   txt("מהי המילה (8 ספרות הקסה) של Y?", ["4D204D53"], "הבית בכתובת `4e5E` הוא ה-LSB."),
   num("מה המעריך האמיתי של Y?", 27, "$154-127=27$."),
   num("מה ערכו של Y?", 168088880, "$(2^{23}+\\text{fraction})\\cdot 2^{4}$.")],
  points=16, ctx="c3")

Q(3, "ב", "computation", "cache", "חשב באיזה BLOCK ב-CACHE יהיו הנתונים מסעיף א'.",
  "512/16 = 32 בלוקים, 8 sets של 4. חלוקת הכתובת: TAG 25, set 3, byte 4. ה-CACHE ריק ולכן תופסים בכל set את הבלוק הראשון.\n"
  "```\ndata  addresses    set  block  tag\nX     4da8-4da9     2     8    9B\nY     4e5E-4e5F     5    20    9C\nY     4e60-4e61     6    24    9C\n```\n"
  "Y חוצה גבול בלוק, ולכן הוא נמצא בשני בלוקים: 20 ו-24.",
  [("מבנה הכתובת 25/3/4", 3), ("X בבלוק 8", 4), ("Y בבלוקים 20 ו-24", 5)],
  ["להכניס את כל Y לבלוק 20: שני הבתים האחרונים שלו שייכים לבלוק הבא."],
  [num("באיזה בלוק ב-CACHE יהיה X?", 8, "set 2, הבלוק הראשון שלו הוא $2\\cdot 4=8$."),
   num("באיזה בלוק יהיה הבית הראשון של Y?", 20, "set 5."),
   num("באיזה בלוק יהיה הבית האחרון של Y?", 24, "`4e61` שייך ל-set 6.")],
  points=12, ctx="c3")

Q(3, "ג", "computation", "cache", "כתוב את הנתונים שיש ב-BLOCK-ים מסעיף ב'. ציין איזה מידע יש ב-CACHE בנוסף לנתונים.",
  "```\nblock  8 (4da0): 4e 47 0d 0a 00 20 56 61 6c 75 65 20 3d 20 00 20\n"
  "block 20 (4e50): 45 20 4c 49 53 54 0d 0a 00 20 34 2e 20 47 53 4d\n"
  "block 24 (4e60): 20 4d 4f 44 45 4d 20 3a 20 44 45 4c 45 54 45 20\n```\n"
  "בנוסף לנתונים נשמרים לכל בלוק:\n- TAG בן 25 סיביות (`9B` לבלוק 8, `9C` לבלוקים 20 ו-24).\n- סיבית Valid = 1.\n"
  "- מונה LRU בן 2 סיביות (כאן 0, כל בלוק לבד ב-set שלו).\n- ב-Write Back גם סיבית Dirty (כאן 0, רק קראו).",
  [("תוכן שלושת הבלוקים", 7), ("TAG ו-Valid", 4), ("LRU ו-Dirty", 3)],
  ["לכתוב רק את הבתים של X ו-Y: נטען תמיד בלוק שלם."],
  [txt("מהו הבית הראשון (הקסה) בבלוק 24?", ["20"], "הבלוק מתחיל בכתובת `4e60`."),
   num("כמה סיביות צריך מונה ה-LRU לכל בלוק ב-4-way?", 2, "4 דרגות: 0 עד 3."),
   ch("איזה מידע נשמר לצד כל בלוק?", "TAG, Valid, LRU (ו-Dirty אם Write Back)",
      ["הכתובת המלאה של כל בית", "מספר ה-set ומספר הבלוק", "ה-PC שגרם לטעינה"], "ה-set נקבע לפי מקום הבלוק ואין צורך לשמור אותו.")],
  points=14, ctx="c3")

Q(3, "ד", "algorithm", "memory_org", "הסבר בקצרה את הבעיה של ALIGNMENT.",
  "הזיכרון מאורגן ביחידות (מילים, בלוקים) שגבולותיהן בכפולות של גודלן. נתון מיושר (aligned) מתחיל בכתובת שהיא כפולה של גודלו. "
  "כשנתון אינו מיושר הוא עלול לחצות גבול, ואז נדרשות שתי גישות לזיכרון (או שני בלוקים ב-CACHE) והרכבת החלקים, וזה איטי יותר. יש מעבדים שאוסרים גישה כזו ויוצרים חריגה.\n"
  "כאן: Y בן 4 בתים מתחיל בכתובת `4e5E` שאינה מתחלקת ב-4, וחוצה מבלוק `4e50` לבלוק `4e60`. לכן הוא תופס שני בלוקים.",
  [("הגדרת יישור לפי גודל הנתון", 3), ("המחיר: שתי גישות", 3), ("הדוגמה של Y", 2)],
  ["לטעון שנתון לא מיושר נקרא שגוי: הוא נקרא נכון, אבל בשתי גישות."],
  [num("מה השארית של `4e5E` בחלוקה ב-4?", 2, "לכן Y אינו מיושר."),
   ch("מה המחיר של נתון לא מיושר שחוצה גבול?", "שתי גישות לזיכרון והרכבת החלקים", ["הנתון נחתך ל-2 בתים", "ה-TAG גדל", "מונה ה-LRU מתאפס"], "כל חלק נמצא ביחידה אחרת.")],
  points=8, ctx="c3")

write({"c1": {"kind": "text", "title": "שאלה 1: נתונים", "text": c1},
       "c3": {"kind": "text", "title": "שאלה 3: נתונים", "text": c3}})
