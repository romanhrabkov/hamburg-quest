import { QuestLocation } from '@/types/quest'

export const hamburgLocations: QuestLocation[] = [
  {
    id: 'speicherstadt',
    name: 'Speicherstadt',
    description: 'The world\'s largest warehouse district and UNESCO World Heritage site',
    coordinates: [53.5438, 9.9899],
    questType: 'historical',
    story: {
      title: 'The Warehouse City',
      content: 'Built between 1883 and 1927, Speicherstadt was once the world\'s largest warehouse complex. These red-brick Gothic Revival buildings stored exotic goods from around the world - coffee, tea, spices, and carpets. The area was built on oak piles driven into the marshy ground, creating a unique architectural marvel that seems to float on water.',
      imageUrl: '/images/speicherstadt.jpg'
    },
    quiz: {
      question: 'What makes Speicherstadt\'s architecture unique in Hamburg?',
      options: [
        'It\'s built entirely of glass and steel',
        'The buildings are constructed on oak piles in marshy ground',
        'All buildings are painted in bright colors',
        'The structures are underground'
      ],
      correctAnswer: 1,
      explanation: 'Speicherstadt\'s red-brick buildings are built on thousands of oak piles driven into the marshy ground, making them appear to float on water - a unique architectural solution for the challenging terrain.'
    },
    rewards: {
      points: 100,
      badge: 'Heritage Explorer',
      unlocks: ['hafencity']
    },
    difficulty: 'easy',
    estimatedTime: 15,
    tags: ['unesco', 'architecture', 'warehouse', 'heritage']
  },
  {
    id: 'hafencity',
    name: 'HafenCity',
    description: 'Europe\'s largest urban development project with modern architecture',
    coordinates: [53.5406, 9.9998],
    questType: 'cultural',
    story: {
      title: 'The New Hamburg',
      content: 'HafenCity represents Hamburg\'s bold vision for the 21st century. This former port area has been transformed into a stunning modern district combining residential, commercial, and cultural spaces. The Elbphilharmonie concert hall, with its wave-like glass structure, has become the crown jewel of this development, symbolizing Hamburg\'s maritime heritage and contemporary ambitions.',
      imageUrl: '/images/hafencity.jpg'
    },
    quiz: {
      question: 'What is the iconic building that crowns HafenCity?',
      options: [
        'Hamburg Town Hall',
        'St. Michael\'s Church',
        'Elbphilharmonie',
        'Speicherstadt Museum'
      ],
      correctAnswer: 2,
      explanation: 'The Elbphilharmonie, with its distinctive wave-like glass structure atop a historic warehouse base, is the architectural centerpiece of HafenCity and one of Hamburg\'s most recognizable landmarks.'
    },
    rewards: {
      points: 120,
      badge: 'Modern Explorer',
      unlocks: ['landungsbruecken']
    },
    difficulty: 'medium',
    estimatedTime: 20,
    tags: ['modern', 'architecture', 'elbphilharmonie', 'development']
  },
  {
    id: 'landungsbruecken',
    name: 'St. Pauli Landungsbrücken',
    description: 'Historic floating pier and gateway to Hamburg\'s maritime world',
    coordinates: [53.5456, 9.9659],
    questType: 'maritime',
    story: {
      title: 'Gateway to the World',
      content: 'The Landungsbrücken have been Hamburg\'s maritime gateway since 1839. This floating pier system rises and falls with the Elbe River\'s tides, accommodating ships of all sizes. From here, millions of emigrants departed for the New World, while exotic goods arrived from distant continents. Today, it remains the heart of Hamburg\'s port activities and a symbol of the city\'s connection to the sea.',
      imageUrl: '/images/landungsbruecken.jpg'
    },
    quiz: {
      question: 'Why do the Landungsbrücken "float"?',
      options: [
        'They\'re built on boats',
        'They rise and fall with the Elbe River\'s tides',
        'They\'re suspended by cables',
        'They\'re built on floating platforms'
      ],
      correctAnswer: 1,
      explanation: 'The Landungsbrücken are designed as floating piers that rise and fall with the Elbe River\'s tides, which can vary by up to 4 meters, ensuring ships can dock safely at any tide level.'
    },
    rewards: {
      points: 90,
      badge: 'Maritime Master',
      unlocks: ['fischmarkt']
    },
    difficulty: 'easy',
    estimatedTime: 12,
    tags: ['maritime', 'pier', 'port', 'history']
  },
  {
    id: 'fischmarkt',
    name: 'Fischmarkt',
    description: 'Historic fish market and Sunday morning tradition since 1703',
    coordinates: [53.5442, 9.9422],
    questType: 'culinary',
    story: {
      title: 'Sunday Morning Tradition',
      content: 'Since 1703, the Fischmarkt has been Hamburg\'s most vibrant Sunday morning tradition. What started as a necessity - selling fish before it spoiled in pre-refrigeration times - has evolved into a beloved cultural institution. Market criers shout their wares, bands play in the historic Fischauktionshalle, and locals and tourists alike gather for fresh fish sandwiches and the famous "Fischbrötchen."',
      imageUrl: '/images/fischmarkt.jpg'
    },
    quiz: {
      question: 'Why did the Fischmarkt traditionally operate so early in the morning?',
      options: [
        'To avoid traffic congestion',
        'Because fishermen returned at dawn',
        'To sell fish before it spoiled (no refrigeration)',
        'It was a religious requirement'
      ],
      correctAnswer: 2,
      explanation: 'Before refrigeration was available, fish had to be sold quickly after being caught to prevent spoilage. The early morning hours ensured the freshest possible fish for customers.'
    },
    rewards: {
      points: 80,
      badge: 'Culinary Explorer',
      unlocks: ['reeperbahn']
    },
    difficulty: 'easy',
    estimatedTime: 18,
    tags: ['market', 'tradition', 'food', 'culture']
  },
  {
    id: 'reeperbahn',
    name: 'Reeperbahn',
    description: 'The infamous entertainment district known as the "sinful mile"',
    coordinates: [53.5496, 9.9625],
    questType: 'cultural',
    story: {
      title: 'The Sinful Mile',
      content: 'The Reeperbahn, Hamburg\'s legendary entertainment district, has a history as colorful as its neon lights. Named after the rope-makers (Reeper) who once worked here, it evolved into the entertainment heart of the port city. Sailors from around the world brought stories, music, and culture, making it a melting pot of international influences. The Beatles famously honed their craft in the clubs here in the early 1960s.',
      imageUrl: '/images/reeperbahn.jpg'
    },
    quiz: {
      question: 'What famous band got their start playing in Reeperbahn clubs?',
      options: [
        'The Rolling Stones',
        'The Beatles',
        'Led Zeppelin',
        'The Who'
      ],
      correctAnswer: 1,
      explanation: 'The Beatles played extensively in Hamburg\'s Reeperbahn clubs from 1960-1962, particularly at the Kaiserkeller and Star-Club, which helped them develop their signature sound and stage presence.'
    },
    rewards: {
      points: 110,
      badge: 'Night Life Legend',
      unlocks: ['planten']
    },
    difficulty: 'medium',
    estimatedTime: 25,
    tags: ['entertainment', 'music', 'beatles', 'nightlife']
  },
  {
    id: 'planten',
    name: 'Planten un Blomen',
    description: 'Beautiful botanical park in the heart of Hamburg',
    coordinates: [53.5605, 9.9823],
    questType: 'cultural',
    story: {
      title: 'Garden of Tranquility',
      content: 'Planten un Blomen (Plants and Flowers in Low German) is Hamburg\'s green heart, offering a peaceful escape from urban life. Created for the International Garden Exhibition in 1963, the park features themed gardens from around the world, including a traditional Japanese garden complete with tea house. The musical water fountain shows, held during summer evenings, combine water, light, and classical music in spectacular displays.',
      imageUrl: '/images/planten.jpg'
    },
    quiz: {
      question: 'What special evening entertainment is Planten un Blomen famous for?',
      options: [
        'Outdoor theater performances',
        'Musical water fountain shows',
        'Night markets',
        'Outdoor concerts'
      ],
      correctAnswer: 1,
      explanation: 'Planten un Blomen is famous for its musical water fountain shows, where choreographed water displays dance to classical music with colored lights, creating magical evening entertainment.'
    },
    rewards: {
      points: 70,
      badge: 'Garden Guardian',
      unlocks: ['rathaus']
    },
    difficulty: 'easy',
    estimatedTime: 20,
    tags: ['park', 'gardens', 'nature', 'relaxation']
  },
  {
    id: 'rathaus',
    name: 'Hamburg Rathaus',
    description: 'Neo-Renaissance town hall and seat of Hamburg\'s government',
    coordinates: [53.5503, 9.9925],
    questType: 'historical',
    story: {
      title: 'Palace of the People',
      content: 'Hamburg\'s magnificent Rathaus, completed in 1897, stands as a symbol of the city\'s wealth and independence. With 647 rooms (more than Buckingham Palace!), this Neo-Renaissance masterpiece reflects Hamburg\'s status as a proud Hanseatic city-state. The building\'s elaborate facade tells the story of Hamburg\'s history through intricate sculptures and reliefs, while the interior showcases the city\'s democratic traditions.',
      imageUrl: '/images/rathaus.jpg'
    },
    quiz: {
      question: 'How many rooms does Hamburg\'s Rathaus have?',
      options: [
        '365 rooms',
        '500 rooms',
        '647 rooms',
        '800 rooms'
      ],
      correctAnswer: 2,
      explanation: 'Hamburg\'s Rathaus has 647 rooms, which is actually more than Buckingham Palace! This impressive number reflects the building\'s role as both a working government building and a symbol of Hamburg\'s importance.'
    },
    rewards: {
      points: 130,
      badge: 'Civic Scholar',
      unlocks: ['michel']
    },
    difficulty: 'medium',
    estimatedTime: 22,
    tags: ['government', 'architecture', 'history', 'hanseatic']
  },
  {
    id: 'michel',
    name: 'St. Michaelis Church (Michel)',
    description: 'Hamburg\'s iconic baroque church and city landmark',
    coordinates: [53.5482, 9.9789],
    questType: 'historical',
    story: {
      title: 'Hamburg\'s Guardian Angel',
      content: 'St. Michaelis, affectionately called "Michel" by locals, has watched over Hamburg for centuries. This baroque masterpiece, with its distinctive copper spire, serves as both a spiritual center and navigation landmark for ships entering the port. The church has been rebuilt multiple times due to fires and war damage, each time rising again as a symbol of Hamburg\'s resilience and faith.',
      imageUrl: '/images/michel.jpg'
    },
    quiz: {
      question: 'What nickname do Hamburg locals use for St. Michaelis Church?',
      options: [
        'The Guardian',
        'Michel',
        'The Spire',
        'Hamburg\'s Crown'
      ],
      correctAnswer: 1,
      explanation: 'Hamburg locals affectionately call St. Michaelis Church "Michel," a familiar nickname that reflects the warm relationship between the city and its most famous landmark.'
    },
    rewards: {
      points: 100,
      badge: 'Spiritual Seeker',
      unlocks: []
    },
    difficulty: 'easy',
    estimatedTime: 15,
    tags: ['church', 'baroque', 'landmark', 'spirituality']
  }
]
