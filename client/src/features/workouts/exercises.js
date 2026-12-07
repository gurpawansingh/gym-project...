const nhsStrength = 'https://www.nhs.uk/live-well/exercise/strength-exercises/';
const aceLibrary = 'https://www.acefitness.org/resources/everyone/exercise-library';

export const exercises = [
  {
    id: 'bodyweight-squat',
    name: 'Bodyweight squat',
    category: 'Lower body',
    equipment: 'None',
    focus: 'Thighs and glutes',
    demoStart: 0,
    steps: [
      'Stand with feet a little wider than your hips and toes turned slightly out.',
      'Move your hips back and down. Keep your heels planted and let your knees follow the direction of your toes.',
      'Lower to a depth you can control, then push through your feet to stand.',
    ],
    source: `${aceLibrary}/135/bodyweight-squat/`,
    sourceName: 'ACE Fitness squat guide',
  },
  {
    id: 'wall-push-up',
    name: 'Wall push-up',
    category: 'Upper body',
    equipment: 'Wall',
    focus: 'Chest, shoulders and arms',
    demoStart: 7,
    steps: [
      'Face a wall about an arm’s length away and place both hands flat at chest height.',
      'Keep your body in a straight line as you bend your elbows and move toward the wall.',
      'Press away from the wall to return to your starting position.',
    ],
    source: nhsStrength,
    sourceName: 'NHS wall press-up guide',
  },
  {
    id: 'glute-bridge',
    name: 'Glute bridge',
    category: 'Lower body',
    equipment: 'Mat optional',
    focus: 'Glutes and hips',
    demoStart: 14,
    steps: [
      'Lie on your back with knees bent and both feet flat, about hip-width apart.',
      'Press through your heels and squeeze your glutes to lift your hips. Keep your ribs relaxed and your lower back steady.',
      'Pause briefly, then lower your hips to the floor with control.',
    ],
    source: `${aceLibrary}/49/glute-bridge/`,
    sourceName: 'ACE Fitness glute bridge guide',
  },
  {
    id: 'calf-raise',
    name: 'Supported calf raise',
    category: 'Lower body',
    equipment: 'Stable chair or wall',
    focus: 'Calves',
    steps: [
      'Stand with feet flat. Rest your hands on a stable chair or wall for balance.',
      'Slowly lift both heels as far as you can comfortably control.',
      'Lower your heels back to the floor at the same steady pace.',
    ],
    source: nhsStrength,
    sourceName: 'NHS calf raise guide',
  },
  {
    id: 'bird-dog',
    name: 'Bird dog',
    category: 'Core & mobility',
    equipment: 'Mat optional',
    focus: 'Core stability and balance',
    steps: [
      'Start on hands and knees with hands under shoulders and knees under hips.',
      'Reach one arm forward and the opposite leg back. Keep your hips level as you reach.',
      'Bring your hand and knee back down, then switch sides.',
    ],
    source: `${aceLibrary}/14/bird-dog/`,
    sourceName: 'ACE Fitness bird dog guide',
  },
  {
    id: 'cat-cow',
    name: 'Cat-cow',
    category: 'Core & mobility',
    equipment: 'Mat optional',
    focus: 'Spinal mobility',
    steps: [
      'Start on hands and knees with your back in a comfortable neutral position.',
      'Breathe out and gently round your back, letting your head follow the movement.',
      'Breathe in and gently let your belly drop as your chest opens. Move between the two positions slowly.',
    ],
    source: `${aceLibrary}/15/cat-cow/`,
    sourceName: 'ACE Fitness cat-cow guide',
  },
];

export const exercisesWithVideo = exercises.filter(({ demoStart }) => demoStart !== undefined);
