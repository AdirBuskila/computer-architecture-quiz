# -*- coding: utf-8 -*-
"""Generator for tools/raw/15A-A.json.  Run: PYTHONUTF8=1 py tools/gen/gen_15A-A.py"""
import json, pathlib

CODE = "15A-A"
OUT = pathlib.Path(__file__).resolve().parents[1] / "raw" / (CODE + ".json")


def opts(vals):
    return [{"id": "abcdefgh"[i], "type": "text", "value": v} for i, v in enumerate(vals)]


def ch(prompt, right, wrong, explain):
    return {"type": "choice", "prompt": prompt, "options": opts([right] + wrong), "correctId": "a", "explain": explain}


def nm(prompt, answer, explain, tol=0):
    return {"type": "numeric", "prompt": prompt, "answer": answer, "tol": tol, "explain": explain}


def order(prompt, lines, explain, code=False):
    return {"type": "order", "prompt": prompt, "lines": lines, "explain": explain, "code": code}


def bug(prompt, lines, i, explain, code=False):
    return {"type": "findbug", "prompt": prompt, "lines": lines, "bugIndex": i, "explain": explain, "code": code}


def blank(prompt, lines, right, wrong, explain, code=True):
    return {"type": "fillblank", "prompt": prompt, "lines": lines, "blankIndex": next(i for i, l in enumerate(lines) if "___" in l),
            "options": opts([right] + wrong), "correctId": "a", "explain": explain, "code": code}


def Q(num, part, kind, topic, points, question, solution, rubric, pitfalls, steps, fixed=False, **kw):
    q = {"num": num, "kind": kind, "topic": topic, "points": points, "question": question, "solution": solution,
         "solutionSource": "solved" if fixed else "official-pdf", "official": not fixed, "confidence": "high",
         "rubric": [{"text": t, "points": p} for t, p in rubric], "rubricSource": "ai-verified",
         "pitfalls": pitfalls, "steps": steps, "stepsSource": "ai-verified"}
    if part:
        q["part"] = part
    q.update(kw)
    return q


PROG = ("void main ()\n{\nint a[100], b[100], sum(100);\nfloat prod[100], dif[100];\nint i, tsum = 0;\nfloat tprod = 1.0;\n...\n"
        "for (i=1; i<=100; i++)\n{\n    tsum += a(i);\n    sum(i) = tsum;\n    tprod *= b(i);\n    prod(i) = tprod;\n    dif(i) = prod(i) - sum(i);\n}\n"
        "for (i=1; i<=100; i++)\ncout >> dif(i);\n\n}")
OK_HEAD = "נתון: יש לשדר את המחרוזת \"OK\" (בשאלה נתון: קוד ה-ASCII של O הוא `55H` והקוד של K הוא `51H`).\n"

questions = [
    Q(1, "א", "computation", "error_codes", 7,
      "כתוב את סידרת הסיביות (CODE WORD) שישלחו בקוד HAMMING.",
      "הפתרון הרשמי עם תיקון: בפתרון הרשמי הוצב `76H` במקום `51H` הנתון בשאלה עבור K.\n"
      "16 סיביות נתונים דורשות 5 סיביות זוגיות ($16 + 5 + 1 \\le 2^5$), ובסך הכל 21 סיביות. "
      "כמו בפתרון הרשמי ובדוגמת הקורס, הנתונים `01010101 01010001` נכתבים משמאל לימין במיקומים שאינם חזקות של 2.\n"
      "```\nP1  = 0   P2 = 1   P4 = 1   P8 = 1   P16 = 0\n\ncode word (position 1 first):\n010110110101010010001\n```\n"
      "הערה: אלה אינם קודי ה-ASCII האמיתיים (`4FH`, `4BH`), והפתרון משתמש בנתון שבשאלה. "
      "אם מציבים בכל בית את ה-LSB ראשון מתקבלת מילה אחרת: `001101011010100001010`.",
      [("מספר סיביות הזוגיות", 2), ("מיקום סיביות הנתונים", 2), ("חישוב הזוגיות", 2), ("מילת הקוד", 1)],
      ["לשכוח את P16.", "להציב סיביות נתונים במיקומים שהם חזקות של 2."],
      [nm("כמה סיביות זוגיות נדרשות ל-16 סיביות נתונים?", 5, "$2^5 \\ge 16+5+1$."),
       nm("מה אורך מילת הקוד?", 21, "$16+5$."),
       ch("מהן P1 P2 P4 P8 P16?", "`0 1 1 1 0`", ["`1 1 0 0 1`", "`0 0 1 1 0`", "`1 1 1 1 0`"], "כל P משלימה לזוגיות זוגית.")],
      fixed=True, contextId="c1"),

    Q(1, "ב", "computation", "serial_comm", 6,
      "כתוב את סידרת הסיביות שיש לשלוח בתקשורת RS 232 עם PARITY זוגי, 1 STOP ביט. חשב את זמן השידור כאשר קצב השידור הוא 19.2 KBAUDS.",
      "הפתרון הרשמי עם תיקון: בתו השני הוצב `76H` במקום `51H`, וזמן השידור הוא `1.146` מילישניות (ולא `1.148`).\n"
      "```\n     start  data (lsb first)  parity  stop\nO    0      10101010          0       1\nK    0      10001010          1       1\n\n01010101001 01000101011\n```\n"
      "22 סיביות בסך הכל:\n$$t = \\frac{22}{19200} \\approx 1.146\\ ms$$",
      [("סדר המסגרת ו-LSB ראשון", 2), ("סיביות זוגיות", 1), ("שתי המסגרות", 1), ("זמן שידור", 2)],
      ["לשדר את ה-MSB ראשון.", "לספור רק 16 סיביות נתונים בזמן השידור."],
      [nm("כמה סיביות במסגרת אחת?", 11, "start, 8 נתונים, זוגיות, stop."),
       ch("מהי סיבית הזוגיות של `51H`?", "`1`", ["`0`"], "ב-`01010001` שלוש אחדות."),
       nm("מהו זמן השידור במילישניות (שלוש ספרות אחרי הנקודה)?", 1.146, "$22/19200$.", tol=0.001)],
      fixed=True, contextId="c1"),

    Q(1, "ג", "computation", "serial_comm", 6,
      "כתוב את סידרת הסיביות שיש לשלוח בקוד NRZI (הנח מצב התחלתי `1`).",
      "הפתרון הרשמי עם תיקון: הוצב `76H` במקום `51H` הנתון בשאלה עבור K. סדר הסיביות כאן הוא כמו בפתרון הרשמי: כפי שהן כתובות, משמאל לימין.\n"
      "ב-NRZI: `0` הופך את הרמה, `1` משאיר אותה.\n"
      "```\ndata            01010101 01010001\nNRZI  (from 1)  00110011 00110100\n```\n"
      "אין רצף של שש אחדות, ולכן אין צורך בסיבית stuffing.\n"
      "הערה: השאלה אינה קובעת סדר סיביות. בשידור USB שולחים בכל בית את ה-LSB ראשון, ואז הנתונים הם `10101010 10001010` והקו הוא `10011001 10100110`.",
      [("כלל ה-NRZI", 2), ("כתיבת סיביות הנתונים `55H` ו-`51H` בסדר עקבי", 1), ("הסדרה הנכונה", 2), ("בדיקת bit stuffing", 1)],
      ["להפוך את הרמה על `1` במקום על `0`."],
      [ch("מה עושה סיבית `0` ב-NRZI?", "הופכת את רמת הקו", ["משאירה את הרמה", "תמיד מורידה את הקו ל-`0`"], "`1` משאירה."),
       ch("הקו במצב `1` והנתונים הם `01010101` (השמאלית ראשונה). מהם 8 מצבי הקו?", "`00110011`", ["`10011001`", "`01010101`", "`11001100`"], "כל `0` הופך את הקו וכל `1` משאיר אותו."),
       nm("כמה סיביות stuffing מתווספות?", 0, "אין שש אחדות רצופות.")],
      fixed=True, contextId="c1"),

    Q(1, "ד", "computation", "logic_circuits", 6,
      "בעזרת דלגלג מסוג D ושערים לוגיים, בנה מעגל המבצע את ההמרה מקוד בינארי לקוד NRZI. מה נחוץ להוסיף למעגל שלך כדי שהיציאה תהיה מסוג USB?",
      "רמת הקו החדשה: $Q^+ = Q$ כשהנתון `1`, ו-$Q^+ = \\overline{Q}$ כשהנתון `0`. לכן:\n$$D = \\overline{data \\oplus Q}$$\n"
      "```\ndata ---->\\\n          XNOR ---> D |D-FF| Q ----+--> NRZI\nQ ------->/           |    |      |\nclk ----------------> CK   |      |\n  ^                                |\n  +-- Q feeds back into the XNOR --+\n```\n"
      "מאתחלים את Q ל-`1` (preset).\n**כדי לקבל USB** מוסיפים:\n"
      "- שני קווים דיפרנציאליים: $D+ = Q$, $D- = \\overline{Q}$ (מגבר דיפרנציאלי).\n"
      "- Bit stuffing: מונה שמזהה שש אחדות רצופות ומכניס `0` לפני ההמרה.\n- יצירת תבניות SYNC ו-EOP.",
      [("משוואת D", 2), ("שרטוט עם משוב ושעון", 2), ("תוספות ל-USB", 2)],
      ["להשתמש ב-XOR בלי היפוך: אז דווקא `1` הופך את הקו."],
      [ch("מהי כניסת D?", "$\\overline{data \\oplus Q}$", ["$data \\oplus Q$", "$data \\cdot Q$", "$data + Q$"], "`data=1` שומר, `data=0` הופך."),
       ch("אחרי כמה אחדות רצופות מוסיפים `0` ב-USB?", "שש", ["חמש", "שמונה"], "כדי לשמור על מעברים לסנכרון."),
       ch("איך נוצר הקו $D-$?", "היפוך של $D+$", ["השהיה של $D+$ במחזור אחד", "קו השעון"], "זוג דיפרנציאלי.")],
      fixed=True, contextId="c1"),

    Q(2, "א", "computation", "alu_arith", 7,
      "בעזרת רכיבי 1 bit Full Adder, MUX ו-NOT בנה המעגל המבצע את הפעולות הבאות:\n"
      "```\nS1 S0  Output     Micro operation\n0  0   R = A + B  ADD A + B\n0  1   R = A + 1  INCREMENT A\n1  0   RAR A      Rotate arithmetic right A\n1  1   R = B      Transfer B\n```\n"
      "- כניסות: A (4 סיביות: A3...A0), B (4 סיביות: B3...B0).\n- אותות בקרה: S0, S1.\n- התוצאה: R (4 סיביות: R3...R0), Cout.",
      "הפתרון הרשמי עם תיקון: בהזזה אריתמטית ימינה $R_i = A_{i+1}$ (ו-$R_3 = A_3$), ולא $A_{i-1}$, שהוא כיוון שמאלה. המספור נקבע בשאלה: `A3...A0`, ואותו מעגל מבצע חיבור שבו הנשא נכנס בסיבית 0, ולכן A0 היא ה-LSB ו-A3 היא השמאלית.\n"
      "לכל סיבית Full Adder ושני מרבבים 4 ל-1, ו-`Cin = S0` בסיבית 0.\n"
      "```\nS1 S0  X = MUX1  Y = MUX2  Cin  R\n0  0   A(i)      B(i)      0    A + B\n0  1   A(i)      0         1    A + 1\n"
      "1  0   A(i+1)    0         0    RAR A   (bit 3: X = A3)\n1  1   B(i)      1         1    B + 1111 + 1 = B\n```\n"
      "הנשא עובר מכל FA לבא אחריו, ו-Cout הוא הנשא של FA3.\nהערה: השם Rotate arithmetic right אינו חד-משמעי. כאן הוא מפורש כהזזה אריתמטית (SAR), שבה הסימן נשמר. אם הכוונה לסיבוב (ROR), מזינים בסיבית 3 את `A0`.",
      [("מבנה: FA ומרבבים", 2), ("טבלת X, Y, Cin", 3), ("חיווט ההזזה האריתמטית ו-Cout", 2)],
      ["לשכוח שבהזזה אריתמטית סיבית הסימן A3 נשארת."],
      [ch("מה מזינים ל-X בסיבית 0 (ה-LSB) בהזזה ימינה?", "`A1`", ["`A3`", "`0`"], "$R_i = A_{i+1}$."),
       ch("מה מזינים ל-X בסיבית 3 בהזזה אריתמטית ימינה?", "`A3`", ["`A0`", "`0`"], "סיבית הסימן נשמרת."),
       ch("אילו Y ו-Cin מעבירים את B ללא שינוי כאשר S0=1?", "Y = 1, Cin = 1", ["Y = 0, Cin = 1", "Y = 1, Cin = 0"], "$B + 1111 + 1 = B$.")],
      fixed=True),

    Q(2, "ב", "computation", "alu_arith", 3,
      "(המשך למעגל ה-ALU בעל הפעולות ADD, INCREMENT, Rotate arithmetic right, Transfer B.)\nמה הפעולה הכי מהירה מהטבלה הנ\"ל במעגל שלך? נמק.",
      "**RAR A:** אין מעבר נשא בין ה-Full Adders (Y=0, Cin=0), ולכן לא ממתינים להתפשטות הנשא.",
      [("זיהוי ההזזה", 1), ("נימוק: אין נשא", 2)],
      ["לבחור Transfer B: שם ($B + 1111 + 1$) נשא עובר בין כל הסיביות."],
      [ch("איזו פעולה היא המהירה ביותר?", "RAR A", ["A + B", "A + 1", "Transfer B דרך החיבור"], "אין נשא."),
       ch("מה מאט את שאר הפעולות?", "התפשטות הנשא בין ה-FA", ["המרבבים", "שערי ה-NOT בלבד"], "כל FA ממתין לקודמו.")]),

    Q(3, None, "computation", "basic_control", 20,
      "במחשב הבסיסי (HARDWIRED) תוכן האוגר PC הוא `22F`, תוכן האוגר AC הוא `4000` ותוכן הזיכרון הוא:\n"
      "```\nכתובת  22A   22B   22C   22F   230   231   232   233   234\nתוכן   722B  7000  722F  922A  7008  4234  7200  7020  F400\n```\n"
      "- תאר את ההוראות שהמחשב יבצע.\n- הסבר מה מבצע את התוכנית הנ\"ל.\n- חשב את זמן הביצוע של התוכנית (מספר מחזורי שעון).\n"
      "- תאר את תוכן האוגרים AC, IR, OUTR, PC, AR, DR בסיום.",
      "```\naddr  code  instruction  AC     clocks\n22F   922A  ADD 22A I    B000   6      M[22A]=722B -> 22B\n230   7008  SNA          B000   4      AC < 0 -> skip 231\n"
      "232   7200  CMA          4FFF   4\n233   7020  INC          5000   4\n234   F400  OUT          5000   4      OUTR = AC(0-7)\n```\n"
      "התוכנית מחברת ל-AC (במיעון עקיף) את `M[22B]`. אם הסכום שלילי היא מחשבת את המשלים ל-2 שלו (ערך מוחלט), ואז שולחת את הבית הנמוך לפלט.\n"
      "**זמן:** $6 + 4 + 4 + 4 + 4 = 22$ מחזורים.\n**בסיום:**\n"
      "```\nAC = 5000   IR = F400   OUTR = 00   PC = 235   AR = 400   DR = 7000\n```\n"
      "הערה: בטבלה הרשמית נדפס בטעות `4240` בכתובת 231 ו-`7020` בכתובת 234. אין לכך השפעה על התוצאות.",
      [("פענוח ההוראות כולל הדילוג", 6), ("ערכי AC והסבר התוכנית", 5), ("מספר המחזורים", 3), ("תוכן האוגרים", 6)],
      ["לספור את ה-BUN בכתובת 231: מדלגים עליה.", "AR מכיל את 12 הסיביות הנמוכות של IR (`400`) גם בהוראת פלט."],
      [ch("מה ב-AC אחרי ההוראה הראשונה?", "`B000`", ["`B22B`", "`722B`"], "$4000H + 7000H$."),
       ch("האם הוראת ה-BUN בכתובת 231 מתבצעת?", "לא, SNA מדלגת עליה", ["כן, קופצים ל-`234`"], "AC שלילי."),
       nm("כמה מחזורי שעון אורכת התוכנית?", 22, "$6+4+4+4+4$."),
       ch("מה ב-AR ובאוגר DR בסיום?", "AR=400, DR=7000", ["AR=234, DR=F400", "AR=22B, DR=5000"], "DR נקרא לאחרונה ב-ADD.")]),

    Q(4, None, "code", "microprog", 20,
      "עבור המחשב מסוג MICROPROGRAMMED כתוב מיקרו-תוכנית סימבולית כדי להוסיף את ההוראה MODDIV עם OPCODE 1100:\n"
      "```\nIf AC > 0, then M[EA] <- AC mod ( M[EA] )\n   Else        M[EA] <- AC\n```\n"
      "ההוראה בודקת את האוגר AC וכותבת לזיכרון (בכתובת EA):\n- כאשר $AC \\le 0$ ההוראה כותבת לזיכרון את תוכן האוגר AC.\n"
      "- כאשר $AC > 0$ ההוראה מחשבת את השארית של החילוק בין תוכן האוגר AC והנתון שבזיכרון, וכותבת את התוצאה לזיכרון.\n"
      "דוגמה: $AC = 14$, $M[EA] = 3$. מפני ש-$AC > 0$ יש לחשב את השארית: $14 : 3 = 4$, שארית $2$, ולכן $M[EA] \\leftarrow 2$.\n"
      "**הערות:** הנח שתוכן הזיכרון הוא מספר חיובי. השארית היא מספר חיובי או אפס. ניתן לבצע חילוק בעזרת חיסור.",
      "הפתרון הרשמי עם תיקון: `READ I` תוקן ל-`READ U` (התנאי I בודק סיבית של DR ולא קופץ תמיד). "
      "בנוסף, `SUB Z` בודק את AC **לפני** החיסור, ולכן כשהחלוקה מדויקת נכתב ערך שלילי. בדיקת האפס הועברה למיקרו-הוראה נפרדת (בשרטוטי הקורס AC ו-CAR נטענים באותה פעימת שעון).\n"
      "```\nORG 48\nMODDIV: NOP    I  CALL INDRCT\n        NOP    S  JMP COPY      / AC < 0\n        NOP    Z  JMP COPY      / AC = 0\n        READ   U  JMP CALC      / DR <- M[EA]\n"
      "ORG 90\nCOPY:   ACTDR  U  JMP NEXT      / DR <- AC\n        WRITE  U  JMP FETCH     / M[EA] <- DR\nCALC:   SUB    U  JMP NEXT      / AC <- AC - DR\n"
      "        NOP    S  JMP FIX       / went below zero\n        NOP    Z  JMP COPY      / remainder 0\n        NOP    U  JMP CALC\nFIX:    ADD    U  JMP COPY      / restore the remainder\n```\nהערה: הפתרון הרשמי מניח שהתנאי נבדק אחרי המיקרו-פעולה. תחת ההנחה הזו השורה `SUB Z JMP COPY` נכונה, והתוכנית שכאן נכונה בשני המקרים. `READ I` שגוי בכל מקרה.",
      [("indirect ובדיקת $AC \\le 0$", 5), ("לולאת החיסור", 7), ("שחזור השארית וטיפול בשארית אפס", 5), ("כתיבה וחזרה ל-FETCH", 3)],
      ["לבדוק Z באותה שורה של SUB: לפי שרטוטי הקורס נבדק הערך הקודם.", "לשכוח להוסיף בחזרה את DR אחרי שירדנו מתחת לאפס."],
      [ch("מה נכתב לזיכרון כאשר $AC \\le 0$?", "תוכן AC", ["אפס", "השארית"], "כך מוגדרת ההוראה."),
       ch("מתי מבצעים `ADD`?", "כשהחיסור הפך את AC לשלילי", ["כשהתוצאה אפס", "בכל איטרציה"], "מחזירים את החיסור המיותר."),
       nm("עבור $AC=14$ ו-$M[EA]=3$, כמה פעמים מתבצע SUB?", 5, "11, 8, 5, 2, ואז $-1$."),
       order("סדרו את גוף הלולאה והיציאה ממנה.", ["SUB U JMP NEXT", "NOP S JMP FIX ; NOP Z JMP COPY", "NOP U JMP CALC"],
             "מחסרים, בודקים שלילי, בודקים אפס, חוזרים.", code=True)],
      fixed=True),

    Q(5, "א", "computation", "cache", 18,
      "הנח שלמחשב יש DATA CACHE (מסוג 2 WAYS ASSOCIATIVE MAPPED עם LRU REPLACEMENT) הכולל סה\"כ 256 בתים מחולקים ל-8 BLOCKs.\n"
      "- חשב את גודל ה-TAG (הנח שלמחשב יש 32 סיביות כתובת).\n- חשב את ה-HIT RATE ותאר את התוכן של ה-CACHE (כולל ערך המונה של LRU) בסוף ביצוע הלולאה להצגת התוצאות **בלבד**.\n"
      "**הערות:** לפני ביצוע הלולאה אין נתונים מסוג `dif(i)` ב-CACHE. כל נתון `dif(i)` הוא 32 סיביות. כתובת התחלתית של המערך DIF היא `20152020H`.",
      "הפתרון הרשמי עם תיקון: הטבלה הרשמית מתארת את ה-CACHE אחרי שני הבלוקים הראשונים, ולא בסוף הלולאה.\n"
      "**TAG:** בלוק של 32 בתים ($5$ סיביות), 4 קבוצות ($2$ סיביות): $TAG = 32 - 2 - 5 = 25$.\n"
      "**HIT RATE:** 8 איברים בבלוק, 13 בלוקים, 13 החטאות: $HitRate = 87/100 = 87\\%$.\n"
      "**בסוף הלולאה:** 13 הבלוקים מתחלקים בין הקבוצות בסדר 1, 2, 3, 0, ובכל קבוצה נשארים שני האחרונים.\n"
      "```\nset  block  data            LRU\n0    0      dif(89..96)     0\n0    1      dif(57..64)     1\n1    2      dif(65..72)     1\n1    3      dif(97..100)    0\n"
      "2    4      dif(73..80)     0\n2    5      dif(41..48)     1\n3    6      dif(81..88)     0\n3    7      dif(49..56)     1\n```",
      [("גודל TAG", 4), ("HIT RATE", 5), ("תוכן הבלוקים בסוף", 6), ("מוני LRU", 3)],
      ["לעצור אחרי שני הבלוקים הראשונים ולשכוח את ההחלפות לפי LRU."],
      [nm("מהו גודל ה-TAG בסיביות?", 25, "$32-2-5$."),
       nm("מהו ה-HIT RATE באחוזים?", 87, "13 החטאות מתוך 100."),
       ch("איזה בלוק של איברים מוחזק בבלוק 3 בסוף, עם LRU=0?", "`dif(97..100)`", ["`dif(9..16)`", "`dif(1..8)`", "`dif(65..72)`"], "זה הבלוק האחרון שנטען.")],
      fixed=True, contextId="c5"),

    Q(5, "ב", "code", "parallel", 7,
      "הסבר איך ניתן לשפר זמן ביצוע את קטע התכנית הנ\"ל בעזרת PARALLEL COMPUTING ו/או שינוי סדר ההוראות.",
      "**Functional decomposition (MIMD):** הסכום (שלמים) והמכפלה (floating point) בלתי תלויים ולכן רצים במקביל, ואחריהם ההפרש וההדפסה.\n"
      "```\n// A: integer unit\nfor (i=1; i<=100; i++) { tsum += a[i]; sum[i] = tsum; }\n// B: floating point unit, in parallel with A\nfor (i=1; i<=100; i++) { tprod *= b[i]; prod[i] = tprod; }\n"
      "// serial, after A and B\nfor (i=1; i<=100; i++) { dif[i] = prod[i] - sum[i]; cout << dif[i]; }\n```",
      [("זיהוי שתי שרשראות בלתי תלויות", 3), ("הרצתן במקביל", 3), ("dif והדפסה אחרי שתיהן", 1)],
      ["לחשב את `dif` במקביל ל-`sum` ו-`prod` בלי לחכות להם."],
      [ch("אילו חישובים בלתי תלויים זה בזה?", "`tsum` ו-`tprod`", ["`sum(i)` ו-`dif(i)`", "`prod(i)` ו-`dif(i)`"], "אחד משתמש ב-a ואחד ב-b."),
       order("סדרו את שלבי הביצוע.", ["חישוב sum ו-prod במקביל", "חישוב dif מתוך prod ו-sum", "הדפסת dif"], "כל שלב צריך את תוצאות קודמו.")],
      contextId="c5"),
]

contexts = {
    "c1": {"kind": "text", "title": "שאלה 1 - שידור המחרוזת OK", "text": OK_HEAD},
    "c5": {"kind": "code", "title": "שאלה 5 - קטע תכנית", "code": PROG},
}
exam = {"examCode": CODE, "examLabel": "2015 סמסטר א' מועד א'", "year": 2015, "examDate": "27.1.2015",
        "sourceFile": CODE + " exam", "solutionFile": CODE + " solution", "contexts": contexts, "questions": questions}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(exam, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("wrote %s: %d questions" % (OUT.name, len(questions)))
