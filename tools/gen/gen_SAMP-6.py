# -*- coding: utf-8 -*-
"""Generator for tools/raw/SAMP-6.json. Run: PYTHONUTF8=1 py tools/gen/gen_SAMP-6.py"""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / "SAMP-6.json"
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
    exam = {"examCode": "SAMP-6", "examLabel": "בוחן 14.12.2014", "year": 2014, "examDate": "14.12.2014",
            "sourceFile": "SAMP-6 exam", "solutionFile": "SAMP-6 solution", "contexts": contexts, "questions": questions}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(exam, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"wrote {OUT.name}: {len(questions)} questions")

Q(1, None, "computation", "error_codes", "הנח שהתקבל קוד Hamming (CODEWORD): `10011111001`. מה היה הנתון שנשלח?",
  "הפתרון הרשמי עם תיקון: הפתרון המקורי פותר מילה אחרת (`11001110011`) ולא את המילה שבשאלה.\n"
  "העמדות שערכן 1: 1,4,5,6,7,8,11. ה-XOR שלהן (ה-syndrome) הוא 2, לכן השגיאה בעמדה 2 ($P_2$). המילה שנשלחה:\n```\n11011111001\n```\n"
  "עמדות הנתונים 3,5,6,7,9,10,11 הן $D_0..D_6$: `0,1,1,1,0,0,1`. כלומר הנתון (מ-$D_6$ ל-$D_0$) הוא `1001110` $=$ `4E` (7 סיביות).\n"
  "הערה: כמו בקורס, זוגיות זוגית ו-$D_0$ בעמדה 3.",
  [("חישוב ה-syndrome", 8), ("תיקון עמדה 2", 4), ("חילוץ 7 סיביות הנתונים", 8)],
  ["להחזיר את כל 11 הסיביות כנתון: 4 מהן הן parity.", "לערבב כיווני ספירה: את התיקון ואת חילוץ הנתונים עושים באותו כיוון."],
  [num("מה ערך ה-syndrome (בעשרוני)?", 2, "XOR של מספרי העמדות שבהן יש 1."),
   txt("מהי המילה המתוקנת (11 סיביות, עמדה 1 משמאל)?", ["11011111001"], "הופכים את הסיבית בעמדה 2."),
   txt("כתבו את הנתון מ-$D_6$ ל-$D_0$.", ["1001110"], "מעמדות 3,5,6,7,9,10,11.")],
  points=20, official=False)

Q(2, None, "computation", "cache",
  "למעבד בעל 32 קווי כתובת יש CACHE MEMORY בגודל 4 KBYTES. בכל BLOCK של ה-CACHE יש 16 בתים. שיטת המיפוי: 8 WAYs SET ASSOCIATIVE.\n"
  "- חשב את גודל ה-TAG.\n- ציין האם יש צורך ב-STATUS BIT בשם MODIFY (DIRTY).\nרמז: התייחס ל-DATA CACHE ול-CODE CACHE ולמוד עבודה WRITE BACK ו-WRITE THROUGH.",
  "$4096/16=256$ בלוקים, $256/8=32$ sets.\n```\n| tag 23 | set 5 | byte 4 |\n```\n**TAG** $=23$ סיביות.\n"
  "סיבית Dirty נדרשת רק ב-**data cache** שעובד ב-**write back**: שם הנתון משתנה רק ב-CACHE, וצריך לכתוב את הבלוק לזיכרון כשמפנים אותו. "
  "ב-write through כל כתיבה מגיעה מיד גם לזיכרון, וב-code cache אין כתיבות, ולכן אין צורך.",
  [("256 בלוקים ו-32 sets", 5), ("TAG 23", 5), ("Dirty ב-data cache עם write back", 6), ("לא ב-write through ולא ב-code cache", 4)],
  ["לענות \"כן\" או \"לא\" בלי להבחין בין סוג ה-cache לשיטת הכתיבה."],
  [num("כמה sets יש?", 32, "$256/8$."),
   num("כמה סיביות TAG?", 23, "$32-5-4$."),
   ch("מתי נדרשת סיבית Dirty?", "ב-data cache עם write back", ["ב-data cache עם write through", "ב-code cache", "בכל cache עם LRU"], "רק שם הזיכרון אינו מעודכן.")],
  points=20)

Q(3, None, "algorithm", "logic_circuits",
  "בעזרת רכיבים מסוג MUX ו-1 bit Full Adder, בנה המעגל הפשוט ביותר המבצע את הפעולות הבאות:\n"
  "```\nOutput       Microoperation\nY = A - 1    Decrement A\nY = A + 1    Increment A\nY = ASHR A   Shift arithmetic right A\nY = A        Transfer A\n```",
  "שני קווי בחירה S1 S0, FA ושני MUX 4 ל-1 לכל סיבית, $C_{in}=S_0$:\n"
  "```\nS1 S0   input1            input2   Cin   Y\n0  0    Ai                1        0     A - 1\n0  1    Ai                0        1     A + 1\n"
  "1  0    A(i+1), A3->A3    0        0     ASHR A\n1  1    Ai                1        1     A\n```\n"
  "בהזזה כניסה 1 לסיביות 3..0 היא `A3, A3, A2, A1`.\nדוגמה לסיבית 0: MUX1 מקבל `A0, A0, A1, A0`; MUX2 מקבל `1, 0, 0, 1`; יציאות שניהם ל-FA.",
  [("4 FA בשרשרת, $C_{in}=S_0$", 5), ("Decrement ו-Increment", 8), ("כניסות ההזזה", 8), ("Transfer", 4)],
  ["להוסיף שער NOT או מחבר נפרד לחיסור: $A-1$ הוא $A+1111$."],
  [ch("איך מבצעים `A - 1` בעזרת FA?", "מחברים `1111` עם $C_{in}=0$", ["מחברים `0001` עם $C_{in}=0$", "מחברים `1111` עם $C_{in}=1$", "מחברים `0000` עם $C_{in}=1$"], "`1111` הוא $-1$."),
   ch("מה מוזן ל-MUX2 (input2) כשהבחירות 00, 01, 10, 11 הן לפי סדר הפעולות בטבלה ו-$C_{in}=S_0$?", "`1, 0, 0, 1`", ["`0, 1, 1, 0`", "`1, 1, 0, 0`", "`0, 0, 1, 1`"], "מהטבלה."),
   num("אם $A=1001$ ובוחרים ASHR, מה Y כמספר ללא סימן?", 12, "`1100`.")],
  points=25)

c4 = ("במחשב הבסיסי (HARDWIRED) תוכן האוגר PC הוא `22F`, תוכן האוגר AC הוא `4000` ותוכן הזיכרון הוא:\n"
      "```\nכתובת  22A   22B   22C   22F   230   231   232   233   240   241\nתוכן   722B  7000  722F  922A  7008  4240  7200  7020  322C  F400\n```\n(כל הנתונים בקוד HEX)")
NOTE = ("הערה: לאחר `INC` שבכתובת 233 לא נתון תוכן לתאים 234 עד 23F. מניחים שהביצוע ממשיך ישירות להוראה שבכתובת 240 (כאילו התאים הללו אינם חלק מהתוכנית).")
TRACE = ("```\naddr  code  instruction   effect                     clocks\n22F   922A  ADD 22A I     AC = 4000 + 7000 = B000     6\n"
         "230   7008  SNA           AC < 0, skip next           4\n231   4240  BUN 240       (skipped)                   -\n"
         "232   7200  CMA           AC = 4FFF                   4\n233   7020  INC           AC = 5000                   4\n"
         "240   322C  STA 22C       M[22C] = 5000               5\n241   F400  OUT           OUTR = 00                   4\n```")
Q(4, "א", "code", "basic_prog", "תאר את ההוראות שהמחשב יבצע. הסבר מה מבצעת את התוכנית הנ\"ל.",
  TRACE + "\nהתוכנית מחברת את תוכן AC לנתון שבזיכרון (מיעון עקיף דרך 22A). אם הסכום שלילי היא מחשבת את המשלים ל-2 שלו (ערך מוחלט). כאן `B000` יצא שלילי בגלל overflow (שני המחוברים חיוביים), ולכן `5000` אינו הסכום האמיתי. "
  "את התוצאה היא כותבת לכתובת 22C ואת הבית הנמוך שולחת לפלט.\n" + NOTE,
  [("פענוח הכתובת העקיפה", 4), ("מהלך עם דילוג על `BUN`", 5), ("משלים ל-2", 3), ("שמירה ופלט", 3)],
  ["לקרוא את `922A` כ-ADD ישיר ולחבר את התוכן `722B`.", "לבצע את `BUN 240` למרות ש-`SNA` מדלגת עליו."],
  [txt("מהי הכתובת האפקטיבית (הקסה) של ההוראה `922A`?", ["22B"], "`M[22A]=722B`, ו-12 הסיביות הנמוכות הן `22B`."),
   ch("האם `BUN 240` מתבצעת?", "לא, `SNA` מדלגת עליה כי AC שלילי", ["כן, תמיד", "כן, כי AC חיובי", "לא, כי זו הוראת I/O"], "`B000` שלילי."),
   order("סדרו את ההוראות שמתבצעות בפועל.", ["ADD 22A I", "SNA", "CMA", "INC", "STA 22C", "OUT"], "לפי הטבלה.", code=True),
   ch("מה מחשבים `CMA` ואז `INC`?", "את המשלים ל-2 של AC", ["את המשלים ל-1 של AC", "את AC כפול 2", "את AC ועוד 2"], "היפוך ועוד 1.")],
  points=15, ctx="c4")

Q(4, "ב", "computation", "basic_prog", "תאר את תוכן האוגרים בסיום קטע תכנית הנ\"ל (ב-HEX, עבור AC גם בדצימלי).",
  "**AC = `5000H` = 20480**, **IR = `F400`**, **OUTR = `00`** (8 סיביות), **PC = `242`**, **AR = `400`**, **DR = `7000`**, E = 0.\n" + NOTE +
  "\nבתא `22C` נשמר `5000`.",
  [("AC בהקסה ובעשרוני", 4), ("PC ו-IR", 3), ("AR ו-DR", 3), ("OUTR", 2)],
  ["לשכוח ש-AR מקבל את `IR(0-11)` גם בהוראת I/O.", "לרשום ב-OUTR את הבית העליון: OUT שולחת את 8 הסיביות הנמוכות."],
  [txt("מה AC בסיום (הקסה)?", ["5000"], "המשלים ל-2 של `B000`."),
   num("מה AC בעשרוני?", 20480, "$5\\cdot 16^3$."),
   txt("מה PC בסיום?", ["242"], "`241` ועוד 1."),
   txt("מה DR בסיום?", ["7000"], "DR נטען לאחרונה ב-`ADD`.")],
  points=12, ctx="c4")

Q(4, "ג", "computation", "basic_control", "חשב את זמן הביצוע של התוכנית (מספר מחזורי שעון).",
  "`ADD` = 6, `STA` = 5, הוראות אוגר ו-I/O = 4. ההוראה `BUN` מדולגת ולכן לא נספרת.\n$$6+4+4+4+5+4=27$$\n" + NOTE,
  [("זמן כל הוראה", 4), ("אי ספירת `BUN`", 2), ("סכום 27", 2)],
  ["לספור 5 מחזורים על `BUN` שלא התבצעה."],
  [num("כמה מחזורים אורכת `ADD`?", 6, "T0 עד T5."),
   num("כמה מחזורים אורכת כל התוכנית?", 27, "$6+4+4+4+5+4$.")],
  points=8, ctx="c4")

write({"c4": {"kind": "text", "title": "שאלה 4: נתונים", "text": c4}})
