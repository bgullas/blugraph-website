---
layout: ../../layouts/Post.astro
title: 'On-premises or commercial cloud: security should not be the reason to stay away'
summary: Many organisations still keep sensing systems on their own servers because the cloud feels less safe. Security depends on how each layer is protected, from the sensor cable to the user's screen, not on where the server stands.
topic: Security
date: 2026-12-27
order: 2
minutes: 6
related:
  - { label: 'Security and data', href: '/platform/security-and-data/' }
  - { label: 'BLU EDGE gateways', href: '/products/blu-edge-gateway/' }
  - { label: 'BluLog cloud platform', href: '/platform/' }
---

When an organisation plans a sensing system, one question comes early: should the software run on our own servers, or in a commercial cloud? Often the answer is "on our own servers, because it is safer". The feeling is understandable. A server in your own room can be seen and locked.

A server you can see is not, for that reason, a server that is secure. This article looks at what security needs in practice, and at how a cloud-based system is protected at each layer.

## What on-premises security really takes

Running your own server means your team is responsible for all of the following, every day of the year.

- Operating system and software patches, applied soon after each one is released
- Physical security, power, cooling and fire protection for the server room
- Backups, kept in a second location and tested by restoring them
- A second server, ready to take over when the first one fails
- Firewalls and network watching, day and night
- Certificates, passwords and user accounts, including removing people who leave
- Logs that record who did what, kept where they cannot be changed

Large organisations with a full-time security team can do this well. For most project teams, facility managers and contractors, these tasks compete with the main work, and the patch that should have been applied last month is the usual way in for an attacker.

## What a commercial cloud provides

A commercial cloud provider does the lower layers of this list for a living, at a scale no single project can match: guarded data centres, duplicate power and networks, hardware that is replaced before it fails, and independent audits against international security standards.

The cloud does not make an application secure by itself. Security in the cloud is a shared responsibility. The provider secures the buildings, the hardware and the base network. The company that builds the solution must secure everything above that: the devices, the connections, the application and the user accounts. When cloud systems are breached, the cause is almost always in this upper part, such as an open storage folder, a shared password or a device with a default login.

The useful question is therefore not "cloud or on-premises?" but "how is each layer protected, and who is responsible for it?"

## Protection layer by layer

| Layer | Risk | Protection |
|---|---|---|
| Device | A false device sends false data | Each device has its own digital certificate, with the key held in a secure chip |
| Firmware | Changed or malicious firmware is installed | Updates are signed, sent by authenticated jobs, and can be returned to the previous version |
| Connection | Data is read or changed on the way | Encryption with TLS 1.2 or later, from device to cloud and from cloud to user |
| Cloud network | The database is reached from the internet | Databases are kept in a private network behind a firewall |
| Services | One weak part exposes everything | Each service can reach only the data and functions it needs |
| Stored data | Storage is copied | Data is encrypted at rest |
| Users | A password is stolen or shared | Individual accounts, multi-factor sign-in and role-based access |
| Actions | Nobody knows who changed a limit | An audit log of sign-ins, acknowledgements and changes |

## How BluGraph solutions apply this

BluGraph designs the edge hardware and the cloud platform together, so the protection is continuous from one to the other.

- **At the edge:** every BLU EDGE gateway has one X.509 certificate of its own, which can be revoked if a unit is lost or stolen. All communication with the cloud is encrypted with TLS 1.2. Firmware updates use signed images, and the gateway returns to the previous firmware if an update fails.
- **In the cloud:** the BluLog platform runs in data centres in Singapore. Each service has only the permissions it needs, databases are in a private network, and stored data is encrypted. Each project's data is kept separate from other customers' data.
- **For users:** each person has an individual account with multi-factor sign-in and one of four roles, from Viewer to Administrator. Sign-ins, alarm acknowledgements, setting changes and user changes are recorded in an audit log.
- **For your data:** the customer owns its data. It can be exported at any time, a full export is given at the end of the contract, and the data is then deleted on written confirmation.

## When on-premises is still the right choice

Some systems must stay on site. A network with no outside connection by policy, a rule that data may not leave the premises, or a control loop that must work with no link to the outside are valid reasons. Even then, the same layers apply, and the organisation must be ready to staff them.

A middle path often works well: decisions that must not wait are made at the site by the gateway, and the cloud is used for history, reports and alerts. An outlet valve that closes on a pH limit, for example, should not depend on an internet connection.

## A short checklist

1. Does every device have its own identity, and can one device be blocked?
2. Is data encrypted in transit and at rest?
3. Who applies security patches, and how quickly?
4. Is there multi-factor sign-in and an audit log?
5. Where is the data stored, who owns it, and how do you get it back?

If these have clear answers, a cloud-based system is not the weaker choice. In most projects it is the stronger one.
