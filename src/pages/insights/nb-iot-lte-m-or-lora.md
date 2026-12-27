---
layout: ../../layouts/Post.astro
date: 2026-12-27
title: 'NB-IoT, LTE-M or LoRa: choosing the network for a sensor'
summary: Three low-power networks carry most sensor data. They differ in who runs them, how much data they move, how they behave indoors and how long a battery lasts.
topic: Connectivity
order: 19
minutes: 5
related:
  - { label: 'BLU EDGE gateways', href: '/products/blu-edge-gateway/' }
  - { label: 'Loggers, nodes and expansion boards', href: '/products/blu-edge-loggers-and-expansion/' }
  - { label: 'Dual network connectivity', href: '/insights/dual-sim-network-connectivity/' }
---

A water level sensor sends a few numbers every few minutes. It does not need the network a phone needs. Three networks were designed for this kind of device: NB-IoT and LTE-M, which are run by mobile operators, and LoRa, which you can run yourself.

## The three in brief

**NB-IoT** is a cellular technology for small, infrequent messages. It uses a narrow radio channel and can repeat a message many times, which lets it reach deep indoors and below ground. It is slow, and each message can take seconds to deliver.

**LTE-M** is also cellular, with more speed and lower delay than NB-IoT. It can move between cells without dropping its connection, and it carries larger transfers, such as a firmware update, in reasonable time.

**LoRa** is a long-range radio in unlicensed spectrum. Sensors send to a gateway that you install, which then connects to the internet by any means. There is no SIM and no subscription for each sensor. You own the coverage and the responsibility for it.

## Comparison

| | NB-IoT | LTE-M | LoRa |
|---|---|---|---|
| Who runs the network | Mobile operator | Mobile operator | You, or a network provider |
| Data rate | Low | Medium | Very low |
| Delay | Seconds | Under a second, typically | Seconds; depends on design |
| Deep indoor and underground reach | Very good | Good | Good near your own gateway |
| Moving devices | Poor | Good | Poor |
| Firmware update over the air | Slow | Practical | Limited |
| Cost per device | SIM and data plan | SIM and data plan | No subscription |
| Extra equipment on site | None | None | A gateway with power and a backhaul |

## How to choose

- **One station at each of many separate sites**, such as drains across a city: cellular. Each station connects by itself, and there is nothing else to install.
- **A manhole, basement or plant room:** NB-IoT reaches where other signals do not. Test the signal at the exact spot before deciding.
- **Devices that need quick two-way commands or regular firmware updates:** LTE-M.
- **Many sensors inside one building or compound**, such as thirty temperature sensors in a warehouse: LoRa or another short-range radio to one gateway, then one cellular connection from the gateway to the cloud.
- **A site with no cellular signal at all:** LoRa from the sensors to a gateway placed where there is a signal or a wired connection.

## They work best together

The choice is rarely one or the other. A common design uses short-range radio from battery sensors to a gateway, and cellular from the gateway to the cloud. The sensors stay small and last for years on a battery, and the site needs only one SIM, or two for redundancy.

A gateway that supports NB-IoT and LTE-M can use whichever the local network offers best, and fall back to an older network mode when neither is available.

## Battery life is decided by behaviour

The radio standard sets what is possible. The settings decide what happens. A device that sleeps between reports and sends every 15 minutes lasts many times longer than one that stays connected and sends every minute. Weak signal shortens battery life too, because the device must transmit at higher power and repeat its messages.

When a supplier quotes a battery life, ask for the reporting interval and the signal strength it assumes.

## Security is the same question on every network

Whatever carries the data, check four things: the data is encrypted from the device to the cloud, each device has its own identity, a lost device can be blocked, and firmware can be updated remotely.

## Questions before you decide

1. How many devices, and how far apart are they?
2. Is there mains power, or must it run on a battery or solar panel?
3. What is the signal, from which operators, at the exact mounting point?
4. How quickly must an alarm arrive?
5. Who will maintain a gateway on site, if the design needs one?

BLU EDGE gateways support NB-IoT and LTE-M with dual SIM, and LoRa as an option for wireless nodes.
