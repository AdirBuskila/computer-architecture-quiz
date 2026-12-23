# USB / NRZI convention of this course (settled for all codes)

**Answer: one convention explains the slides and every USB line except three. Those three (20A-A, 25A-A, 26A-B) fit no convention: they are slips.
`archlib.usb()` / `archlib.nrzi(level=1)` implements the convention correctly.**

## The convention
| item | rule | source |
|---|---|---|
| NRZI | data 1 = no change, data 0 = change | slide 51, flip-flop table on slide 64 |
| level before the first data bit | 1 | slide 52 "(sync)1", 20A-A Q1d note ("after the run of 1 of SYNC"), 15A-A Q1c and SAMP-7 Q21 ("assume initial state 1") |
| the leading 1 that is drawn | the sync/idle level, written apart ("1(sync)", "start 1"). It is NOT a data bit and NOT part of the byte | slide 52 and all official lines |
| bit order in a byte | LSB first | slides 52, 53, 68 |
| 16-bit word | the whole word LSB first, so the LOW byte goes first (same as little endian) | slide 52, 20B-A, 22A-A, 24A-A, 25A-A |
| stuffing | a 0 after six consecutive 1s, before NRZI | slides 51, 52, 24A-A, 20B-A |
| CRC | token (and SOF): CRC5 = x^5+x^2+1. Data: CRC16 = x^16+x^15+x^2+1. Handshake: none. There is no CRC15 in the course | slides 54, 61, 67 |
| PID as hex (slide 55) | [PID nibble][its complement]: OUT 1E, IN 96, SOF 5A, SETUP D2, DATA0 3C, DATA1 B4, DATA2 78, MDATA F0, ACK 2D, NAK A5, STALL E1, NYET 69, ERR C3, SPLIT 87, PING 4B | slide 55; 23A-B prints DATA0 = 3C |
| PID on the wire (slide 57) | PID nibble LSB first, then the complement LSB first: DATA0 1100 0011, ACK 0100 1011, OUT 1000 0111, IN 1001 0110 | slide 57 |
| PID validity | the two nibbles sum to 15. Bit order and nibble order do not change this verdict | 20A-A, 22A-A |

Trap: the hex of slide 55 has its nibbles swapped relative to the standard byte (DATA0: 3C here, C3 in the USB standard). Sending 3C as an ordinary
byte LSB first gives 0011 1100, but slide 57 gives 1100 0011. For a PID follow slide 57 and add a "הערה".
For contrast, I2C is MSB first, and the official answers send the HIGH byte of a word first (20A-A, 20B-A, 24A-A, 25A-A).

## Official line against archlib (level 1, sync bit left out)
| source | data, LSB first | official NRZI | archlib | result |
|---|---|---|---|---|
| slide 52 | 1011111111011001 | 10000000111000100 | same | match (stuffed) |
| 17B-A, 000A | 0101 0000 0000 0000 | 0011 0101 0101 0101 (0101) | 0011 0101 0101 0101 | match; 4 extra zero bits were written |
| 20B-A, FF35 | 1010 1100 1111 1111 | 1001 1101 1111 11000 | same | match (stuffed) |
| 22A-A, F1F2 | 0100 1111 1000 1111 | 0010 0000 0101 1111 | same | match |
| 24A-A, 07EB | 1101 0111 1110 0000 | 1100 1111 1110 1 0101 | same | NRZI match (stuffed); but 2024 = 07E8, not 07EB, so the data is a slip |
| 15A-A, 55 76 | 0101 0101 0111 0110 (printed order) | 0011 0011 0000 1110 | same for that order | match on level and rule; the bits are taken MSB first. The question asks for an NRZI code, not for USB |
| 25A-A, C3C2 | 0100 0011 1100 0011 | 0010 1011 1101 0111 | 0010 1000 0010 1000 | SLIP: right for 6 bits, then a false toggle and everything after it is inverted |
| 26A-B, D7D6D5D4 | 0010 1011 1010 1011 ... | 0110 0001 100... | 0110 0111 1001 1000 ... | SLIP: right for 5 bits, no level or bit order gives the rest |
| 20A-A, 9392 (decoding) | line 0100 1001 1100 1001 | 0010 0101 1101 1011 | 0001 0010 1101 0010 | SLIP, see below |

20A-A: the first byte 00100101 is what comes out if the first line bit is taken as the starting level (the output is shifted by one bit). The question's own
note gives the level (1), so that reading is excluded; and the same reading gives 1010010 for the rest, not 11011011. The official hex (D3) does not match
its own bits (11011011 = DB) either. The verdict "not a valid PID" is right in every reading (4+8 = 12, A+4 = 14).
