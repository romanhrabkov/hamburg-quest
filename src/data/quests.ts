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
        challenge: {
          kind: 'choice',
          prompt:
            'Stand on Rathausmarkt, facing the tower. Let your eyes travel from the clock down to the bird. Another tower is hiding in the golden oval below it. What does that tower stand on?',
          options: [
            { label: 'A city gate, between two other towers', picture: 'tower-gate' },
            { label: 'The roof of a long building', picture: 'tower-roof' },
            { label: 'A rock in the middle of the sea', picture: 'tower-rock' },
          ],
          answer: 1,
          hint: 'Follow the lower edge of the picture. What stretches out on both sides of the tower?',
          explanation:
            'Look at the oval once more. The ribbon in it says “Resurgam”: “I shall rise again”. Now look at the bird: a phoenix, above a city that was rebuilt after the fire.',
        },
        view: 'The golden oval shows a long building. A thin tower rises from its roof, with a ribbon beside it. Above the oval sits a dark bird with open wings.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Find the rows of bells in the open part of the tower. Where among all that metal is the musician’s glass cabin hiding?',
          options: [
            { label: 'Right below the bells', picture: 'cabin-below' },
            { label: 'Between the rows', picture: 'cabin-between' },
            { label: 'Beside the bells', picture: 'cabin-beside' },
          ],
          answer: 0,
          hint: 'Look for the place where the metal frame with the bells ends.',
          explanation:
            'From this cabin one person can play the whole carillon. If it is quiet here, stay for a minute.',
        },
        view: 'Rows of bells hang in a metal frame in the open side of the tower. The frame ends above a small glass cabin.',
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
        challenge: {
          kind: 'read',
          prompt:
            'The diary says: “The fire started here, at No. 25.” Find the blue plaque by the door of “Zum Brandanfang”. Which number does it want you to write instead?',
          label: 'House number',
          accepted: ['42'],
          numeric: true,
          sketch: 'plaque',
          hint: 'Never mind the number above the door. Look for a two-digit number in the text on the blue plaque.',
          explanation:
            'The name of No. 25 really does mean “where the fire began”. We are writing down the plaque’s version. Other accounts say No. 44.',
        },
        view: 'The plaque says, in German, that the fire of 1842 reached the east side of the street with this house. It goes on: “Er war im Haus Deichstraße 42 ausgebrochen.”',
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
        challenge: {
          kind: 'choice',
          prompt:
            'The diary has one short order: “Coffee to the third!” Find a column of large doors right above the water. How do you get a sack to the third floor without taking it into the first?',
          options: [
            { label: 'Roll it up a ramp', picture: 'sack-ramp' },
            { label: 'Carry it up stairs on the outside', picture: 'sack-stairs' },
            { label: 'Pull it straight up to the door on a rope', picture: 'sack-rope' },
          ],
          answer: 2,
          hint: 'Let your eyes run from the top door to the bottom one. Is there anything in between that a load would catch on?',
          explanation:
            'The doors sit one above the other. A winch could deliver a load straight to the right floor.',
        },
        view: 'Large doors sit exactly above each other, one on every floor, right above the water. Nothing sticks out of the wall between them. At the very top, under a small roof, is the end of a winch.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Stand on Poggenmühlenbrücke and look at the Wasserschloss. Imagine two paper boats setting off from the bridge, one to the left of the building and one to the right. Which of them can sail along the wall without running aground?',
          options: [
            { label: 'Only the left one', picture: 'boat-left' },
            { label: 'Both', picture: 'boat-both' },
            { label: 'Only the right one', picture: 'boat-right' },
          ],
          answer: 1,
          hint: 'Find both corners of the building and see where the water goes on behind them.',
          explanation:
            'From the bridge you can see two canals wrap around a narrow point of land. Now you could draw it on a map.',
        },
        view: 'The building stands on a narrow point of land that faces the bridge. There is water along its left wall and along its right wall, and it goes on behind both corners.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Find the bird on the sharp corner of the Chilehaus. Rain has washed its head off the sketch. How would you draw it back in?',
          options: [
            { label: 'A hooked beak and a wide collar', picture: 'beak-hooked' },
            { label: 'A long straight beak and a thin neck', picture: 'beak-long' },
            { label: 'A broad flat beak and a smooth neck', picture: 'beak-flat' },
          ],
          answer: 0,
          hint: 'Look at the tip of the beak, then at the place where the head meets the shoulders.',
          explanation:
            'It is a condor. On a building that looks like the bow of a ship, it stands for Chile. And what is the ship itself made of? Keep that thought for the end.',
        },
        view: 'A heavy dark bird sits at the point of the building. The tip of its beak curves down, and a thick collar runs around its neck.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'The pilot used to draw the outlines of buildings, to know them again from the water. Trace the edge of the glass roof in the air with your finger. What line does the pencil leave between two neighbouring peaks?',
          options: [
            { label: 'A flat step', picture: 'line-step' },
            { label: 'A sharp V', picture: 'line-v' },
            { label: 'A smooth dip', picture: 'line-dip' },
          ],
          answer: 2,
          hint: 'Follow the line where the glass meets the sky. How does the pencil change direction at the lowest point?',
          explanation:
            'The peaks are sharp, but between them the line bends gently. You can recognise a wave like that from far away.',
        },
        view: 'The top edge of the glass runs in long, soft curves. Where two curves meet there is a sharp peak.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Find Michael above the main door and use his lance as an arrow. What can you see behind the shoulders of the fallen figure?',
          options: [
            { label: 'Fins', picture: 'fins' },
            { label: 'Sharp wings', picture: 'sharp-wings' },
            { label: 'The rim of a round shield', picture: 'round-shield' },
          ],
          answer: 1,
          hint: 'The figure on top has wings too. Concentrate on the outline at Michael’s feet.',
          explanation: 'Both figures have wings. The one below is the defeated devil.',
        },
        view: 'The archangel Michael raises his lance. A figure lies at his feet, and behind its shoulders rise two wings that end in sharp points.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Find the smallest member of the crew, on the bow of the green sailing ship. The pilot has lost the sample of the band on his cap. Which pattern do we need?',
          options: [
            { label: 'Chequered squares', picture: 'band-check' },
            { label: 'Two parallel stripes', picture: 'band-stripes' },
            { label: 'A row of small stars', picture: 'band-stars' },
          ],
          answer: 0,
          hint: 'From the quay, look at the light and dark patches just above the boy’s forehead.',
          explanation:
            'The boy on the bow is the grandson of the shipyard’s owner. Now let your eyes move from the small white figure to the huge green hull.',
        },
        view: 'A white figure of a boy leans out from the bow. Around his dark cap, just above the forehead, runs a band of small light and dark squares.',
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
        challenge: {
          kind: 'read',
          prompt:
            'Find the warning in the stone by the door of the clock tower. The pilot copied it as “Wohr Di, wenn de Blanke ____ kummt”. Which name did the water wash away?',
          label: 'The missing name',
          accepted: ['Hans'],
          numeric: false,
          sketch: 'storm-wave',
          hint: 'Find the word “Blanke” and copy the next four letters.',
          explanation:
            'It is an old name for the North Sea in a storm. Now you know why it was carved right beside the water.',
        },
        view: 'The letters are cut deep into the stone: “Wohr Di, wenn de Blanke Hans kummt.”',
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
        challenge: {
          kind: 'read',
          prompt:
            'Find the sign “Tunnelmitte” in the middle of the tunnel. You are under the Elbe. How many metres below high water is the road, according to the sign?',
          label: 'Metres',
          accepted: ['21', '21 m', '21 metres', '21 meter'],
          numeric: false,
          sketch: 'tunnel',
          hint: 'There are two numbers in metres. You want the one in the last line, next to “Hochwasser”, high water.',
          explanation:
            'Now look at the ceramic reliefs along the walls. Which one would you choose as the emblem of a path under a river?',
        },
        view: 'The sign reads: “Tunnelmitte. Fahrbahnhöhe −15,8 m Hmbg. Null. = 21 Meter unter Mittl. Hochwasser.”',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Stand on the Elbe side, facing the middle door under the dome. Imagine a perfect reflection of the big window, right below its bottom edge. What shape do the window and its reflection make together?',
          options: [
            { label: 'A diamond', picture: 'shape-diamond' },
            { label: 'A circle', picture: 'shape-circle' },
            { label: 'A rectangle', picture: 'shape-rectangle' },
          ],
          answer: 1,
          hint: 'Trace the outer frame. Leave out the small wheels inside for now.',
          explanation:
            'The big frame is a half circle. With its reflection it closes into a full one. The last outline for the pilot’s album is done.',
        },
        view: 'The frame of the window has a straight bottom edge and one big, even curve on top. Small wheels of glass sit inside it.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Find the tea house in the Japanese garden. The poster needs the texture of the edge of its roof. Which kind of line would show it?',
          options: [
            { label: 'Rows of rounded scales', picture: 'texture-scales' },
            { label: 'Long straight seams between sheets', picture: 'texture-seams' },
            { label: 'Short, dense strokes, like the end of a brush', picture: 'texture-brush' },
          ],
          answer: 2,
          hint: 'Look at the thick edge that hangs over the wall. What is it made of where it has been cut?',
          explanation:
            'That is what the edge of a reed roof looks like up close. A few strokes will do for the poster.',
        },
        view: 'The roof is thick and grey-brown. At the edge above the wall it has been cut off straight, and you can see the ends of countless thin stalks.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'Stay down here and follow the planted path along the concrete wall with your eyes. When it reaches the corner, where do you look for the rest of it?',
          options: [
            { label: 'On the next outer wall', picture: 'path-next' },
            { label: 'Inside an arch in the middle', picture: 'path-arch' },
            { label: 'On a separate tower with stairs', picture: 'path-tower' },
          ],
          answer: 0,
          hint: 'Stay on the pavement. Find the edge of the path on one side and follow it around the corner.',
          explanation:
            'The path wraps around the bunker. Under the garden is still the building that forced labourers had to put up during the war.',
        },
        view: 'A planted path climbs along the outside of the concrete. At the corner it turns and goes on along the next outer wall.',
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
        challenge: {
          kind: 'read',
          prompt:
            'Look at the panel above the words “POLIZEI WACHE”. Two animals are holding a shield. How many towers do you have to draw inside the shield for an exact copy?',
          label: 'Towers',
          accepted: ['3', 'three'],
          numeric: true,
          sketch: 'police-lamp',
          hint: 'Find the middle tower first. Then check both sides of it, without leaving the shield.',
          explanation:
            'The castle with three towers is the mark of Hamburg’s coat of arms. Look a little lower. The words “POLIZEI WACHE” tell you who guards the street today.',
        },
        view: 'Two animals hold a shield. On it is a castle with a tower in the middle and one more on each side.',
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
        challenge: {
          kind: 'read',
          prompt:
            'The stage list has four names on it. Look around the whole square, and don’t miss the musician standing apart. How many places do we need for all the steel figures?',
          label: 'Places on stage',
          accepted: ['5', 'five'],
          numeric: true,
          sketch: 'record',
          hint: 'One outline stands away from the main group. Count musicians, not instruments.',
          explanation:
            'The one standing apart is Stuart Sutcliffe, an early bass player of the band. Now look down. Among the song titles in the ground, find the one you would open the concert with.',
        },
        view: 'Four steel outlines stand together, and one more stands a little apart.',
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
        challenge: {
          kind: 'read',
          prompt:
            'Find the two dates on the Star-Club stone. One is easy to spot even without the year: the club closed on the last day of December. In which month did it open?',
          label: 'Month, as a number or a word',
          accepted: ['April', '4', '04', 'квітень'],
          numeric: false,
          sketch: 'guitar',
          hint: 'Find the date that starts with 13. In German dates the month is in the middle.',
          explanation:
            'The concerts began here on 13 April 1962. The last date on the stone is 31 December 1969. Find one more name on the stone for the poster.',
        },
        view: 'Next to the drawing of a guitar are two dates in gold: 13.4.1962 and 31.12.1969.',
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
        challenge: {
          kind: 'choice',
          prompt:
            'The last show, high above the harbour. Find the palm trees, then look from the water to the lawn next to them. What does the outline of the lawn repeat, seen from the side?',
          options: [
            { label: 'The steps of a landing stage', picture: 'lawn-steps' },
            { label: 'The waves on the Elbe', picture: 'lawn-waves' },
            { label: 'The rings of life belts', picture: 'lawn-rings' },
          ],
          answer: 1,
          hint: 'Imagine somebody walking across the lawn. How does their head move against the horizon?',
          explanation:
            'The wavy lawn is called the “flying carpet”. If it were the soundtrack of your concert, where would you put the last chord?',
        },
        view: 'Seen from the side, the lawn rises and falls in long, even curves, one after another. The river is right behind it.',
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
