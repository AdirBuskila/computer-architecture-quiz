# דף נוסחאות וטבלאות

## המחשב הבסיסי (מילה 16, כתובת 12)
פורמט: I (ביט 15), opcode (14-12), כתובת (11-0).

| הוראה | קוד ישיר / עקיף | שעונים | ביצוע מ-T4 |
|---|---|---|---|
| AND | 0 / 8 | 6 | DR←M[AR]; AC←AC∧DR |
| ADD | 1 / 9 | 6 | DR←M[AR]; AC←AC+DR, E←carry |
| LDA | 2 / A | 6 | DR←M[AR]; AC←DR |
| STA | 3 / B | 5 | M[AR]←AC |
| BUN | 4 / C | 5 | PC←AR |
| BSA | 5 / D | 6 | M[AR]←PC, AR←AR+1; PC←AR |
| ISZ | 6 / E | 7 | DR←M[AR]; DR←DR+1; M[AR]←DR, ואם DR=0: PC←PC+1 |

הוראות אוגר וקלט/פלט: **4 שעונים**.
```
CLA 7800  CLE 7400  CMA 7200  CME 7100  CIR 7080  CIL 7040  INC 7020
SPA 7010  SNA 7008  SZA 7004  SZE 7002  HLT 7001
INP F800  OUT F400  SKI F200  SKO F100  ION F080  IOF F040
```
```
R'T0: AR<-PC      R'T1: IR<-M[AR], PC<-PC+1  R'T2: AR<-IR(0-11), I<-IR(15), decode
D7'IT3: AR<-M[AR]
T0'T1'T2'(IEN)(FGI+FGO): R<-1
RT0: AR<-0, TR<-PC   RT1: M[AR]<-TR, PC<-0   RT2: PC<-PC+1, IEN<-0, R<-0, SC<-0
```
```
READ    = R'T1 + D7'IT3 + (D0+D1+D2+D6)T4
WRITE   = RT1 + (D3+D5)T4 + D6T6
CLR(SC) = (D0+D1+D2+D5)T5 + (D3+D4)T4 + D6T6 + RT2 + D7T3
LD(DR)  = (D0+D1+D2+D6)T4      INR(DR) = D6T5
CIR: E -> AC(15) -> ... -> AC(0) -> E       CIL: E <- AC(15) <- ... <- AC(0) <- E
```
חיסור: `CMA`, `INC`, `ADD X` נותן X-AC. תת-שגרה: `BSA S`, חזרה `BUN S I`. דילוג על ההוראה הבאה: `SPA` אם AC חיובי או 0, `SNA` שלילי, `SZA` אם AC=0, `SZE` אם E=0, `SKI`/`SKO` אם הדגל 1. מיעון עקיף לא מוסיף שעונים.

## Microprogrammed
הוראה: I (ביט 15), opcode (14-11), כתובת (10-0). שגרת ההוראה מתחילה בכתובת $4\cdot opcode$.

מיקרו-הוראה 20 סיביות: F1(3) F2(3) F3(3) CD(2) BR(2) AD(7).
```
     000  001    010    011     100    101    110    111
F1   NOP  ADD    CLRAC  INCAC   DRTAC  DRTAR  PCTAR  WRITE
F2   NOP  SUB    OR     AND     READ   ACTDR  INCDR  PCTDR
F3   NOP  XOR    COM    SHL     SHR    INCPC  ARTPC  -
SUB: AC<-AC-DR   READ: DR<-M[AR]   WRITE: M[AR]<-DR   aTb: b<-a (DRTAC: AC<-DR)
CD: U=00  I=01 (DR bit 15)  S=10 (AC sign)  Z=11 (AC=0)
BR: JMP=00  CALL=01  RET=10  MAP=11
FETCH  (64):  PCTAR U JMP NEXT;  READ,INCPC U JMP NEXT;  DRTAR U MAP
INDRCT (67):  READ U JMP NEXT;   DRTAR U RET        start: NOP I CALL INDRCT
MAP: CAR = 0 opcode(4) 00
```

## MIPS
אוגרים של 32 סיביות, זיכרון לפי בתים, מילה והוראה 4 בתים. הוראה מספר $n$ בכתובת $start+4(n-1)$.
```
lw rt,off(rs)   sw rt,off(rs)   la rt,label   li rt,k   move rt,rs
add/sub/and/or rd,rs,rt         addi rt,rs,k  slt rd,rs,rt   (rd=1 if rs<rt)
sll/srl/sra rd,rt,n             sllv/srlv/srav rd,rt,rs      (sra keeps the sign)
mult rs,rt -> Hi,Lo   div rs,rt: Lo=quotient, Hi=remainder   mflo rd   mfhi rd
beq/bne rs,rt,L   j L   jal L (return address in $ra)   jr $ra
```

## ייצוג מספרים
- משלים ל-2 ב-$n$ סיביות: $-2^{n-1}$ עד $2^{n-1}-1$. שלילי: הפוך והוסף 1.
- **Little endian:** הבית הנמוך בכתובת הנמוכה. Big endian להפך.
- **IEEE-754 single:** S(1) E(8) F(23), $N=(-1)^S\cdot1.F\cdot2^{E-127}$. E=0: אפס / לא מנורמל. E=255: אינסוף (F=0) או NaN. double: 1, 11, 52, bias 1023.
- ASCII: `'0'`=30h, `'A'`=41h, `'a'`=61h.

## קודים לגילוי שגיאות
- Parity: even, מספר ה-1 כולל סיבית הביקורת זוגי. odd, אי זוגי.
- **Hamming (זוגי):** סיביות ביקורת במקומות 1, 2, 4, 8, 16. מספרן $r$ הקטן ביותר שמקיים $2^r\ge m+r+1$: ל-8 סיביות נתון 4 (סך הכול 12), ל-16 סיביות 5 (סך הכול 21). D0 הוא ה-LSB:
```
position  1  2  3  4  5  6  7  8  9  10 11 12
bit       P1 P2 D0 P4 D1 D2 D3 P8 D4 D5 D6 D7
P1: 1,3,5,7,9,11   P2: 2,3,6,7,10,11   P4: 4,5,6,7,12   P8: 8,9,10,11,12
```
Syndrome = סכום מספרי הביקורת שנכשלו (P2 ו-P8: מקום 10) = XOR של כל המקומות שבהם יש 1. זה מקום השגיאה. 0: תקין. חריג: במחרוזת תווים (`15A-A-Q1a`) הנתונים נכתבו כמו שהם, MSB משמאל במקום 3. כתבו באיזה סדר בחרתם.
- **CRC:** מוסיפים אפסים כמעלת הפולינום, חילוק XOR, השארית היא ה-CRC.

## תקשורת טורית
| | סוג | קווים | סדר |
|---|---|---|---|
| RS232 | אסינכרוני | RXD, TXD, GND | LSB |
| USB | אסינכרוני | Vcc, GND, D+, D- | LSB |
| I2C | סינכרוני | SCL, SDA | MSB |
| SPI | סינכרוני | SCLK, MOSI, MISO, SS | MSB |

```
RS232: 0(start) | 7/8 data LSB first | [parity] | 1(stop)     idle=1
       time = total bits / baud
I2C 7-bit:  S addr(7) R/W ACK data(8) ACK ... P     W=0, R=1, ACK=0
I2C 10-bit: S 11110 a9 a8 W ACK a7..a0 ACK data ACK ... P
USB:   SYNC | PID | ADDR(7) ENDP(4) CRC5   (token)
       SYNC | PID | DATA | CRC16           (data)
       SYNC | PID | FRAME(11) CRC5         (SOF)
       SYNC | PID                          (handshake)
PID hex (course table): OUT 1E  IN 96  SOF 5A  SETUP D2  DATA0 3C  DATA1 B4
                        ACK 2D  NAK A5  STALL E1
```
**USB:** קודם stuffing (0 אחרי שישה 1 רצופים), ואז NRZI: **0 הופך, 1 משאיר**, רמה התחלתית 1. מילה: הבית הנמוך קודם. ב-I2C הבית הגבוה קודם, וכתובת מעל 127 דורשת 10 סיביות.
CRC5 = $x^5+x^2+1$, CRC16 = $x^{16}+x^{15}+x^2+1$.
PID על הקו (לפני NRZI): OUT `1000 0111`, IN `1001 0110`, DATA0 `1100 0011`, ACK `0100 1011`. תקין: שני ה-nibbles משלימים (סכום 15).

## ALU ו-Booth
Full Adder: $S=A\oplus B\oplus C$, $C_{out}=AB+C(A\oplus B)$. חיסור: $A-B=A+\overline{B}+1$.

M הנכפל, Q הכופל, A מתחיל ב-0. $Q_0$ היא הסיבית הימנית של Q, ו-$Q_{-1}$ סיבית נוספת מימינה שמתחילה ב-0. לפי $(Q_0,Q_{-1})$: 10: $A\leftarrow A-M$. 01: $A\leftarrow A+M$. 00, 11: כלום. אחר כך הזזה אריתמטית ימינה של $A,Q,Q_{-1}$ יחד. $n$ צעדים, תוצאה $2n$ סיביות.

## Cache
```
blocks = size/block      sets = blocks/ways     block number = set*ways + way
offset = log2(block)     index = log2(sets)     TAG = 32 - index - offset
direct: ways=1           fully associative: sets=1
```
LRU: 0 = החדש, $w-1$ = נזרק. בלוק: TAG, V, LRU ($\log_2 w$ סיביות), ו-D רק ב-data cache עם write back.
$HitRate=hits/(hits+misses)$, $T_{avg}=hC+(1-h)M$ ($C$ זמן HIT, $M$ זמן MISS כולל עדכון).

## Pipeline (F D E M W)
$t_u$ זמן הוראה בלי pipeline, $k$ שלבים, $n$ הוראות שמתבצעות.
- $T=(k+n-1)\,t_u/k$. לא מאוזן: $t_{max}$ במקום $t_u/k$.
- בלי forwarding: E של צרכן אחרי W של יצרן (צמוד: 2 stalls, מרחק 2: 1, מרחק 3: 0).
- קפיצה: חיזוי נכון בלי הפסד. שגוי או בלי חיזוי: F הבא אחרי E. סטטי: אחורה נלקחת.
- בעיות: נתונים, בקרה, cache miss, ALU ארוך, מבנית.

## מקביליות
- Amdahl: $S=1/(a+(1-a)/N)$, מקסימום $1/a$. בעיה קבועה.
- Gustafson: $S=a+(1-a)N$. זמן קבוע. בשניהם $a$ הוא החלק הטורי.
- Flynn: SISD, SIMD (domain), MISD (functional), MIMD (שניהם).
- MESI: M (שלי, שונה), E (שלי, נקי), S (משותף, נקי), I. כתיבה: M אצלי, I אצל אחרים. קריאה של אחר: M, E הופכים ל-S.

## זיכרון, פסיקות, לוגיקה
- PUSH: SP קטן ואז כתיבה. POP: קריאה ואז SP גדל.
- 64 סיביות: בנק $BE_i$, $i$ = כתובת mod 8.
- פסיקה: סוף הוראה, שמירת PC, IEN=0, שגרה, שחזור, ION, חזרה. במחשב הבסיסי PC נשמר ב-`M[0]`, הביצוע עובר לכתובת 1, והחזרה `BUN 0 I`.
- דלגלגים: JK: $Q^+=JQ'+K'Q$. D: $Q^+=D$. T: $Q^+=T\oplus Q$. RS: $Q^+=S+R'Q$ (אסור $S=R=1$).
