# -*- coding: utf-8 -*-
"""Generator for tools/raw/SAMP-5.json. Run: PYTHONUTF8=1 py tools/gen/gen_SAMP-5.py"""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / "SAMP-5.json"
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
    exam = {"examCode": "SAMP-5", "examLabel": "בוחן 13.4.2015", "year": 2015, "examDate": "13.4.2015",
            "sourceFile": "SAMP-5 exam", "solutionFile": "SAMP-5 solution", "contexts": contexts, "questions": questions}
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
   num("כמה סיביות נתונים יש?", 7, "11 פחות 4 סיביות parity."),
   txt("כתבו את הנתון מ-$D_6$ ל-$D_0$.", ["1001110"], "הופכים את סדר הקריאה של עמדות הנתונים.")],
  points=20, official=False)

Q(2, "א", "computation", "memory_org",
  "במערכת מיקרו-מחשב עם מעבד PENTIUM מחוברים שמונה רכיבי RAM, כל אחד 8 KBYTES, החל מכתובת `00000000H`.\n"
  "ציין איזה קווים BE (BANK ENABLE) יהיו פעילים כאשר המעבד מבצע הוראה שדורשת כתיבת DOUBLE WORD בכתובת `556H`, והסבר האם יש בעיית alignment.",
  "Double word הוא 4 בתים: `556, 557, 558, 559`. `556H` mod 8 = 6, לכן:\n- BE6, BE7 (הבתים `556`, `557`).\n- BE0, BE1 (הבתים `558`, `559`, במילת 64 הסיביות הבאה).\n"
  "**יש בעיית alignment:** הנתון חוצה גבול של 8 בתים, ולכן נדרשות שתי גישות לזיכרון.",
  [("4 הבתים", 2), ("BE6, BE7", 4), ("BE0, BE1", 4), ("בעיית יישור", 2)],
  ["להניח ש-double word הוא 8 בתים: ב-x86 הוא 4 בתים."],
  [num("מה השארית של `556H` בחלוקה ב-8?", 6, "3 הסיביות הנמוכות `110`."),
   ch("אילו קווי BE פעילים?", "BE6, BE7 ואז BE0, BE1", ["BE0 עד BE3", "BE4 עד BE7", "BE6 ו-BE7 בלבד"], "הנתון מתחיל בעמדה 6 וגולש."),
   num("כמה מחזורי bus נדרשים?", 2, "שתי מילים של 64 סיביות.")],
  points=12)

Q(2, "ב", "computation", "cache",
  "הנח שלמעבד (בעל 32 קווי כתובת) יש CODE CACHE MEMORY בגודל 1 KB ובכל BLOCK של ה-CACHE יש 16 BYTES. שיטת המיפוי היא: 8 WAYs SET ASSOCIATIVE.\n"
  "- חשב את גודל ה-TAG.\n- ציין האם יש צורך ב-STATUS BIT בשם MODIFY (DIRTY).",
  "$1024/16=64$ בלוקים, $64/8=8$ sets.\n```\n| tag 25 | set 3 | byte 4 |\n```\n**TAG** $=25$ סיביות.\nאין צורך ב-Dirty: ב-code cache המעבד רק קורא ואינו משנה את התוכן.",
  [("64 בלוקים", 3), ("8 sets", 3), ("TAG 25", 4), ("אין Dirty עם נימוק", 3)],
  ["לחלק את הזיכרון ל-64 sets ולשכוח את 8 הדרכים."],
  [num("כמה בלוקים יש ב-CACHE?", 64, "$1024/16$."),
   num("כמה sets?", 8, "$64/8$."),
   num("כמה סיביות TAG?", 25, "$32-3-4$."),
   ch("האם צריך Dirty?", "לא, זה cache של קוד בלבד", ["כן, תמיד", "כן, בגלל 8-way", "כן, בגלל LRU"], "אין כתיבות ל-code cache.")],
  points=13)

Q(3, "א", "algorithm", "logic_circuits",
  "בעזרת רכיבי 1 bit Full Adder, MUX ו-NOT בנה המעגל המבצע את הפעולות הבאות:\n"
  "```\nS1  S0   Output       Micro operation\n0   0    R = A + B    ADD   A + B\n0   1    R = A - B    SUB   A - B\n1   0    SAR B        SHIFT arithmetic right B\n1   1    R = B        Transfer B\n```\n"
  "- כניסות: A (4 סיביות: `A3...A0`), B (4 סיביות: `B3...B0`).\n- אותות בקרה: S1, S0.\n- התוצאה: R (4 סיביות: `R3...R0`), Cout.",
  "לכל סיבית FA אחד עם שתי כניסות דרך MUX 4 ל-1 (קווי בחירה S1 S0), ו-$C_{in}=S_0$ לסיבית הנמוכה:\n"
  "```\nS1 S0   input1   input2          Cin   R\n0  0    Ai       Bi              0     A + B\n0  1    Ai       NOT Bi          1     A - B\n"
  "1  0    0        B(i+1), B3->B3  0     ASHR B\n1  1    1        Bi              1     B\n```\n"
  "בהזזה, כניסה 2 לסיביות 3..0 היא `B3, B3, B2, B1` (סיבית הסימן משוכפלת). בהעברה, `1111 + B + 1 = B` (mod 16).",
  [("4 FA בשרשרת ו-$C_{in}=S_0$", 4), ("מצבי חיבור וחיסור", 6), ("כניסות ההזזה האריתמטית", 5), ("העברת B", 3)],
  ["בהזזה אריתמטית להכניס 0 משמאל: צריך לשכפל את $B_3$.", "לשכוח את $C_{in}=1$ בחיסור."],
  [ch("מה מוזן לכניסה השנייה של ה-FA בחיסור?", "`NOT Bi`", ["`Bi`", "`NOT Ai`", "`0`"], "$A-B=A+\\overline{B}+1$."),
   ch("בהזזה אריתמטית, מה מוזן לכניסה של סיבית 3?", "$B_3$", ["$B_2$", "0", "$B_0$"], "סיבית הסימן נשמרת."),
   num("אם $B=1010$ ובוחרים הזזה, מה R כמספר ללא סימן?", 13, "`1101`."),
   ch("בהעברת B עם input1=`1111`, למה צריך $C_{in}=1$?", "כי $1111+1$ הוא 0 ב-4 סיביות, ונשאר B", ["כדי להפוך את B", "כדי לאפס את Cout", "כדי לקדם את B ב-1"], "$B+1111+1=B+16$.")],
  points=18)

Q(3, "ב", "algorithm", "logic_circuits", "מה הפעולה הכי מהירה מהטבלה הנ\"ל במעגל שלך? נמק.",
  "**ההזזה (SHIFT).** כניסה 1 היא 0 ו-$C_{in}=0$, ולכן לא נוצרת ולא מתקדמת עֲבָרָה (carry) בין ה-FA: כל סיבית תוצאה מוכנה אחרי MUX ו-FA אחד. בחיבור ובחיסור צריך לחכות ל-carry שעובר בכל השרשרת.",
  [("זיהוי SHIFT", 3), ("נימוק: אין התפשטות carry", 4)],
  ["לענות Transfer כי היא \"רק העתקה\": במעגל הזה היא עוברת דרך שרשרת carry עם $C_{in}=1$."],
  [ch("איזו פעולה הכי מהירה?", "ההזזה", ["החיבור", "החיסור"], "אין התפשטות carry."),
   ch("מה גורם לעיכוב בחיבור?", "ה-carry צריך להתפשט מסיבית לסיבית", ["ה-MUX איטי יותר בחיבור", "B עובר דרך NOT", "יש יותר דלגלגים"], "ripple carry.")],
  points=7)

c4 = ("במחשב הבסיסי (HARDWIRED) תוכן האוגר PC הוא `200H` ותוכן הזיכרון הוא:\n"
      "```\nAdd    200   201   202   203   204   205   206   207   208\nData   2345  1347  B343  7800  7040  1346  1348  B344  7001\n\n"
      "Add    343   344   345   346   347   348   349   34A   (HEX)\nData   8349  734A  6349  5348  4347  3346  2345  1344  (HEX)\n```")
TRACE = ("```\naddr  code  instruction       effect\n200   2345  LDA 345           AC = 6349\n201   1347  ADD 347           AC = A690, E = 0\n"
         "202   B343  STA 343 I         M[349] = A690\n203   7800  CLA               AC = 0000\n204   7040  CIL               AC = E (carry)\n"
         "205   1346  ADD 346           AC = 5348\n206   1348  ADD 348           AC = 868E\n207   B344  STA 344 I         M[34A] = 868E\n208   7001  HLT\n```")
Q(4, "א", "code", "basic_prog", "תאר את ההוראות שהמחשב יבצע. הסבר מה מבצעת את התוכנית הנ\"ל.",
  "הפתרון הרשמי עם תיקון: בפתרון המקורי המילה העליונה של הסכום היא `8689`, אבל לפי הנתונים $5348+3346=868E$.\n" + TRACE +
  "\nהתוכנית מחברת שני מספרים בני 32 סיביות: הראשון `5348 6349` (כתובות 345 נמוכה, 346 עליונה), השני `3346 4347` (347, 348). "
  "`CLA` ו-`CIL` מביאים את ה-carry של החצי הנמוך ל-AC לפני חיבור החצאים העליונים. התוצאה `868E A690` נשמרת דרך מצביעים בכתובת 349 (נמוכה) ו-34A (עליונה).",
  [("פענוח ההוראות כולל indirect", 5), ("תפקיד `CLA` ו-`CIL` (carry)", 3), ("הסבר: חיבור 32 סיביות", 3), ("מיקום התוצאה", 1)],
  ["לשכוח ש-`B343` הוא STA עקיף: הכתובת היא תוכן התא 343.", "לאפס את E עם `CLA`: `CLA` מאפסת רק את AC."],
  [ch("מהי ההוראה `B343`?", "STA עקיף דרך כתובת 343", ["LDA עקיף דרך 343", "STA ישיר ל-343", "BSA עקיף דרך 343"], "I=1 וקוד 3 הוא STA."),
   num("לאיזו כתובת (בהקסה, כתבו כספרות) נשמר החצי הנמוך?", 349, "`M[343]=8349`, ו-12 הסיביות הנמוכות הן `349`."),
   ch("למה מבצעים `CLA` ואז `CIL`?", "כדי להכניס את ה-carry (E) ל-AC", ["כדי להפוך את הסימן של AC", "כדי להכפיל ב-2 את התוצאה", "כדי לבדוק סימן"], "E נכנס ל-LSB."),
   txt("מהו החצי העליון של התוצאה (4 ספרות הקסה)?", ["868E"], "$0+5348+3346$.")],
  points=12, official=False, ctx="c4")

Q(4, "ב", "computation", "basic_prog", "תאר את תוכן האוגרים AC, PC בסיום קטע התוכנית הנ\"ל (ב-HEX).",
  "הפתרון הרשמי עם תיקון: בפתרון המקורי `AC=8689`, אבל $5348+3346=868E$.\n"
  "**AC = `868E`**, **PC = `209`** (אחרי ביצוע `HLT` שבכתובת 208).",
  [("AC נכון", 6), ("PC = 209", 4)],
  ["לרשום `PC=208`: ה-PC מקודם כבר בשלב ה-fetch."],
  [txt("מה ערך AC בסיום?", ["868E"], "התוצאה של `ADD 348`."),
   txt("מה ערך PC בסיום?", ["209"], "כתובת ה-`HLT` ועוד 1.")],
  points=10, official=False, ctx="c4")

Q(4, "ג", "computation", "basic_control", "חשב את זמן הביצוע של התוכנית (מספר מחזורי שעון).",
  "`LDA`, `ADD` = 6 מחזורים; `STA` = 5; הוראות אוגר (`CLA`, `CIL`, `HLT`) = 4.\n$$6+6+5+4+4+6+6+5+4=46$$",
  [("זמני הוראות זיכרון", 3), ("זמני הוראות אוגר", 2), ("סכום 46", 3)],
  ["להוסיף מחזור על מיעון עקיף: T3 קיים בכל הוראת זיכרון."],
  [num("כמה מחזורים אורכת `STA`, גם במיעון עקיף?", 5, "T0 עד T4."),
   num("כמה מחזורים אורכת כל התוכנית?", 46, "$6+6+5+4+4+6+6+5+4$.")],
  points=8, ctx="c4")

write({"c4": {"kind": "text", "title": "שאלה 4: נתונים", "text": c4}})
