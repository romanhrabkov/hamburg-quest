import type { Clue, Storyline } from '@/lib/types'
import type { QuestId } from './quests'

type StorylineContent = Omit<Storyline, 'word'> & {
  /** One clue per stop id, in walking order. */
  clues: Record<string, Clue>
}

// The frame stories are invented and the app says so. Anything they state about
// a real place repeats what the stop itself says, so it is covered by the
// stop's sources. Keep the tone plain at places of war, fire and forced labour.
export const storylines: Record<QuestId, StorylineContent> = {
  'brick-and-fire': {
    title: 'The unfinished ledger',
    premise: [
      'After the fire of 1842 a clerk opened an account book: what the city lost, and what it built afterwards. Six lines were left blank, and one word was meant to close the account.',
      'You have the book now. Every challenge you solve fills a line and gives you a letter of that word.',
    ],
    finale: {
      title: 'The last line of the ledger',
      text: [
        'The clerk would recognise the word and not much else: a warehouse district standing in the water, a small castle where two canals meet, and an office block with the bow of a ship and 4.8 million bricks in its walls.',
        'Fire and war each took a part of this city. You have walked past what was lost and what was put up after it, and the two columns do not balance. The clerk rules a line under them anyway, and closes the book.',
      ],
    },
    clues: {
      rathaus: {
        letter: 'B',
        title: 'Blown up',
        entry: 'Lost: one town hall, by the city’s own hand. Built 55 years later: another.',
        bridge:
          'Blowing up the old town hall came too late. Hours earlier the fire had already taken a church. Go and see what stands there now.',
      },
      'st-nikolai': {
        letter: 'R',
        title: 'Remembrance',
        entry: 'Lost twice. Kept: one tower and parts of the walls.',
        bridge: 'You have seen what the fire reached. Now go to the street where it began.',
      },
      deichstrasse: {
        letter: 'I',
        title: 'Ignition',
        entry: 'Cause of the fire: never established. This line stays without a name.',
        bridge:
          'About forty years after the fire, the city began a whole district for its goods. This one stands in the water.',
      },
      speicherstadt: {
        letter: 'C',
        title: 'Customs',
        entry: 'In store, duty not yet due: coffee, tea, cocoa, spices, carpets.',
        bridge:
          'More than 20,000 people had to leave so that the goods could move in. One building in the district still had residents. Find it.',
      },
      wasserschloss: {
        letter: 'K',
        title: 'Keep',
        entry: 'One small castle on the water, with the only homes in the district.',
        bridge:
          'The last line is not about a warehouse. It is about an office block, paid for by a cargo from the other side of the world.',
      },
      chilehaus: {
        letter: 'S',
        title: 'Saltpetre',
        entry: 'Shipped from Chile, and turned into a building in Hamburg.',
      },
    },
  },
  'harbour-marks': {
    title: 'The seventh mark',
    premise: [
      'A river pilot is retiring and hands you, the apprentice, a worn notebook. It lists six marks along the Elbe, and a seventh that is on no chart.',
      '“Find the six,” the pilot says. “They will tell you the seventh.” Every challenge you solve gives you one letter of its name.',
    ],
    finale: {
      title: 'The mark that is on no chart',
      text: [
        'A beacon is a mark put up so that others can find their way. That is why the pilot never drew the seventh one. It moves.',
        'You carry six marks in your head now: a warehouse under a concert hall, a trumpet, a ship with her first name back, a bell, a tunnel and a market hall. When somebody asks you the way along this river, the seventh is you. The pilot hands you the pencil.',
      ],
    },
    clues: {
      elbphilharmonie: {
        letter: 'B',
        title: 'Base',
        entry: 'First mark. Look at the bottom before the top: an old warehouse carries it all.',
        bridge:
          'You began with the newest mark on the list. The next has been destroyed twice, and both times the city put it back.',
      },
      michel: {
        letter: 'E',
        title: 'East',
        entry: 'Second mark. Listen for a trumpet: north, east, south, west.',
        bridge:
          'A church stays where it is. The next mark has been sold, seized and renamed, and still came home.',
      },
      'rickmer-rickmers': {
        letter: 'A',
        title: 'Azores',
        entry: 'Third mark. She was seized there in the war. Hamburg got her back in 1983.',
        bridge: 'You expect a ship to float. The next mark floats too, and it is 688 metres long.',
      },
      landungsbruecken: {
        letter: 'C',
        title: 'Chime',
        entry: 'Fourth mark. This bell keeps ship’s time, every half hour.',
        bridge:
          'So far you have stayed above the water. The dockworkers had a way to go underneath it.',
      },
      'alter-elbtunnel': {
        letter: 'O',
        title: 'Other bank',
        entry: 'Fifth mark. You can get across without a boat and without getting wet.',
        bridge:
          'Down here people went under the river to work. The last mark is about what the fishermen brought up from it to sell.',
      },
      fischauktionshalle: {
        letter: 'N',
        title: 'North bank',
        entry: 'Sixth mark. All six stand on this side of the river.',
      },
    },
  },
  'st-pauli-remix': {
    title: 'The torn set list',
    premise: [
      'A band played its last night in St. Pauli and left a set list behind. It has six lines, one for each place on this walk. The closing number is torn off.',
      'Follow the list from the top. Every challenge you solve gives you one letter of how the night ended.',
    ],
    finale: {
      title: 'The closing number',
      text: [
        'Of course it was torn off. Nobody announces an encore.',
        'It suits the neighbourhood. A cemetery and a zoo came back as a park, a bunker got a garden, and a building plot turned into a lawn with palm trees. Not every place gets a second turn. For the Star-Club there is a stone with names on it.',
        'The lights go up, and somebody at the back still shouts for one more.',
      ],
    },
    clues: {
      'planten-un-blomen': {
        letter: 'E',
        title: 'Evening',
        entry: 'Line one. Water and light, played live by two musicians.',
        bridge:
          'This park was once a cemetery and a zoo. The next place was built for war, and its garden came much later.',
      },
      'gruener-bunker': {
        letter: 'N',
        title: 'No song',
        entry:
          'Line two has no title. The band only wrote: “Quiet here. People were forced to build this.”',
        bridge:
          'Next comes a street named after the people who worked there, and the station that watches over it.',
      },
      davidwache: {
        letter: 'C',
        title: 'Ceramics',
        entry: 'Line three. A police station dressed by a sculptor.',
        bridge:
          'Rope makers gave this street its name. Five musicians gave the next corner its shape.',
      },
      'beatles-platz': {
        letter: 'O',
        title: 'Outlines',
        entry: 'Line four. Five figures in steel, one more than most people expect.',
        bridge:
          'The Beatles played several clubs around here. One famous stage is gone. Go and find what is left of it.',
      },
      'star-club': {
        letter: 'R',
        title: 'Roll call',
        entry: 'Line five. Read out the names on the stone.',
        bridge:
          'Here the place is gone and the names remain. At the last stop it went the other way: the drawings came first, and the place followed.',
      },
      'park-fiction': {
        letter: 'E',
        title: 'Everyone',
        entry: 'Line six. A park planned by the people who wanted it.',
      },
    },
  },
}
