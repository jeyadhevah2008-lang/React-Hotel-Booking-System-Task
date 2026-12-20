const GALLERY_BATH_A =
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80'
const GALLERY_BATH_B =
  'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80'
const GALLERY_LOUNGE =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
const GALLERY_POOL =
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80'
const GALLERY_DINING =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
const GALLERY_ROOM_LIGHT =
  'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80'

export const INITIAL_ROOMS = [
  // Standard Rooms (5)
  {
    id: 'room-101',
    roomNumber: '101',
    name: 'Courtyard Classic',
    type: 'Standard',
    pricePerNight: 3200,
    capacity: 2,
    sizeSqFt: 280,
    bedType: 'Queen Bed',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      GALLERY_ROOM_LIGHT,
      GALLERY_BATH_A,
    ],
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Smart TV', 'Work Desk', 'Coffee Maker'],
    description:
      'A serene ground-floor retreat overlooking our landscaped courtyard. Soft oak accents, crisp cotton linens, and a dedicated workspace make it ideal for solo travellers and couples.',
  },
  {
    id: 'room-102',
    roomNumber: '102',
    name: 'Garden Standard Twin',
    type: 'Standard',
    pricePerNight: 3500,
    capacity: 2,
    sizeSqFt: 300,
    bedType: 'Twin Beds',
    image:
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      GALLERY_BATH_B,
    ],
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Smart TV', 'Free Parking', 'Room Service'],
    description:
      'Bright and airy twin room framed by lush palms outside. Thoughtfully designed with blackout drapery, plush bedding, and rain shower comforts for companions travelling together.',
  },
  {
    id: 'room-103',
    roomNumber: '103',
    name: 'Minimalist Queen Room',
    type: 'Standard',
    pricePerNight: 3800,
    capacity: 2,
    sizeSqFt: 295,
    bedType: 'Queen Bed',
    image:
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      GALLERY_BATH_A,
      GALLERY_DINING,
    ],
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Smart TV', 'Complimentary Breakfast', 'In-Room Safe'],
    description:
      'Clean architectural lines meet warm ivory textiles in our minimalist queen room. Wake up to natural morning light and enjoy complimentary artisan breakfast each morning.',
  },
  {
    id: 'room-104',
    roomNumber: '104',
    name: 'Atrium Comfort Room',
    type: 'Standard',
    pricePerNight: 4100,
    capacity: 3,
    sizeSqFt: 320,
    bedType: 'Queen + Daybed',
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      GALLERY_ROOM_LIGHT,
      GALLERY_BATH_B,
    ],
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Smart TV', 'Coffee Maker', 'Work Desk', 'Room Service'],
    description:
      'Spacious enough for three guests with a cozy reading daybed beside the window. Ideal for small families or friends wanting calm warmth at great value.',
  },
  {
    id: 'room-105',
    roomNumber: '105',
    name: 'Terrace Standard King',
    type: 'Standard',
    pricePerNight: 4500,
    capacity: 2,
    sizeSqFt: 335,
    bedType: 'King Bed',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      GALLERY_BATH_A,
      GALLERY_POOL,
    ],
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'King Size Bed', 'Balcony', 'Swimming Pool Access', 'Free Parking'],
    description:
      'Enjoy a private step-out balcony facing the calm east wing, paired with a plush king bed, ambient reading sconces, and effortless access to our heated outdoor pool.',
  },

  // Deluxe Rooms (5)
  {
    id: 'room-201',
    roomNumber: '201',
    name: 'Horizon Deluxe King',
    type: 'Deluxe',
    pricePerNight: 5800,
    capacity: 2,
    sizeSqFt: 420,
    bedType: 'King Bed',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      GALLERY_BATH_A,
      GALLERY_POOL,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'King Size Bed',
      'Smart TV',
      'Mini Bar',
      'Complimentary Breakfast',
      'Swimming Pool Access',
    ],
    description:
      'Elevated on the second floor with floor-to-ceiling windows and brushed brass fixtures. Unwind with curated refreshments from the mini bar after a swim in the infinity pool.',
  },
  {
    id: 'room-202',
    roomNumber: '202',
    name: 'Botanical Balcony Deluxe',
    type: 'Deluxe',
    pricePerNight: 6200,
    capacity: 3,
    sizeSqFt: 450,
    bedType: 'King + Lounge Chair',
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      GALLERY_LOUNGE,
      GALLERY_BATH_B,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Balcony',
      'Ocean / Garden View',
      'Coffee Maker',
      'Room Service',
      'Free Parking',
    ],
    description:
      'Wake up to birdsong on a furnished private balcony gazing over tropical gardens. Warm walnut panelling and a deep rain shower elevate every moment of your stay.',
  },
  {
    id: 'room-203',
    roomNumber: '203',
    name: 'Premier Poolside Deluxe',
    type: 'Deluxe',
    pricePerNight: 6800,
    capacity: 3,
    sizeSqFt: 465,
    bedType: 'King Bed',
    image:
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      GALLERY_POOL,
      GALLERY_BATH_A,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'King Size Bed',
      'Swimming Pool Access',
      'Bathtub',
      'Mini Bar',
      'Complimentary Breakfast',
    ],
    description:
      'Steps away from the tranquil poolside deck, featuring a deep soaking tub, luxury bath botanicals, and plush Egyptian cotton bedding for restful nights.',
  },
  {
    id: 'room-204',
    roomNumber: '204',
    name: 'Executive Corner Deluxe',
    type: 'Deluxe',
    pricePerNight: 7200,
    capacity: 3,
    sizeSqFt: 490,
    bedType: 'King Bed',
    image:
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80',
      GALLERY_ROOM_LIGHT,
      GALLERY_BATH_B,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Work Desk',
      'Smart TV',
      'Coffee Maker',
      'In-Room Safe',
      'Complimentary Breakfast',
      'Free Parking',
    ],
    description:
      'Dual-aspect corner views fill this executive room with daylight. Designed for business and leisure alike with high-speed Wi-Fi, ergonomic seating, and soundproof glazing.',
  },
  {
    id: 'room-205',
    roomNumber: '205',
    name: 'Sunset Sanctuary Deluxe',
    type: 'Deluxe',
    pricePerNight: 7800,
    capacity: 4,
    sizeSqFt: 510,
    bedType: '2 Queen Beds',
    image:
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      GALLERY_BATH_A,
      GALLERY_DINING,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Ocean / Garden View',
      'Balcony',
      'Mini Bar',
      'Swimming Pool Access',
      'Room Service',
    ],
    description:
      'Crafted for families and small groups with two sumptuous queen beds, warm sunset exposures, and ample wardrobe space paired with our signature hospitality.',
  },

  // Suites (4)
  {
    id: 'room-301',
    roomNumber: '301',
    name: 'Verandah Junior Suite',
    type: 'Suite',
    pricePerNight: 10800,
    capacity: 3,
    sizeSqFt: 650,
    bedType: 'King Bed + Living Area',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      GALLERY_LOUNGE,
      GALLERY_BATH_B,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'King Size Bed',
      'Lounge Area',
      'Balcony',
      'Bathtub',
      'Mini Bar',
      'Complimentary Breakfast',
      'Swimming Pool Access',
    ],
    description:
      'An airy open-plan suite blending a king sleeping alcove with a serene sitting parlour. Slide open the verandah doors for golden afternoon breezes.',
  },
  {
    id: 'room-302',
    roomNumber: '302',
    name: 'Signature Heritage Suite',
    type: 'Suite',
    pricePerNight: 12500,
    capacity: 4,
    sizeSqFt: 760,
    bedType: 'King Bed + Sofa Bed',
    image:
      'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?auto=format&fit=crop&w=1200&q=80',
      GALLERY_BATH_A,
      GALLERY_DINING,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'King Size Bed',
      'Lounge Area',
      'Bathtub',
      'Coffee Maker',
      'Complimentary Breakfast',
      'Room Service',
      'Free Parking',
      'In-Room Safe',
    ],
    description:
      'Handcrafted Indian teak furniture meets timeless minimalist luxury. Includes a private dining nook, deep marble soaking tub, and priority restaurant reservations.',
  },
  {
    id: 'room-303',
    roomNumber: '303',
    name: 'Panoramic Canopy Suite',
    type: 'Suite',
    pricePerNight: 14500,
    capacity: 4,
    sizeSqFt: 880,
    bedType: 'King Bed + Lounge Suite',
    image:
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      GALLERY_LOUNGE,
      GALLERY_POOL,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'King Size Bed',
      'Ocean / Garden View',
      'Balcony',
      'Lounge Area',
      'Bathtub',
      'Mini Bar',
      'Swimming Pool Access',
      'Complimentary Breakfast',
    ],
    description:
      'Framing sweeping treetop vistas through wrap-around glass, the Canopy Suite delivers unhurried calm with a private lounge salon and spa-inspired limestone bath.',
  },
  {
    id: 'room-304',
    roomNumber: '304',
    name: 'StayEase Presidential Suite',
    type: 'Suite',
    pricePerNight: 18500,
    capacity: 5,
    sizeSqFt: 1180,
    bedType: 'King Bed + Private Study',
    image:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
      GALLERY_LOUNGE,
      GALLERY_BATH_B,
      GALLERY_POOL,
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'King Size Bed',
      'Lounge Area',
      'Ocean / Garden View',
      'Balcony',
      'Bathtub',
      'Mini Bar',
      'Coffee Maker',
      'Complimentary Breakfast',
      'Swimming Pool Access',
      'Room Service',
      'Free Parking',
      'In-Room Safe',
    ],
    description:
      'Our flagship top-floor residence offering expansive entertaining space, curated contemporary art, bespoke butler-style room service, and an unforgettable panoramic terrace.',
  },
]
