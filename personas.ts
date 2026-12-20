import { Persona } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_campus_finleague_1797785354252.jpg';

export const PERSONAS: Persona[] = [
  {
    id: 'chai',
    name: 'Tea-Cart Founder',
    tagline: 'High daily volume, razor-thin margins, zero patience for wasted stock.',
    startingCapital: 1000,
    strength: 'Bonus intuition on cash flow, daily budgets, and compounding habits.',
    image: '/src/assets/images/persona_chai_founder_1797785353485.jpg',
  },
  {
    id: 'freelancer',
    name: 'Dorm Freelancer',
    tagline: 'Irregular client payouts, heavy laptop hours, and big invoice lessons.',
    startingCapital: 1000,
    strength: 'Sharp instincts on payment safety, taxes, and side-hustle pricing.',
    image: '/src/assets/images/persona_hostel_freelancer_1797785354263.jpg',
  },
  {
    id: 'mess',
    name: 'Meal-Plan Syndicate',
    tagline: 'Pool money, split bills cleanly, and keep every late-night snack logged.',
    startingCapital: 1000,
    strength: 'Disciplined eye for shared costs, inflation spikes, and audit traps.',
    image: '/src/assets/images/persona_mess_syndicate_1797785354387.jpg',
  },
  {
    id: 'thrift',
    name: 'Campus Thrift Curator',
    tagline: 'Spotting undervalued jackets, flipping smartly, and pricing risk cleanly.',
    startingCapital: 1000,
    strength: 'Strong grasp of resale margins, credit traps, and portfolio balance.',
    image: '/src/assets/images/persona_thrift_plug_1797785354314.jpg',
  },
];

export function getPersonaById(id: Persona['id']): Persona {
  return PERSONAS.find((p) => p.id === id) ?? PERSONAS[0];
}
