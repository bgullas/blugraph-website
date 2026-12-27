// Company details and site settings. Change them here and every page follows.
export const site = {
  name: 'BluGraph',
  company: 'BluGraph Technologies Pte Ltd',
  url: 'https://www.blugraph.com',
  headline: 'Real-time intelligence for the physical world.',
  description:
    'BluGraph designs, builds, deploys and operates connected sensing systems: our own edge hardware, our own cloud and our own field team, for the full life of your project.',
  phone: '+65 6568 8211',
  phoneHref: 'tel:+6565688211',
  email: 'contact@blugraph.com',
  // Leave these empty until the numbers are confirmed. Empty rows are not shown.
  whatsapp: '6585397639',
  whatsappText: '+65 8539 7639', // digits only with country code, for example 6591234567
  supportPhone: '',
  // Address of a form service that accepts a POST (for example Formspree or Basin).
  // While this is empty, the quote form opens the visitor's email app instead.
  formEndpoint: '',
  // Free demo and consultation requests (the /demo/ page).
  // demoTo receives the request; demoCc is copied.
  demoTo: 'contact@blugraph.com',
  demoCc: [],
  // 1. Address of a booking page that reads the calendar (for example Microsoft Bookings).
  //    When set, the /demo/ page shows that page, with live free times, in place of the form.
  bookingUrl: 'https://bookings.cloud.microsoft/book/BluGraphDemo@blugraph.com/',
  // 2. Or the addresses of a small server function: slotsEndpoint returns free one-hour
  //    slots as a JSON list of ISO start times; demoEndpoint accepts the request as a POST.
  //    While both are empty, the form offers preferred times and opens the visitor's email app.
  slotsEndpoint: '',
  demoEndpoint: '',
  offices: [
    { place: 'Singapore', lines: ['Ark@Gambas, 7 Gambas Crescent #09-24', 'Singapore 757087'] },
    { place: 'India', lines: ['Whitefield, Bengaluru 560066'] },
  ],
};

export const nav = [
  { label: 'Solutions', href: '/solutions/' },
  { label: 'Products', href: '/products/' },
  { label: 'Platform', href: '/platform/' },
  { label: 'Services', href: '/services/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'Company', href: '/company/' },
  { label: 'Contact', href: '/contact/' },
];

export const stages = [
  {
    id: 'design',
    title: 'Design and architecture',
    short: 'Site survey, sensor selection, power and communications design, structure design and interface documents.',
    intro: 'Every project starts with the site and the decision the data must support. We design the whole chain before anything is ordered.',
    items: [
      'Site survey: mounting points, power, cellular signal and safe access',
      'Sensor selection for the range, accuracy and conditions of the site',
      'Power design: solar panel and battery sizing, or mains with backup',
      'Communications design: NB-IoT, LTE-M, LoRa or wired, with dual-SIM changeover where needed',
      'Structure design: poles, stands, brackets, floating platforms and moorings',
      'Alarm levels, reporting intervals and contact groups agreed with your team',
      'Interface document for your SCADA, facility or reporting system',
    ],
    output: 'A design you can review: drawings, a sensor and equipment list, and the interface document.',
  },
  {
    id: 'build',
    title: 'Supply and build',
    short: 'Our own BLU EDGE gateways and loggers, sensors, panel assembly, a bench test record for each unit, and cloud set-up.',
    intro: 'The edge hardware and the cloud are our own, so the parts are built and tested as one system before they reach the site.',
    items: [
      'BLU EDGE gateways, loggers and expansion boards from our own design',
      'Sensors matched to the gateway, with calibration certificates where the method needs them',
      'Panel assembly in lockable, weatherproof enclosures',
      'Bench test of each unit: power use, SIM changeover, over-the-air update and data recovery after an outage',
      'Device certificate issued for each unit',
      'BluLog set-up: locations, units, limits, users and report schedules',
    ],
    output: 'Tested equipment with a bench test record for each unit, and a BluLog account ready for the first reading.',
  },
  {
    id: 'install',
    title: 'Install and commission',
    short: 'Method statements, safe work procedures, station installation, calibration, acceptance testing and user training.',
    intro: 'Our own field team installs the system and proves it on site before it is handed over.',
    items: [
      'Method statement, risk assessment and safe work procedure for each site',
      'Installation of structures, sensors, power and enclosures',
      'On-site reference checks, such as a manual level reading or a site sample',
      'End-to-end test: sensor to gateway to cloud to SMS and email',
      'Acceptance test with your team, against the agreed design',
      'Training for operators and administrators, and handover documents',
    ],
    output: 'A commissioned system, an acceptance record and trained users.',
  },
  {
    id: 'operate',
    title: 'Operate and maintain',
    short: '24x7 operations and support, scheduled maintenance, over-the-air updates, reports, and data export when the contract ends.',
    intro: 'We stay accountable for the data for the whole contract, not only for the equipment on the day it is installed.',
    items: [
      '24x7 watch on device health: missing data, offline devices, low battery and sensor faults',
      'Scheduled maintenance: cleaning, calibration, battery checks and part replacement',
      'Fault response by our own field team',
      'Firmware and settings updated over the air, with return to the previous firmware if needed',
      'Scheduled reports and data availability figures',
      'Full data export at the end of the contract, then deletion on your written confirmation',
    ],
    output: 'Data you can rely on, month after month, with one party answerable for it.',
  },
];
