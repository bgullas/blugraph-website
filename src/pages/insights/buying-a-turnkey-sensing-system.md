---
layout: ../../layouts/Post.astro
date: 2026-12-27
title: 'Buying a turnkey sensing system: what to put in the specification'
summary: Most disappointments with a sensing system trace back to something the specification left out. This checklist covers the items that decide whether the data can be relied on, from calibration to who owns the data.
topic: Buying guide
order: 20
minutes: 6
related:
  - { label: 'Services', href: '/services/' }
  - { label: 'BluLog cloud platform', href: '/platform/' }
  - { label: 'All solutions', href: '/solutions/' }
---

A specification that lists a sensor, a logger and "a web dashboard" will receive offers that all comply and differ widely in what they deliver. The purpose of the system is dependable data over several years. The specification should describe that result and the things that produce it.

## 1. Start with the decision

Write down what someone will do with the data. Close a road at a water level. Stop piling at a noise level. Move goods at a temperature. This fixes everything else: which measurement, how accurate, how often, how fast the alarm must arrive and who must receive it.

## 2. Measurement

- The parameter, its range and its unit
- Accuracy **as installed**, not only on the sensor data sheet, and how it will be shown on site
- The measuring and reporting intervals, and whether alarms are sent at once or with the next report
- The standard or class required, where one exists, such as Class 1 for sound level meters

## 3. Calibration and reference checks

- A calibration certificate for each sensor at delivery, traceable to a national standard
- The interval for recalibration, and who pays for it
- An on-site reference check at commissioning and at each maintenance visit

## 4. Power

- For solar stations: the number of days the station must run without sun
- For mains stations: the hours of backup battery
- Battery voltage reported with the data, and a low-battery alarm

## 5. Communications

- The networks to be used, and whether two SIMs from independent operators are required
- Readings stored during an outage and sent afterwards with their original times
- Any action that must work with no network, such as a siren or a valve

## 6. Alarms

- The levels, and who is told at each
- The channels: SMS, email or others
- Escalation when nobody acknowledges
- Alarms for the system itself: station offline, sensor fault, low battery
- A notice when readings return to normal

## 7. Data and platform

- Who owns the data. State that the customer does.
- Where it is stored, and for how long
- Export in an open format at any time, and a full export at the end of the contract
- An API for your other systems, with an interface document
- User roles, individual accounts, multi-factor sign-in and an audit log

## 8. Security

- Encryption from device to cloud and from cloud to user
- A separate identity for each device, which can be revoked
- Signed firmware, updated remotely
- No shared or default passwords

## 9. Installation and acceptance

- A site survey before design
- Method statements and safe work procedures for the installation
- An acceptance test that proves the whole chain: sensor, gateway, cloud, alarm message
- A test of the failure cases: pull out a SIM, disconnect a sensor, switch off the power
- Training and handover documents

## 10. Maintenance and service levels

- **Data availability**, as a percentage of expected readings received each month. This single figure measures the whole system.
- Response time to a fault, and time to restore
- The schedule of preventive maintenance and what each visit includes
- Spare parts held, and consumables included
- A monthly report of availability, faults and work done

## 11. The end of the contract

- Who owns the equipment
- Removal and reinstatement of the site
- Data export, then deletion on written confirmation

## One provider or several

A system can be bought as parts: sensors from one supplier, telemetry from another, software from a third and an installer to join them. Each part may be good. When data stops arriving, though, each supplier can show that its own part works, and finding the fault becomes the customer's task.

A turnkey contract places the whole chain with one provider, who is measured on the data delivered. If you buy this way, write the data availability figure into the contract. It is the term that makes the single responsibility real.

## A final test for any offer

Ask the supplier to describe, step by step, what happens in three cases: the network fails during an alarm, a sensor fails silently, and you ask for all your data back. Clear answers to these are a good sign for the rest.

BluGraph delivers its solutions turnkey, from design to maintenance for the contract term.
