# תכנות MIPS

## מה המבחן שואל
- **לכתוב לולאה על וקטור:** אתחול (`20B-A-Q3a`), החלפת חצאי מילה (`21A-A-Q3a`), כפל שני מספרים מהזיכרון (`21B-B-Q2b`).
- **לקרוא תוכנית נתונה:** תוכן הזיכרון בסוף (`24A-A-Q4a`, `25A-A-Q2a`, `26A-A-Q3a`), מה היא עושה (`SAMP-7-Q17`).
- **כתובת של הוראה** בזיכרון הקוד (`23A-B-Q1a`).
- **תאוריה:** מאפייני RISC, ‏CISC מול RISC (`22A-A-Q3a`, `SAMP-7-Q18`).

## המחשב
32 אוגרים של 32 סיביות. `$zero` תמיד 0; ‏`$t0`-`$t9` זמניים; `$s0`-`$s7` שמורים; `$a0`-`$a3` ארגומנטים; `$ra` כתובת חזרה. זיכרון לפי **בתים**; מילה היא 4 בתים; **כל הוראה 4 בתים**.

**RISC:** מעט הוראות, פשוטות, באורך קבוע (32 סיביות); רק `load` ו-`store` ניגשות לזיכרון; הרבה אוגרים כלליים (אין צובר); בקרה hardwired; נוח ל-pipeline. **CISC:** הרבה הוראות מורכבות באורך משתנה, הרבה שיטות מיעון, חשבון ישירות מול הזיכרון.

## מבנה תוכנית
```asm
.data
val:  .word 10          # one word with value 10
vec:  .space 40         # 40 bytes = 10 words
.text
_start:
      la   $t1, vec     # address of vec
      lw   $t4, val     # value of val
```

## הוראות
```
lw  rt, off(rs)    rt = M[rs+off]        sw  rt, off(rs)    M[rs+off] = rt
lb / sb            one byte              li  rt, k          rt = k
la  rt, label      rt = address          move rt, rs        rt = rs

add/sub rd,rs,rt   addi rt,rs,k          addu/subu          no overflow exception
and/or rd,rs,rt    andi/ori              mult rs,rt -> Hi,Lo ; mflo rd ; mfhi rd
div  rs,rt         Lo = quotient, Hi = remainder
slt  rd,rs,rt      rd = 1 if rs < rt (signed), else 0

sll  rd,rt,n       shift left            srl rd,rt,n        logical right (0 enters)
sra  rd,rt,n       arithmetic right (sign kept)
sllv/srlv/srav rd,rt,rs                  shift amount in register rs

beq/bne rs,rt,L    j L                   jal L (ra = return) ; jr $ra
```
`sll`, ‏`srl`, ‏`sra` והגרסאות עם `v` מבוצעות ב-**barrel shifter** (כל כמות במחזור אחד).

**שיטות מיעון:** `lw $t0, val` ישיר (תווית); `lw $t0, ($t1)` עקיף דרך אוגר; `lw $t0, 8($t1)` בסיס ועוד היסט.

## תבנית לולאה
```asm
      la   $t1, vec
      li   $t4, 10          # counter
Loop: lw   $t0, 0($t1)
      # ... work on $t0 ...
      sw   $t0, 0($t1)
      addi $t1, $t1, 4      # next word
      addi $t4, $t4, -1
      bne  $t4, $zero, Loop
```
עם אינדקס `i`: ‏`sll $t5, $t0, 2` (כלומר $4i$), ‏`add $t2, $a0, $t5`, ‏`slt $t3, $t0, $a1`, ‏`bne $t3, $zero, Loop`.

**החלפת שני חצאי המילה** (`12345678` הופך ל-`56781234`):
```asm
srl  $t2, $t1, 16      # upper half moves down
sll  $t3, $t1, 16      # lower half moves up
or   $t1, $t2, $t3
```

## זיכרון: Little Endian
הבית הנמוך (LSB) נמצא בכתובת הנמוכה. הבתים `80 81 82 83` מכתובת $A$ הם המילה `0x83828180`. כדי לקבוע ערך עם סימן בודקים את סיבית 31 ולוקחים משלים ל-2. חיבור מספר קטן למילה משנה רק את הבית הנמוך, כל עוד אין ממנו נשא: `0A0A0A0A` ועוד 1 הוא `0A0A0A0B`.

## מתכון לקריאת תוכנית
1. רשמו את ערכי ההתחלה של האוגרים ואת מספר האיטרציות (מהמונה).
2. שימו לב אם אוגר שמשמש להזזה או לחיבור **משתנה** בכל איטרציה.
3. הריצו 2-3 איטרציות, מצאו את הדפוס, וכתבו לכל איבר את הערך.
4. אם שואלים על בתים, פרקו כל מילה ל-4 בתים (נמוך ראשון).
5. ספרו כמה מילים באמת נכתבות: ייתכן שאחת חורגת מהשטח שהוקצה ב-`.space`.

**כתובת הוראה:** $start+4(n-1)$ להוראה מספר $n$. ‏`la` היא הוראה מדומה שעשויה להתורגם לשתיים (`lui`, `ori`): אם מניחים שורה אחת להוראה, כתבו זאת.

## מלכודות
> 🪤 לקדם מצביע למילים ב-1 במקום ב-4.

> 🪤 לבלבל `srl` (נכנסים אפסים) עם `sra` (נכנס הסימן).

> 🪤 לשנות את האוגר `i*4` ואז להשתמש בו כערך: חשבו את הערך מ-`i`.

> 🪤 `.space 40` הם 40 **בתים**, כלומר 10 מילים.

> 🪤 `mflo` מחזירה רק את 32 הסיביות הנמוכות של המכפלה.

## דוגמה פתורה
```asm
.data
vec:  .space 16              # 4 words: 3, -5, 0, -8
.text
      la   $t1, vec
      li   $t4, 4
Loop: lw   $t0, 0($t1)
      slt  $t2, $t0, $zero    # negative?
      beq  $t2, $zero, Skip
      sub  $t0, $zero, $t0
      sw   $t0, 0($t1)
Skip: addi $t1, $t1, 4
      addi $t4, $t4, -1
      bne  $t4, $zero, Loop
```
התוכנית מחליפה כל איבר בערכו המוחלט: בסוף `3, 5, 0, 8`. המילה השנייה הייתה `FFFFFFFB`, כלומר הבתים `FB FF FF FF`, ועכשיו `05 00 00 00`. אם `vec` בכתובת `0x10010000` וההוראה הראשונה (`la`) בכתובת `0x00400000`, ההוראה `sub` (השישית) בכתובת `0x00400014`.
