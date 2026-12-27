---
layout: ../../layouts/Post.astro
date: 2026-12-27
title: 'Cold chain records: what an auditor expects from temperature data'
summary: A cold room that held its temperature is not enough. The operator must be able to show it, with complete records, calibrated sensors and proof of what was done when a limit was passed.
topic: Buildings
order: 17
minutes: 5
related:
  - { label: 'Cold room and warehouse', href: '/solutions/buildings/coldroom/' }
  - { label: 'Data centre and server room', href: '/solutions/buildings/datacentre/' }
  - { label: 'Security and data', href: '/platform/security-and-data/' }
---

Food, medicines and vaccines are stored cold because warmth damages them in ways that cannot always be seen. An auditor, a customer or an insurer therefore asks for evidence that the temperature was held for the whole period of storage. The evidence is the record.

## What a good record has

1. **Completeness.** Readings at a fixed interval, with no gaps. A missing night is the first thing an auditor notices.
2. **Correct time.** Each reading carries the time it was taken, from a clock that is kept right.
3. **Known accuracy.** Each sensor has a calibration certificate that traces to a national standard, and a date for the next calibration.
4. **Integrity.** Readings cannot be edited after the event, and any change to settings is logged with the person and the time.
5. **Excursions and actions.** For each time a limit was passed: when it started, how long it lasted, how far it went, who was told and what was done.
6. **Retention.** Records are kept for the period your customers and regulators require, and can be produced on request.

A paper chart or a weekly download from a standalone logger can meet some of these. They struggle with the first and the fifth: a logger that failed is discovered at the next download, and it tells nobody when a limit is passed.

## Common ranges

| Store | Typical range |
|---|---|
| Chilled food, many medicines and vaccines | 2 to 8 °C |
| Frozen food | −18 °C or below |
| Controlled room temperature for medicines | 15 to 25 °C |

Use the ranges on the product label or in your quality system.

## Alarms that do not cry wolf

Every time the door opens, warm air enters and the air temperature near the door rises for a few minutes. The goods do not warm that quickly. A system that sends an alarm at each door opening teaches people to ignore it.

Two settings prevent this. An **alarm delay** raises the alarm only when the temperature stays beyond the limit for a set time. A **door sensor** lets the system tell a door left open from a cooling fault.

![Line chart of cold room temperature over a day](/img/solutions/coldroom/figure-1.webp)
*Example: short rises at door openings give no alert. A cooling failure in the evening does.*

## Where to put the sensors

Temperature is not even inside a store. The warmest places are usually near the door, at the top, and far from the cooling unit. A temperature mapping study, with many loggers over a day or more, finds the warm and cold points. Permanent sensors then go at those points.

## Why wireless sensors suit cold stores

Running cables into a working cold room means drilling insulated panels and stopping operations. Battery-powered sensors with a short-range radio avoid both. Three features matter.

- **Memory in the sensor**, so readings taken while the radio link is down are sent later and the record stays complete
- **A long battery life** with a low-battery alert, since batteries lose capacity in the cold
- **A probe on a lead** for freezers, so the electronics can sit outside the coldest air

## Power failure is the event that matters

Cooling stops when power fails, and so does any system that depends on mains power and the building network. Sensors with their own batteries and a gateway with a backup battery and cellular data keep recording, and the alarm still goes out. That is the hour in which the team can still move the goods.

BluGraph's cold room and warehouse solution uses battery-powered wireless sensors, a gateway with a 24-hour backup battery, and records ready for audits.
