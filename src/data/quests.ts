import type stopCoordinates from './stop-coordinates.json'
import type { Quest, Source, Stop } from '@/lib/types'

export type QuestId = keyof typeof stopCoordinates

export type QuestContent = Omit<Quest, 'id' | 'stops' | 'legs' | 'storyline'> & {
  id: QuestId
  stops: Omit<Stop, 'position' | 'clue'>[]
}

const wikipedia = (title: string, lang: 'en' | 'de' = 'en'): Source => ({
  label: `Wikipedia${lang === 'de' ? ' (German)' : ''}: ${title.replaceAll('_', ' ')}`,
  url: `https://${lang}.wikipedia.org/wiki/${encodeURI(title)}`,
})

// Every figure below was checked against the sources listed with its stop.
// Where sources disagree (for example on pile timber in the Speicherstadt),
// the text keeps to what they agree on. See docs/content-sources.md.
export const questContent: QuestContent[] = [
  {
    id: 'brick-and-fire',
    title: 'Brick and fire',
    theme: 'Historic Hamburg and the Speicherstadt',
    seamark: 'can',
    summary:
      'A fire took a quarter of the city in 1842. Walk from the town hall that replaced the lost one to the brick quarter that paid for everything after.',
    intro:
      'In May 1842 a fire that started in a cigar maker’s house burned for four days. This route begins at the town hall built after it, passes the street where it broke out, and ends among the warehouses and offices of the trading city that followed.',
    stops: [
      {
        id: 'rathaus',
        name: 'Rathaus',
        tagline: 'The town hall that took almost 44 years to arrive',
        story: [
          'Hamburg lost its old town hall in the fire of 1842. It stood by the Trostbrücke and was blown up on the first evening to stop the flames. The blast came too late and the fire went straight through the rubble.',
          'Building a replacement took until 1886 to begin. A group of seven architects led by Martin Haller finished it in 1897, with a tower 112 metres high.',
        ],
        lookFor: 'The tower from the middle of Rathausmarkt. There are 436 steps inside it.',
        challenge: {
          kind: 'estimate',
          prompt: 'How many rooms have been counted inside the Rathaus so far?',
          unit: 'rooms',
          min: 100,
          max: 1000,
          step: 10,
          answer: 647,
          tolerance: 90,
          explanation:
            'The current count is 647, and it comes with a warning that there may be more.',
        },
        sources: [wikipedia('Hamburg_City_Hall'), wikipedia('Hamburger_Brand', 'de')],
      },
      {
        id: 'st-nikolai',
        name: 'St. Nikolai Memorial',
        tagline: 'Once the tallest building in the world, now a memorial',
        story: [
          'The medieval St. Nikolai burned in 1842. Its successor got a tower of 147 metres, and when that was finished in 1874 no building on Earth was taller.',
          'Bombing in July 1943 destroyed most of the church. The tower and parts of the walls were kept as a memorial against war.',
        ],
        lookFor:
          'The open space where the nave was, and the pieces of wall still marking its edge.',
        challenge: {
          kind: 'choice',
          prompt: 'St. Nikolai held the height record for only two years. What took it in 1876?',
          options: [
            'Cologne Cathedral',
            'Rouen Cathedral',
            'The Washington Monument',
            'The Eiffel Tower',
          ],
          answer: 1,
          nudges: {
            0: 'Close, but Cologne’s towers were only finished in 1880.',
            2: 'Too late. The Washington Monument was finished in 1884.',
            3: 'Right country, wrong building. The Eiffel Tower came in 1889.',
          },
          explanation:
            'Rouen Cathedral was completed in 1876 and took the title. The other three came later.',
        },
        access: {
          note: 'A lift inside the tower goes to a viewing platform at about 75 metres.',
          source: wikipedia('St._Nicholas_Church,_Hamburg'),
        },
        sources: [wikipedia('St._Nicholas_Church,_Hamburg'), wikipedia('Hamburger_Brand', 'de')],
      },
      {
        id: 'deichstrasse',
        name: 'Deichstraße',
        tagline: 'Where the Great Fire began',
        story: [
          'At about one in the morning on 5 May 1842, fire broke out here in the house of the cigar maker Eduard Cohen. Nobody ever established why.',
          'It destroyed around 1,700 houses and 102 warehouses. 51 people died and an estimated 20,000 lost their homes. Even so, some of the street’s old merchants’ houses are still standing.',
        ],
        lookFor: 'No. 37, a baroque merchant’s house built in 1686.',
        challenge: {
          kind: 'order',
          prompt: 'Put the days of the fire in order.',
          hint: 'Earliest first',
          items: [
            'Fire breaks out in Deichstraße',
            'The tower of St. Nikolai collapses',
            'The old town hall is blown up',
            'The last house burns on Kurze Mühren',
          ],
          explanation:
            'Everything but the last step happened on 5 May. The tower fell in the late afternoon, the town hall was blown up that evening, and the last house burned on 8 May.',
        },
        sources: [wikipedia('Deichstraße_(Hamburg)', 'de'), wikipedia('Hamburger_Brand', 'de')],
      },
      {
        id: 'speicherstadt',
        name: 'Speicherstadt',
        tagline: 'A warehouse city standing in the water',
        story: [
          'When Hamburg joined the German customs union it was allowed to keep a free port, where goods could be stored and moved without paying duty. The Speicherstadt was built for that, between 1883 and 1927. More than 20,000 people had to leave their homes to make room.',
          'The brick blocks stand on timber piles driven up to 12 metres into the ground. Coffee, tea, cocoa, spices and carpets came in by water on one side and left by road on the other. Since 2015 it has been a UNESCO World Heritage Site.',
        ],
        lookFor: 'The winch at the top of each gable, used to lift goods to the storage floors.',
        challenge: {
          kind: 'choice',
          prompt:
            'What could a merchant do in the free port that was not possible elsewhere in the city?',
          options: [
            'Hire crews without a contract',
            'Build higher than the churches',
            'Store goods without paying customs duty',
            'Moor ships for free',
          ],
          answer: 2,
          nudges: {
            0: 'The free port had special rules for goods, not for crews.',
            1: 'Height was not the privilege. Think about what lay inside.',
            3: 'Close to the water, but the privilege was for the cargo, not the ship.',
          },
          explanation:
            'Duty was only due once goods left the free zone. That zone was dissolved in 2013.',
        },
        sources: [
          wikipedia('Speicherstadt'),
          {
            label: 'hamburg.com: Speicherstadt',
            url: 'https://www.hamburg.com/visitors/sights/architecture/speicherstadt-19324',
          },
          {
            label: 'Hamburg Marketing: UNESCO fact sheet',
            url: 'https://marketing.hamburg.de/fact-sheet-unesco-world-heritage-speicherstadt-und-kontorhausdistrict-with-chilehaus.html',
          },
        ],
      },
      {
        id: 'wasserschloss',
        name: 'Wasserschloss',
        tagline: 'The little castle where two canals meet',
        story: [
          'Between the towering warehouses stands one building on a scale for people. The Wasserschloss, or water castle, went up between 1905 and 1907 with workshops and rooms for harbour workers.',
          'It was the only place in the warehouse district where anyone was allowed to live.',
        ],
        lookFor: 'The view from Poggenmühlenbrücke, with water on both sides of the building.',
        challenge: {
          kind: 'choice',
          prompt: 'Why was living in the rest of the warehouse district forbidden?',
          options: [
            'To make smuggling harder',
            'The floors were too weak for furniture',
            'Because of the flood risk',
            'The coffee smell was thought unhealthy',
          ],
          answer: 0,
          nudges: {
            1: 'Those floors were built to carry heavy goods. A wardrobe was no problem.',
            2: 'A fair worry in a district built in water, but not the reason. Think about what lay in the warehouses.',
            3: 'Nobody minded the coffee. Think about who else might want it.',
          },
          explanation:
            'With untaxed goods behind every wall, a district without residents was easier to guard against contraband.',
        },
        sources: [
          {
            label: 'hamburg.com: Speicherstadt',
            url: 'https://www.hamburg.com/visitors/sights/architecture/speicherstadt-19324',
          },
          {
            label: 'Google Arts & Culture: Canal tour through the Speicherstadt',
            url: 'https://artsandculture.google.com/story/-wWxhtd1904uLw',
          },
        ],
      },
      {
        id: 'chilehaus',
        name: 'Chilehaus',
        tagline: 'An office block shaped like a ship',
        story: [
          'Henry B. Sloman made his fortune shipping saltpetre from Chile. In the early 1920s he hired the architect Fritz Höger to turn it into an office building, and named it after the country that had paid for it.',
          'Höger drew the eastern corner to a point like the bow of a ship. The building was finished in 1924 and joined the World Heritage list together with the Speicherstadt in 2015.',
        ],
        lookFor: 'The eastern tip. Stand right under it and look up.',
        challenge: {
          kind: 'estimate',
          prompt: 'How many million bricks went into the Chilehaus?',
          unit: 'million bricks',
          min: 0.5,
          max: 12,
          step: 0.1,
          answer: 4.8,
          tolerance: 1.2,
          explanation: '4.8 million dark Oldenburg bricks.',
        },
        sources: [wikipedia('Chilehaus')],
      },
    ],
  },
  {
    id: 'harbour-marks',
    title: 'Harbour marks',
    theme: 'The harbour and maritime Hamburg',
    seamark: 'cone',
    summary:
      'Follow the waterfront from the Elbphilharmonie to the fish auction hall, past a sailing ship with four names and down into a tunnel under the Elbe.',
    intro:
      'Sailors find their way by fixed points on the shore. This route joins six of them along the north bank of the Elbe, from a concert hall on top of a warehouse to the market hall where the catch was sold.',
    stops: [
      {
        id: 'elbphilharmonie',
        name: 'Elbphilharmonie',
        tagline: 'A glass wave on a brick warehouse',
        story: [
          'The brick base is Kaispeicher A, a warehouse from the 1960s. The Swiss architects Herzog & de Meuron kept its walls and set a concert hall on top, wrapped in 1,100 glass elements, many of them curved.',
          'The first stone was laid in April 2007. The opening concert came almost ten years later, on 11 January 2017.',
        ],
        lookFor:
          'The gap between brick and glass. That is the Plaza, a public viewing level running around the building.',
        challenge: {
          kind: 'estimate',
          prompt: 'In 2007 the estimate was 241 million euros. What did it cost in the end?',
          unit: 'million euros',
          min: 200,
          max: 1500,
          step: 10,
          answer: 866,
          tolerance: 120,
          explanation: 'About 866 million euros when construction ended in October 2016.',
        },
        access: {
          note: 'Wheelchair users can reach the Plaza with the “B” lifts at the Elbphilharmonie Shop entrance.',
          source: {
            label: 'Elbphilharmonie: Accessibility',
            url: 'https://elbphilharmonie.de/en/accessibility-elbphilharmonie',
          },
        },
        sources: [
          wikipedia('Elbphilharmonie'),
          {
            label: 'Elbphilharmonie: The building',
            url: 'https://www.elbphilharmonie.de/en/elbphilharmonie-building',
          },
        ],
      },
      {
        id: 'michel',
        name: 'St. Michaelis',
        tagline: 'The church everyone calls the Michel',
        story: [
          'This is the third church on the site. Lightning destroyed the first in 1750. The second caught fire in 1906 while workers were soldering on the tower. The present one, a reconstruction, was completed in 1912.',
          'The tower is 132 metres high. Every day a trumpeter climbs it and plays a chorale from the platform, through four small windows.',
        ],
        lookFor: 'The clock. Each of its four faces is eight metres across.',
        challenge: {
          kind: 'choice',
          prompt: 'Why does the tower trumpeter play from four windows, one after the other?',
          options: [
            'One for each verse of the chorale',
            'One for each quarter of an hour',
            'One for each point of the compass',
            'One for each church that stood here',
          ],
          answer: 2,
          nudges: {
            0: 'It is not about the verses. Think about where the sound goes.',
            1: 'It is not about the time. Think about who should hear it.',
            3: 'Count again: this is the third church on the site, and there are four windows.',
          },
          explanation: 'North, east, south and west each get their turn.',
        },
        access: {
          note: 'There is a lift to the viewing platform, but reaching it takes 52 steps on foot.',
          source: wikipedia('Hauptkirche_Sankt_Michaelis_(Hamburg)', 'de'),
        },
        sources: [wikipedia('Hauptkirche_Sankt_Michaelis_(Hamburg)', 'de')],
      },
      {
        id: 'rickmer-rickmers',
        name: 'Rickmer Rickmers',
        tagline: 'A ship that sailed under several names',
        story: [
          'Built in Bremerhaven in 1896, this three-master first carried rice and bamboo from Hong Kong. She was named after the shipyard owner’s grandson.',
          'Sold and renamed Max, she worked the saltpetre run to Chile until Portugal seized her in the Azores during the First World War. She later trained Portuguese naval cadets. In 1983 a Hamburg association brought her home and gave her the first name back.',
        ],
        lookFor: 'The figurehead at the bow. It is the grandson, Rickmer.',
        challenge: {
          kind: 'order',
          prompt: 'Put the ship’s names in order.',
          hint: 'Oldest first',
          items: ['Rickmer Rickmers', 'Max', 'Flores', 'Sagres'],
          explanation:
            'Rickmer Rickmers in 1896, Max in 1912, Flores in British service in 1916, and Sagres in the Portuguese navy from 1924.',
        },
        sources: [
          wikipedia('Rickmer_Rickmers'),
          {
            label: 'hamburg.de: Rickmer Rickmers (German)',
            url: 'https://www.hamburg.de/tourismus/hamburger-hafen/schiffe/rickmer-rickmers-hamburg-303078',
          },
        ],
      },
      {
        id: 'landungsbruecken',
        name: 'Landungsbrücken',
        tagline: 'A 688-metre pier that moves with the tide',
        story: [
          'The first wooden landing stage was built here in 1839 for steamships. The long stone terminal behind the pier dates from 1907 to 1909.',
          'At its eastern end stands the Pegelturm, a tower that shows the water level on its river side. Its bell does not count the hours like a church. It strikes the pattern of a ship’s bell, every half hour.',
        ],
        lookFor: 'The water-level gauge on the river side of the tower.',
        challenge: {
          kind: 'choice',
          prompt: 'The pier rests on floating pontoons. What problem does that solve?',
          options: [
            'Ice in winter',
            'Soft ground on the bank',
            'The wake of large ships',
            'The rise and fall of the tide',
          ],
          answer: 3,
          nudges: {
            0: 'Ice would trouble a floating pier too. Look at what the gauge on the tower measures.',
            1: 'The bank stays where it is. Something else here does not.',
            2: 'A wake is over in a minute. This keeps coming back, day and night.',
          },
          explanation:
            'The harbour is tidal. Pontoons have kept the landing stage level with the ships since the 1869 to 1871 extension.',
        },
        sources: [wikipedia('St._Pauli-Landungsbrücken', 'de')],
      },
      {
        id: 'alter-elbtunnel',
        name: 'Old Elbe Tunnel',
        tagline: 'Down a lift shaft and under the river',
        story: [
          'Opened on 7 September 1911, the tunnel gave dockworkers a dry way to the shipyards on the south bank. Two tubes, each six metres wide, lie about 24 metres below the surface.',
          'There are no ramps. People, carts and later cars went down by lift. Motor traffic is no longer allowed. The west tube reopened in May 2026 after a restoration that began in 2019, and walking through is free.',
        ],
        lookFor:
          'The small ceramic reliefs along the tiled walls: fish, crabs, mussels, and a few rats.',
        challenge: {
          kind: 'estimate',
          prompt: 'How long is the tunnel?',
          unit: 'metres',
          min: 100,
          max: 1200,
          step: 10,
          answer: 426,
          tolerance: 70,
          explanation: 'About 426 metres from shaft to shaft.',
        },
        access: {
          note: 'Passenger lifts run around the clock, but single lifts can be out of service. Check before relying on them.',
          source: {
            label: 'hamburgtourist.info: Alter Elbtunnel (German)',
            url: 'https://hamburgtourist.info/sehenswuerdigkeit/alter-elbtunnel-hamburg/',
          },
        },
        sources: [
          wikipedia('Elbe_Tunnel_(1911)'),
          wikipedia('Alter_Elbtunnel', 'de'),
          {
            label: 'Hamburg City Webguide: restoration completed, May 2026 (German)',
            url: 'https://www.hamburg-city-webguide.de/2026/05/06/st-pauli-elbtunnel-komplett-denkmalgerecht-saniert/',
          },
        ],
      },
      {
        id: 'fischauktionshalle',
        name: 'Fischauktionshalle',
        tagline: 'Where Altona outsold Hamburg',
        story: [
          'Altona was once a rival city with its own harbour, and this auction hall of 1895 to 1896 helped it sell more fish than Hamburg. Hamburg answered with a hall of its own. That one was demolished in 1971. This one was restored in 1984.',
          'The Sunday market outside goes back to 1703, when fishermen complained that their catch spoiled if they could not sell it on Sundays.',
        ],
        lookFor: 'The dome. It is a new one, made for the restoration of 1984.',
        challenge: {
          kind: 'choice',
          prompt: 'The rules of 1703 allowed Sunday sales only until half past eight. Why?',
          options: [
            'The tide turned',
            'The church service came next',
            'The city gates closed',
            'Taxes went up at nine',
          ],
          answer: 1,
          nudges: {
            0: 'The tide does not keep to half past eight. Think about the day of the week.',
            2: 'It was not about the gates. Think about the day of the week.',
            3: 'No tax involved. Where were people expected on a Sunday morning?',
          },
          explanation:
            'Trade was allowed before the Sunday service, not during it. The market still packs up at half past nine.',
        },
        sources: [
          wikipedia('Fischauktionshalle_(Hamburg-Altona)', 'de'),
          wikipedia('Altonaer_Fischmarkt', 'de'),
        ],
      },
    ],
  },
  {
    id: 'st-pauli-remix',
    title: 'St. Pauli remix',
    theme: 'Alternative Hamburg and St. Pauli',
    seamark: 'sphere',
    summary:
      'A bunker with a garden on its roof, a police station with its own films, and a park the neighbours drew themselves.',
    intro:
      'St. Pauli keeps turning places into something else. On this route a cemetery and zoo became a park, a wartime bunker grew a garden, a cinema became a music club, and a building plot by the harbour became a public park.',
    stops: [
      {
        id: 'planten-un-blomen',
        name: 'Planten un Blomen',
        tagline: 'Plants and flowers, in Low German',
        story: [
          'The park counts its age from a plane tree planted in November 1821 for the new botanical garden. The tree still stands near Dammtor.',
          'Part of the ground was later a zoo. A garden show in 1935 brought the name, and three international garden shows in 1953, 1963 and 1973 shaped the park you see now.',
        ],
        lookFor:
          'The fountain jets in the lake. On evenings from May to September, two musicians operate the water and lights live.',
        challenge: {
          kind: 'order',
          prompt: 'Put the layers of the park in order.',
          hint: 'Oldest first',
          items: [
            'A plane tree starts the botanical garden',
            'The zoo opens',
            'The name Planten un Blomen appears',
            'The Japanese garden is laid out',
          ],
          explanation: '1821, 1863, 1935 and 1988.',
        },
        sources: [wikipedia('Planten_un_Blomen', 'de'), wikipedia('Planten_un_Blomen')],
      },
      {
        id: 'gruener-bunker',
        name: 'Green Bunker',
        tagline: 'A war machine with a public garden on top',
        story: [
          'About 1,000 forced labourers built this flak tower in 1942, in roughly 300 days. It was meant to shelter 18,000 people. In the summer of 1943 up to 25,000 crowded in.',
          'After the war it became home to ordinary tenants. In 2024 it gained extra storeys, a hotel and a roof garden of 1,400 square metres that is open to everyone.',
        ],
        lookFor:
          'The planted path that climbs around the outside to the roof. It is called the Bergpfad, or mountain path.',
        challenge: {
          kind: 'estimate',
          prompt: 'How thick are the concrete walls?',
          unit: 'metres',
          min: 0.5,
          max: 8,
          step: 0.1,
          answer: 3.5,
          tolerance: 0.6,
          explanation: '3.5 metres, under a roof of about 5 metres.',
        },
        sources: [wikipedia('Flakturm_IV', 'de')],
      },
      {
        id: 'davidwache',
        name: 'Davidwache',
        tagline: 'The police station on the Reeperbahn',
        story: [
          'Fritz Schumacher designed this police station, and it opened in December 1914. The ornamental ceramics are by the sculptor Richard Kuöhl. Its precinct covers less than one square kilometre, and it has appeared in feature films since 1964.',
          'The street outside is about 930 metres long. It takes its name from the Reepschläger who once worked here.',
        ],
        lookFor: 'Kuöhl’s ceramic ornament on the brick front.',
        challenge: {
          kind: 'choice',
          prompt: 'What did the Reepschläger make that needed such a long, straight track?',
          options: ['Ship’s rope', 'Sails', 'Wooden masts', 'Anchor chain'],
          answer: 0,
          nudges: {
            1: 'Cloth needs a wide floor, not a long, narrow track.',
            2: 'A mast is long, but not as long as a street.',
            3: 'Chain is forged link by link. This was twisted.',
          },
          explanation:
            'They were rope makers. A heavy rope for a ship needed a walk of about 400 metres to be laid out and twisted.',
        },
        sources: [wikipedia('Davidwache', 'de'), wikipedia('Reeperbahn', 'de')],
      },
      {
        id: 'beatles-platz',
        name: 'Beatles-Platz',
        tagline: 'Five steel outlines at the corner of Große Freiheit',
        story: [
          'The Beatles came to Hamburg in August 1960 and played here on and off until the end of 1962. In one stretch at the Top Ten Club they were on stage for 92 nights in a row.',
          'The square opened in 2008, on an idea from a local radio station. Its stainless steel outlines show five musicians, as the band was when it arrived.',
        ],
        lookFor: 'The five figures. That is one more than the line-up that became famous.',
        challenge: {
          kind: 'choice',
          prompt: 'Lit up at night, what does the round square resemble?',
          options: [
            'A drum',
            'A ship’s porthole',
            'A guitar’s sound hole',
            'A record on a turntable',
          ],
          answer: 3,
          nudges: {
            0: 'Round and musical, so you are close. This one spins.',
            1: 'The harbour is near, but think of music.',
            2: 'Right shape, right subject. This one spins.',
          },
          explanation: 'A spinning record, which suits a square opened for a band.',
        },
        sources: [wikipedia('The_Beatles_in_Hamburg')],
      },
      {
        id: 'star-club',
        name: 'Star-Club site',
        tagline: 'A famous stage that is no longer there',
        story: [
          'The Star-Club opened on 13 April 1962 in a former cinema at Große Freiheit 39. The Beatles, Little Richard, Ray Charles and Jimi Hendrix all played it. The last concert was on New Year’s Eve 1969.',
          'The building burned in 1983 and was demolished in 1987. The street is older than any of it: it was named in 1610 for the religious freedom granted to Catholics and Mennonites here.',
        ],
        lookFor: 'The memorial stone listing the acts. Its first version misspelled Jimi Hendrix.',
        challenge: {
          kind: 'order',
          prompt: 'In which order did the Beatles first play these clubs?',
          hint: 'Earliest first',
          items: ['Indra', 'Kaiserkeller', 'Top Ten Club', 'Star-Club'],
          explanation:
            'The Indra in August 1960, the Kaiserkeller that October, the Top Ten residency in 1961, and the Star-Club in April 1962.',
        },
        sources: [
          wikipedia('Star-Club', 'de'),
          wikipedia('Große_Freiheit'),
          wikipedia('The_Beatles_in_Hamburg'),
        ],
      },
      {
        id: 'park-fiction',
        name: 'Park Fiction',
        tagline: 'The park the neighbours designed first',
        story: [
          'In 1994 residents asked for a public park on this slope above the harbour. When the city had other plans they started planning anyway, with artists, sketches and later a planning container on the site.',
          'The project was shown at documenta 11 in Kassel in 2002, before the park existed. It was built between 2003 and 2005.',
        ],
        lookFor: 'The palm trees, and the lawn shaped in waves like a flying carpet.',
        challenge: {
          kind: 'choice',
          prompt: 'What was supposed to be built here instead of a park?',
          options: [
            'A cruise terminal',
            'A football stadium',
            'Housing and offices',
            'A road tunnel entrance',
          ],
          answer: 2,
          nudges: {
            0: 'The plans were for the slope, not for the water below it.',
            1: 'Not a stadium. Think of what usually fills an empty plot in a city.',
            3: 'Nothing underground. Think of what usually fills an empty plot in a city.',
          },
          explanation:
            'Residents argued that the neighbourhood needed open space more than new blocks.',
        },
        sources: [wikipedia('Park_Fiction', 'de')],
      },
    ],
  },
]
