---
layout: ../../layouts/Post.astro
title: 'Dual network connectivity: why two SIMs matter for real-time action'
summary: An alarm that arrives an hour late is a report, not a warning. This article explains how dual-SIM gateways, a sound connection strategy and decisions made at the site keep a sensing system useful when one network fails.
topic: Connectivity
date: 2026-12-27
order: 5
minutes: 6
related:
  - { label: 'BLU EDGE gateways', href: '/products/blu-edge-gateway/' }
  - { label: 'BLU EDGE Relay Gateway', href: '/products/blu-edge-relay-gateway/' }
  - { label: 'Trade effluent', href: '/solutions/industry/effluent/' }
---

A water level station exists for the ten minutes in which a drain fills. A gas sensor exists for the moment the reading rises. If the cellular network is unavailable in exactly those minutes, the system has failed at its one purpose, however well it worked for the rest of the year.

Mobile networks are reliable, and they are not perfect. Planning for the gap is part of the design.

## Why a single connection fails

- **Coverage holes:** basements, plant rooms, tunnels, manholes and remote sites often have a weak signal from one operator and a usable signal from another.
- **Maintenance and outages:** every operator takes cells out of service for work, and faults do happen.
- **Congestion:** during a storm or a public event, many devices and phones use the same cell.
- **Changes over time:** a new building can block a signal that was good when the station was installed.
- **Account and SIM faults:** an expired plan or a failed SIM card stops a station as surely as a broken antenna.

Most of these affect one operator at a time. That is the reason a second network helps so much.

## What dual SIM gives you

A dual-SIM gateway holds two SIM cards, usually from two different operators. It uses one, and changes to the other when the first cannot connect.

The two SIMs should be truly independent. Two SIMs from the same operator, or from a reseller that uses the same radio network, protect against a failed card and little else.

## Connection strategies

Having two SIMs is the simple part. The behaviour of the gateway decides how well they work.

| Strategy | How it works | Good for |
|---|---|---|
| Primary and backup | Use SIM 1; change to SIM 2 after repeated failures; return later | Most stations; keeps data cost on one plan |
| Best signal | Measure both networks and use the stronger | Sites where signal changes through the day |
| Change on any failure | Change SIM at the first failed attempt | Alarm-critical sites; uses more power and data |

Good practice in any strategy:

- **Retry before changing.** One failed attempt is often a brief fault. A few attempts with a growing delay avoid needless changes.
- **Do not flap.** After changing, stay on the new network for a minimum time. Changing back and forth wastes power and can lose messages.
- **Test end to end.** Being registered on a network is not proof that data reaches the cloud. The gateway should confirm that the platform has answered.
- **Report the change.** The platform should show which SIM is in use and the signal on it, so a failing SIM is replaced before the second one is needed in earnest.
- **Fall back in technology as well.** Low-power networks such as NB-IoT and LTE-M suit sensors well. A gateway that can also fall back to another mode has one more path.

## Connectivity is only one of three layers

A second SIM lowers the chance of being offline. It cannot make that chance zero. A complete design has three layers.

**1. Store and forward.** While offline, the gateway keeps every reading with its time. When the connection returns, it sends them all. The record has no gap, and the reports stay complete.

**2. Decisions at the site.** Actions that must not wait should not depend on the network at all. A gateway with relay outputs can check a limit every few seconds and switch a siren, a light or a shut-off valve by itself. The cloud is told as soon as it can be reached.

**3. A watch from the cloud side.** If a station stops reporting, the platform should say so. An offline alert turns a silent failure into a job for the maintenance team.

| Situation | Single SIM, no local logic | Dual SIM, store and forward, local action |
|---|---|---|
| One operator is down for 30 minutes | No data and no alarm for 30 minutes | Changes network; alarms continue |
| Both networks are down | No data; the readings are lost | Readings stored; local siren or valve still acts |
| The station loses power or fails | Nobody knows | The platform raises an offline alert |

## Why this matters for real-time action

The value of a reading falls quickly with time. A flood alarm is useful while a road can still be closed. A trade effluent alarm is useful before the water leaves the site. A cold room alarm is useful while the goods can still be moved.

For this reason, the measure that matters is not average uptime over a year. It is whether the alarm arrived in the minutes when it was needed. Design for that question, and test it: pull out a SIM during commissioning and watch what the system does.

## How BLU EDGE handles it

BLU EDGE gateways are built around these three layers.

- **Dual SIM with automatic changeover:** the gateway changes to the second SIM after repeated connection failures. On the Relay Gateway, the change is made by hardware SIM switching.
- **Low-power cellular:** NB-IoT and LTE-M, with fallback to an older network mode.
- **No data gaps:** readings are stored during an outage and sent when the connection returns.
- **Action at the site:** relay outputs let the gateway act on a limit without the network.
- **Health reported to the cloud:** signal, supply voltage and connection status are sent with the data, and the BluLog platform raises an offline alert if a gateway stops reporting.
- **Proved before delivery:** each unit is bench tested for SIM changeover and for data recovery after an outage, and the results are supplied with it.

## Checklist for a specification

1. Two SIM slots, with SIMs from two independent operators
2. Automatic changeover, with a stated rule for when it happens
3. Readings stored during an outage and sent afterwards, with their original times
4. Local action by relay for limits that must not wait
5. An offline alert from the platform
6. A changeover test in the acceptance procedure
