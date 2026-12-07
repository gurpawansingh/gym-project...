import { formatPrice, plans } from '../memberships/plans.js';
import { exercises } from '../workouts/exercises.js';
import { programs } from '../workouts/programs.js';

const safetyPattern = /\b(pain\w*|injur\w*|hurt\w*|sor\w*|swollen|discomfort|strain|sprain|knee problem|dizz\w*|faint\w*|pregnan\w*|surgery|medical|medication|chest pain)\b/i;
const greetingPattern = /^(hi|hello|hey|good morning|good afternoon|good evening)[!. ]*$/i;

const exerciseAliases = {
  'bodyweight squat': ['squat', 'squats'],
  'wall push-up': ['push up', 'push-up', 'pushups', 'press up'],
  'glute bridge': ['bridge', 'bridges'],
  'supported calf raise': ['calf raise', 'calf raises'],
  'bird dog': ['bird dog'],
  'cat-cow': ['cat cow', 'cat-cow'],
};

function exerciseReply(exercise) {
  return `${exercise.name} (${exercise.focus}):\n${exercise.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}\n\nStop if anything hurts. See the Exercises page for more details.`;
}

function includesAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

export function getChatReply(message) {
  const text = message.toLowerCase().replace(/[’']/g, '').trim();

  if (safetyPattern.test(text)) {
    return 'I can share general fitness information, but I can’t assess pain, injuries, pregnancy, or medical conditions. Please check with a qualified healthcare professional before exercising; a FitForge coach can help adapt a workout once you have suitable guidance.';
  }

  if (greetingPattern.test(text)) {
    return 'Hi! I can help you compare memberships, find a beginner-friendly session, look up an exercise, or share general nutrition tips. What would you like to know?';
  }

  const exercise = exercises.find(({ name }) => {
    const key = name.toLowerCase();
    return text.includes(key) || (exerciseAliases[key] ?? []).some((alias) => text.includes(alias));
  });
  if (exercise) return exerciseReply(exercise);

  if (includesAny(text, ['price', 'pricing', 'cost', 'membership', 'plan', 'plans', 'monthly', 'quarterly', 'yearly', 'half-yearly', 'how much'])) {
    const details = plans.map((plan) => {
      const prices = [
        `monthly ${formatPrice(plan.prices.monthly)}`,
        `quarterly ${formatPrice(plan.prices.quarterly)}`,
        `half-yearly ${formatPrice(plan.prices['half-yearly'])}`,
        `yearly ${formatPrice(plan.prices.yearly)}`,
      ].join(' · ');
      return `${plan.name}: ${prices}. ${plan.benefits.join('; ')}.`;
    });
    return `Sample membership pricing (INR):\n${details.join('\n')}\n\nChoose a plan based on whether you want independent gym access, classes, or one-to-one coaching.`;
  }

  if (includesAny(text, ['trial', 'book', 'appointment', 'visit', 'tour', 'consultation'])) {
    return 'Your first FitForge session is free. You can book a free trial here, or book a 30-minute gym visit or consultation. Appointment visits are available Monday to Saturday.';
  }

  if (includesAny(text, ['beginner', 'beginning', 'new to', 'first time', 'never been', 'start training', 'starting'])) {
    return 'Absolutely—you can start as a beginner. Strength Training covers the basics, and coach-led classes offer options for different experience levels. Wear comfortable training clothes and clean athletic shoes, and bring water and a small towel. A free trial is a good way to find your starting point.';
  }

  if (includesAny(text, ['class', 'classes', 'workout', 'program', 'programs', 'conditioning', 'mobility', 'recovery', 'strength training'])) {
    const details = programs.map(({ name, duration, suitableFor, description }) =>
      `${name} (${duration}): ${description} ${suitableFor ? `Suitable for: ${suitableFor}.` : ''}`,
    );
    return `FitForge training options:\n${details.join('\n')}\n\nAll Access and Personal Coaching include group conditioning and guided mobility.`;
  }

  if (includesAny(text, ['protein', 'nutrition', 'food', 'meal', 'eat', 'hydration', 'water', 'diet'])) {
    return 'For general fueling, build balanced meals with a protein source, carbohydrates, vegetables or fruit, and water. FitForge’s guide lists dal, chickpeas, tofu, curd, eggs, and fish as protein foods, and oats, rice, roti, potatoes, and fruit as carbohydrate options. For personal medical or dietary needs, ask a registered dietitian or healthcare professional.';
  }

  if (includesAny(text, ['hours', 'open', 'opening', 'location', 'address', 'near me', 'where'])) {
    return 'I don’t have verified club addresses or opening hours to share. You can send the FitForge team a callback request and tell them your city or which club you’re asking about.';
  }

  if (includesAny(text, ['weight loss', 'lose weight', 'build muscle', 'gain muscle', 'goal', 'goals', 'get fit'])) {
    return 'A steady routine you can maintain is a good place to start: choose a suitable strength or conditioning session, build up gradually, and allow time for recovery. A FitForge coach can help tailor a plan to your experience and goals.';
  }

  return 'I can help with FitForge memberships and sample prices, classes, beginner sessions, listed exercises, and general nutrition. Try asking “Which plan includes classes?” or “How do I do a bodyweight squat?” For something else, I can connect you with the FitForge team.';
}
