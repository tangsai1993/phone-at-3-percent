# Design notes — Phone at 3%

A dying battery is the one moment a phone can be honest. The line
spends that moment on the 47 open tabs — a number specific enough to
feel true — and reframes them from "research" to "a cry for help",
which is the confession the owner would never make. Ending on a flat
"goodbye" after the dash sells the shutdown: the phone is not
negotiating, it is leaving.

Alternatives considered: a plea for the charger left in another room
(relatable, but no sting), and the phone listing its regrets like a
will (funny, but it needs more than one line to breathe). The tabs
joke is self-contained and instantly pictured.

Implementation: pure Node `main.ts`, no dependencies. Arrow-function
helpers resolve `MAKEFUN_OUTPUT_DIR` (current directory if unset or
blank), write the line to `entry.txt`, and print it to stdout.
