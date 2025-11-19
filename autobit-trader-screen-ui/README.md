# React + Vite
# Trading Dashboard UI – React + Tailwind + GSAP

## 🔗 Live Demo
https://autobit-screen-ui.netlify.app/

A responsive trading dashboard UI built with **React**, **Tailwind CSS**, **GSAP animations**, and **React Router**.  
This project includes a modular layout system, bottom navigation, animated menu drawer, reusable components, and a mobile-first UI.

## 🚀 Features

### 🔹 Core App Architecture
- Modular folder structure  
- Reusable `Layout` component for all pages  
- Centralized theme system  
- Clean React Router setup  
- Mobile-friendly bottom navigation  
- Side menu with GSAP slide animation  

### 🔹 UI Components
- Tabs with active/inactive states  
- Price formatting component  
- Animated bottom bar icons  
- Fully responsive list items  
- Dark UI theme  

### 🔹 Animations
- GSAP-based:
  - Bottom nav item stagger animation
  - Slide-in/out side menu

### 🔹 Pages
- Home (with forex list + tabs)
- Trade
- History
- Profile

---

## 📂 Folder Structure
```
src/
├── components/
│   ├── BottomNav.jsx
│   ├── Header.jsx
│   ├── PriceFormat.jsx
│   ├── SideMenu.jsx
│   └── Tabs.jsx
├── constants/
│   ├── theme-data.js
│   ├── trade-list-data.js
│   ├── menu-links-data.js
│   └── tab-data.js
├── layout/
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   ├── Trade.jsx
│   ├── History.jsx
│   └── Profile.jsx
├── utils/
│   └── gsap-animations.js
├── App.jsx
└── main.jsx
```

---

## 🛠️ Tech Stack

- **React 19**
- **Tailwind CSS 4**
- **React Router DOM**
- **GSAP**
- **Lucide Icons**

---

## 📦 Installation

```sh
git clone https://github.com/arena-abhishek/assesment/tree/main/autobit-trader-screen-ui
cd autobit-trader-screen-ui
npm install
npm run dev



