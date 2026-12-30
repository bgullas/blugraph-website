---
layout: ../../layouts/Post.astro
date: 2026-12-27
title: 'Trade effluent: why the shut-off decision belongs at the site, not in the cloud'
summary: Effluent outside its limits must be stopped before it enters the sewer. A decision that travels to a server and back can arrive too late, or not at all. The gateway at the site should make it.
topic: Industry
order: 18
minutes: 5
related:
  - { label: 'Trade effluent', href: '/solutions/industry/effluent/' }
  - { label: 'BLU EDGE Relay Gateway', href: '/products/blu-edge-relay-gateway/' }
  - { label: 'Industry and utilities', href: '/solutions/industry/' }
---

Factories that discharge used water from their processes into the public sewer must keep it within set limits. Acidic or alkaline water corrodes sewers and upsets the treatment works downstream, and the effect begins the moment the water leaves the premises.

## The compliance requirements, in outline

Singapore has published compliance requirements for trade effluent discharged into the public sewerage system. In summary:

- Trade premises must obtain a written approval from the authority before discharging.
- The effluent must comply with the limits in the Sewerage and Drainage (Trade Effluent) Regulations at all times.

Some of the main limits at the point of entry to the public sewer:

| Parameter | Limit |
|---|---|
| pH | Not less than 6 and not more than 9 |
| Temperature | Not more than 45 °C |
| Biochemical Oxygen Demand (5 days, 20 °C) | 400 mg/L |
| Chemical Oxygen Demand | 600 mg/L |
| Total Suspended Solids | 400 mg/L |
| Total Dissolved Solids | 3,000 mg/L |

The full list covers many other substances and metals. Check the current requirements and the conditions in your own written approval.

## pH is the parameter that moves fastest

Most of the limits change slowly and are checked by sampling. pH is different. A dosing pump that fails, an empty chemical tank or a batch released at the wrong time can take pH outside 6 to 9 within minutes. pH can also be measured continuously with a simple sensor. For both reasons it is the usual parameter for automatic control.

## The problem with deciding in the cloud

Consider a design in which the sensor sends readings to a server, the server compares them with the limit, and the server sends a command to close the outlet valve.

In this design the valve closes only if the cellular network, the server and the return path all work at that moment. If any one is down, the effluent keeps flowing. The readings are also sent at intervals, so even on a good day the decision waits for the next report.

## Deciding at the site

In the better design, the gateway beside the sensor reads pH every few seconds, compares it with the limits and closes the valve itself through a relay. No network is involved in the decision. The cloud receives the readings, the alarm and the valve position as a record, and tells the people who need to know.

| | Decision in the cloud | Decision at the site |
|---|---|---|
| Response time | The reporting interval plus network delay | A few seconds |
| Network down | No shut-off | Shut-off still works |
| Server maintenance | No shut-off | Shut-off still works |
| Record | Yes | Yes, sent when the network returns |

![Line charts of pH and flow to the sewer during a shut-off](/img/solutions/effluent/figure-1.webp)
*Example: pH falls below the limit, the outlet is shut within minutes, the water is treated, and the outlet is opened again.*

## Design points

- **Fail safe.** Decide what the valve does when power is lost or the sensor fails. For most sites the safe state is closed.
- **Alert before shut-off.** An alert level inside the limits gives operators time to correct the treatment before production is affected.
- **Hold-up volume.** When the outlet closes, the effluent needs somewhere to go. Size the holding tank for the time it takes to correct the process.
- **Sensor care.** A pH sensor drifts and fouls. Clean and calibrate it against buffer solutions on a schedule, and record each calibration.
- **Record the valve position** as well as pH and flow, so the record shows that the shut-off worked.

BluGraph's trade effluent solution is designed around the BLU EDGE Relay Gateway, which checks limits at the site and switches the shut-off by relay. The shut-off is tested before handover, with pH, flow and gate position recorded on the BluLog platform.

*Source: published requirements for discharge of trade effluent into the public sewerage system, version of September 2025.*
