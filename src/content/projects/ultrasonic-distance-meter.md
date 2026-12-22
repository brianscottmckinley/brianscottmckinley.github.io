---
title: Ultrasonic Distance Meter
summary: My ECE design class board. An MSP430, an ultrasonic sensor and an LCD, laid out in Fusion 360.
result: Measures to about ±5 mm, out to roughly 2 m.
cover: ../../assets/images/ultrasonic-distance-meter.jpg
coverAlt: The finished ultrasonic distance meter board, silkscreened "Ultrasonic Distance Meter EEL3926", with two ultrasonic transducers, AA cells and a lit LCD
tags:
- MSP430
- Fusion 360
- PCB layout
- Power regulation
- Embedded C
started: Fall 2025
updated: '2025-12-01'
status: Fabricated and working
specs:
- - Controller
  - MSP430
- - Design tool
  - Fusion 360
- - Sensing
  - Ultrasonic transducers
- - Display
  - LCD
- - Power
  - AA cells, on-board regulation
- - Accuracy
  - About ±5 mm
- - Range
  - About 2 m
short: Ultrasonic Meter
---

## How It Works

The board sends out an ultrasonic pulse, times how long the echo takes to come
back, and turns that time into a distance on the LCD. It runs on AA cells with
its own power regulation on board, so it works away from the bench.

In testing it was good to about 5 mm and reached around 2 m. Uneven surfaces and
other ultrasonic noise can throw it off.

## The Class

Everyone in ECE Design was competing to have the best board. We used the parts
the class asked for, and I did the layout and assembly myself. I wanted it
ordered, symmetrical and easy to follow.

## The Power Regulators

The board has its own power regulators, and I laid them out myself. Here is one
in Fusion 360 and one under a thermal camera.

![Layout of one of my power regulators in Fusion 360](../../assets/images/fusion360-layout.jpg)

![Checking one of my power regulators with a thermal camera](../../assets/images/thermal-camera-board.jpg)

## What It Taught Me

I used 90 degree corners because I knew they wouldn't matter electrically at these
frequencies. They do matter for acid traps during fabrication, and 45 degree
traces are quicker to route anyway.

## What Came Next

The hardest part was meeting so many new things at once. People who knew what
they were doing and stayed positive made the difference, and showed me that how
you teach matters as much as what you teach. I went on to be an undergraduate
learning assistant for the course.
