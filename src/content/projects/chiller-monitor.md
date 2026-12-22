---
title: ESP32 Cleanroom Chiller Monitor
summary: An ESP32 monitor for a cleanroom chiller that measures temperature and flow and runs its own Wi-Fi access point.
result: Tested and working. It became teaching material and a lab manual of about 50 pages.
cover: ../../assets/images/esp-dev-board.jpg
coverAlt: An ESP development board on a breadboard with indicator LEDs and jumper wiring, a laptop showing code behind it
tags:
- ESP32
- Embedded C
- Sensor integration
- Wi-Fi
- Instrumentation
started: Spring 2026
updated: '2026-06-01'
status: Tested, not installed
specs:
- - Controller
  - ESP32
- - Sensors
  - Flow sensor, temperature probe
- - Network
  - Own Wi-Fi access point
- - Firmware
  - Embedded C
short: Chiller Monitor
---

## The Problem

The chiller's temperature and flow were not being measured accurately enough, and
there was no way to warn someone outside the cleanroom that something was wrong.

## What I Built

An ESP32 reads a flow sensor and a temperature probe, and I worked out the
plumbing to mount them. The ESP32 runs its own Wi-Fi access point, so you can
connect to it directly without depending on the building network.

## Testing It

The flow mechanics tested fine and everything worked. Putting it on the working
chiller would have taken a stack of paperwork, so it was never installed there.

## Turning It Into a Lesson

It still earned its place. I wrote a lab manual of about 50 pages, explaining
things intuitively, the way I like them explained. With it, students see how to
use an ESP32 as an IoT device with its own network, and how pipes, fittings and
other mechanical parts meet the electronics. It changed how we teach the way
chillers work.
