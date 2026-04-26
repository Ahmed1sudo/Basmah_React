# Basmah Website (Fresh React Rebuild)

A clean, production-ready React + Vite website for **Basmah** with bilingual support, theme switching, responsive routing, and a modern violet visual identity.

## Tech

- React 19
- Vite 8
- React Router
- Context API for global app state (language + theme)
- Responsive CSS with RTL/LTR support

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/
    EventCard.jsx
    Footer.jsx
    HeroSection.jsx
    LanguageToggle.jsx
    Navbar.jsx
    PageBanner.jsx
    ScrollToTop.jsx
    SectionHeader.jsx
    ThemeToggle.jsx
  context/
    AppContext.jsx
  data/
    content.js
  pages/
    About.jsx
    AllBasmahs.jsx
    Basmah1.jsx
    Basmah2.jsx
    Contact.jsx
    Events.jsx
    Home.jsx
    Media.jsx
    NotFound.jsx
  styles/
    app.css
  App.jsx
  main.jsx
```

## Included Features

- Multi-page routing
- Bilingual content (Arabic/English)
- Language toggle with full RTL/LTR switching
- Dark/light theme toggle with persistence
- Sticky responsive navbar
- Dropdown for **All Basmahs** with **Basmah 1** and **Basmah 2**
- Visual card-based sections and gallery layouts
- Smooth transitions and reveal animations
- Clean component architecture and centralized content data

## Notes

- **Basmah 2** is marked as upcoming in **October 2026**.
- Content is centralized in `src/data/content.js` for easy maintenance.
