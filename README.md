# 🐱 HappyCats

A simple **Vue 3 + TypeScript** application for browsing random cat photos using [The Cat API](https://thecatapi.com/).

![Cat Gallery Demo](./public/demo.png)

---

## ✨ Features

- 📸 Display **6 random cat photos** in a grid
- 🔍 Click on a photo to enlarge it (**modal**)
- 🔄 **"Refresh cats"** button to load new photos
- ⏳ Loading state with **skeleton animation**
- 🎨 Styling with **CSS Modules**, no UI libraries used

---

## 🛠️ Technologies

- **Vue 3** (Composition API)
- **TypeScript**
- **CSS Modules**
- API: [`https://api.thecatapi.com/v1/images/search?limit=6`](https://api.thecatapi.com/v1/images/search?limit=6)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
