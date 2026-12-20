# StayEase — Hotel Room Booking System

StayEase is a responsive boutique hotel room booking website and admin panel built with **React**, **Vite**, **React Router**, **Context API**, and **Tailwind CSS** using the **Montserrat** font exclusively. All data (users, rooms, bookings, and active session) persists client-side in **`localStorage`** — no backend required.

## Live Links
- **GitHub Repository:** https://github.com/jeyadhevah2008-lang/React-Hotel-Booking-System-Task
- **Live Demo (Vercel / Netlify):** `<add-your-live-demo-url>`

## Admin Login Credentials
Use these credentials at **`/admin/login`**:
- **Email:** `admin@stayease.com`
- **Password:** `Admin@123`

## Demo Customer Credentials
Three sample customer accounts are pre-seeded for testing (or register a new account at `/register`):
- **Email:** `aarav.mehta@example.com`
- **Password:** `Password@123`

## Features

### Customer Website
- **Home (`/`)**: Responsive navbar with login/register controls, full-bleed hero banner with availability search (check-in, check-out, guests), room type showcase (Standard, Deluxe, Suite), signature amenities (Wi-Fi, Pool, Parking, Restaurant), featured rooms, and footer.
- **Rooms (`/rooms`)**: 14 pre-seeded rooms loaded from `src/data/rooms.js` into `localStorage` with imagery, room type, nightly rate in ₹, capacity, and amenities. Filter by room type, max price per night, guest count, and travel dates with **real-time overlap availability filtering**.
- **Room Details (`/rooms/:id`)**: Interactive image gallery, full description, capacity, bedding, size, amenities, currently reserved date windows, and a live **"Book Now"** form. Validates past dates, check-out > check-in, guest limits, and overlapping reservations, showing exact **nights × price per night = total ₹** before confirming.
- **Authentication (`/login`, `/register`)**: Account registration and login saved in `localStorage` via `AuthContext`. Protected pages (`/my-bookings`) redirect guests to `/login`, preserving their intended destination and booking dates.
- **My Bookings (`/my-bookings`)**: Displays the signed-in customer's reservations with status badges (`Pending`, `Confirmed`, `Checked In`, `Checked Out`, `Cancelled`), filter tabs, and one-click cancellation (with confirmation modal) for stays that have not started yet.

### Admin Panel (`/admin`)
- **Protected Routes**: All `/admin/*` pages require admin authentication and redirect to `/admin/login`.
- **Dashboard (`/admin`)**: Live KPIs for Total Rooms, Total Bookings, Today's Check-ins, Available Rooms Today, and Total Revenue in ₹, plus recent bookings and availability breakdown by room type.
- **Rooms (`/admin/rooms`)**: Full CRUD — add, edit, and delete rooms with live image URL preview, extra gallery URLs, room number (unique validation), type, price (₹), capacity, amenities multi-select, and description.
- **Bookings (`/admin/bookings`)**: View all reservations, search by ID/guest/room, filter by date and status, and update status (`Pending`, `Confirmed`, `Checked In`, `Checked Out`, `Cancelled`) inline.
- **Customers (`/admin/customers`)**: View registered customers, contact details, join dates, total booking counts, and total spend in ₹.

## Tech Stack
- **React 19** + **Vite 6**
- **React Router DOM v7**
- **Context API** (`AuthContext`, `RoomContext`, `BookingContext`, `ToastContext`)
- **Tailwind CSS v4** with **Montserrat** font only
- **Lucide React** icons
- **Browser `localStorage`** persistence
- Free photography from **Unsplash**

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment Notes
- **Vercel**: Includes `vercel.json` with SPA rewrite rule so direct routes (`/rooms/room-101`, `/admin/bookings`) reload cleanly.
- **Netlify**: Includes `public/_redirects` with `/* /index.html 200`.

## Resetting Demo Data
To restore the original 14 rooms, sample customers, and sample bookings, clear the browser's `localStorage` keys starting with `stayease_` and refresh the page.
