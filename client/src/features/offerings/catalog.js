export const offerings = [
  {
    id: 'gym',
    name: 'Gyms',
    path: '/#gyms',
    image: 'hero',
    imageAlt: 'Athlete holding a weight plate on a strength training floor',
    summary: 'Explore strength training, group classes, and personal coaching.',
  },
  {
    id: 'equipment',
    name: 'Equipment',
    path: '/equipment',
    image: 'equipment',
    imageAlt: 'Black power rack, adjustable bench, and weight plates',
    summary: 'Browse equipment for strength floors, cardio zones, and training studios.',
    title: 'Equip your training floor.',
    description: 'Start with how your space will be used. Explore equipment by training zone and ask about a setup that fits your floor plan.',
    action: 'Discuss an equipment setup',
    itemsTitle: 'Browse equipment',
    categories: [
      {
        name: 'Strength',
        items: [
          { name: 'Power racks', description: 'Set up a dedicated station for barbell squats, presses, and pull-ups.', points: ['Rack footprint', 'Safety arms', 'Plate storage'] },
          { name: 'Free weights & benches', description: 'Pair adjustable benches with dumbbells and Olympic bars for independent lifting.', points: ['Weight increments', 'Bench positions', 'Storage options'] },
          { name: 'Cable stations', description: 'Add adjustable cable work for rows, presses, and accessory exercises.', points: ['Pulley travel', 'Weight stack', 'Floor clearance'] },
        ],
      },
      {
        name: 'Cardio',
        items: [
          { name: 'Treadmills', description: 'Plan walking, running, and interval stations alongside your strength floor.', points: ['Running surface', 'Incline options', 'Power requirements'] },
          { name: 'Air bikes', description: 'Give conditioning groups a compact option for short, high-effort rounds.', points: ['Adjustable seat', 'Console metrics', 'Maintenance access'] },
        ],
      },
      {
        name: 'Studio',
        items: [
          { name: 'Functional training kits', description: 'Set out kettlebells, resistance bands, and mats for circuit-based classes.', points: ['Class capacity', 'Weight range', 'Shared storage'] },
          { name: 'Mobility accessories', description: 'Stock blocks, mats, and foam rollers for guided warm-ups and recovery.', points: ['Easy-clean surfaces', 'Storage', 'Open floor space'] },
        ],
      },
    ],
  },
  {
    id: 'academy',
    name: 'Academy',
    path: '/academy',
    image: 'academy',
    imageAlt: 'Coach explaining kettlebell positioning to a trainee',
    summary: 'Explore learning paths for new and experienced fitness coaches.',
    title: 'Learn to coach with confidence.',
    description: 'Explore the skills behind a good training session, from showing a beginner their first lift to planning a group class.',
    action: 'Ask about coach education',
    itemsTitle: 'Coach learning paths',
    categories: [
      {
        name: 'Foundations',
        items: [
          { name: 'Coaching fundamentals', description: 'Practice clear demonstrations, check a client’s starting point, and give feedback they can use.', points: ['Movement observation', 'Demonstration and cueing', 'Adapting exercises'] },
          { name: 'Programming basics', description: 'Build a simple training block and adjust it based on how a client responds.', points: ['Goal setting', 'Session structure', 'Progression and recovery'] },
        ],
      },
      {
        name: 'Group coaching',
        items: [
          { name: 'Leading group sessions', description: 'Plan a class with clear transitions and exercise options for different experience levels.', points: ['Class flow', 'Station setup', 'Inclusive instruction'] },
          { name: 'Strength floor coaching', description: 'Practice spotting, setting up equipment, and choosing suitable progressions.', points: ['Equipment setup', 'Safe spotting', 'Coaching common lifts'] },
        ],
      },
    ],
  },
  {
    id: 'software',
    name: 'Software',
    path: '/software',
    summary: 'Preview a workspace for your front desk, class schedule, and member enquiries.',
    title: 'Run your gym from one desk.',
    description: 'See how class schedules, membership status, and enquiries can fit into a single front-desk workspace.',
    action: 'Request a software demo',
  },
  {
    id: 'apparel',
    name: 'Apparel',
    path: '/apparel',
    image: 'apparel',
    imageAlt: 'Charcoal training T-shirt, clay shorts, and crew socks',
    summary: 'Explore training tops, shorts, and accessories for your gym bag.',
    title: 'Gear for every training day.',
    description: 'Browse the collection by what you need for your next session. Ask about sizes, colours, and availability.',
    action: 'Ask about the collection',
    itemsTitle: 'Explore the collection',
    categories: [
      {
        name: 'Tops',
        items: [
          { name: 'Training tee', description: 'A regular-fit crew neck for barbell sessions and warm-ups.', points: ['Charcoal', 'Regular fit', 'Sizes XS–XXL'] },
          { name: 'Training tank', description: 'A sleeveless option for warmer studios and higher-intensity sessions.', points: ['Slate', 'Relaxed fit', 'Sizes XS–XXL'] },
        ],
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Training shorts', description: 'A lightweight short with room to move through squats and lunges.', points: ['Clay', 'Adjustable waist', 'Sizes XS–XXL'] },
          { name: 'Warm-up joggers', description: 'A tapered layer for warm-ups, travel, and recovery days.', points: ['Black', 'Tapered fit', 'Sizes XS–XXL'] },
        ],
      },
      {
        name: 'Accessories',
        items: [
          { name: 'Training crew socks', description: 'A cushioned crew sock for lifting shoes and everyday gym sessions.', points: ['Off-white', 'Cushioned sole'] },
          { name: 'Gym towel', description: 'A compact towel for the gym floor, studio, or kit bag.', points: ['Charcoal', 'Compact fold'] },
        ],
      },
    ],
  },
];

export const franchise = {
  id: 'franchise',
  name: 'Franchise',
  path: '/franchise',
  image: 'club',
  imageAlt: 'A strength gym with racks, benches, and open circulation space',
  title: 'Build your own fitness club.',
  description: 'Explore what it takes to open a FitForge club, from choosing a site and laying out the floor to training the team.',
  action: 'Enquire about a franchise',
};

export const offeringPages = [...offerings.filter(({ id }) => id !== 'gym'), franchise];
