export const ADMIN_CREDENTIALS = {
  email: 'admin@stayease.com',
  password: 'Admin@123',
  name: 'StayEase Admin',
}

export const ROOM_TYPES = ['Standard', 'Deluxe', 'Suite']

export const BOOKING_STATUSES = [
  'Pending',
  'Confirmed',
  'Checked In',
  'Checked Out',
  'Cancelled',
]

export const ALL_AMENITIES = [
  'Free Wi-Fi',
  'Air Conditioning',
  'Smart TV',
  'Swimming Pool Access',
  'Complimentary Breakfast',
  'Mini Bar',
  'Balcony',
  'Bathtub',
  'Coffee Maker',
  'Work Desk',
  'Room Service',
  'Free Parking',
  'In-Room Safe',
  'Ocean / Garden View',
  'King Size Bed',
  'Lounge Area',
]

export const STATUS_STYLES = {
  Pending: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  Confirmed: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
  },
  'Checked In': {
    bg: 'bg-sky-50',
    text: 'text-sky-800',
    border: 'border-sky-200',
    dot: 'bg-sky-500',
  },
  'Checked Out': {
    bg: 'bg-stone-100',
    text: 'text-stone-700',
    border: 'border-stone-200',
    dot: 'bg-stone-500',
  },
  Cancelled: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    dot: 'bg-rose-500',
  },
}

export const ROOM_TYPE_META = {
  Standard: {
    tagline: 'Calm, thoughtfully designed comfort for effortless stays.',
    fromPrice: 3200,
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
  },
  Deluxe: {
    tagline: 'Generous space, elevated finishes, and sunlit city or garden views.',
    fromPrice: 5800,
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
  },
  Suite: {
    tagline: 'Expansive living suites crafted for unhurried indulgence.',
    fromPrice: 10800,
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  },
}
