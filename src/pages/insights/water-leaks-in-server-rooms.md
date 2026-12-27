---
layout: ../../layouts/Post.astro
date: 2026-12-27
title: 'Water leaks in server rooms: why a sensing cable beats spot sensors'
summary: Water under a raised floor travels unseen until it reaches power. A sensing cable finds a leak anywhere along its length and reports the distance, so the team knows where to lift the tile.
topic: Buildings
order: 16
minutes: 5
related:
  - { label: 'Data centre and server room', href: '/solutions/buildings/datacentre/' }
  - { label: 'Cold room and warehouse', href: '/solutions/buildings/coldroom/' }
  - { label: 'Energy', href: '/solutions/buildings/energy/' }
---

Server rooms contain more water than most people expect. Cooling units produce condensate and have drain lines. Chilled water pipes run under the floor or above the ceiling. Humidifiers have supply lines. Sprinkler pipes pass overhead, and a wet room on the floor above is a risk nobody in the server room controls.

A raised floor hides all of it. Water spreads beneath the tiles, along cable trays, and is seen only when it reaches power or drips into the room below.

## Spot sensors and their limit

A spot sensor is a small probe on the floor. It reports water when water touches its contacts. It is cheap and simple, and it protects exactly one point.

Spot sensors suit places where water must collect at a known point: a drip tray under a cooling unit, a sump, the low corner of a room. Under a large floor, water can pass between two spot sensors and never touch either.

## Sensing cable

A leak-sensing cable is laid along the routes water is likely to take: around the cooling units, along the pipes, around the edge of the room. Water touching the cable at any point along its length raises the alarm.

Locating systems go one step further. The controller reports how far along the cable the water is, in metres. With a plan of the cable route, the alarm names the place.

![Plan of a server room with a leak-sensing cable and the leak position](/img/solutions/datacentre/figure-2.webp)
*Example leak map: the alarm gives the distance along the cable and the nearest equipment.*

| | Spot sensors | Sensing cable |
|---|---|---|
| Coverage | One point each | The whole cable length |
| Shows the place | Only by which sensor | Distance along the cable |
| Best for | Drip trays and sumps | Floors, pipe runs and room edges |
| After a leak | Wipe dry | Dry or replace the wet section |

Most rooms use both: cable under the floor and along pipes, and spot sensors in the drip trays.

## Where to lay the cable

1. Around each cooling unit and along its drain and supply pipes
2. Under chilled water pipes and valves
3. Around the edge of the room, where water from next door arrives
4. Under any pipe that crosses the room overhead, on the floor below it
5. At the lowest points of the floor

## An alarm nobody receives is not an alarm

A buzzer on a panel in a locked room at 3 am helps no one. The alarm must reach a person who can act, with the place of the leak in the message, and it should be repeated to someone else if nobody acknowledges it.

## Leaks are one of several things to watch

The same system should cover the other conditions that damage equipment.

- **Temperature at the racks**, at the air inlet of the servers, not only at the cooling unit. A failed unit shows first as a hot spot at the nearest racks.
- **Humidity:** too high risks condensation, too low risks static.
- **Power** to the room and its cooling
- **Hydrogen in battery rooms**, where charging can release gas

![Line chart of air temperature at two racks during a cooling failure](/img/solutions/datacentre/figure-1.webp)
*Example: a cooling unit fails. The rack nearest to it warms first.*

## A second pair of eyes

Many buildings already have a building management system. An independent system, with its own power and its own network connection, still earns its place. It keeps working when the building system or the building network is the thing that failed.

BluGraph's data centre and server room solution combines rack sensors, leak-sensing cable, power and water meters on one gateway with a backup battery and cellular data.
