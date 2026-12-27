// Product pages. Values come from the BluGraph product specifications.
// "preliminary: true" shows a note that values are confirmed with each order.
export const products = [
  {
    id: 'blu-edge-gateway',
    group: 'Edge',
    name: 'BLU EDGE gateways',
    tagline: 'Secure industrial IoT gateways with dual-SIM cellular and over-the-air updates',
    intro:
      'BLU EDGE is a family of compact DIN-rail gateways. Each one connects field sensors and equipment to the cloud over low-power cellular networks. Every connection is encrypted, each device has its own digital identity, and settings and firmware are updated over the air, so routine changes do not need a site visit.',
    features: [
      'Low-power cellular: NB-IoT and LTE-M, with 2G fallback',
      'Dual SIM: changes to the second SIM automatically after repeated connection failures',
      'Secure by design: TLS 1.2 and a separate X.509 certificate for each device, held in a secure chip',
      'Over-the-air updates for firmware and settings, with return to the previous firmware if needed',
      'No data gaps: readings are stored during a network outage and sent when the connection returns',
      'One DIN-rail format, one mounting pattern and one cloud platform across the family',
    ],
    tables: [
      {
        title: 'Models',
        head: ['Model', 'On-board inputs and outputs'],
        rows: [
          ['Analog', '4–20 mA input'],
          ['Digital', '4–20 mA input, RS485 Modbus and SDI-12'],
          ['Relay', '4–20 mA input and three 230 V relays'],
          ['Full I/O', '4–20 mA input, RS485 Modbus, SDI-12 and three 230 V relays'],
        ],
      },
      {
        title: 'Options',
        head: ['Option', 'What it adds'],
        rows: [
          ['Second SIM', 'A second SIM slot with automatic changeover between networks'],
          ['LoRa', '920 MHz or 433 MHz radio for wireless nodes'],
          ['GNSS', 'Location and time from a GPS antenna'],
          ['12 V DC input', 'For solar and battery stations, or panels with a 12 V supply'],
          ['Expansion boards', 'More analog channels, relays or isolated inputs'],
        ],
      },
      {
        title: 'Common to every gateway',
        head: ['Item', 'Provision'],
        rows: [
          ['Cellular', 'Multi-band NB-IoT and LTE-M, with 2G fallback'],
          ['Local radio', 'Wi-Fi, used for commissioning'],
          ['Protocol', 'MQTT over TLS 1.2'],
          ['Device identity', 'One X.509 certificate per device, which can be revoked'],
          ['Firmware updates', 'Over the air, using signed images and authenticated update jobs'],
          ['Remote settings', 'Reporting interval, sensor settings and maintenance mode'],
          ['Device health', 'Signal, supply voltage and connection status reported to the cloud'],
          ['Storage', 'MicroSD card for store-and-forward'],
          ['Clock', 'Real-time clock with battery backup'],
          ['Mounting', '35 mm DIN rail, indoors or inside a weatherproof outer enclosure'],
        ],
      },
      {
        title: 'Fault handling',
        head: ['Fault', 'Response'],
        rows: [
          ['No network', 'Readings are stored and the gateway retries, then changes SIM.'],
          ['Sensor does not reply', 'A sensor fault is reported. No false reading is sent.'],
          ['Firmware update fails', 'The gateway returns to the previous firmware.'],
          ['Low supply voltage', 'A warning is sent to the maintenance contacts.'],
          ['Gateway offline', 'The cloud platform raises an offline alert.'],
        ],
      },
    ],
    notes: [
      'Each unit is bench tested for idle and transmission power, SIM changeover, over-the-air update and data recovery after an outage. The results are supplied with the unit.',
      'Not certified for classified hazardous (Ex) zones.',
    ],
    solutions: ['flood', 'noise', 'dust', 'weather'],
  },
  {
    id: 'blu-edge-relay-gateway',
    group: 'Edge',
    name: 'BLU EDGE Relay Gateway',
    tagline: 'Mains-powered NB-IoT and LTE-M gateway and remote terminal unit with three relays',
    intro:
      'The Relay Gateway reads field sensors, switches loads and delivers data securely to the cloud. It adds three 230 VAC relay channels and four radios to the BLU EDGE platform, so limits can be checked and acted on at the site, even when the network is down.',
    features: [
      'Four radios: NB-IoT / LTE-M cellular with EGPRS fallback, LoRa, 2.4 GHz Wi-Fi with Bluetooth, and GNSS',
      'Three changeover relay outputs, 230 VAC, up to 500 mA per channel',
      'Field interfaces: 4–20 mA, two 0–15 V inputs, SDI-12, RS485 Modbus RTU, RS-232 and I2C',
      'Single or dual nano-SIM; dual-SIM units change carrier automatically',
      'Universal 85–264 VAC input with isolated on-board supply; 12 V DC input as an option',
      '12 V sensor power output, microSD logging, hardware watchdog and hardware secure element',
      'Expansion bus for stackable relay and input boards',
    ],
    tables: [
      {
        title: 'Processing, inputs and outputs',
        head: ['Item', 'Specification'],
        rows: [
          ['Processor', 'Dual-core 32-bit application processor, 240 MHz, with Wi-Fi and Bluetooth'],
          ['Relay outputs', '3 changeover dry contacts, 230 VAC, 500 mA maximum per channel'],
          ['Analog input, current', '1 × 4–20 mA loop, into a 16-bit converter'],
          ['Analog inputs, voltage', '2 × 0–15 V, into a 16-bit converter'],
          ['SDI-12', '1 port with its own transceiver and 12 V sensor power'],
          ['RS485', 'Modbus RTU, half duplex'],
          ['RS-232', '1 serial port for legacy instruments and local equipment'],
          ['Expansion bus', '16-pin header for stackable input and output boards'],
          ['Timekeeping', 'Battery-backed real-time clock; time set from GNSS, the cellular network or NTP'],
          ['Storage', 'MicroSD card socket'],
          ['Supervision', 'Independent hardware watchdog; USB console'],
        ],
      },
      {
        title: 'Wireless',
        head: ['Item', 'Specification'],
        rows: [
          ['Cellular', 'LTE Cat M1 (LTE-M), LTE Cat NB1/NB2 (NB-IoT) and EGPRS fallback'],
          ['SIM', '2 × nano-SIM with hardware SIM switching'],
          ['GNSS', 'GPS, GLONASS, BeiDou, Galileo and QZSS'],
          ['LoRa', 'Sub-GHz transceiver; 920 MHz or 433 MHz versions'],
          ['Wi-Fi and Bluetooth', '802.11 b/g/n at 2.4 GHz, and BLE 5'],
          ['Antenna connectors', '4 × SMA: cellular, GNSS, LoRa and Wi-Fi'],
        ],
      },
      {
        title: 'Power and enclosure',
        head: ['Item', 'Specification'],
        rows: [
          ['Mains input', '85–264 VAC, 50/60 Hz, isolated on-board conversion, 3 kV isolation'],
          ['DC input (option)', '12 V DC, 1 A'],
          ['Sensor power output', '12 V on the field connectors'],
          ['Consumption', 'About 1 to 1.5 W idle; about 5.4 W worst case'],
          ['Protection', 'Input fuse, output fuse and surge protection on field interfaces'],
          ['Enclosure', 'Polycarbonate DIN-rail enclosure, 107 × 87 × 59 mm'],
          ['Expansion version', 'Gateway and one expansion board in a wide enclosure, 158 × 88 × 59 mm'],
        ],
      },
      {
        title: 'Software and security',
        head: ['Item', 'Specification'],
        rows: [
          ['Field protocols', 'Modbus RTU, SDI-12 v1.4, RS-232 serial, 4–20 mA and I2C'],
          ['Cloud connection', 'MQTT over TLS 1.2 with X.509 certificates on both sides'],
          ['Outage handling', 'Readings are stored on the microSD card and sent when the network returns'],
          ['Device management', 'Remote settings and over-the-air firmware updates'],
          ['Commissioning', 'Wi-Fi access point mode and status lights'],
        ],
      },
    ],
    notes: ['Specifications may change as the product is developed. BluGraph confirms the values with each order.'],
    solutions: ['effluent', 'datacentre', 'coldroom'],
  },
  {
    id: 'blu-edge-loggers-and-expansion',
    group: 'Edge',
    name: 'BLU EDGE loggers, nodes and expansion boards',
    tagline: 'Battery and solar loggers, wired and wireless nodes, and stackable input and relay boards',
    intro:
      'Not every point needs a full gateway. Loggers run for long periods on a battery and solar panel, nodes extend a gateway over Ethernet or LoRa, and expansion boards add channels to a gateway in the same DIN-rail format.',
    features: [
      'The same cloud platform, security and over-the-air updates as the gateways',
      'Low-power loggers for sites with no mains supply',
      'LoRa nodes for relays and inputs with no cable to the gateway',
      'Expansion boards for up to 16 more analog channels or 8 more relays or inputs',
    ],
    tables: [
      {
        title: 'Loggers and nodes',
        head: ['Product', 'What it is'],
        rows: [
          ['Logger LP', 'Low-power logger: two SIM slots with changeover, RS485, RS-232, 4–20 mA input, switched 12 V sensor supply and real-time clock. Runs from a 12 V battery and solar panel.'],
          ['Logger', 'Solar NB-IoT data logger with RS485 and a 4–20 mA input.'],
          ['Ethernet Node', 'Stand-alone Ethernet and Wi-Fi node with RS485, SDI-12, analog inputs and real-time clock.'],
          ['LoRa Node', 'Wireless node with 4 relays and 4 analog inputs. Works with a gateway that has LoRa.'],
        ],
      },
      {
        title: 'Expansion boards',
        head: ['Board', 'What it adds to a gateway'],
        rows: [
          ['ADC-16', '16 more analog channels'],
          ['Relay-8', '8 more relays'],
          ['Input-8', '8 isolated inputs'],
        ],
      },
      {
        title: 'Example combinations',
        head: ['Use', 'Parts'],
        rows: [
          ['Battery bank measurement', 'Analog gateway and ADC-16'],
          ['Pump or valve control', 'Relay gateway and Relay-8'],
          ['Wireless inputs and outputs', 'Analog gateway with LoRa, and two LoRa Nodes'],
        ],
      },
    ],
    notes: ['An expansion board needs the wider DIN enclosure, or a second enclosure beside the gateway.'],
    solutions: ['flood', 'energy', 'effluent'],
  },
  {
    id: 'blur-radar-level-sensors',
    group: 'Field',
    name: 'BluR radar level sensors',
    tagline: 'Non-contact 80 GHz radar level sensors for drains, sewers, shafts and tanks',
    intro:
      'BluR sensors measure the distance to a liquid surface without touching it. BluR-6 has a 6° beam and a sealed IP68 housing for drains, sewers and manholes. BluR-3 has a 3° beam, half as wide, for deep, narrow shafts and tanks with ladders or pipes near the measuring path.',
    features: [
      '76–81 GHz FMCW radar, with ±1 mm instrument accuracy',
      'BluR-6: 65 m range, IP68, 9–28 V DC and 15 mA maximum, suited to battery use',
      'BluR-3: 30 m range, 3° beam, G3½ threaded mounting with a PTFE lens',
      'RS485 Modbus RTU output to the BLU EDGE gateway',
      'Little effect from vapour or temperature change, because radar does not depend on the speed of sound',
    ],
    tables: [
      {
        title: 'Specifications',
        head: ['Item', 'BluR-6', 'BluR-3'],
        rows: [
          ['Beam angle', '6°', '3°'],
          ['Measuring range', '0.3 m to 65 m', '0.1 m to 30 m'],
          ['Instrument accuracy', '±1 mm', '±1 mm'],
          ['Installed accuracy', '±1 cm, after an on-site level reference', 'Confirmed for each site'],
          ['Output', 'RS485 Modbus RTU', 'RS485 Modbus RTU; 4–20 mA with HART as an option'],
          ['Supply', '9–28 V DC, 15 mA maximum', '18–28 V DC, less than 1 W'],
          ['Protection', 'IP68', 'IP67'],
          ['Housing', 'Polypropylene; stainless steel available', 'Aluminium alloy; stainless steel as an option'],
          ['Mounting', 'G1½ thread or bracket', 'G3½ thread'],
          ['Process temperature', '−30 to 70 °C', '−40 to 85 °C; up to 200 °C as an option'],
        ],
      },
      {
        title: 'Beam width at the surface',
        head: ['Distance', 'BluR-6 (6°)', 'BluR-3 (3°)'],
        rows: [
          ['5 m', '0.5 m', '0.3 m'],
          ['10 m', '1.0 m', '0.5 m'],
          ['15 m', '1.6 m', '0.8 m'],
          ['20 m', '2.1 m', '1.0 m'],
          ['30 m', '3.1 m', '1.6 m'],
        ],
      },
    ],
    notes: [
      'BluR-6 is protected against temporary submersion but cannot measure while under water. BluR-3 must not be submerged; for places that may flood, use BluR-6.',
      'BluR-3 needs a 24 V supply, so a 12 V battery station uses a DC converter.',
      'Neither sensor is certified for classified hazardous (Ex) zones.',
    ],
    preliminary: 'The BluR-3 specification is preliminary.',
    solutions: ['flood', 'flow'],
  },
  {
    id: 'bluh-level-transmitter',
    group: 'Field',
    name: 'BluH level transmitter',
    tagline: 'Submersible hydrostatic level transmitter for wells, tanks, drains and open water',
    intro:
      'BluH sits below the water and measures the pressure of the water above it, which is converted to a level. Because it does not rely on an echo, foam, vapour, narrow shafts, ladders and pipes above the water do not affect it.',
    features: [
      'Ranges from 0–0.5 m up to 0–200 m of water',
      '±0.5% of full scale accuracy; ±0.3% as an option',
      'Slim 27 mm stainless steel probe, protected to IP68',
      'RS485 output; 4–20 mA and voltage outputs as options',
      '8–32 V DC supply for the RS485 version, so it runs directly from a 12 V battery',
      'Overload protection to 150% of full scale',
    ],
    tables: [
      {
        title: 'Specifications',
        head: ['Item', 'Specification'],
        rows: [
          ['Principle', 'Hydrostatic pressure, silicon piezoresistive sensor'],
          ['Measuring range', '0–0.5 m up to 0–200 m of water; chosen when ordering'],
          ['Accuracy', '±0.5% of full scale; ±0.3% as an option'],
          ['Long-term stability', '±0.2% of full scale per year'],
          ['Response time', '10 ms or less'],
          ['Output', 'RS485; options 4–20 mA, 0–5 V, 1–5 V and 0–10 V'],
          ['Supply', 'RS485 version: 8–32 V DC'],
          ['Probe', 'Stainless steel, 27 mm diameter, IP68'],
          ['Cable', 'Waterproof polyurethane; length chosen when ordering'],
          ['Liquid temperature', '−10 to 65 °C, without freezing'],
        ],
      },
      {
        title: 'Accuracy in centimetres',
        head: ['Range (full scale)', 'Standard, ±0.5%', 'Option, ±0.3%'],
        rows: [
          ['1 m', '±0.5 cm', '±0.3 cm'],
          ['5 m', '±2.5 cm', '±1.5 cm'],
          ['10 m', '±5 cm', '±3 cm'],
          ['20 m', '±10 cm', '±6 cm'],
          ['50 m', '±25 cm', '±15 cm'],
        ],
      },
    ],
    notes: [
      'Accuracy depends on the range, so choose the smallest range that covers the highest expected level.',
      'Silt, grease or sewage can block the pressure inlet, so the probe is cleaned on a planned schedule.',
      'This specification makes no hazardous-area (Ex) claim.',
    ],
    preliminary: 'This specification is preliminary.',
    solutions: ['flood'],
  },
  {
    id: 'bluf-radar-flow-meter',
    group: 'Field',
    name: 'BluF radar flow meter',
    tagline: 'Non-contact radar meter for flow velocity, water level and flow rate',
    intro:
      'BluF measures open-channel flow from above the water. One radar beam measures how fast the water surface moves and a second beam measures the level. The meter combines both with the shape of the channel to calculate the flow rate. Nothing touches the water, so silt and debris do not damage or block it.',
    features: [
      'Velocity, water level, flow rate and total flow from one instrument',
      'Velocity range of 0.05 to 40 m/s, and level distance up to 65 m',
      'Built-in flow calculation for rectangular, trapezoidal, U-shaped and irregular channels',
      'IP68 housing with surge, reverse-polarity and overvoltage protection',
      'RS485 Modbus RTU output, with Bluetooth for setup on site',
      '7–28 V DC supply, so it runs directly from a 12 V battery',
      'Starts in less than 2 seconds, so it can be switched off between readings to save power',
    ],
    tables: [
      {
        title: 'Specifications',
        head: ['Item', 'Specification'],
        rows: [
          ['Principle', 'Radar surface velocity and radar level, non-contact'],
          ['Outputs', 'Velocity, level, distance to water, flow rate and total flow'],
          ['Velocity range', '0.05 to 40 m/s'],
          ['Velocity accuracy', '±0.01 m/s'],
          ['Level distance', '0.2 m to 65 m'],
          ['Level accuracy', '±1 mm'],
          ['Level beam', '6°'],
          ['Tilt compensation', 'Automatic, 0° to 80°'],
          ['Supply', '7–28 V DC; about 120 mA at 12 V in continuous operation'],
          ['Communication', 'RS485 Modbus RTU; Bluetooth for setup'],
          ['Protection', 'IP68; 6,000 V surge protection with the housing earthed'],
          ['Operating temperature', '−40 to 85 °C'],
        ],
      },
    ],
    notes: [
      'The velocity and level accuracies are for the instrument. The accuracy of the calculated flow also depends on the channel shape, the water surface and the site calibration.',
      'Velocity below 0.05 m/s is outside the measuring range.',
    ],
    preliminary: 'This specification is preliminary.',
    solutions: ['flow'],
  },
  {
    id: 'blulight-lightning-warning',
    group: 'Field',
    name: 'BluLight lightning warning',
    tagline: 'A complete lightning risk warning system with lights, siren and SMS',
    intro:
      'BluLight checks lightning data against the location of your site, all day and all night. When lightning is detected inside the set range, it starts a flashing light and siren at the site and sends SMS alerts. When the risk clears, the light stops and a second SMS is sent.',
    features: [
      'Clear warning for everyone outdoors: light, siren and SMS together',
      'Own alert range, operating hours and contacts for each site',
      'Set up and test from a PC or mobile app',
      'Outstations for more lights and sirens, by cable or wireless',
      'Mains with backup battery, or solar with battery',
      'Works with existing sirens and lights in many cases',
    ],
    tables: [
      {
        title: 'Specifications',
        head: ['Item', 'Specification'],
        rows: [
          ['Lightning data', 'Official lightning information service in Singapore'],
          ['Alert range', 'Set for each site'],
          ['Strobe light', 'High-brightness LED, amber or red, 50 to 120 flashes per minute'],
          ['Siren', 'About 86 to 126 dB, chosen for the size of the site'],
          ['Siren pattern', 'Sounds for 10 to 15 seconds, and can be set to repeat'],
          ['Outstations', 'More lights and sirens, connected by cable or wireless'],
          ['Time without sun', 'Up to 7 days for solar stations, by design'],
        ],
      },
    ],
    notes: ['A larger alert range gives more time to reach shelter, but it also gives more alerts. The range is agreed for each site.'],
    solutions: ['lightning'],
  },
];

products.forEach((p) => {
  p.url = '/products/' + p.id + '/';
});

export const product = (id) => products.find((p) => p.id === id);
