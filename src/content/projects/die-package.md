---
title: A Swappable Die Package
short: Die Package
summary: A PCB-based clamping package that lets you swap bare 6 mm dies in and out and plug them into a breadboard like an old DIP part.
result: Tested with a 6 mm diode, and it rectified.
tags:
- Semiconductor packaging
- PCB design
- Cleanroom
started: Fall 2026
updated: '2026-12-15'
status: Prototype tested
specs:
- - Die size
  - 6 mm square
- - Package
  - PCB-based clamp, swappable die
cover: ../../assets/images/die-pkg-front.jpg
coverAlt: The round green die package plugged into a breadboard, with a die visible in the middle
---

## The Problem

Say you make a diode, micro heater, BJT or capacitor on a die. It has no legs.
You could wire bond it into a complicated package, but then it stays there.

Once a die is bonded into a package like that, trying a different one means
starting over. I wanted to be able to swap them.

## The Idea

A clamping package made from circuit boards. Any 6 mm square die with its pads
in the same places can go in, get tested, and come back out. Pogo pins touch the
pads, and three screws clamp the stack together.

![The two boards, dies and hardware before assembly](../../assets/images/die-pkg-parts.jpg)

![An assembled package next to sample dies](../../assets/images/die-pkg-samples.jpg)

The same package can then serve diodes, micro heaters, transistors or
capacitors, as long as the die is the same size and its pads line up.

## The Hard Part

The hardest part was designing one package that would work with many different
kinds of dies. Making something universal comes with sacrifices.

## Where It Is

I designed it, ordered it and tested it with a 6 mm diode. Plugged into a
breadboard it behaved like any old DIP part. I plan to use one of these diodes
in my radio, which would put something I made in the cleanroom inside
something I built at home.

![The package standing in a breadboard](../../assets/images/die-pkg-angle.jpg)

![Measuring an experimental diode on a Keithley 2450 source meter](../../assets/images/diode-iv.jpg)
