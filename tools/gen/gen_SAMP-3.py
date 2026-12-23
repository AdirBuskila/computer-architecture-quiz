# -*- coding: utf-8 -*-
"""Generator for tools/raw/SAMP-3.json. Run: PYTHONUTF8=1 py tools/gen/gen_SAMP-3.py"""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / "SAMP-3.json"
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
    exam = {"examCode": "SAMP-3", "examLabel": "בוחן 30.4.2017", "year": 2017, "examDate": "30.4.2017",
            "sourceFile": "SAMP-3 exam", "solutionFile": "SAMP-3 solution", "contexts": contexts, "questions": questions}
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
c2 = "במערכת עם מיקרו מעבד בעל 32 סיביות כתובת. נתון תוכן הזיכרון (DATA MEMORY) מכתובת `00004da0` עד `00004e9F`:\n" + MEM

Q(1, None, "algorithm", "logic_circuits",
  "בעזרת רכיבים מסוג MUX, NOT ו-1 bit Full Adder, בנה המעגל **הפשוט ביותר** המבצע את הפעולות הבאות:\n"
  "```\nOutput      Micro operation\nY = A - 1   Decrement A\nY = A + 1   Increment A\nY = A + B   Add\nY = A - B   Subtract\n"
  "Y = A       Transfer\nY = 0       Reset\nY = A       Transfer\nY = A       Transfer\n```\n"
  "- כניסות: A, B (4 סיביות: `A3...A0`, `B3...B0`).\n- אותות בקרה: S2, S1, S0.\n- התוצאה: Y (4 סיביות: `Y3...Y0`).\n"
  "רמז: עבור כל סיבית יש צורך ב-1 bit Full Adder ו-MUX יחיד עם 8 כניסות.\nהערה: יש 3 מצבים עם תוצאה זהה (`Y = A`).",
  "כניסת X של כל FA מחוברת ל-$A_i$, כניסת Y מגיעה מ-MUX 8 ל-1 שקווי הבחירה שלו הם S2 S1 S0, ו-$C_{in}$ של הסיבית הנמוכה הוא $S_0$. ה-carry עובר בשרשרת בין הסיביות.\n"
  "```\nS2 S1 S0   MUX input (FA Y)   FA                   Y\n0  0  0    1                  A + 1111             A - 1\n0  0  1    0                  A + 0000 + 1         A + 1\n"
  "0  1  0    Bi                 A + B                A + B\n0  1  1    NOT Bi             A + NOT B + 1        A - B\n1  0  0    0                  A + 0000             A\n"
  "1  0  1    NOT Ai             A + NOT A + 1        0\n1  1  0    0                  A + 0000             A\n1  1  1    1                  A + 1111 + 1         A\n```\n"
  "לכל סיבית: MUX אחד, FA אחד, ו-NOT ל-$B_i$ ול-$A_i$.",
  [("מבנה: FA לכל סיבית, X=A, MUX 8:1 ל-Y", 7), ("$C_{in}=S_0$ ושרשרת carry", 4), ("שמונה כניסות ה-MUX", 14)],
  ["לשכוח את ה-$C_{in}$: בחיסור במשלים ל-2 צריך להוסיף 1.", "להכניס `0` במצב `A-1`: צריך את הסיביות `1111`."],
  [ch("מה מחברים ל-$C_{in}$ של סיבית 0?", "את $S_0$", ["את $S_2$", "תמיד 0", "את $B_0$"], "בשורות עם $S_0=1$ התוצאה דורשת $+1$."),
   ch("איזו כניסה נותנת ה-MUX עבור `A - B`?", "`NOT Bi`", ["`Bi`", "`NOT Ai`", "`1`"], "$A-B=A+\\overline{B}+1$."),
   ch("איך מקבלים `Y = 0`?", "מזינים `NOT Ai` עם $C_{in}=1$", ["מזינים `0` עם $C_{in}=0$", "מזינים `1` עם $C_{in}=0$", "מזינים `Ai` עם $C_{in}=1$"], "$A+\\overline{A}+1=0$ (ה-carry היוצא נזרק)."),
   num("אם $A=0110$ ובוחרים `000`, מה הערך העשרוני של Y?", 5, "$6-1=5$.")],
  points=25)

Q(2, "א", "computation", "number_rep",
  "חשב את הערך הדצימלי של הנתונים הבאים:\n- הנתון מסוג SIGNED INTEGER WORD הנמצא בכתובת `4da4`.\n- הנתון מסוג FLOATING POINT SINGLE PRECISION הנמצא בכתובת `4e50`.",
  "Little Endian, ו-WORD הוא 16 סיביות.\n**המילה ב-`4da4`:** הבתים `00 20`, לכן `2000H`, חיובי:\n$$N=2\\cdot 16^3=8192$$\n"
  "**ה-Float ב-`4e50`:** הבתים `45 20 4c 49`, לכן `494C2045H`.\n```\n0 10010010 10011000010000001000101\n```\n"
  "Sign = 0, biased exponent `10010010` $=146$, $exp=146-127=19$.\n$$N=+2^{19}(1+2^{-1}+2^{-4}+2^{-5}+2^{-10}+2^{-17}+2^{-21}+2^{-23})=836100.3125$$",
  [("המילה והסימן", 4), ("ערך 8192", 4), ("בתים ומילה של ה-float", 4), ("מעריך 19", 4), ("מנטיסה וערך", 4)],
  ["לקרוא את המילה כ-`0020H` (Big Endian).", "לשכוח להחסיר את ה-bias 127."],
  [txt("מהי המילה (4 ספרות הקסה) בכתובת `4da4`?", ["2000"], "הבית בכתובת `4da5` הוא העליון."),
   num("מה ערכה העשרוני?", 8192, "$2\\cdot 16^3$."),
   num("מהו ה-biased exponent של ה-float?", 146, "`10010010`."),
   num("מה ערכו העשרוני של ה-float?", 836100.3125, "$(2^{23}+\\text{fraction})\\cdot 2^{-4}$.")],
  points=20, ctx="c2")

Q(2, "ב", "computation", "cache",
  "הנח שלמערכת יש DATA CACHE בגודל 512 בתים, עם בלוקים בגודל 16 בתים. חשב באיזה BLOCK ב-CACHE יהיו הנתונים מסעיף א':\n"
  "- כאשר ה-CACHE הוא מסוג FOUR WAYS SET ASSOCIATIVE MAPPED CACHE.\n- כאשר ה-CACHE הוא מסוג DIRECT MAPPED.\nהערה: הנח שבהתחלה כל הבלוקים ב-CACHE פנויים.",
  "512/16 = 32 בלוקים (0 עד 31).\n**4-way:** 8 sets, לכן TAG 25, set 3, byte 4.\n**Direct mapped:** TAG 23, block 5, byte 4.\n"
  "```\naddress  4-way: set / block   direct: block\n4da4     2 / 8                26\n4e50     5 / 20               5\n```",
  [("חלוקת הכתובת ב-4-way", 5), ("בלוקים 8 ו-20", 5), ("חלוקת הכתובת ב-direct", 5), ("בלוקים 26 ו-5", 5)],
  ["לרשום את מספר ה-set כמספר הבלוק: ב-4-way הבלוק הראשון ב-set הוא set כפול 4."],
  [num("ב-4-way, באיזה בלוק יהיה הנתון מ-`4da4`?", 8, "set 2, בלוק $2\\cdot 4$."),
   num("ב-4-way, באיזה בלוק יהיה הנתון מ-`4e50`?", 20, "set 5."),
   num("ב-direct mapped, באיזה בלוק יהיה `4da4`?", 26, "5 סיביות index: `11010`."),
   num("ב-direct mapped, כמה סיביות ב-TAG?", 23, "$32-5-4=23$.")],
  points=20, ctx="c2")

Q(2, "ג", "computation", "error_codes",
  "הנח שיש לשדר את הקוד הבינארי של ה-WORD מכתובת `4da4`. כתוב את סדרת הסיביות (CODE WORD) לשידור בקוד HAMMING.",
  "המילה `2000H` = `0010 0000 0000 0000` (ה-LSB מימין), כלומר רק סיבית הנתונים $D_{13}$ היא 1.\n"
  "ל-16 סיביות נתונים דרושות 5 סיביות parity ($2^5\\ge 16+5+1$), ובסך הכול 21. $D_0$ בעמדה 3, ולכן $D_{13}$ בעמדה 19 $=16+2+1$, "
  "ולכן $P_1=P_2=P_{16}=1$ ו-$P_4=P_8=0$ (זוגיות זוגית).\n"
  "מעמדה 1 עד 21:\n```\n110000000000000100100\n```",
  [("5 סיביות parity ו-21 בסך הכול", 5), ("שיבוץ סיביות הנתונים", 5), ("חישוב ה-parity", 7), ("מילת הקוד", 3)],
  ["לשבץ נתונים בעמדות 1, 2, 4, 8, 16: הן שמורות ל-parity."],
  [num("כמה סיביות parity דרושות?", 5, "4 לא מספיקות: $2^4<16+4+1$."),
   num("באיזו עמדה נמצאת הסיבית היחידה של הנתונים שערכה 1?", 19, "$D_{13}$ אחרי דילוג על העמדות 1,2,4,8,16."),
   txt("כתבו את מילת הקוד, מעמדה 1.", ["110000000000000100100"], "1 בעמדות 1, 2, 16 ו-19.")],
  points=20, ctx="c2")

Q(3, "א", "code", "memory_org", "הנח שלמעבד יש את האוגרים AX, BX (16 ביט כל אחד). בעזרת הוראות PUSH, POP בלבד כתוב קטע תוכנית להחלפת הערך בין האוגרים.",
  "```asm\nPUSH AX\nPUSH BX\nPOP  AX\nPOP  BX\n```\nהמחסנית היא LIFO: BX נדחף אחרון ונשלף ראשון לתוך AX.",
  [("דחיפת שני האוגרים", 3), ("שליפה בסדר המחליף", 5)],
  ["לשלוף קודם ל-BX: אז כל אוגר מקבל את ערכו המקורי."],
  [order("סדרו את ההוראות כך שקודם נדחף AX.", ["PUSH AX", "PUSH BX", "POP AX", "POP BX"], "LIFO.", code=True),
   bug("באיזו שורה הטעות?", ["PUSH AX", "PUSH BX", "POP BX", "POP BX"], 2, "השליפה הראשונה צריכה להיות ל-AX, כדי שיקבל את BX.", code=True)],
  points=8)

Q(3, "ב", "algorithm", "memory_org", "הסבר את הבדל בין ההוראות PUSH, POP וההוראות READ, WRITE.",
  "- PUSH / POP: אין צורך בכתובת בהוראה. הגישה היא לראש המחסנית לפי Stack Pointer, שמתעדכן אוטומטית (LIFO).\n"
  "- READ / WRITE: צריך לציין כתובת, ואפשר לגשת לכל מקום בזיכרון.",
  [("PUSH/POP ללא כתובת, דרך SP", 4), ("READ/WRITE עם כתובת", 3)],
  ["לומר ש-PUSH אינה כותבת לזיכרון: היא כותבת, רק שהכתובת מגיעה מ-SP."],
  [ch("מה נכון לגבי PUSH ו-POP?", "אין צורך לציין כתובת בהוראה", ["הן ניגשות רק לאוגרים", "הן אינן משנות את SP", "הן מאפשרות גישה אקראית"], "הכתובת נתונה ב-SP."),
   ch("איזו הוראה מקבלת כתובת מפורשת?", "WRITE", ["PUSH", "POP"], "WRITE כותבת לכתובת שנתונה.")],
  points=7)

write({"c2": {"kind": "text", "title": "שאלה 2: נתונים", "text": c2}})
