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
        detail: {
          where:
            'Stand on Rathausmarkt and find the clock on the tower. Go down from the clock until you meet a big dark bird with open wings.',
          hint: 'It sits between the clock and the big coat of arms. Right under the bird is a small golden oval.',
          view: 'The bird is a phoenix. The golden oval under it shows a long building with a thin tower, and a ribbon with the word “Resurgam”.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'There is a golden oval under the bird. What is in it?',
          options: [
            {
              label: 'A ship in full sail',
              picture: 'ship',
              nudge: 'A fair guess in a port, but this one stands on dry land.',
            },
            {
              label: 'The castle from Hamburg’s coat of arms',
              picture: 'castle',
              nudge: 'The coat of arms is further down the tower. Look inside the oval.',
            },
            { label: 'A long building with a tower', picture: 'old-hall' },
          ],
          answer: 2,
          explanation:
            'The ribbon above it says “Resurgam”, Latin for “I shall rise again”. The bird is a phoenix, put there to remember the Great Fire of 1842.',
        },
        sources: [
          wikipedia('Hamburger_Rathaus', 'de'),
          wikipedia('Hamburg_City_Hall'),
          wikipedia('Hamburger_Brand', 'de'),
        ],
      },
      {
        id: 'st-nikolai',
        name: 'St. Nikolai Memorial',
        tagline: 'Once the tallest building in the world, now a memorial',
        story: [
          'The medieval St. Nikolai burned in 1842. Its successor got a tower of 147 metres, and when that was finished in 1874 no building on Earth was taller.',
          'Bombing in July 1943 destroyed most of the church. The tower and parts of the walls were kept as a memorial against war.',
        ],
        detail: {
          where:
            'Stand where the nave used to be and look back at the tower. Rows of bells hang in its open side. Find the small glass cabin below them.',
          hint: 'Look into the first level of the tower, under the lowest row of bells.',
          view: 'Below the bells is a glass cabin with a keyboard inside. Cables run from the keyboard up to the 51 bells.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What is the glass cabin for?',
          options: [
            { label: 'For the person who plays the bells', picture: 'bell-player' },
            {
              label: 'For selling tickets',
              picture: 'ticket',
              nudge: 'Nobody could reach that ticket window. Look at what hangs above it.',
            },
            {
              label: 'For looking at the harbour',
              picture: 'telescope',
              nudge: 'It faces the wrong way. Look at what hangs above it.',
            },
          ],
          answer: 0,
          explanation:
            'One person plays all 51 bells from a keyboard. The carillon was dedicated in July 1993. The last bell of the old church melted in the bombing of 1943.',
        },
        access: {
          note: 'A lift inside the tower goes to a viewing platform at about 75 metres.',
          source: wikipedia('St._Nicholas_Church,_Hamburg'),
        },
        sources: [
          wikipedia('Mahnmal_St._Nikolai', 'de'),
          wikipedia('St._Nicholas_Church,_Hamburg'),
          wikipedia('Hamburger_Brand', 'de'),
        ],
      },
      {
        id: 'deichstrasse',
        name: 'Deichstraße',
        tagline: 'Where the Great Fire began',
        story: [
          'At about one in the morning on 5 May 1842, fire broke out here in the house of the cigar maker Eduard Cohen. Nobody ever established why.',
          'It destroyed around 1,700 houses and 102 warehouses. 51 people died and an estimated 20,000 lost their homes. Even so, some of the street’s old merchants’ houses are still standing.',
        ],
        detail: {
          where:
            'Look for the house called “Zum Brandanfang”, “where the fire began”. A blue plaque hangs beside its old stone doorway.',
          hint: 'It is No. 25. On the plaque, look for a number near the words “war im Haus Deichstraße”.',
          view: 'The plaque says, in German, that the fire of 1842 reached the east side of the street with this house. It goes on: “Er war im Haus Deichstraße 42 ausgebrochen.”',
        },
        challenge: {
          kind: 'read',
          prompt:
            'The house is called “where the fire began”, but the plaque tells a different story. In which house number did the fire break out?',
          label: 'House number',
          accepted: ['42'],
          numeric: true,
          nudge:
            'Not that number. The plaque has several, so find the one that follows “Deichstraße”.',
          explanation: 'The plaque says No. 42, across the street. Other accounts say No. 44.',
        },
        sources: [
          {
            label: 'Photo of the plaque at Deichstraße 25 (Wikimedia Commons)',
            url: 'https://commons.wikimedia.org/wiki/File:Tafel_Deichstra%C3%9Fe_25.jpg',
          },
          wikipedia('Deichstraße_(Hamburg)', 'de'),
          wikipedia('Hamburger_Brand', 'de'),
        ],
      },
      {
        id: 'speicherstadt',
        name: 'Speicherstadt',
        tagline: 'A warehouse city standing in the water',
        story: [
          'When Hamburg joined the German customs union it was allowed to keep a free port, where goods could be stored and moved without paying duty. The Speicherstadt was built for that, between 1883 and 1927. More than 20,000 people had to leave their homes to make room.',
          'The brick blocks stand on timber piles driven up to 12 metres into the ground. Coffee, tea, cocoa, spices and carpets came in by water on one side and left by road on the other. Since 2015 it has been a UNESCO World Heritage Site.',
        ],
        detail: {
          where:
            'Stop on a bridge and look at one warehouse from the ground to the gable. There is a door on every floor, one above the other, and no stairs or balcony outside.',
          hint: 'Look for a column of doors in the middle of a facade, with a little roof at the very top.',
          view: 'The doors sit exactly above each other. Under a small copper roof at the very top is the end of a winch.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'Who used the doors on the upper floors?',
          options: [
            {
              label: 'Workers in a hurry to get home',
              picture: 'swimmer',
              nudge: 'It is a long way down, and the canal is cold.',
            },
            { label: 'Sacks of coffee', picture: 'hook' },
            {
              label: 'Seagulls, for their coffee break',
              picture: 'gull',
              nudge: 'Close. The coffee part is right.',
            },
          ],
          answer: 1,
          explanation:
            'A winch under the little roof lifted the goods from boats and carts straight to the right floor.',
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
        tagline: 'The little castle among the warehouses',
        story: [
          'Between the towering warehouses stands one building on a scale for people. The Wasserschloss, or water castle, went up between 1905 and 1907 with workshops and rooms for harbour workers.',
          'It was the only place in the warehouse district where anyone was allowed to live.',
        ],
        detail: {
          where:
            'Stand on Poggenmühlenbrücke and look at the little castle. Then look at the water on its left and the water on its right.',
          hint: 'Imagine you are a seagull right above the building. Where does the water go when it reaches it?',
          view: 'The building stands on a point of land. The canal splits in front of it and goes past on both sides.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What does the castle look like to a seagull?',
          options: [
            {
              label: 'It has a moat all around, for the dragon',
              picture: 'canal-moat',
              nudge: 'No dragon, and no water at the back either.',
            },
            { label: 'It stands on the tip where the water splits', picture: 'canal-fork' },
            {
              label: 'The canal ends at its front door',
              picture: 'canal-end',
              nudge: 'A boat could get past, on either side.',
            },
          ],
          answer: 1,
          explanation:
            'The castle stands on the tip between two canals. People could live here, and nowhere else in the warehouse district.',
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
        detail: {
          where:
            'Find the sharp eastern corner, where the building turns into the bow of a ship. A dark creature sits right at the tip.',
          hint: 'Follow the edge of the corner with your eyes, above the ground floor.',
          view: 'A heavy dark bird with a hooked beak and a thick collar sits at the point of the building.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'Who is on lookout at the bow?',
          options: [
            {
              label: 'A pigeon that ate too much',
              picture: 'pigeon',
              nudge: 'Plenty of those down here. The one up there has a hooked beak.',
            },
            {
              label: 'A seagull waiting for chips',
              picture: 'gull',
              nudge: 'It has been waiting since 1924. Look at the beak again.',
            },
            { label: 'A condor from the Andes', picture: 'condor' },
          ],
          answer: 2,
          explanation:
            'The condor is the heraldic bird of Chile. The man who paid for the building made his money there.',
        },
        sources: [
          {
            label: 'NDR: Chilehaus (German)',
            url: 'https://www.ndr.de/ratgeber/reise/hamburg/Auf-dem-Weg-zum-Welterbe-Das-Chilehaus,chilehaus127.html',
          },
          wikipedia('Chilehaus'),
        ],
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
        tagline: 'A concert hall on top of a warehouse',
        story: [
          'The brick base is Kaispeicher A, a warehouse from the 1960s. The Swiss architects Herzog & de Meuron kept its walls and set a concert hall on top, wrapped in 1,100 glass elements, many of them curved.',
          'The first stone was laid in April 2007. The opening concert came almost ten years later, on 11 January 2017.',
        ],
        detail: {
          where:
            'Walk back until you can see where the glass ends and the sky begins. Follow that line with your finger from one side to the other.',
          hint: 'The quay by the old harbour basin on the city side gives you enough distance.',
          view: 'The top edge of the glass rises and falls in long curves, with sharp peaks where two curves meet.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What did your finger just draw?',
          options: [
            { label: 'Waves', picture: 'roof-waves' },
            {
              label: 'A saw that a builder forgot',
              picture: 'roof-saw',
              nudge: 'They took ten years, but they did collect their tools. Look for curves.',
            },
            {
              label: 'Stairs for very tall people',
              picture: 'roof-steps',
              nudge: 'No steps up there. Try again, more slowly.',
            },
          ],
          answer: 0,
          explanation:
            'Some people see waves, others see sails. The brick below is an old warehouse with a flat top.',
        },
        access: {
          note: 'Wheelchair users can reach the Plaza with the “B” lifts at the Elbphilharmonie Shop entrance.',
          source: {
            label: 'Elbphilharmonie: Accessibility',
            url: 'https://elbphilharmonie.de/en/accessibility-elbphilharmonie',
          },
        },
        sources: [
          wikipedia('Elbphilharmonie', 'de'),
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
        detail: {
          where:
            'Go to the main door under the tower. Above it stands an angel with a long lance. Somebody is lying under the angel’s feet.',
          hint: 'It is the green bronze group over the west door. Look at the head and the wings of the one below.',
          view: 'The archangel Michael raises his lance. Under his feet lies a figure with horns and pointed wings.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'Who is lying there?',
          options: [
            {
              label: 'A sailor who overslept',
              picture: 'boy',
              nudge: 'Sailors don’t have wings like that.',
            },
            { label: 'The devil', picture: 'devil' },
            {
              label: 'The tower trumpeter, out of breath',
              picture: 'trumpet',
              nudge: 'A trumpeter does play up on the tower every day, but not lying down.',
            },
          ],
          answer: 1,
          explanation:
            'The church is named after the archangel Michael, who is shown defeating the devil.',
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
        detail: {
          where:
            'Stand on the quay at the front of the ship and look up at the bow. A white boy leans out over the water under the long spar. Look at the top of his head.',
          hint: 'He is the figurehead, just in front of the ship’s name.',
          view: 'The boy has curls, round cheeks and a dark sailor’s cap with a chequered band.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What is he wearing on his head?',
          options: [
            {
              label: 'A crown. It is his ship, after all',
              picture: 'crown',
              nudge: 'It was named after him, but he was never that grand.',
            },
            {
              label: 'A seagull that likes the view',
              picture: 'gull',
              nudge: 'Possible, if you are lucky. What is under the seagull?',
            },
            { label: 'A cap with a chequered band', picture: 'cap' },
          ],
          answer: 2,
          explanation:
            'The boy is Rickmer, the shipyard owner’s grandson. The ship is named after him.',
        },
        sources: [
          {
            label: 'NDR: Rickmer Rickmers (German)',
            url: 'https://www.ndr.de/geschichte/schiffe/rickmer-rickmers-hamburgs-gruene-lady-im-hafen,rickmerrickmers105.html',
          },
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
        detail: {
          where:
            'Go to the clock tower at the eastern end and find its door on the land side. A warning in Low German is carved in the stone next to it.',
          hint: 'It starts with “Wohr Di”, which means “watch out”. The name you need comes after “Blanke”.',
          view: 'The letters are cut deep into the stone: “Wohr Di, wenn de Blanke Hans kummt.”',
        },
        challenge: {
          kind: 'read',
          prompt:
            'The stone says: watch out when the Blanke … comes. Who should you watch out for?',
          label: 'Name on the stone',
          accepted: ['Hans', 'Blanke Hans', 'Blanker Hans'],
          numeric: false,
          nudge: 'That is not what the stone says. It is a short name, right after “Blanke”.',
          explanation:
            'Blanke Hans is not a person. It is an old name for the North Sea in a storm surge. The gauge on the other side of the tower shows how high the water is today.',
        },
        sources: [wikipedia('Blanker_Hans', 'de'), wikipedia('St._Pauli-Landungsbrücken', 'de')],
      },
      {
        id: 'alter-elbtunnel',
        name: 'Old Elbe Tunnel',
        tagline: 'Down a lift shaft and under the river',
        story: [
          'Opened on 7 September 1911, the tunnel gave dockworkers a dry way to the shipyards on the south bank. Two tubes, each six metres wide, lie about 24 metres below the surface.',
          'There are no ramps. People, carts and later cars went down by lift. Motor traffic is no longer allowed. The west tube reopened in May 2026 after a restoration that began in 2019, and walking through is free.',
        ],
        detail: {
          where:
            'Go down and walk to the middle of the tunnel. Look for a tiled sign on the wall that starts with “Tunnelmitte”.',
          hint: 'It is black lettering in a black frame. The last line ends with “unter Mittl. Hochwasser”, below mean high water.',
          view: 'The sign reads: “Tunnelmitte. Fahrbahnhöhe −15,8 m Hmbg. Null. = 21 Meter unter Mittl. Hochwasser.”',
        },
        challenge: {
          kind: 'read',
          prompt:
            'There is a river above your head. How many metres below high water are you, according to the sign?',
          label: 'Metres',
          accepted: ['21'],
          numeric: true,
          nudge: 'The sign has two numbers. You want the one in the last line.',
          explanation: 'The roadway is 21 metres below mean high water here. Ships pass overhead.',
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
        detail: {
          where:
            'Stand on the river side and find the middle door, right under the dome. Look at the big window above it.',
          hint: 'Step back towards the water until you see the whole window.',
          view: 'The window has a straight bottom edge and one big curve on top. Round wheels of glass are set into it.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What shape is the window?',
          options: [
            { label: 'A half circle, like a slice of lemon', picture: 'window-half' },
            {
              label: 'A round porthole',
              picture: 'window-round',
              nudge: 'There are circles inside it, but look at the whole outline.',
            },
            {
              label: 'A pointed church window',
              picture: 'window-pointed',
              nudge: 'People did come here early on Sundays, but not to pray.',
            },
          ],
          answer: 0,
          explanation:
            'The window decoration was rebuilt from old black and white photographs in the restoration.',
        },
        sources: [
          {
            label: 'Photo of the hall from the river (Wikimedia Commons)',
            url: 'https://commons.wikimedia.org/wiki/File:Fischauktionshalle_(Hamburg-Altona)_2025.jpg',
          },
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
        detail: {
          where:
            'Find the lake in the Japanese garden. A small tea house stands on its bank. Look at the roof.',
          hint: 'It has white walls, dark wood and a deck over the water.',
          view: 'The roof is one thick, grey-brown layer, soft at the edges, like a hat pulled down low. It is thatch.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What is the roof made of?',
          options: [
            {
              label: 'Drumsticks that fell off the stage',
              picture: 'drumsticks',
              nudge: 'Close, but thinner, and from a lake instead of a band.',
            },
            {
              label: 'Red tiles, in three layers',
              picture: 'house-pagoda',
              nudge: 'You are thinking of a pagoda. This roof is simpler.',
            },
            { label: 'Reeds, tied into a thick layer', picture: 'house-thatch' },
          ],
          answer: 2,
          explanation: 'The tea house has stood by the lake since 1990.',
        },
        sources: [
          {
            label: 'Photo of the tea house (Wikimedia Commons)',
            url: 'https://commons.wikimedia.org/wiki/File:Planten_un_Blomen_-_Teehaus_2.JPG',
          },
          wikipedia('Planten_un_Blomen', 'de'),
          wikipedia('Planten_un_Blomen'),
        ],
      },
      {
        id: 'gruener-bunker',
        name: 'Green Bunker',
        tagline: 'A war machine with a public garden on top',
        story: [
          'About 1,000 forced labourers built this flak tower in 1942, in roughly 300 days. It was meant to shelter 18,000 people. In the summer of 1943 up to 25,000 crowded in.',
          'After the war it became home to ordinary tenants. In 2024 it gained extra storeys, a hotel and a roof garden of 1,400 square metres that is open to everyone.',
        ],
        detail: {
          where:
            'Look at the concrete from the street and find the planted path that leads to the garden on top.',
          hint: 'It starts near the ground, and you will not see all of it from one side.',
          view: 'A planted path hangs on the outside of the building. It climbs along one wall, turns the corner and goes on along the next.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'How does the path get to the roof?',
          options: [
            {
              label: 'Straight up one wall, like a ladder',
              picture: 'path-ladder',
              nudge: 'People walk up here, quite slowly. Follow the plants.',
            },
            { label: 'Around the outside of the building', picture: 'path-around' },
            {
              label: 'On one long ramp from the park',
              picture: 'path-ramp',
              nudge: 'It never leaves the building. Follow the plants.',
            },
          ],
          answer: 1,
          explanation:
            'It is called the Bergpfad, the mountain path. The walls behind it were built by forced labourers in 1942.',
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
        detail: {
          where:
            'Find the framed ceramic panel on the brick wall with the words “POLIZEI WACHE” under it. Two animals are holding a shield.',
          hint: 'Look at the shield itself, below the helmet and between the animals.',
          view: 'On the shield is a wall with three towers and a gate.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What are they guarding on the shield?',
          options: [
            {
              label: 'Three beers, taken as evidence',
              picture: 'beer',
              nudge: 'Somebody drank the evidence. What is built of stone?',
            },
            { label: 'A castle with three towers', picture: 'castle' },
            {
              label: 'The crown of the king of the Reeperbahn',
              picture: 'crown',
              nudge: 'He must have taken it home. What is built of stone?',
            },
          ],
          answer: 1,
          explanation:
            'The castle is the coat of arms of Hamburg. The ceramics are by Richard Kuöhl.',
        },
        sources: [
          {
            label: 'Photo of the panel (Wikimedia Commons)',
            url: 'https://commons.wikimedia.org/wiki/File:Davidwache_(Hamburg-St._Pauli).Relief_Polizeiwache.ajb.jpg',
          },
          wikipedia('Davidwache', 'de'),
          wikipedia('Reeperbahn', 'de'),
        ],
      },
      {
        id: 'beatles-platz',
        name: 'Beatles-Platz',
        tagline: 'A steel band at the corner of Große Freiheit',
        story: [
          'The Beatles came to Hamburg in August 1960 and played here on and off until the end of 1962. In one stretch at the Top Ten Club they were on stage for 92 nights in a row.',
          'The square opened in 2008, on an idea from a local radio station. Its stainless steel outlines show the band as it was when it arrived.',
        ],
        detail: {
          where:
            'The square is a giant record, and a steel band is standing on its edge. Walk around the figures.',
          hint: 'You can look right through them: only their outlines are made of steel. One stands a little apart.',
          view: 'Four steel outlines stand together, and a fifth stands a little apart.',
        },
        challenge: {
          kind: 'read',
          prompt:
            'Everybody knows how many Beatles there were. Count the ones here anyway. How many are there?',
          label: 'Steel musicians',
          accepted: ['5', 'five'],
          numeric: true,
          nudge:
            'That may be what everybody says. Count again, and look for somebody standing apart.',
          explanation:
            'There were five when they came to Hamburg. The one standing apart is Stuart Sutcliffe.',
        },
        sources: [wikipedia('Beatles-Platz', 'de'), wikipedia('The_Beatles_in_Hamburg')],
      },
      {
        id: 'star-club',
        name: 'Star-Club site',
        tagline: 'A famous stage that is no longer there',
        story: [
          'The Star-Club opened on 13 April 1962 in a former cinema at Große Freiheit 39. The Beatles, Little Richard, Ray Charles and Jimi Hendrix all played it. The last concert was on New Year’s Eve 1969.',
          'The building burned in 1983 and was demolished in 1987. The street is older than any of it: it was named in 1610 for the religious freedom granted to Catholics and Mennonites here.',
        ],
        detail: {
          where:
            'Go into the courtyard at Große Freiheit 39 and find the black stone with the club’s name. Something is drawn in gold under it.',
          hint: 'The stone leans against a brick wall in the back yard.',
          view: '“Star-Club” is written at the top with a star. Below it, in thin gold lines, is an electric guitar. Then come the names of the acts.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What is drawn on the stone?',
          options: [
            { label: 'An electric guitar', picture: 'guitar' },
            {
              label: 'The bill for the last round',
              picture: 'coin',
              nudge: 'That one is still open. Look for strings.',
            },
            {
              label: 'A saxophone',
              picture: 'saxophone',
              nudge: 'Good idea, wrong instrument. This one has strings.',
            },
          ],
          answer: 0,
          explanation: 'The names under the guitar are the acts that played here.',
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
        detail: {
          where: 'Find the palm trees above the harbour. Go up to one and knock on it.',
          hint: 'They stand on their own little island in the park.',
          view: 'It sounds like metal. The trunk and the long, curved leaves are painted steel.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What are the palms made of?',
          options: [
            {
              label: 'Wood, like any decent palm',
              picture: 'log',
              nudge: 'In a Hamburg winter? Knock again.',
            },
            {
              label: 'Plastic, blown up for the summer',
              picture: 'beach-ball',
              nudge: 'They stay up all year. Knock again.',
            },
            { label: 'Steel', picture: 'steel' },
          ],
          answer: 2,
          explanation:
            'A real palm would not last long up here. The waves in the lawn next to them are a flying carpet.',
        },
        sources: [
          {
            label: 'Hafen Hamburg: Antonipark / Park Fiction (German)',
            url: 'https://www.hafen-hamburg.de/de/laender/germany/deham/antonipark-park-fiction/',
          },
          wikipedia('Park_Fiction', 'de'),
        ],
      },
    ],
  },
]
