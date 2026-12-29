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
            'Stand on Rathausmarkt and find the clock on the tower. Go down the tower from the clock, slowly, until something looks as if it is about to take off.',
          hint: 'It sits between the clock and the big coat of arms, on top of a small golden oval.',
          view: 'A dark bronze bird stands on a ledge with its wings wide open. Flames lick up around it. Under it, a golden oval shows the town hall.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'I burned with this city in 1842, and I got up again. Which one am I?',
          options: [
            {
              label: 'Swan',
              picture: 'swan',
              nudge: 'No flames there. Look at what the creature is standing in.',
            },
            { label: 'Phoenix', picture: 'phoenix' },
            { label: 'Lion', picture: 'lion', nudge: 'This one can fly.' },
            {
              label: 'Dolphin',
              picture: 'dolphin',
              nudge: 'Wrong element. This one has to do with fire.',
            },
          ],
          answer: 1,
          explanation: 'The phoenix on the tower is there to remember the Great Fire of May 1842.',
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
            'Stand where the nave used to be and look back at the tower. High up, in its open side, hangs something that belongs in a church tower.',
          hint: 'Look into the first level of the tower, above the glass cabin.',
          view: 'Rows of bells of every size hang in the open side of the tower. Below them is a small glass cabin for the person who plays them.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'There are 51 of us, and it takes only one person to play us all. What are we?',
          options: [
            {
              label: 'Organ pipes',
              picture: 'organ',
              nudge: 'The organ is gone. We hang, we don’t stand.',
            },
            {
              label: 'Flags',
              picture: 'flag',
              nudge: 'We make a sound, and we need no wind for it.',
            },
            { label: 'Lanterns', picture: 'lantern', nudge: 'You hear us before you see us.' },
            { label: 'Bells', picture: 'bells' },
          ],
          answer: 3,
          explanation:
            'The carillon was dedicated in July 1993. The last bell of the old church melted in the bombing of 1943.',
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
            'The inn has the name, but the fire did not start here. Read the plaque. In which house number did it break out?',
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
            'Pick a warehouse and follow its column of loading doors, floor by floor, up to the gable. Under a little roof at the very top, something is waiting for work.',
          hint: 'Stay on the bridge or across the street and look at the highest point of the facade.',
          view: 'Above the top door a small copper roof sticks out from the wall. Beneath it is the end of a winch.',
        },
        challenge: {
          kind: 'choice',
          prompt:
            'I carried every sack to every floor and never took the stairs. What hangs from me?',
          options: [
            { label: 'A hook', picture: 'hook' },
            { label: 'A lantern', picture: 'lantern', nudge: 'I lift, I don’t light.' },
            {
              label: 'An anchor',
              picture: 'anchor',
              nudge: 'Close to the water, but I pull things up, not down.',
            },
            {
              label: 'A bell',
              picture: 'bells',
              nudge: 'I never made much noise. I had sacks to move.',
            },
          ],
          answer: 0,
          explanation:
            'Goods were hoisted from boats on one side and carts on the other, straight to the right floor.',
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
        detail: {
          where:
            'Stand on Poggenmühlenbrücke and look at the little castle. Then look at the water to its left, and the water to its right.',
          hint: 'Imagine you are a gull right above the building. What does the water do when it reaches it?',
          view: 'The building stands on a point of land. The canal comes towards you from both sides of it and joins in front of the bridge.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'Draw me as a gull would see me. Which plan is right?',
          options: [
            {
              label: 'The canal runs past',
              picture: 'canal-straight',
              nudge: 'There is water on more than one side.',
            },
            {
              label: 'The canal stops here',
              picture: 'canal-end',
              nudge: 'A boat could get past, on either side.',
            },
            { label: 'Two canals meet here', picture: 'canal-fork' },
            {
              label: 'Water all around',
              picture: 'canal-moat',
              nudge: 'Nearly, but you can walk in from behind without a bridge.',
            },
          ],
          answer: 2,
          explanation: 'The castle stands on the tip between two canals.',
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
            'Find the sharp eastern corner, where the building turns into the bow of a ship. Every ship needs a figurehead, so look for the one here.',
          hint: 'It sits right at the tip. Follow the edge of the corner with your eyes.',
          view: 'A heavy dark bird with a hooked beak sits at the point of the building, like the figurehead of a ship.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'I came from the Andes and I lead a ship that never sails. Which one am I?',
          options: [
            { label: 'Seahorse', picture: 'seahorse', nudge: 'I have never been in the water.' },
            { label: 'Condor', picture: 'condor' },
            { label: 'Lion', picture: 'lion', nudge: 'I have a beak.' },
            {
              label: 'Dolphin',
              picture: 'dolphin',
              nudge: 'A good figurehead for most ships, but I live in the mountains.',
            },
          ],
          answer: 1,
          explanation:
            'The Andean condor is the heraldic bird of Chile, the country that paid for the building.',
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
        tagline: 'A glass wave on a brick warehouse',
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
          prompt: 'Trace the edge of the roof against the sky. Which line did your finger draw?',
          options: [
            {
              label: 'Saw teeth',
              picture: 'roof-saw',
              nudge: 'Too straight. Your finger should have moved in curves.',
            },
            {
              label: 'Steps',
              picture: 'roof-steps',
              nudge: 'No corners up there. Try again, more slowly.',
            },
            { label: 'Waves', picture: 'roof-waves' },
            {
              label: 'A dome',
              picture: 'roof-dome',
              nudge: 'More than one high point. Count the peaks.',
            },
          ],
          answer: 2,
          explanation:
            'People see waves in it, or sails. The brick below is an old warehouse with a flat top.',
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
            'Go to the main door under the tower. Above it somebody with wings and a long lance has just won a fight.',
          hint: 'It is the green bronze group over the west door. Look at what the feet are standing on.',
          view: 'The archangel Michael raises his lance. Under his feet a horned figure lies on its back.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'The winner is easy to spot. Who lost?',
          options: [
            { label: 'The devil', picture: 'devil' },
            {
              label: 'A king',
              picture: 'crown',
              nudge: 'No crown down there. Look at the head again.',
            },
            { label: 'A lion', picture: 'lion', nudge: 'It has horns, not a mane.' },
            {
              label: 'A sea monster',
              picture: 'seahorse',
              nudge: 'This fight took place on land. Or a good deal lower.',
            },
          ],
          answer: 0,
          explanation: 'The church is named after the archangel, who is shown defeating Satan.',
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
            'Stand on the quay at the front of the ship and look up at the bow, just under the long spar. Somebody is leaning out over the water.',
          hint: 'The figure is painted white and looks straight ahead, past the ship’s name.',
          view: 'A round-cheeked child in a sailor suit and a cap leans forward from the bow.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'Most ships chose somebody frightening or beautiful. Who leads this one?',
          options: [
            {
              label: 'A mermaid',
              picture: 'mermaid',
              nudge: 'Look at the clothes. And there are legs.',
            },
            { label: 'A sea eagle', picture: 'condor', nudge: 'No wings. Look for a cap.' },
            { label: 'A lion', picture: 'lion', nudge: 'Much less dangerous.' },
            { label: 'A boy in a sailor suit', picture: 'boy' },
          ],
          answer: 3,
          explanation:
            'He is Rickmer, the shipyard owner’s grandson. The ship was named after him.',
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
            'The stone warns you about somebody. “Watch out when the Blanke … comes.” What is his first name?',
          label: 'Name on the stone',
          accepted: ['Hans'],
          numeric: false,
          nudge: 'That is not what the stone says. It is a short name, right after “Blanke”.',
          explanation:
            'Blanke Hans is an old name for the North Sea in a storm surge. The gauge on the other side of the tower shows how high the water is today.',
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
            'You are standing under a river. How many metres below high water, according to the sign?',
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
            'Stand on the river side and find the middle door, right under the dome. Above it is the biggest window of the hall.',
          hint: 'Step back towards the water. The window fills the gable and has wheels of glass in it.',
          view: 'A wide window sits in the gable above the door. Its bottom edge is straight, its top is one big curve, and round wheels are set into it.',
        },
        challenge: {
          kind: 'choice',
          prompt:
            'The hall was built for fish, but it dressed up like a church. Which window did it put over the door?',
          options: [
            {
              label: 'Pointed',
              picture: 'window-pointed',
              nudge: 'That would be a real church. This one has no point.',
            },
            { label: 'A half circle', picture: 'window-half' },
            {
              label: 'Square',
              picture: 'window-square',
              nudge: 'Only the lower edge is straight.',
            },
            {
              label: 'A full circle',
              picture: 'window-round',
              nudge: 'There are circles in it, but look at the whole outline.',
            },
          ],
          answer: 1,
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
            'Find the lake in the Japanese garden. A small house stands on its bank, with a wooden deck over the water.',
          hint: 'It is the tea house, right by the water.',
          view: 'The tea house has white walls and dark wood. Its roof is thick, grey-brown and soft at the edges, like a hat pulled down low.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'No tiles and no copper on this one. Which roof is it?',
          options: [
            { label: 'Thatch', picture: 'house-thatch' },
            {
              label: 'Stacked roofs',
              picture: 'house-pagoda',
              nudge: 'Only one roof here, and a humble one.',
            },
            { label: 'An onion dome', picture: 'house-onion', nudge: 'Wrong end of the map.' },
            { label: 'A flat roof', picture: 'house-flat', nudge: 'Rain has to run off this one.' },
          ],
          answer: 0,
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
            'Look at the concrete from the street, then look for the green line that leads to the garden on top.',
          hint: 'It starts near the ground, and you will not see all of it from one side.',
          view: 'A planted path hangs on the outside of the building. It climbs along one wall, turns the corner and goes on along the next.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'How does the path get to the roof?',
          options: [
            {
              label: 'Straight up a ladder',
              picture: 'path-ladder',
              nudge: 'People walk up here, quite slowly.',
            },
            {
              label: 'In a glass lift',
              picture: 'path-lift',
              nudge: 'Look for something with plants on it.',
            },
            { label: 'Around the outside', picture: 'path-around' },
            {
              label: 'Up one long ramp',
              picture: 'path-ramp',
              nudge: 'It does climb, but it does not leave the building.',
            },
          ],
          answer: 2,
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
            'Find the framed ceramic panel on the brick wall with the word “POLIZEI WACHE” under it. Two animals are holding a shield.',
          hint: 'Look at the shield itself, not at the animals or the helmet above it.',
          view: 'On the shield is a wall with three towers and a gate, the arms of Hamburg.',
        },
        challenge: {
          kind: 'choice',
          prompt:
            'Every police station here works for the same boss. What is on the boss’s shield?',
          options: [
            { label: 'A ship', picture: 'ship', nudge: 'You would think so in a port, but no.' },
            { label: 'A key', picture: 'key', nudge: 'The gate is there. The key is not.' },
            { label: 'An anchor', picture: 'anchor', nudge: 'Look for something built of stone.' },
            { label: 'A castle', picture: 'castle' },
          ],
          answer: 3,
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
        tagline: 'Five steel outlines at the corner of Große Freiheit',
        story: [
          'The Beatles came to Hamburg in August 1960 and played here on and off until the end of 1962. In one stretch at the Top Ten Club they were on stage for 92 nights in a row.',
          'The square opened in 2008, on an idea from a local radio station. Its stainless steel outlines show five musicians, as the band was when it arrived.',
        ],
        detail: {
          where:
            'Stand in the middle of the square, next to the steel figures, and turn around once. Look at the ground, not at the band.',
          hint: 'The paving is dark and round, and there are rings and song titles in it.',
          view: 'Dark paving fills a circle 29 metres wide. Song titles are engraved in it, and the steel band stands at its edge.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'You are standing on a picture. Of what?',
          options: [
            {
              label: 'A coin',
              picture: 'coin',
              nudge: 'Musicians rarely see that much money. Think of what they made.',
            },
            { label: 'A record', picture: 'record' },
            {
              label: 'A clock',
              picture: 'clock',
              nudge: 'It turns, but it does not tell the time.',
            },
            {
              label: 'A compass',
              picture: 'compass',
              nudge: 'It turns, but it will not take you home.',
            },
          ],
          answer: 1,
          explanation: 'The whole square is a record, and you were the needle.',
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
            'Go into the courtyard at Große Freiheit 39 and find the black stone with the club’s name. Something is drawn right under it.',
          hint: 'The stone leans against a brick wall in the back yard. The drawing is in gold lines.',
          view: '“Star-Club” is written at the top with a star. Below it, drawn in thin gold lines, is an electric guitar. Then come the names.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'Many bands, many instruments. Which one did they put on the stone?',
          options: [
            { label: 'A microphone', picture: 'microphone', nudge: 'This one has strings.' },
            { label: 'A saxophone', picture: 'saxophone', nudge: 'You don’t blow into this one.' },
            { label: 'An electric guitar', picture: 'guitar' },
            { label: 'A trumpet', picture: 'trumpet', nudge: 'The neck is much longer.' },
          ],
          answer: 2,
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
          where:
            'Look for the trees that are green all year and never grow a centimetre. Knock on one.',
          hint: 'They stand on their own little island, and they sound like metal.',
          view: 'Three tall trees with long, curved leaves stand above the harbour. Trunk and leaves are painted steel.',
        },
        challenge: {
          kind: 'choice',
          prompt: 'What did the neighbours plant that no gardener could?',
          options: [
            { label: 'Firs', picture: 'fir', nudge: 'Too northern. Think of a holiday.' },
            { label: 'Palm trees', picture: 'palm' },
            { label: 'Cacti', picture: 'cactus', nudge: 'Right climate, wrong plant.' },
            { label: 'Oaks', picture: 'oak', nudge: 'Too heavy, and too real.' },
          ],
          answer: 1,
          explanation:
            'The three palms are made of steel. The waves in the lawn next to them are a flying carpet.',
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
