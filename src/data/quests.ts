import type stopCoordinates from './stop-coordinates.json'
import type { Quest, Source, Stop } from '@/lib/types'

export type QuestId = keyof typeof stopCoordinates

export type QuestContent = Omit<Quest, 'id' | 'stops' | 'legs'> & {
  id: QuestId
  stops: Omit<Stop, 'position'>[]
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
      'Follow the great fire of 1842 from the rebuilt town hall to the brick warehouses of Speicherstadt.',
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
        lookFor: 'The bird below the clock, seen from Rathausmarkt.',
        approach: 'Stand on Rathausmarkt facing the clock. Look for the bird just below it.',
        viewpointName: 'Rathausmarkt',
        demoObservation:
          'Below the phoenix, a narrow tower rises from a long sloping roof. A row of windows runs beneath it.',
        challenge: {
          prompt:
            'Look inside the gold medallion below the bird. What does the little tower stand on?',
          clue: 'Look at the lines that extend to the left and right of the tower’s base.',
          explanation:
            'That’s the old town hall, lost in the fire of 1842. The phoenix above it gives the motto Resurgam its meaning: “I shall rise again.”',
          kind: 'choice',
          options: [
            'A gate between two turrets',
            'The roof of a long building',
            'A cliff above the sea',
          ],
          answer: 1,
        },
        sources: [
          {
            label: 'Tower sculptures',
            url: 'https://www.vanderkrogt.net/statues/object.php?record=dehh035&webpage=ST',
          },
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
        lookFor: 'The rows of bells in the open part of the tower.',
        demoObservation: 'From the musician’s seat, even the lowest bell is overhead.',
        challenge: {
          prompt:
            'Find the glass booth where the musician sits. Where is it in relation to the bells?',
          clue: 'Follow the metal frame down to its base.',
          explanation:
            'From that booth one musician can play the whole carillon. Take a moment to listen to the square.',
          kind: 'choice',
          options: ['Between two rows', 'Below the bells', 'Above the highest row'],
          answer: 1,
        },
        access: {
          note: 'A lift inside the tower goes to a viewing platform at about 75 metres.',
          source: wikipedia('St._Nicholas_Church,_Hamburg'),
        },
        sources: [
          {
            label: 'Carillon and console',
            url: 'https://de.wikipedia.org/wiki/Ehemalige_Hauptkirche_St._Nikolai_%28Hamburg%29',
          },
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
        lookFor: 'The blue sign at Deichstraße 25, Zum Brandanfang.',
        demoObservation:
          'The house numbers read 38, 40, ___, 44, 46. The fire started at the house with the missing number, then spread across the street to No. 25.',
        demoClue: 'The numbers on this side of the street go up by two.',
        challenge: {
          prompt:
            'Read the blue sign at No. 25. What was the number of the house where the fire started?',
          clue: 'Read the first paragraph on the blue sign. Find the number after “Deichstraße”.',
          explanation:
            'The sign says the fire began at No. 42. No. 25 marks where it reached the east side of the street.',
          kind: 'entry',
          inputMode: 'numeric',
          answers: ['42'],
        },
        sources: [
          {
            label: 'Photo of the blue sign',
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
        lookFor: 'The large doors on each floor facing the canal.',
        demoObservation:
          'Each floor has a door directly above the one below. A pulley projects over the canal at the roofline.',
        challenge: {
          prompt:
            'A boat delivers a sack of coffee to the warehouse. How could a worker get it to the third floor?',
          clue: 'Look up from the lowest doors. Is anything blocking the way to the doors above?',
          explanation:
            'The doors line up vertically. A roof winch could lift cargo straight from a boat to the right floor.',
          kind: 'choice',
          options: [
            'Roll it up a ramp',
            'Carry it up an outside staircase',
            'Pull it up to the doors with a rope',
          ],
          answer: 2,
        },
        sources: [
          {
            label: 'Warehouse hoists',
            url: 'https://www.hamburg.de/resource/blob/189044/fca42e3e73a9b87343391fc5530f7064/download-konzept-data.pdf#page=11',
          },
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
        tagline: 'A little castle among the warehouses',
        story: [
          'Between the towering warehouses stands one building on a scale for people. The Wasserschloss, or water castle, went up between 1905 and 1907 with workshops and rooms for harbour workers.',
          'It was the only place in the warehouse district where anyone was allowed to live.',
        ],
        lookFor:
          'Stand on Poggenmühlenbrücke and face the small building between the warehouses. You can check in on the bridge.',
        viewpoint: [10.00205, 53.546],
        viewpointName: 'Poggenmühlenbrücke',
        demoObservation: 'Water runs along each of the two walls that meet at the point.',
        challenge: {
          prompt:
            'Face the Wasserschloss from the bridge. Where could a paper boat float past the building?',
          clue: 'Start at the corner closest to you. Follow the water to the left, then to the right.',
          explanation:
            'Water runs along both sides of the building. The two canals, Wandrahmsfleet and Holländischbrookfleet, meet here.',
          kind: 'choice',
          options: ['The left side only', 'Both sides', 'The right side only'],
          answer: 1,
        },
        sources: [
          {
            label: 'View from the bridge',
            url: 'https://hamburgtourist.info/sehenswuerdigkeit/wasserschloss-speicherstadt/',
          },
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
        lookFor:
          'Look up at the pointed end of Chilehaus, where the two brick walls meet. Find the large bird statue.',
        demoObservation:
          'Each wingtip reaches well above the bird’s head. They spread farther apart as they rise.',
        challenge: {
          prompt:
            'Look at the bird statue on the pointed corner of Chilehaus. Which way do its wings point?',
          clue: 'Compare the tips of the wings with the bird’s head. Are they higher, lower or level with it?',
          explanation:
            'The wings rise above the bird’s head to form a V. The Andean condor is a clue to the building’s name. It also appears on Chile’s coat of arms.',
          kind: 'choice',
          options: ['Up in a V shape', 'Straight out to the sides', 'Down along its body'],
          answer: 0,
        },
        sources: [
          {
            label: 'Photo of the corner',
            url: 'https://commons.wikimedia.org/wiki/File%3AHamburg.Chilehaus.Spitze.plastiken.wmt.jpg',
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
        tagline: 'A concert hall above a brick warehouse',
        story: [
          'The brick base is Kaispeicher A, a warehouse from the 1960s. The Swiss architects Herzog & de Meuron kept its walls and set a concert hall on top, wrapped in 1,100 glass elements, many of them curved.',
          'The first stone was laid in April 2007. The opening concert came almost ten years later, on 11 January 2017.',
        ],
        lookFor: 'The skyline on the approach, before you get too close to see the roof.',
        demoObservation: 'Between the peaks the glass curves down and back up without a corner.',
        challenge: {
          prompt:
            'Trace the roof edge in the air with your finger. What shape do you draw between two peaks?',
          clue: 'Follow the line where glass meets sky. How does it change direction at the bottom?',
          explanation:
            'Sharp peaks and smooth dips make a wave you can recognise from across the harbour.',
          kind: 'choice',
          options: ['A flat step', 'A sharp V', 'A smooth dip'],
          answer: 2,
        },
        access: {
          note: 'Wheelchair users can reach the Plaza with the “B” lifts at the Elbphilharmonie Shop entrance.',
          source: {
            label: 'Elbphilharmonie: Accessibility',
            url: 'https://elbphilharmonie.de/en/accessibility-elbphilharmonie',
          },
        },
        sources: [
          {
            label: 'Roof silhouette',
            url: 'https://www.elbphilharmonie.de/de/mediathek/backflip-auf-dem-elbphilharmonie-dach/1081',
          },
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
        lookFor: 'The bronze figures above the main entrance.',
        demoObservation: 'The silhouette behind the shoulders looks like a bat in flight.',
        challenge: {
          prompt:
            'Follow Michael’s spear down to the fallen figure. What sticks out behind its shoulders?',
          clue: 'Look just above the lower figure’s back, near Michael’s feet.',
          explanation:
            'Both figures have wings. Michael’s are feathered. The sharp, bat-like pair belongs to the devil.',
          kind: 'choice',
          options: ['Fins', 'Pointed wings', 'The rim of a round shield'],
          answer: 1,
        },
        access: {
          note: 'There is a lift to the viewing platform, but reaching it takes 52 steps on foot.',
          source: wikipedia('Hauptkirche_Sankt_Michaelis_(Hamburg)', 'de'),
        },
        sources: [
          {
            label: 'Photo of the portal',
            url: 'https://commons.wikimedia.org/wiki/File%3AErzengel_Michael_%C3%BCber_dem_Portal_des_Hamburger_Michel.jpg',
          },
          wikipedia('Hauptkirche_Sankt_Michaelis_(Hamburg)', 'de'),
        ],
      },
      {
        id: 'rickmer-rickmers',
        name: 'Rickmer Rickmers',
        tagline: 'A ship that sailed under several names',
        story: [
          'Built in Bremerhaven in 1896, this three-master first carried rice and bamboo from Hong Kong. She was named after the shipyard owner’s grandson.',
          'Sold and renamed Max, she worked the saltpetre run to Chile until Portugal seized her in the Azores during the First World War. She later trained Portuguese naval cadets. In 1983 a Hamburg association brought her home and gave her the first name back.',
        ],
        lookFor:
          'The figure of a boy at the front of the green sailing ship. Use the close-up in Sources if needed.',
        demoObservation:
          'Light and dark squares alternate in two rows. A light square in one row sits above a dark one in the other.',
        challenge: {
          prompt: 'What pattern is on the band of the boy’s cap, just above his forehead?',
          clue: 'Ignore the cap itself. Look only at the narrow band above his forehead.',
          explanation:
            'The boy is the shipyard owner’s grandson. His name is also painted in large letters along the bow.',
          kind: 'choice',
          options: ['A checkerboard', 'Two straight stripes', 'A row of stars'],
          answer: 0,
        },
        sources: [
          {
            label: 'Close-up of the figurehead',
            url: 'https://commons.wikimedia.org/wiki/File%3ARickmer-Rickmers_064.jpg',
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
        lookFor:
          'The words carved in stone beside the door of the Pegelturm, the tower at the eastern end of the piers.',
        demoObservation:
          'Signal puzzle: “Harbour Ahead. Navigate Slowly.” The four words hide a four-letter name.',
        demoClue: 'Take one capital letter from each word, in order.',
        challenge: {
          prompt:
            'The water washed one name out of the pilot’s note: “Wohr Di, wenn de Blanke ___ kummt”. Find it on the tower.',
          clue: 'Find Blanke on the stone and copy the next four letters.',
          explanation:
            'Blanker Hans is a nickname for the North Sea in a storm. A fitting warning on a tower that keeps watch over the tide.',
          kind: 'entry',
          inputMode: 'text',
          answers: ['Hans'],
        },
        sources: [
          { label: 'The warning on the tower', url: 'https://de.wikipedia.org/wiki/Blanker_Hans' },
          wikipedia('St._Pauli-Landungsbrücken', 'de'),
        ],
      },
      {
        id: 'alter-elbtunnel',
        name: 'Old Elbe Tunnel',
        tagline: 'Down a lift shaft and under the river',
        story: [
          'Opened on 7 September 1911, the tunnel gave dockworkers a dry way to the shipyards on the south bank. Its two tubes are each six metres wide.',
          'There are no ramps. People, carts and later cars went down by lift. Motor traffic is no longer allowed. The west tube reopened in May 2026 after a restoration that began in 2019, and walking through is free.',
        ],
        lookFor:
          'Check in at the north entrance before going down. Halfway through the tunnel, look for the sign marked “Tunnelmitte”. You can also use the photo in Sources.',
        demoObservation:
          'The tunnel floor is halfway between 18 m and 24 m below the average high tide level.',
        demoClue:
          'Count the metres between the two marks. Add half that distance to the smaller number.',
        challenge: {
          prompt:
            'According to the “Tunnelmitte” sign, how many metres below the average high tide level are you?',
          clue: 'Read the last line of the sign. It compares the tunnel with high water.',
          explanation:
            'The sign measures from mean high water. From here it’s about 213 metres to either end of the tunnel.',
          kind: 'entry',
          inputMode: 'numeric',
          answers: ['21', '21m', '21 m', '21 metres', '21 meters'],
        },
        access: {
          note: 'Passenger lifts run around the clock, but single lifts can be out of service. Check before relying on them.',
          source: {
            label: 'hamburgtourist.info: Alter Elbtunnel (German)',
            url: 'https://hamburgtourist.info/sehenswuerdigkeit/alter-elbtunnel-hamburg/',
          },
        },
        sources: [
          {
            label: 'Photo of the tunnel sign',
            url: 'https://commons.wikimedia.org/wiki/File%3ASt._Pauli_Elbtunnel_4.JPG',
          },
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
        lookFor: 'The big arch under the dome on the river side.',
        demoObservation: 'There is a pair of round panels on each side of the clock.',
        challenge: {
          prompt:
            'Find the row of large circles along the arch. How many are there, including the clock?',
          clue: 'Start at the clock and follow the curve out to both sides.',
          explanation:
            'Two on the left, the clock in the middle and two on the right. Look underneath for a second, smaller arch.',
          kind: 'choice',
          options: ['Three', 'Five', 'Seven'],
          answer: 1,
        },
        sources: [
          {
            label: 'Photo of the arch',
            url: 'https://commons.wikimedia.org/wiki/File:Hamburg,_St.-Pauli-Fischmarkt,_Fischauktionshalle_--_2016_--_3078.jpg',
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
        lookFor: 'The Japanese tea house beside the small lake in the Japanese Garden.',
        demoObservation:
          'At the edge of the roof, you can see the cut ends of thousands of reeds packed tightly together.',
        challenge: {
          prompt: 'Which pattern would you draw to show the edge of the tea house roof?',
          clue: 'Look at the thick edge that overhangs the wall.',
          explanation: 'The cut ends of the reeds give the thatched roof its distinctive texture.',
          kind: 'choice',
          options: [
            'Rows of rounded scales',
            'Long seams between metal sheets',
            'Short, dense lines',
          ],
          answer: 2,
        },
        sources: [
          {
            label: 'Japanese Garden and tea house',
            url: 'https://plantenunblomen.hamburg.de/gaerten-und-pflanzen/japanischer-garten-teehaus-artikel-622262',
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
        lookFor: 'The planted walkway on the concrete walls. You can stay at street level.',
        demoObservation:
          'Imagine walking up the strip. You lose sight of the first street, but the path keeps climbing.',
        challenge: {
          prompt:
            'Follow the rising path with your eyes. Where does it go when it reaches the corner?',
          clue: 'Stand near the corner and compare both sides of the building.',
          explanation:
            'The Bergpfad winds around the bunker. Beneath the new garden stands the structure built by forced labourers during the war.',
          kind: 'choice',
          options: [
            'Along the next outside wall',
            'Into a central arch',
            'Onto a separate stair tower',
          ],
          answer: 0,
        },
        sources: [
          {
            label: 'The Bergpfad',
            url: 'https://www.hamburg.de/tourismus/sehenswuerdigkeiten/bunker-feldstrasse-334472',
          },
          wikipedia('Flakturm_IV', 'de'),
        ],
      },
      {
        id: 'davidwache',
        name: 'Davidwache',
        tagline: 'The police station on the Reeperbahn',
        story: [
          'Fritz Schumacher designed this police station, and it opened in December 1914. The ornamental ceramics are by the sculptor Richard Kuöhl. Its precinct covers less than one square kilometre, and it has appeared in feature films since 1964.',
          'The street outside is about 930 metres long. It takes its name from the Reepschläger who once worked here.',
        ],
        lookFor: 'The carving above the word POLIZEI on the brick wall.',
        demoObservation:
          'A tall tower stands in the middle of the shield, with a shorter one on either side.',
        challenge: {
          prompt:
            'Find the shield held by two animals above the word POLIZEI. How many towers are on the shield?',
          clue: 'Start at the centre, then check both sides inside the shield.',
          explanation:
            'The three towers belong to Hamburg’s coat of arms. Now look above the shield for a helmet between the animals.',
          kind: 'entry',
          inputMode: 'numeric',
          answers: ['3', 'three'],
        },
        sources: [
          {
            label: 'Photo of the relief',
            url: 'https://commons.wikimedia.org/wiki/File%3ADavidwache_%28Hamburg-St._Pauli%29.Relief_Polizeiwache.ajb.jpg',
          },
          wikipedia('Davidwache', 'de'),
          wikipedia('Reeperbahn', 'de'),
        ],
      },
      {
        id: 'beatles-platz',
        name: 'Beatles-Platz',
        tagline: 'Steel outlines at the corner of Große Freiheit',
        story: [
          'The Beatles came to Hamburg in August 1960 and played here on and off until the end of 1962. In one stretch at the Top Ten Club they were on stage for 92 nights in a row.',
          'The square opened in 2008, on an idea from a local radio station. Its stainless steel outlines recall the band’s early days in Hamburg.',
        ],
        lookFor: 'The metal outlines around the edge of the square.',
        demoObservation: 'Four figures stand together. Another musician stands a little apart.',
        challenge: {
          prompt:
            'The Beatles were four. Count the metal musicians around the square. How many do you find?',
          clue: 'Scan the whole edge of the square. Count people, not instruments.',
          explanation:
            'The figure standing apart is Stuart Sutcliffe, an early bass player. Look down at the song titles and pick an opening number.',
          kind: 'entry',
          inputMode: 'numeric',
          answers: ['5', 'five'],
        },
        sources: [
          {
            label: 'The steel figures',
            url: 'https://www.hamburg.de/tourismus/sehenswuerdigkeiten/beatlesplatz-361268',
          },
          wikipedia('The_Beatles_in_Hamburg'),
        ],
      },
      {
        id: 'star-club',
        name: 'Star-Club site',
        tagline: 'A famous stage that is no longer there',
        story: [
          'The Star-Club opened in 1962 in a former cinema at Große Freiheit 39. The Beatles, Little Richard, Ray Charles and Jimi Hendrix all played it. The last concert was on New Year’s Eve 1969.',
          'The building burned in 1983 and was demolished in 1987. The street is older than any of it: it was named in 1610 for the religious freedom granted to Catholics and Mennonites here.',
        ],
        lookFor:
          'The memorial stone in the courtyard at Große Freiheit 39. If it’s closed, use the photo in Sources.',
        demoObservation:
          'Gig calendar: the opening night was on the 13th, in the month exactly eight places before December on the calendar.',
        demoClue: 'Count forward one month from March. January is month 1.',
        challenge: {
          prompt:
            'Find the opening date on the stone. What month did the Star-Club open? Enter the month’s name or number.',
          clue: 'Find the date starting with 13. The month is in the middle.',
          explanation:
            'The club opened in 1962 and closed on 31 December 1969. Pick another name from the stone for your poster.',
          kind: 'entry',
          inputMode: 'text',
          answers: ['April', '4', '04', 'Apr', 'квітень'],
        },
        sources: [
          {
            label: 'Photo of the memorial stone',
            url: 'https://commons.wikimedia.org/wiki/File%3AGedenktafel_Star_Club_-_Hamburg.jpg',
          },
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
        lookFor: 'The lawn near the palm trees, seen from the side.',
        demoObservation:
          'A walker stays on the grass. Their head rises and falls several times against the horizon.',
        challenge: {
          prompt:
            'Follow the edge of the lawn with your eyes, as if it were a line on a chart. What does it look like?',
          clue: 'Imagine someone walking across the grass. How would their head move against the horizon?',
          explanation:
            'The locals call this rolling lawn the Flying Carpet. If its outline were a sound wave, where would you put the last chord?',
          kind: 'choice',
          options: ['Steps down to a pier', 'Waves on the Elbe', 'Rings of a lifebuoy'],
          answer: 1,
        },
        sources: [
          {
            label: 'The Flying Carpet',
            url: 'https://www.hamburg.de/politik-und-verwaltung/behoerden/bukea/themen/hamburgs-gruen/parkanlagen/park-fiction-278948',
          },
          wikipedia('Park_Fiction', 'de'),
        ],
      },
    ],
  },
]
