import { solutions } from './solutions.js';

// The six application areas. "also" lists solutions from other areas that are shown here too.
export const areas = [
  {
    id: 'water',
    name: 'Water and flood',
    buyer: 'water agencies, drainage contractors, and reservoir and floating solar operators',
    promise: 'Know the level, flow and quality of water at every site, as it changes.',
    intro:
      'Rain can fill a drain in minutes, and a reservoir changes from the surface to the bed. These stations measure level, flow, water quality and weather on solar power, and alert your team the moment a limit is reached.',
    also: [],
  },
  {
    id: 'construction',
    name: 'Construction and infrastructure',
    buyer: 'main contractors, environmental officers and geotechnical consultants',
    promise: 'See noise, dust, silty water, movement and heat on site before a limit is passed.',
    intro:
      'A work site has limits to keep for its neighbours, its workers and the structures around it. These stations report each one in real time, so the team can change the work first and show the record afterwards.',
    also: ['outdoor-air', 'lightning'],
  },
  {
    id: 'environment',
    name: 'Environment and air',
    buyer: 'agencies, landfill and waste operators, and estate managers',
    promise: 'Measured air, gas and corrosion data from your own site, not from a station far away.',
    intro:
      'Air quality, gas and corrosion differ from one side of a site to the other. These solar-powered stations measure them where they matter and keep a full record for permits, neighbours and design decisions.',
    also: ['weather', 'dust'],
  },
  {
    id: 'buildings',
    name: 'Buildings, data centres, clean rooms and facilities',
    buyer: 'facility managers, data centre and clean room operators, and cold chain operators',
    promise: 'Healthier rooms, lower energy use and early warning for critical rooms and stores.',
    intro:
      'Rooms, racks, controlled spaces, cold stores and switchboards all give early signs before something goes wrong. These systems read those signs every few minutes and tell the right person while there is still time to act.',
    also: [],
    segments: [
      { name: 'Buildings', text: 'Healthy air in offices, shops and classrooms, and energy use that follows the people in the building.', ids: ['iaq', 'energy'] },
      { name: 'Data centres and server rooms', text: 'Rack temperature, humidity, water leaks and power, on a system with its own power and network.', ids: ['datacentre', 'energy'] },
      { name: 'Clean rooms and controlled spaces', text: 'Continuous temperature, humidity and airborne particle readings, with alerts and a record for audits.', ids: ['iaq', 'coldroom', 'energy'] },
      { name: 'Warehouses, cold stores and other facilities', text: 'Wireless temperature and humidity sensors that keep recording through a power failure.', ids: ['coldroom', 'energy'] },
    ],
  },
  {
    id: 'industry',
    name: 'Industry and utilities',
    buyer: 'plant and compliance managers',
    promise: 'Compliance, safety and plant data in one place, with action taken at the site.',
    intro:
      'A plant has discharge limits to keep, gas risks to control, and machines and stores to protect. These systems measure at the site, act at the site where needed, and keep the record that compliance asks for.',
    also: ['energy', 'gas', 'tilt', 'coldroom', 'corrosivity'],
  },
  {
    id: 'schools',
    name: 'Schools, campuses, hotels, malls and secure sites',
    buyer: 'school and campus operations managers, hotel and mall facility managers, and security managers of government and private sites',
    promise: 'Safer outdoor spaces, healthier rooms, lower energy use and controlled vehicle access.',
    intro:
      'Places that look after many people with a small team need early warning and a clear record. These systems warn everyone outdoors of lightning and heat, keep rooms healthy and energy use in check, and let only registered vehicles in.',
    also: ['wbgt', 'iaq', 'energy'],
    segments: [
      { name: 'Schools', text: 'Lightning and heat warning for fields and pools, an orderly pick-up point, and healthy classrooms.', ids: ['lightning', 'dismissal', 'wbgt', 'iaq'] },
      { name: 'Higher education and university campuses', text: 'Large open grounds, many buildings and controlled car parks, seen on one platform.', ids: ['lightning', 'anpr', 'iaq', 'energy'] },
      { name: 'Hotels and malls', text: 'Comfortable air for guests and shoppers, lower energy cost, and smooth vehicle entry.', ids: ['iaq', 'energy', 'anpr', 'lightning'] },
      { name: 'Government and private secure sites', text: 'Only registered vehicles enter, with a full record of every entry and exit.', ids: ['anpr', 'lightning', 'energy'] },
    ],
  },
];

areas.forEach((a) => {
  a.url = '/solutions/' + a.id + '/';
  a.own = solutions.filter((s) => s.area === a.id);
  a.shared = a.also.map((id) => solutions.find((s) => s.id === id));
  a.all = [...a.own, ...a.shared];
  (a.segments || []).forEach((g) => { g.solutions = g.ids.map((id) => solutions.find((s) => s.id === id)); });
});

export const area = (id) => areas.find((a) => a.id === id);
