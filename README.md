# 🚕 Karur Call Taxi — Premium Dashboard Website

A fully production-ready React.js taxi booking website for **Karur Call Taxi**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

Then open [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
karur-taxi/
├── src/
│   ├── components/
│   │   ├── Loader.jsx         ← Animated taxi loader screen
│   │   ├── Navbar.jsx         ← Sticky responsive navbar
│   │   ├── Hero.jsx           ← Full-screen hero with animated words
│   │   ├── Services.jsx       ← 4 service cards (One Way, Honeymoon, etc.)
│   │   ├── Booking.jsx        ← WhatsApp booking form
│   │   ├── About.jsx          ← 18yr story + timeline + feature grid
│   │   ├── MapSection.jsx     ← Google Map + cities list
│   │   ├── Contact.jsx        ← Email contact form (mailto)
│   │   ├── Footer.jsx         ← Full footer with CTA banner
│   │   └── WhatsAppPopup.jsx  ← Floating WhatsApp popup button
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## ✨ Features

- 🎨 **Dark luxury design** — red/orange taxi color theme
- ⚡ **Scroll animations** — elements animate in as you scroll
- 🚕 **Animated loader** — taxi driving on a road
- 📱 **Fully responsive** — mobile, tablet, desktop
- 💬 **WhatsApp popup** — floating with two numbers
- 📋 **Booking form** — sends pre-filled WhatsApp message
- 📧 **Contact form** — mailto to karurcalltaxi@gmail.com
- 🗺️ **Google Maps embed** — Karur service area
- 🔢 **Both numbers** — 8508663379 & 7402422299

---

## 📞 Contact Details (Pre-configured)

| Field | Value |
|-------|-------|
| Phone 1 | 8508663379 |
| Phone 2 | 7402422299 |
| WhatsApp 1 | wa.me/918508663379 |
| WhatsApp 2 | wa.me/917402422299 |
| Email | karurcalltaxi@gmail.com |

---

## 🛠️ Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Lucide React** (icons)
- **Framer Motion** (page transitions)
- **Google Maps Embed API** (free, no key needed)

---

## 🌐 Deploy

### Netlify (Free)
1. `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

### Vercel (Free)
```bash
npm install -g vercel
vercel
```

---

© 2026 Karur Call Taxi · Karur, Tamil Nadu 🚕
