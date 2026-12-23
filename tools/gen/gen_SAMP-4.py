# -*- coding: utf-8 -*-
"""Generator for tools/raw/SAMP-4.json. Run: PYTHONUTF8=1 py tools/gen/gen_SAMP-4.py"""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / "SAMP-4.json"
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
    exam = {"examCode": "SAMP-4", "examLabel": "בוחן 10.4.2016", "year": 2016, "examDate": "10.4.2016",
            "sourceFile": "SAMP-4 exam", "solutionFile": "SAMP-4 solution", "contexts": contexts, "questions": questions}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(exam, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"wrote {OUT.name}: {len(questions)} questions")

Q(1, None, "computation", "error_codes",
  "הנח שנשלח נתון (בגודל BYTE) מסוג SIGNED INTEGER בעזרת קוד HAMMING, והתקבל ה-CODEWORD: `111101101111`.\n- מה הוא הנתון שנשלח (ב-HEXA)?\n- חשב את הערך הדצימלי שלו.",
  "הפתרון הרשמי עם תיקון: הפתרון המקורי פותר מילה אחרת (`011111111110`) ולא את המילה שבשאלה.\n"
  "העמדות שערכן 1: 1,2,3,4,6,7,9,10,11,12. ה-XOR שלהן (ה-syndrome) הוא 1, לכן השגיאה בעמדה 1 ($P_1$). המילה המתוקנת:\n```\n011101101111\n```\n"
  "עמדות הנתונים 3,5,6,7,9,10,11,12 הן $D_0..D_7$: `1,0,1,1,1,1,1,1`, כלומר בייט `11111101` $=$ `FD`. כמספר עם סימן (משלים ל-2): $-3$.\n"
  "הערה: לפי שקפי הקורס, עמדה 3 היא סיבית הנתונים הנמוכה (LSB). הפתרון המקורי קרא במילה שלו את עמדה 3 דווקא כ-MSB. בקריאה כזו הנתון כאן הוא `10111111` $=$ `BF`, כלומר $-65$.",
  [("חישוב ה-syndrome", 6), ("תיקון עמדה 1", 4), ("חילוץ סיביות הנתונים", 5), ("`FD` ו-$-3$", 5)],
  ["לתקן את הסיביות ולשכוח להסיר את עמדות ה-parity 1, 2, 4, 8.", "להתייחס ל-`FD` כמספר ללא סימן (253)."],
  [num("מה ערך ה-syndrome (בעשרוני)?", 1, "XOR של מספרי העמדות שבהן יש 1."),
   txt("מהי המילה המתוקנת (12 סיביות, עמדה 1 משמאל)?", ["011101101111"], "הופכים את הסיבית בעמדה 1."),
   txt("מהו הנתון בהקסה (2 ספרות), כשה-LSB נמצא בעמדה 3?", ["FD"], "`11111101`."),
   num("מה ערכו העשרוני כמספר עם סימן (LSB בעמדה 3)?", -3, "$253-256=-3$.")],
  points=20, official=False)

Q(2, "א", "computation", "memory_org",
  "במערכת מיקרו-מחשב עם מעבד PENTIUM (32 קווי כתובת, 64 קווי DATA) מחוברים שמונה רכיבי RAM, כל אחד 16 KBYTES, החל מכתובת `00000000H`.\n"
  "הנח שהמעבד מבצע הוראה שדורשת כתיבת נתון מסוג FLOATING POINT SINGLE PRECISION בכתובת `2016H`.\n- ציין איזה קווים BE (BANK ENABLE) יהיו פעילים.\n- הסבר האם יש בעיית alignment.",
  "Single precision הוא 4 בתים: כתובות `2016, 2017, 2018, 2019`. הזיכרון ברוחב 8 בתים, ו-`2016` mod 8 = 6.\n"
  "- `2016, 2017`: קווים BE6 ו-BE7 (מילת 64 סיביות שמתחילה ב-`2010`).\n- `2018, 2019`: קווים BE0 ו-BE1 (מילה שמתחילה ב-`2018`).\n"
  "**יש בעיית alignment:** הנתון חוצה גבול של 8 בתים, ולכן נדרשות שתי גישות (שני bus cycles).",
  [("4 הבתים והכתובות", 2), ("BE6, BE7", 4), ("BE0, BE1", 4), ("בעיית יישור ושתי גישות", 2)],
  ["להפעיל BE6 עד BE9: יש רק 8 קווי BE, והכתובות `2018` ו-`2019` שייכות למילה הבאה."],
  [num("מה השארית של `2016H` בחלוקה ב-8?", 6, "3 הסיביות הנמוכות: `110`."),
   ch("אילו קווי BE פעילים (בשני המחזורים יחד)?", "BE6, BE7, BE0, BE1", ["BE0, BE1, BE2, BE3", "BE4, BE5, BE6, BE7", "BE6 בלבד"], "4 בתים מעמדה 6 וגולשים למילה הבאה."),
   num("כמה גישות לזיכרון נדרשות?", 2, "הנתון חוצה גבול של 8 בתים.")],
  points=12)

Q(2, "ב", "computation", "cache",
  "הנח שלמערכת (32 קווי כתובת) יש CODE CACHE MEMORY בגודל 4 KB ובכל BLOCK של ה-CACHE יש 32 BYTES. שיטת המיפוי היא: 8 WAYs SET ASSOCIATIVE.\n"
  "- חשב את גודל ה-TAG.\n- ציין אילו ביטים נוספים יש צורך עבור ה-STATUS בכל BLOCK (הנח שימוש ב-LRU REPLACEMENT).",
  "$4K/32=128$ בלוקים, $128/8=16$ sets.\n```\n| tag 23 | set 4 | byte 5 |\n```\n**TAG** $=32-4-5=23$ סיביות.\n"
  "ביטים נוספים בכל בלוק: 3 סיביות LRU (8 דרגות) וסיבית Valid אחת. זהו cache של קוד, שרק נקרא, ולכן אין צורך ב-Dirty.",
  [("128 בלוקים ו-16 sets", 4), ("TAG 23", 4), ("3 סיביות LRU", 3), ("Valid, בלי Dirty", 2)],
  ["להוסיף סיבית Dirty ל-code cache."],
  [num("כמה sets יש?", 16, "128 בלוקים חלקי 8."),
   num("כמה סיביות ב-TAG?", 23, "$32-4-5$."),
   num("כמה סיביות LRU לכל בלוק?", 3, "$\\log_2 8=3$."),
   ch("האם נדרשת סיבית Dirty?", "לא, כי ה-code cache רק נקרא", ["כן, בכל cache", "כן, כי יש LRU", "כן, כי המיפוי הוא 8-way"], "Dirty מסמנת בלוק שנכתב אליו.")],
  points=13)

Q(3, "א", "algorithm", "logic_circuits",
  "בעזרת רכיבים מסוג D FLIP FLOP ו-MUX בנה המעגל המבצע את הפעולות הבאות (כל פעולה ב-CLOCK אחד):\n"
  "```\nMicro operation        Output Y      S0  S1\nLoad A                 A             0   0\nROTATE right 1 bit     ROR Y 1bit    1   0\nROTATE right 2 bits    ROR Y 2bits   0   1\nROTATE right 3 bits    ROR Y 3bits   1   1\n```\n"
  "- כניסות: A (4 סיביות: `A3...A0`).\n- אותות בקרה: S1, S0.\n- התוצאה: Y (4 סיביות: `Y3...Y0`).\n"
  "דוגמה: עבור `A=1011`, אחרי LOAD: `Y=1011`. ב-CLOCK הבא, המצב של היציאות לפי מצב אותות בקרה:\n"
  "```\nMicro operation        Output Y   S0  S1\nLoad A                 1011       0   0\nROTATE right 1 bit     1101       1   0\nROTATE right 2 bits    1110       0   1\nROTATE right 3 bits    0111       1   1\n```",
  "הפתרון הרשמי עם תיקון: בטבלת כניסות ה-MUX המקורית הכניסות לסיבוב אינן נכונות: בכניסה של `ROR 2` מופיע $Y_i$ עצמו, כלומר אין סיבוב, וזה שגוי בכל מספור של הסיביות. כניסות `ROR 1` ו-`ROR 3` שם מתאימות רק אם סיבית 0 היא השמאלית, ואילו כאן הסדר הוא `Y3...Y0`. הטבלה הנכונה:\n"
  "4 דלגלגי D (כניסה $D_i$, שעון משותף, יציאה $Y_i$) ו-4 MUX של 4 ל-1 עם קווי בחירה S1 S0. יציאת MUX $i$ מחוברת ל-$D_i$:\n"
  "```\nMUX    00 (load)  01 (ror1)  10 (ror2)  11 (ror3)\nmux0   A0         Y1         Y2         Y3\nmux1   A1         Y2         Y3         Y0\nmux2   A2         Y3         Y0         Y1\nmux3   A3         Y0         Y1         Y2\n```\n"
  "כלומר בסיבוב ימינה ב-$k$ מקומות: $D_i=Y_{(i+k)\\bmod 4}$. ערך הבחירה הוא $2S_1+S_0$.",
  [("4 דלגלגי D עם שעון משותף", 4), ("4 MUX 4:1 עם S1 S0", 4), ("כניסות ה-load", 2), ("כניסות שלושת הסיבובים", 8)],
  ["לבלבל בין סיבוב ימינה לשמאלה: בימינה $D_i$ מקבל את $Y_{i+1}$.", "להשתמש בהזזה במקום בסיבוב, ואז הסיבית היוצאת הולכת לאיבוד."],
  [ch("למה מחוברת יציאת כל MUX?", "לכניסת D של הדלגלג של אותה סיבית", ["לקו השעון", "לקווי הבחירה", "ישירות ל-$A_i$"], "הערך נטען בדלגלג בפולס השעון."),
   ch("מה מחברים לכניסה `10` (ror2) של mux0?", "$Y_2$", ["$Y_0$", "$Y_1$", "$Y_3$"], "$D_0=Y_{0+2}$."),
   ch("מה מחברים לכניסה `01` (ror1) של mux3?", "$Y_0$", ["$Y_1$", "$Y_2$", "$A_3$"], "$(3+1)\\bmod 4=0$."),
   txt("עבור `Y=1011` ובחירת ror1, מהו Y אחרי פולס שעון?", ["1101"], "הסיבית הימנית עוברת לשמאל.")],
  points=18, official=False)

Q(3, "ב", "algorithm", "logic_circuits", "מהו ההבדל בין אוגר הזזה רגיל למעגל שלך (העובד בשיטת BARREL SHIFTER)?",
  "אוגר הזזה רגיל מזיז בסיבית אחת בכל פולס שעון, ולכן הזזה ב-$N$ סיביות דורשת $N$ פולסים. ב-Barrel Shifter כל כניסה מחוברת ב-MUX לכל מיקום אפשרי, ולכן הזזה (או סיבוב) ב-$N$ סיביות מתבצעת בפולס שעון אחד, לפי קווי הבחירה. המחיר: יותר חומרה.",
  [("רגיל: סיבית אחת לשעון", 3), ("Barrel: N סיביות בשעון אחד", 3), ("בחירה דרך MUX", 1)],
  ["לומר ש-barrel shifter מהיר בגלל שעון מהיר יותר: הוא פשוט עושה הכול בפולס אחד."],
  [num("כמה פולסי שעון צריך אוגר הזזה רגיל לסיבוב ב-3 מקומות?", 3, "מקום אחד בכל פולס."),
   num("כמה פולסים צריך ה-barrel shifter לאותה פעולה?", 1, "הבחירה ב-MUX נעשית ישירות.")],
  points=7)

PROG = """        ORG 100
        LDA NUM     / AC = the cell
        SNA         / skip next if negative
        HLT         / positive: nothing to change
        CMA
        INC         / two's complement
        STA NUM
        HLT
NUM,    DEC -5
        END"""
Q(4, "א", "code", "basic_prog",
  "עבור המחשב הבסיסי (HARDWIRED) כתוב תוכנית בשפת מכונה או אסמבלי (לבחירתך) כדי להחליף את התוכן של תא בזיכרון (כתובת לבחירתך) בערך המוחלט שלו.\nהסבר את התוכנית שלך.",
  "```asm\n" + PROG + "\n```\n`LDA` טוענת את התא. `SNA` מדלגת על `HLT` רק אם המספר שלילי. אם הוא חיובי או 0 עוצרים, כי הערך כבר נכון. "
  "אם הוא שלילי, `CMA` ו-`INC` נותנים את המשלים ל-2 (הנגדי), ו-`STA` שומרת אותו באותו תא.\n"
  "הערה: עבור $-32768$ (`8000H`) אין ערך מוחלט ב-16 סיביות והתא נשאר ללא שינוי.",
  [("טעינה ובדיקת סימן", 6), ("משלים ל-2", 6), ("שמירה ועצירה", 4), ("הסבר", 4)],
  ["להשתמש ב-`CMA` בלי `INC`: זה משלים ל-1, והתוצאה קטנה באחד.", "להפוך את כיוון הדילוג ואז להפוך מספרים חיוביים."],
  [fill("השלימו את ההוראה שבודקת את הסימן.", ["LDA NUM", "___", "HLT", "CMA", "INC", "STA NUM", "HLT"], 1, "SNA", ["SPA", "SZA", "SZE"], "`SNA` מדלגת כאשר $AC<0$."),
   order("סדרו את ענף המספר השלילי.", ["LDA NUM", "CMA", "INC", "STA NUM"], "טוענים, הופכים, מקדמים ושומרים.", code=True),
   txt("מה יהיה בתא (4 ספרות הקסה) אם היה בו `FFFB`?", ["0005"], "`FFFB` הוא $-5$.")],
  points=20)

Q(4, "ב", "computation", "basic_control", "חשב את זמן הביצוע של התוכנית (מספר מחזורי שעון).",
  "`LDA` = 6, `STA` = 5, הוראות אוגר = 4.\n- מספר חיובי או 0: `LDA, SNA, HLT` $=6+4+4=14$ מחזורים.\n"
  "- מספר שלילי: `LDA, SNA, CMA, INC, STA, HLT` $=6+4+4+4+5+4=27$ מחזורים.",
  [("זמני ההוראות", 3), ("מסלול חיובי 14", 3), ("מסלול שלילי 27", 4)],
  ["לספור את ה-`HLT` שעליו מדלגים."],
  [num("כמה מחזורים כאשר המספר חיובי?", 14, "$6+4+4$."),
   num("כמה מחזורים כאשר המספר שלילי?", 27, "$6+4+4+4+5+4$.")],
  points=10)

write({})
