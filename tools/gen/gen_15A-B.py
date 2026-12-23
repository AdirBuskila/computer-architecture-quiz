# -*- coding: utf-8 -*-
"""Generator for tools/raw/15A-B.json.  Run: PYTHONUTF8=1 py tools/gen/gen_15A-B.py"""
import json, pathlib

CODE = "15A-B"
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


PROG = ("void main ()\n{\nint a[100], sumab[100], difab[100];\nint i, j, suma, sumb, sumc, sumd;\nfloat divcd[100], mulcd[100];\n...\n"
        "for (i=0; i<100; i++)\n {\nsuma += a[i];\nsumb += a[i]*a[i];\ndifab[i] = sumb - suma;\nsumab[i] = suma + sumb;\nsumc += a[i] * i;\n"
        "sumd += a[i] - i;\ndivcd[i] = sumc / sumd;\nmulcd[i] = sumc * sumd;\n}\nfor (i=0; i<100; i++)\ncout << divcd[i];\n}")
FIXPAR = ("// core 1\nfor (i=0; i<100; i++) {\n    suma += a[i];\n    sumb += a[i]*a[i];\n    difab[i] = sumb - suma;\n    sumab[i] = suma + sumb;\n}\n"
          "// core 2\nfor (i=0; i<100; i++) {\n    sumc += a[i] * i;\n    sumd += a[i] - i;\n    divcd[i] = sumc / sumd;\n    mulcd[i] = sumc * sumd;\n}\n"
          "// after core 2 has finished\nfor (i=0; i<100; i++)\n    cout << divcd[i];")

questions = [
    Q(1, "א", "computation", "error_codes", 10,
      "הנח שהתקבלה סידרת הסיביות (CODE WORD) שנשלחו בקוד HAMMING: `010111110101` (LSB - השמאלית היא הראשונה).\n"
      "כתוב את הנתון שנשלח (DATA). ציין האם היו שגיאות בתקשורת.",
      "```\nbit   1  2  3  4  5  6  7  8  9 10 11 12\nrecv  0  1  0  1  1  1  1  1  0  1  0  1\nrole P1 P2 D0 P4 D1 D2 D3 P8 D4 D5 D6 D7\n```\n"
      "בדיקות זוגיות (זוגית): P1 ו-P2 תקינות, P4 ו-P8 נכשלות. התסמונת $4 + 8 = 12$, כלומר סיבית 12 (D7) שגויה.\n"
      "הופכים אותה מ-`1` ל-`0`. סיביות D0 עד D7 המתוקנות: `01110100`, ו-D0 היא הנמוכה:\n"
      "`DATA = 00101110 = 2EH`.\nהייתה שגיאה אחת בתקשורת, והיא תוקנה.",
      [("פריסת הסיביות למיקומים", 2), ("בדיקות הזוגיות", 4), ("מיקום השגיאה ותיקון", 2), ("כתיבת הנתון", 2)],
      ["לשכוח להפוך את הסיבית השגויה לפני קריאת הנתון."],
      [nm("מהי התסמונת?", 12, "$4+8$."),
       ch("איזו סיבית נתונים שגויה?", "D7", ["D0", "D4", "אף אחת, זו סיבית זוגיות"], "מיקום 12 הוא D7."),
       ch("מהו הנתון המתוקן?", "`2EH`", ["`AEH`", "`74H`", "`2CH`"], "`00101110`.")]),

    Q(1, "ב", "computation", "serial_comm", 10,
      "הנח שהתקבלה בתקשורת RS 232 (עם PARITY: אי-זוגי, 2 סיביות STOP) סידרת הסיביות: `010111110101` (השמאלית היא הראשונה).\n"
      "כתוב את הנתון שנשלח (DATA). ציין האם היו שגיאות בתקשורת.",
      "```\nstart  data (lsb first)  parity  stop\n0      10111110          1       01\n```\n"
      "`DATA = 01111101 = 7DH`.\n- **זוגיות:** בנתון 6 אחדות, ועם סיבית הזוגיות 7 - אי-זוגי, תקין.\n"
      "- **Frame error:** סיביות ה-STOP צריכות להיות `11`, והתקבל `01`.",
      [("פירוק המסגרת", 3), ("הנתון בסדר LSB ראשון", 3), ("בדיקת זוגיות", 2), ("זיהוי Frame error", 2)],
      ["לקרוא את הנתון כ-`10111110` בלי להפוך את הסדר."],
      [ch("מהו הנתון שהתקבל?", "`7DH`", ["`BEH`", "`5FH`", "`FAH`"], "הסיבית הראשונה אחרי start היא ה-LSB."),
       nm("כמה אחדות יש בנתון ובסיבית הזוגיות יחד?", 7, "6 ועוד 1."),
       ch("איזו שגיאה זוהתה?", "שגיאת מסגרת (STOP)", ["שגיאת זוגיות", "אין שגיאה"], "`01` במקום `11`.")]),

    Q(1, "ג", "computation", "serial_comm", 5,
      "ציין האם התקן תקשורת RS 232 הוא סנכרוני או אסינכרוני, ותן עוד דוגמה לתקן תקשורת מאותו סוג.",
      "RS 232 הוא **אסינכרוני**: אין קו שעון, והמקלט מסתנכרן על סיבית ה-start של כל מסגרת.\nדוגמה נוספת: **USB**.",
      [("אסינכרוני", 3), ("דוגמה נוספת", 2)],
      ["לתת את SPI או $I^2C$ כדוגמה: בשניהם יש קו שעון."],
      [ch("מה מאפיין תקשורת אסינכרונית?", "אין קו שעון משותף", ["יש קו שעון נפרד", "השידור תמיד מקבילי"], "הסנכרון נעשה מתוך הנתונים."),
       ch("איזה תקן הוא אסינכרוני?", "USB", ["SPI", "$I^2C$"], "ל-SPI ול-$I^2C$ יש קו שעון.")]),

    Q(2, "א", "computation", "basic_control", 8,
      "כתוב את ההוראות ותאר מה המחשב יבצע.",
      "הפתרון הרשמי עם תיקון: `442F` היא `BUN 42F` (ולא `BUN 44D`), ולכן הכתובות בלולאה הן `32F` ו-`42F`.\n"
      "```\naddr  code  instruction\n22F   C42F  BUN 42F I    -> M[42F] = 432F -> jump to 32F\n32F   442F  BUN 42F      -> jump to 42F\n42F   432F  BUN 32F      -> jump to 32F\n```\n"
      "המחשב נכנס ל**לולאה אין-סופית** בין `32F` ל-`42F`.",
      [("פענוח הקפיצה העקיפה", 3), ("פענוח שתי ההוראות הנוספות", 3), ("זיהוי הלולאה האין-סופית", 2)],
      ["ב-`C42F` הסיבית העליונה היא I: קופצים לכתובת שכתובה ב-`42F`."],
      [ch("מהי ההוראה `C42F`?", "BUN 42F במיעון עקיף", ["BUN 42F במיעון ישיר", "BSA 42F במיעון עקיף"], "`C` = `1100`: I=1, opcode 4."),
       ch("לאן קופצים מ-`22F`?", "`32F`", ["`42F`", "`432F`"], "12 הסיביות הנמוכות של `432F`."),
       ch("מה קורה בסוף?", "לולאה אין-סופית", ["עצירה אחרי שלוש הוראות", "התוכנית חוזרת ל-`22F`"], "`32F` ו-`42F` קופצות זו לזו.")],
      fixed=True, contextId="c2"),

    Q(2, "ב", "computation", "io_interrupts", 7,
      "הנח שהמחשב מקבל פסיקה. תאר בקצרה את שלבי הטיפול בפסיקה.\n- הסבר מה תפקידו של הזיכרון מסוג מחסנית (STACK MEMORY).",
      "1. שומרים את ה-PC והדגלים במחסנית.\n2. מאפסים את דגל אפשור הפסיקות.\n3. מבצעים את שגרת הפסיקה.\n4. משחזרים את ה-PC והדגלים.\n"
      "**המחסנית:** זיכרון LIFO (האחרון שנכנס יוצא ראשון). הוא שומר את כתובת החזרה והדגלים, ומאפשר חזרה נכונה גם מפסיקות ושגרות מקוננות.",
      [("שמירת PC ודגלים", 2), ("חסימת פסיקות וביצוע השגרה", 2), ("שחזור", 1), ("תפקיד המחסנית", 2)],
      ["לשכוח לשחזר בסדר הפוך לסדר השמירה."],
      [order("סדרו את שלבי הטיפול.", ["שמירת PC ודגלים במחסנית ואיפוס דגל אפשור הפסיקות", "ביצוע שגרת הפסיקה", "שחזור PC ודגלים"],
             "שומרים, חוסמים, מטפלים, משחזרים."),
       ch("באיזו שיטה עובדת מחסנית?", "LIFO", ["FIFO", "גישה לפי תוכן"], "האחרון שנכנס יוצא ראשון.")],
      contextId="c2"),

    Q(3, "א", "computation", "alu_arith", 10,
      "בעזרת רכיבי 1 bit Full Adder, MUX ו-NOT בנה המעגל המבצע את הפעולות הבאות:\n"
      "```\nS2 S1 S0  Output     Microoperation\n0  0  0   R = A + B  ADD A + B\n0  0  1   R = A + 1  INCREMENT A\n0  1  0   R = A - 1  DECREMENT A\n0  1  1   R = A - B  SUBTRACT A - B\n"
      "1  0  0   R = B - 1  DECREMENT B\n1  0  1   R = B + 1  INCREMENT B\n1  1  0   R = Rll A  Rotate left A\n1  1  1   R = B      Transfer A\n```\n"
      "- כניסות: A (4 סיביות: A3...A0), B (4 סיביות: B3...B0).\n- אותות בקרה: S0, S1, S2.\n- התוצאה: R (4 סיביות: R3...R0).\n**הערה:** שרטט את המעגל רק עבור 2 סיביות (0, 1).",
      "הפתרון הרשמי עם תיקון: בסיבוב שמאלה סיבית $i$ של התוצאה היא $A_{i-1}$ (ולא $A_{i+1}$, שהוא סיבוב ימינה). המספור נקבע בשאלה: `A3...A0`, ואותו מעגל מבצע חיבור שבו הנשא נכנס בסיבית 0, ולכן A0 היא ה-LSB ו-A3 היא השמאלית.\n"
      "לכל סיבית Full Adder ושני מרבבים 8 ל-1 בכניסותיו, ו-`Cin = S0` בסיבית 0.\n"
      "```\nS2 S1 S0  X = MUX1      Y = MUX2  Cin  R\n0  0  0   A(i)          B(i)      0    A + B\n0  0  1   A(i)          0         1    A + 1\n"
      "0  1  0   A(i)          1         0    A - 1\n0  1  1   A(i)          not B(i)  1    A - B\n1  0  0   B(i)          1         0    B - 1\n"
      "1  0  1   B(i)          0         1    B + 1\n1  1  0   A(i-1 mod 4)  0         0    rotate left A\n1  1  1   A(i)          1         1    A\n```\n"
      "עבור 2 הסיביות: בסיבוב הכניסה של MUX1 בסיבית 0 היא `A3`, ובסיבית 1 היא `A0`. הנשא `C1` עובר מ-FA0 ל-FA1.\n"
      "הערה: בשורה `111` יש סתירה בשאלה (`R = B` מול Transfer A). הפתרון הרשמי בחר Transfer A. אם הכוונה `R = B`, מזינים `X = B(i)`.",
      [("מבנה: FA ומרבבים", 3), ("טבלת X, Y, Cin לפעולות החשבון", 4), ("חיווט הסיבוב שמאלה", 3)],
      ["לבלבל בין סיבוב שמאלה לימינה: שמאלה פירושו $R_i = A_{i-1}$."],
      [ch("מה מזינים ל-X בסיבית $i$ בסיבוב שמאלה, כאשר A3 היא ה-MSB (השמאלית)?", "$A_{i-1}$", ["$A_{i+1}$", "$A_i$"], "כל סיבית זזה מקום אחד כלפי ה-MSB."),
       ch("מה מזינים ל-`R0` בסיבוב שמאלה של 4 סיביות?", "`A3`", ["`A1`", "`0`"], "בסיבוב ה-MSB חוזר ל-LSB."),
       ch("אילו ערכי Y ו-Cin נותנים $A + 1$?", "Y = 0, Cin = 1", ["Y = 1, Cin = 0", "Y = 1, Cin = 1"], "$A + 0 + 1$.")],
      fixed=True),

    Q(3, "ב", "computation", "alu_arith", 5,
      "(המשך למעגל ה-ALU בעל הפעולות ADD, INCREMENT, DECREMENT, SUBTRACT, Rotate left, Transfer.)\n"
      "מה הפעולה הכי מהירה מהטבלה הנ\"ל במעגל שלך? נמק.",
      "**Rll A** (סיבוב שמאלה): אין בה מעבר נשא בין ה-Full Adders (Y=0 ו-Cin=0), ולכן לא צריך להמתין להתפשטות הנשא. "
      "כל סיבית מוכנה אחרי מרבב ו-FA אחד.",
      [("זיהוי הסיבוב", 2), ("נימוק: אין התפשטות נשא", 3)],
      ["לבחור Transfer דרך `A + 1111 + 1`: שם נשא עובר בין כל הסיביות."],
      [ch("מה קובע את ההשהיה הארוכה ביותר בפעולות החשבון?", "התפשטות הנשא בין ה-Full Adders", ["מספר אותות הבקרה", "מספר הכניסות ל-B"],
          "כל FA ממתין לנשא של קודמו."),
       ch("איזו פעולה היא המהירה ביותר?", "Rll A", ["A - B", "A + B", "A - 1"], "אין נשא.")]),

    Q(4, None, "code", "microprog", 20,
      "עבור המחשב מסוג MICROPROGRAMMED כתוב מיקרו-תוכנית סימבולית כדי להוסיף את ההוראה SHLR (SHIFT LOGIC LEFT / RIGHT) עם OPCODE 1100:\n"
      "```\nSymbol  Opcode  Symbolic Function\nSHLR    1100    If (AC < 0) then M[EA] <- SHL M[EA]\n                Else             M[EA] <- SHR M[EA]\n\n"
      "AC = 11010101, M[EA] = 10101110  ->  M[EA] = 01011100\nAC = 01010101, M[EA] = 10101110  ->  M[EA] = 01010111\n```",
      "קוראים את הנתון, ומחליטים לפי S (סימן ה-AC), שעדיין מכיל את הערך המקורי.\n"
      "```\nORG 48\nSHLR:  NOP    I  CALL INDRCT\n       READ   S  JMP LEFT     / DR <- M[EA], test the old AC\n       DRTAC  U  JMP NEXT\n       SHR    U  JMP STORE\nORG 90\n"
      "LEFT:  DRTAC  U  JMP NEXT\n       SHL    U  JMP NEXT\nSTORE: ACTDR  U  JMP NEXT\n       WRITE  U  JMP FETCH\n```\n"
      "הערה: AC נדרס במהלך הביצוע.",
      [("indirect וקריאת הנתון", 4), ("בדיקת סימן AC לפני שדורסים אותו", 6), ("שני ענפי ההזזה", 6), ("כתיבה וחזרה ל-FETCH", 4)],
      ["לטעון את הנתון ל-AC לפני שבודקים את סימן AC."],
      [ch("מדוע בודקים את S לפני DRTAC?", "DRTAC דורסת את AC שהתנאי תלוי בו", ["S בודק את DR", "READ משנה את סימן AC"], "התנאי הוא על ה-AC המקורי."),
       blank("השלימו את השורה שמסעפת להזזה שמאלה.",
             ["NOP I CALL INDRCT", "___", "DRTAC U JMP NEXT", "SHR U JMP STORE"], "READ S JMP LEFT", ["READ Z JMP LEFT", "READ I JMP LEFT", "READ U JMP LEFT"],
             "S=1 כש-AC שלילי."),
       ch("`AC` שלילי ו-`M[EA] = 8001H`. מה ייכתב בזיכרון?", "`0002H`", ["`4000H`", "`0003H`", "`C000H`"], "הזזה לוגית שמאלה.")]),

    Q(5, "א", "computation", "cache", 15,
      "הנח שלמחשב יש DATA CACHE (מסוג 2 WAYS ASSOCIATIVE MAPPED עם LRU REPLACEMENT) הכולל סה\"כ 256 בתים מחולקים ל-8 BLOCKs.\n"
      "- חשב את גודל ה-TAG (הנח שלמחשב יש 32 סיביות כתובת).\n- חשב את ה-HIT RATE בביצוע הלולאה להצגת התוצאות **בלבד**.\n"
      "- תאר את התוכן של ה-CACHE אחרי מילוי שני BLOCK-ים בלבד.\n"
      "**הערות:** כתובת התחלתית של המערך DIF (כלומר `divcd`) היא `20155020H`. כל נתון `divcd[i]` הוא REAL SINGLE PRECISION (32 סיביות). "
      "לפני ביצוע הלולאה אין נתונים מסוג `divcd[i]` ב-CACHE.",
      ""
      "**TAG:** בלוק של $256/8 = 32$ בתים ($5$ סיביות), $8/2 = 4$ קבוצות ($2$ סיביות): $TAG = 32 - 2 - 5 = 25$.\n"
      "**HIT RATE:** הכתובת `20155020` מיושרת לבלוק, ולכן $8$ איברים בבלוק. $100 = 12 \\cdot 8 + 4$, כלומר $13$ החטאות:\n"
      "$$HitRate = \\frac{12 \\cdot 7 + 3}{100} = 87\\%$$\n**אחרי שני בלוקים:**\n"
      "```\nset  block  data           LRU\n0    0, 1   -              -\n1    2      divcd[0..7]    0\n1    3      -              -\n"
      "2    4      divcd[8..15]   0\n2    5      -              -\n3    6, 7   -              -\n```\nהערה: בטבלה הרשמית האיברים ממוספרים 1 עד 16. אלה אותם 16 איברים, אבל לפי הקוד המערך מתחיל ב-`divcd[0]`.",
      [("גודל TAG", 4), ("HIT RATE", 6), ("תוכן שני הבלוקים ומוני LRU", 5)],
      ["לשים את הבלוק השני באותה קבוצה: בלוקים עוקבים בזיכרון ממופים לקבוצות עוקבות."],
      [nm("מהו גודל ה-TAG בסיביות?", 25, "$32-2-5$."),
       nm("לאיזו קבוצה נטען `divcd[0]`?", 1, "`0x20` בתוך הכתובת: סיביות 6-5 הן `01`."),
       nm("כמה החטאות יש בלולאה?", 13, "12 בלוקים מלאים ועוד חלקי."),
       nm("מהו ה-HIT RATE באחוזים?", 87, "$87/100$.")],
      contextId="c5"),

    Q(5, "ב", "code", "parallel", 10,
      "הסבר איך ניתן לשפר זמן ביצוע קטע התכנית הנ\"ל בעזרת PARALLEL COMPUTING ו/או שינוי סדר ההוראות.\n"
      "**הערה:** התייחס ל-PIPELINE, SUPERSCALAR, MIMD, Domain/Functional Decomposition.",
      "הפתרון הרשמי עם תיקון: בפתרון הרשמי `divcd` מחושב בלולאה נפרדת עם הערכים **הסופיים** של `sumc`, `sumd` (וההדפסה אף לפניה), ולכן התוצאות משתנות.\n"
      "- **Functional decomposition / MIMD:** `suma, sumb, difab, sumab` אינם תלויים ב-`sumc, sumd, divcd, mulcd`. ליבה לכל קבוצה:\n"
      "```\n" + FIXPAR + "\n```\n"
      "- **Superscalar:** בתוך איטרציה, `divcd` ו-`mulcd` בלתי תלויים זה בזה, ו-`difab` ו-`sumab` כך גם.\n"
      "- **Pipeline:** כדאי להרחיק הוראות תלויות זו מזו (שינוי סדר) כדי לצמצם השהיות.\n"
      "- **Domain decomposition:** חלוקת האיטרציות בין ליבות דורשת קודם לחשב את הסכום המצטבר ההתחלתי של כל קטע, כי כל איטרציה תלויה בקודמותיה.",
      [("פירוק לקבוצות בלתי תלויות", 4), ("שמירה על התלויות בתוך כל קבוצה", 3), ("התייחסות ל-pipeline ו-superscalar", 3)],
      ["לחלק את האיטרציות בין ליבות בלי לטפל בסכומים המצטברים."],
      [ch("אילו שתי הוראות אפשר לבצע במקביל באותה איטרציה?", "חישוב `divcd[i]` וחישוב `mulcd[i]`",
          ["`suma += a[i]` והחישוב של `difab[i]`", "`sumc += a[i]*i` והחישוב של `divcd[i]`"], "בשאר הזוגות השנייה תלויה בראשונה."),
       ch("מדוע חלוקה פשוטה של האיטרציות בין ליבות שגויה כאן?", "הסכומים מצטברים מאיטרציה לאיטרציה", ["המערכים קצרים מדי", "אי אפשר לחלק לולאת `for`"],
          "יש תלות בין איטרציות."),
       order("סדרו את שורות הלולאה של הליבה השנייה.", ["sumc += a[i] * i; sumd += a[i] - i;", "divcd[i] = sumc / sumd; mulcd[i] = sumc * sumd;"],
             "קודם מעדכנים את הסכומים ואז משתמשים בהם.", code=True)],
      fixed=True, contextId="c5"),
]

contexts = {
    "c2": {"kind": "text", "title": "שאלה 2 - המחשב הבסיסי",
           "text": "במחשב הבסיסי (HARDWARE WIRED) תוכן האוגר PC הוא `22F` ותוכן הזיכרון הוא:\n"
                   "```\nכתובת  22F   32F   42F\nתוכן   C42F  442F  432F\n```"},
    "c5": {"kind": "code", "title": "שאלה 5 - קטע תכנית", "code": PROG},
}
exam = {"examCode": CODE, "examLabel": "2015 סמסטר א' מועד ב'", "year": 2015, "examDate": "23.2.2015",
        "sourceFile": CODE + " exam", "solutionFile": CODE + " solution", "contexts": contexts, "questions": questions}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(exam, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("wrote %s: %d questions" % (OUT.name, len(questions)))
