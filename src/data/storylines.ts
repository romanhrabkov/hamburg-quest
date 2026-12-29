import type { Clue, Storyline } from '@/lib/types'
import type { QuestId } from './quests'

type StorylineContent = Omit<Storyline, 'riddle'> & {
  riddle: Omit<Storyline['riddle'], 'lines'>
  /** The first letters of the riddle, top to bottom. Decides the order of the lines. */
  acrostic: string
  /** One diary page per stop id. The lines are handed out in a different order. */
  clues: Record<string, Clue>
}

// The diaries are invented and the app says so. What they mention about a real
// place has to be true and sourced at the stop. Keep the tone plain at places
// of war, fire and forced labour.
export const storylines: Record<QuestId, StorylineContent> = {
  'brick-and-fire': {
    title: 'The unfinished diary',
    premise: [
      '“In our family, houses were drawn twice. First on paper, and after the fire from memory.”',
      'That is how the diary begins. Its writer’s family had worked on this city for generations. The pages came loose along the route, one at every stop. Answer the question at a stop and you get the page, with a line of a riddle on the back.',
    ],
    album: 'The sketchbook',
    acrostic: 'BRICKS',
    riddle: {
      question: 'Six lines, six first letters, one last word for the diary. Who is speaking?',
      accepted: ['bricks', 'brick', 'a brick', 'the bricks'],
      nudge:
        'Read it again. It starts as mud, goes through fire, and you have walked past millions of it.',
    },
    finale: {
      title: 'The last page',
      text: [
        'So that was the family’s work: 4.8 million of them in the last house alone, and each one laid by hand.',
        'Under the riddle the writer added one more line. “Fire took the city once and bombs took it again. Both times somebody came back with a trowel.”',
      ],
    },
    clues: {
      rathaus: {
        page: 'I came to see what my family built, and the first thing that looks back at me is a bird. They put it on the tower so that nobody would forget the fire. Great-grandfather never spoke about it. He only said: look up.',
        line: 'Climb on one another, and we are a hall.',
        next: 'Look for a dark spire that has lost its church, and walk towards it.',
      },
      'st-nikolai': {
        page: 'I sat down where the nave used to be. No roof, no benches, only walls that stop too early. Then the bells began. I stayed until they had finished.',
        line: 'Stacked by hand, we carry roofs up high.',
        next: 'Go on towards the harbour, to a narrow street of old merchants’ houses. One of them is named after what started there.',
      },
      deichstrasse: {
        page: 'The plaque names a house. It names nobody to blame, and I am glad. We lost our workshop that week. The only word about it in the family papers is “rebuilt”.',
        line: 'Born as mud, then baked until we are hard,',
        next: 'Cross the water to a quarter of tall red warehouses that stand with their feet in the canal.',
      },
      speicherstadt: {
        page: 'Grandmother said he came home with coffee in his coat, just the smell of it. He worked under one of those hooks for thirty years and never once drank the good kind.',
        line: 'Keeping rivers out and coffee dry,',
        next: 'Follow the canals east. Where the water divides stands something far too small to be a warehouse.',
      },
      wasserschloss: {
        page: 'People were allowed to live in this one house and nowhere else around here. I pictured one lit window, and all those dark stores behind it.',
        line: 'Red or almost black, we stand on guard.',
        next: 'Leave the canals and walk north, until you meet a ship that has never been in the water.',
      },
      chilehaus: {
        page: 'I put my hand on the corner where two walls meet as sharp as a bow. Now I know what to write on the last page. I will leave you to work it out.',
        line: 'In a wall, each one of us is small.',
      },
    },
  },
  'harbour-marks': {
    title: 'The pilot’s apprentice',
    premise: [
      '“The pilot has lost the page with the marks of the shore. Help me to know the harbour, even if every name disappears.”',
      'The diary belongs to an apprentice who followed an old river pilot for a year. Every answer puts one mark back on the page, and gives you a line of the pilot’s last riddle.',
    ],
    album: 'The pilot’s page',
    acrostic: 'BEACON',
    riddle: {
      question: 'Six lines, six first letters. What is the pilot’s last mark?',
      accepted: [
        'beacon',
        'a beacon',
        'the beacon',
        'beacons',
        'lighthouse',
        'a lighthouse',
        'the lighthouse',
      ],
      nudge:
        'It stands still, it is seen from far away, and it matters most in the dark. The first letters of the six lines may help.',
    },
    finale: {
      title: 'The seventh mark',
      text: [
        'That is what the pilot had been teaching all year: how to find your way by things that stay where they are.',
        'The last entry reads: “I asked which mark was the pilot’s own favourite. They put the pencil in my hand and said: now you know the way, so now it’s you.”',
      ],
    },
    clues: {
      elbphilharmonie: {
        page: 'The pilot never looked at the glass. “Watch the roof,” they said. “It’s the only wave in this harbour that stands still.”',
        line: 'Every crew at sea is glad I’m found.',
        next: 'Turn away from the river and look for a church tower with a clock on every side.',
      },
      michel: {
        page: 'From the water we could see this tower long before we saw the city. Today we stood under it, and the pilot nodded at the angel. “Somebody has to win now and then.”',
        line: 'After dark I’m worth far more than gold.',
        next: 'Go back down to the water. Look for three masts and a green hull.',
      },
      'rickmer-rickmers': {
        page: '“Look at the boy,” the pilot said. “Sold, renamed, taken in a war, and he still looks straight ahead.” I have thought of that on bad days.',
        line: 'On my post I stand and do not roam,',
        next: 'Follow the quay downstream to a tower that tells you two things: the time, and the height of the river.',
      },
      landungsbruecken: {
        page: 'My first storm surge. The pilot tapped the words by the door and said nothing all evening. In the morning the river was back where it belonged.',
        line: 'Calm or storm, I do as I was told:',
        next: 'At the far end of the long building is a green dome. What you want is underneath it.',
      },
      'alter-elbtunnel': {
        page: 'I walked under the river I am learning to steer on. Somewhere above my head a ship went past, and I did not feel a thing.',
        line: 'Never asking thanks, I guide you home.',
        next: 'Come back up on the city side and go on downstream, to a long hall with a dome in the middle.',
      },
      fischauktionshalle: {
        page: 'Last entry. We stood by the hall at sunrise after the pilot’s final shift. I got no goodbye. I got a riddle.',
        line: 'Built to be seen, I never look around.',
      },
    },
  },
  'st-pauli-remix': {
    title: 'The roadie’s diary',
    premise: [
      '“Six stops until the concert. I have an empty poster and a pencil. Collect textures, signs and names on the way.”',
      'The diary belongs to a roadie of a band that few people know. Every answer adds one drawing to the poster, and gives you a line of a song that the band never wrote down.',
    ],
    album: 'The poster',
    acrostic: 'ENCORE',
    riddle: {
      question: 'Six lines, six first letters. What is the last word on the poster?',
      accepted: ['encore', 'an encore', 'the encore', 'encores'],
      nudge:
        'It comes after the end, and only if people make enough noise. The first letters of the six lines may help.',
    },
    finale: {
      title: 'One more',
      text: [
        'Of course it was never on the list. Nobody announces an encore.',
        'It suits this part of town. A cemetery and a zoo came back as a park, a bunker got a garden, and a building plot turned into a lawn with palm trees. The last words in the diary are: “Somebody at the back is still shouting. We’re going back on.”',
      ],
    },
    clues: {
      'planten-un-blomen': {
        page: 'Last day of the tour. The band slept until noon, so I came here. A reed roof, a lake, no amplifiers. I wrote down the silence, because nobody would have believed me.',
        line: 'Nobody goes home, and nor do you.',
        next: 'Walk south-west to the biggest block of concrete in the neighbourhood. You will know it by the trees on top.',
      },
      'gruener-bunker': {
        page: 'We rehearsed in here once. The walls are so thick that nobody ever complained. Then somebody told us who had been forced to build them, and we packed up without talking.',
        line: 'Rarely am I written on the list.',
        next: 'Head south to the street the rope makers left behind. Look for a brick gable and the word “POLIZEI”.',
      },
      davidwache: {
        page: 'I came in to report a stolen guitar. The officer asked what it looked like. “Like trouble,” I said. They had heard that one before. We got it back.',
        line: 'Everyone has clapped, the set is through.',
        next: 'Go west along the Reeperbahn until the ground under your feet turns round and black.',
      },
      'beatles-platz': {
        page: 'The singer stood in the middle of the circle, turned around once with both arms out and said: now I’m the needle. It was the best show of the whole tour.',
        line: 'One more song, and maybe just one more.',
        next: 'Take the street whose name means “great freedom”. Behind No. 39 there is a yard, and in the yard a stone.',
      },
      'star-club': {
        page: 'The club is gone. We read the names on the stone by the light of a phone, and for once nobody in the band made a joke.',
        line: 'Call for me and stamp upon the floor,',
        next: 'Go back across the Reeperbahn and down towards the harbour, until you see trees that do not belong in Hamburg.',
      },
      'park-fiction': {
        page: 'The tour ended here, with our feet in the grass and the harbour lit up. Somebody asked if it was over now. I wrote down the answer, in pieces.',
        line: 'End the night without me: I’ll be missed.',
      },
    },
  },
}
