---
title: An AM Radio, Drawn and Built
summary: An AM receiver I can explain one stage at a time, now at MK IV with a TA7642 receiver chip, a hand-wound ferrite antenna and a push-pull audio stage.
cover: ../../assets/images/radio-v4-board.jpg
coverAlt: MK IV of the radio on a breadboard with its ferrite antenna, tuning capacitor and speaker
tags:
- RF
- TA7642
- LTspice
- Resonant LC
- Hand-wound coils
started: Summer 2026
updated: '2026-12-22'
rev: MK IV
status: Receiving, antenna in progress
specs:
- - Receiver
  - TA7642
- - Antenna
  - Hand-wound ferrite coil, 360 µH in simulation
- - Tuning
  - 270 pF variable capacitor
- - Audio
  - LM358 buffer and volume, BD139/BD140 push-pull, 8 Ω speaker
- - Bench supplies
  - 1.3 V, 6 V and 12 V
short: AM Radio
---


## Why a Radio

A lot of the mystery of electronics lives in RF, and it is one of the most
misunderstood parts of electromagnetics. A radio uses a lot of fundamentals, it
isn't too complex to build from scratch, and at the end you can hear it. Anyone
can do it.

## MK I: Crystal Set

My first one was a crystal radio with a crystal earpiece, a big shelf coil and a
decade box for capacitance. Very rough.

![The capacitance decade box I used on the early radios](../../assets/images/decade-box.jpg)

## MK II: Adding an Op Amp

Next came a shelf coil with a poly varicon, an op amp and a speaker.

![MK II on a breadboard with its shelf coil](../../assets/images/radio-breadboard.jpg)

## MK III: Transistors, Drawn by Hand

MK III moved to a ferrite antenna, a transistor RF amplifier with two 2N2222
stages and an LM386 output, all running from 6 V.

![The hand-drawn MK III schematic](../../assets/images/radio-schematic-v3.jpg)

## The Antenna

I made my own core by gluing ferrite chokes onto a pen, then wound 70 turns of
wire on it with a 10-turn winding over the top. I was proud of the idea. It
turned out to be weaker than I wanted, so a better antenna is next.

![Gluing the ferrite chokes onto the pen](../../assets/images/chokes-gluing.jpg)

![Most of the chokes in place](../../assets/images/chokes-stacked.jpg)

![All the chokes glued](../../assets/images/chokes-glued.jpg)

![The wound choke antenna](../../assets/images/choke-antenna.jpg)

## Troubleshooting

I tested one part at a time. With a signal generator you can check the amplifier,
the tuner and the speaker separately. Parasitic capacitance was a nightmare, and
leaving out emitter resistors to stabilize the transistors made it much harder.


## MK IV: The Current One

The transistors varied too much, so a TA7642 radio chip now does the receiving.
One half of an LM358 buffers the audio, the other sets the volume, and a BD139
and BD140 push-pull pair drives the speaker.

![The MK IV schematic in LTspice](../../assets/images/radio-v4-schematic.jpg)

I simulated it first, with a musical scale on a 600 kHz carrier as the test signal.

![LTspice waveforms from the MK IV simulation](../../assets/images/radio-v4-sim.jpg)

Then I built it on the bench.

![MK IV under test on the bench](../../assets/images/radio-v4-bench-up.jpg)

## Where It Stands

I can hear a station. The antenna is still very weak, though, and the
signal-to-noise ratio is not where I want it, so the next improvement is on the
antenna side. I'm looking for ways to make a better, smaller homemade antenna.
