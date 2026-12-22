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
  - Inline flow sensor, DS18B20 temperature probe
- - Network
  - Own Wi-Fi access point
- - Power
  - 5 V DC wall adapter
- - Firmware
  - Embedded C
short: Chiller Monitor
---

## The Problem

The chiller's temperature and flow were not being measured accurately enough, and
there was no way to warn someone outside the cleanroom that something was wrong.

## What I Built

An ESP32 watches the two things that describe the health of a cooling loop. Flow
rate shows that the pump is working and the lines are clear, and temperature
shows how much heat is being removed.

![Coolant loop between the chiller and the machine, with a temperature sensor and a flow sensor wired to a microcontroller](../../assets/images/chiller-loop.jpg)

The ESP32 runs its own Wi-Fi access point, so you can connect to it directly
without depending on the building network. Labs are electrically noisy, so it is
powered from a proper 5 V adapter instead of a computer's USB port.

## The Plumbing

Measuring the outside of a pipe lets the pipe and the room air bias the reading,
so the DS18B20 temperature probe sits in the water stream inside a threaded
thermowell, where it can be removed at any time. A turbine sensor measures flow.
Both mount on 1/2 inch NPT fittings with hydraulic quick connects, arranged so
the hoses can be joined straight back together without the sensors.

![Inlet modification: the flow sensor between two quick connects](../../assets/images/chiller-inlet.jpg)

![Outlet modification: the temperature probe on a tee between two quick connects](../../assets/images/chiller-outlet.jpg)

## The Wiring

The flow sensor runs from 5 V and sends pulses. A voltage divider brings them
down to a level the ESP32 can take, and a series resistor limits the current
into the pin.

![Wiring from the flow sensor through a voltage divider and current limiting resistor to the ESP32](../../assets/images/chiller-wiring.jpg)

## Testing It

The flow mechanics tested fine and everything worked. Putting it on the working
chiller would have taken a stack of paperwork, so it was never installed there.

## Turning It Into a Lesson

It still earned its place. I wrote a lab manual of about 50 pages, explaining
things intuitively, the way I like them explained. With it, students see how to
use an ESP32 as an IoT device with its own network, and how pipes, fittings and
other mechanical parts meet the electronics. It changed how we teach the way
chillers work.
