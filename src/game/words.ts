// Everyone who rides the ferry, and what they say.
import type { PlaceId } from './places';

export interface Rider { name: string; coat: number; sash: number; hat: 'none' | 'straw' | 'cap' | 'bun'; small?: boolean; aboard: string[] }

export const RIDERS: Rider[] = [
  { name: 'Hana', coat: 0xc8587a, sash: 0xf2d9a0, hat: 'bun', aboard: ['I like it best when the engine goes quiet.', 'My aunt says the bay remembers every boat.'] },
  { name: 'Old Teo', coat: 0x5a6a4a, sash: 0x2c2a2a, hat: 'straw', aboard: ['I rowed this crossing for forty years. You steer kindly.', 'Smell that? Someone is grilling corn.'] },
  { name: 'Mina', coat: 0x3a78a0, sash: 0xffd27a, hat: 'none', small: true, aboard: ['Can I see a fish? I think I saw a fish.', 'I am going to count every lantern tonight.'] },
  { name: 'Mr. Osei', coat: 0x6a4a72, sash: 0xd8b86a, hat: 'cap', aboard: ['No need to hurry. The tea keeps warm.', 'The water is flat as a tray tonight.'] },
  { name: 'Rin', coat: 0xe0a83a, sash: 0x7a3a2a, hat: 'none', aboard: ['They say the best fireworks are seen from the middle of the bay.', 'I painted the red lanterns. Tell me if they hang straight.'] },
  { name: 'Auntie Bo', coat: 0x8a3f3a, sash: 0xf0e2c2, hat: 'bun', aboard: ['Sit back, dear pilot. The boat knows the way.', 'If you pass the lighthouse late, ring for him. He dozes.'] },
  { name: 'Ivo', coat: 0x3f6f5a, sash: 0xe8dcc0, hat: 'cap', aboard: ['Listen. The gulls are going in.', 'I left my umbrella somewhere on this bay in spring.'] },
  { name: 'Suki', coat: 0xd87a4a, sash: 0x34566e, hat: 'none', small: true, aboard: ['My lantern has a moon on it.', 'Is it true the keeper talks to the bell?'] },
  { name: 'Nadia', coat: 0x4a5a8a, sash: 0xe8a0a0, hat: 'straw', aboard: ['I only came for the ride, if I am honest.', 'Every light over there is someone cooking supper.'] },
  { name: 'Tomas', coat: 0x7a6a52, sash: 0xa83c32, hat: 'cap', aboard: ['Leave the tiller a moment. She drifts well.', 'I have walked round this bay. It is better across.'] },
];

/** Said by someone aboard when a wish is set down on the water. */
export const WISH_LINES = ['Look, it stays lit.', 'I folded that one twice to get the bow right.', 'They say the lilies read them at night.', 'There it goes. Do not tell me what it says.', 'Someone ashore will see that and come down.', 'Look how the leaves come up to hold it.', 'I wished for exactly this, you know.', 'Mind the candle. There. Perfect.'];

/** Said by someone aboard when the lanternfish leap. The first only when one of them has a lantern to light. */
export const FISH_LINES = ['One of them is carrying a light!', 'Oh! They came right up to us.', 'Hold still, hold still. Look at them.', 'In all my years, never so close.'];

/** Said by someone aboard while the fireworks go up. */
export const SHOW_LINES = ['Oh, a willow. Those are my favourite.', 'You can hear them come back off the hills.', 'Look down. They are in the water too.', 'Everyone on the quay has stopped to look.', 'Nobody say anything for a moment.', 'We used to count them. I never got past thirty.'];

export const GREETINGS = ['{to}, if you are going that way.', 'Room for one more? {to}, please.', 'Good evening. {to}, whenever you like.', 'To {to}. I have all evening.'];

export const FAREWELLS: Record<PlaceId, string[]> = {
  quay: ['The market smells wonderful. Thank you.', 'Home again. I will hang my lantern here.'],
  grove: ['Up the hill for me. I will hang this by the trees.', 'Thank you. Take an orange, there are plenty.'],
  shrine: ['Thank you. The pines sound like the sea.', 'I will leave a light at the steps for you.'],
  light: ['He will be glad of company. Thank you.', 'Windy up here. Thank you, pilot.'],
};
