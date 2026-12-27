---
layout: ../../layouts/Post.astro
title: Why microservices make a difference compared with virtual machines
summary: A sensing platform has to take in data, raise alarms and serve reports at the same time. How the software is divided decides what happens when one of those jobs fails or grows.
topic: Cloud architecture
date: 2026-12-27
order: 1
minutes: 5
related:
  - { label: 'BluLog cloud platform', href: '/platform/' }
  - { label: 'Architecture and API', href: '/platform/architecture-and-api/' }
  - { label: 'Security and data', href: '/platform/security-and-data/' }
---

A platform that watches drains, construction sites or cold rooms does several different jobs at once. It receives readings from thousands of devices, checks them against limits, sends alerts, stores the history and prepares reports. These jobs do not have the same importance, and they do not grow at the same rate. That is the reason the way the software is divided matters.

## The virtual machine approach

For many years the usual design was one large application running on a virtual machine (VM), which is a complete computer, with its own operating system, running inside a bigger one. Everything lives together: the part that receives data, the alarm logic, the reports and the user screens.

This is simple to start with, and it has three costs that appear later.

- **One fault can stop everything.** If the report generator runs out of memory, the same machine is also receiving readings and raising alarms. They stop with it.
- **Growth is all or nothing.** If the number of devices doubles, the whole VM must be made bigger or copied, including the parts that did not need it.
- **Every update is a large update.** Changing one function means restarting the whole application, so updates are done rarely and each one carries more risk.

## The microservices approach

In a microservices design, each job is a small, separate service. One service receives device data. Another checks limits. Another sends notifications. Each runs on its own, has its own version, and talks to the others only through defined interfaces.

| Question | One application on VMs | Microservices |
|---|---|---|
| A fault in reports | Can stop data collection and alarms | Stays inside the reports service |
| More devices are added | The whole machine is scaled | Only the services under load add capacity |
| A fix to one function | The whole application restarts | One service is updated; the rest keep running |
| Security | One break gives access to everything | Each service has only the permissions it needs |
| Idle cost | Machines run at full size all day | Capacity follows the load |

Microservices are not free. There are more parts to watch, and the interfaces between them must be designed with care. For a small system used by a few people, a single application can be the right answer. For a platform where a missed alarm has real consequences, the separation is worth its cost.

## Why it matters for alarms

Consider a storm. Water levels rise across many sites together, so readings arrive faster, many alarms fire in the same minutes, and many people open their dashboards at once. This is the moment the platform must not slow down.

With separate services, the service that receives data adds capacity as messages increase. The alarm service keeps its own resources, so a rush of people viewing charts cannot delay a text message to the duty officer. If one service does fail, it is restarted on its own while the others continue.

## How BluLog uses microservices

The BluLog platform is built this way. Its main services are:

- **Device gateway:** checks the identity of each device and receives its data over an encrypted connection
- **Data processing:** validates readings and applies calibration
- **Alarm:** compares readings with limits and starts notifications
- **Notification:** sends SMS and email to the right groups
- **Device health:** checks for missing data, offline devices and low battery
- **Data storage, reports and API:** keep the history and give users and customer systems access to it

This gives three practical results.

- **Scalable:** services add capacity automatically as devices, messages and users increase, and new sites are added without redesigning the platform.
- **Secure:** each service can reach only the data and functions it needs, and the databases sit in a private network.
- **Highly available:** the platform is designed to run across separate data centres in Singapore, so the failure of one does not stop the service. If the network between a site and the cloud is lost, the BLU EDGE gateway stores its readings and sends them when the connection returns.

## Questions to ask any platform provider

1. If the reporting function fails, do alarms still go out?
2. What happens to readings taken while the network is down?
3. Can the platform be updated without stopping data collection?
4. Does each part of the system have only the access it needs?
5. Where is the data stored, and in how many separate locations?

The answers tell you more about a platform than its list of features.
