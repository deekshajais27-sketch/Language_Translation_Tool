# 🌐 LinguaFlow — AI Language Translation Tool

> **Instant. Accurate. Beautiful.** A premium web-based translation tool built as part of the CodeAlpha AI Internship.

![LinguaFlow Preview](https://img.shields.io/badge/Status-Live-success?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![API](https://img.shields.io/badge/MyMemory_API-Free-blueviolet?style=flat-square)

---

## 📋 Table of Contents
- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Screenshots](#screenshots)
- [License](#license)

---

## About

**LinguaFlow** is a modern, SaaS-quality language translation tool built with vanilla HTML, CSS, and JavaScript. It connects to the free **MyMemory Translation API** to deliver real-time translations across 18+ languages — wrapped in a stunning glassmorphism UI that looks and feels like a real product.

Built for the **CodeAlpha AI Internship**, this project demonstrates front-end engineering skills, API integration, and professional UI/UX design.

---

## ✨ Features

### Core Translation
- 🔤 **18+ language support** — English, Hindi, French, Spanish, German, Japanese, Chinese, Arabic, and more
- 🔍 **Auto language detection** — MyMemory detects the source language automatically
- ⚡ **Instant translation** — results appear in under a second for most inputs
- 🔄 **Language swap** — swap source ↔ target with a single click

### UX & Productivity
- 📋 **One-click copy** — copy translated text to clipboard instantly
- 🔊 **Text-to-Speech** — hear the translation spoken aloud using the Web Speech API
- 🗑️ **Clear button** — reset both panels with one click
- 🔢 **Character counter** — real-time counter with colour-coded warnings at 3500 and 4500 chars
- ⌨️ **Keyboard shortcut** — `Ctrl + Enter` triggers translation
- 🏷️ **Detected language badge** — displays the auto-detected language name

### Design & Accessibility
- 🪟 **Glassmorphism UI** — frosted glass cards with blur + border effects
- 🌈 **Animated gradient background** — three floating colour orbs with drift animation
- 💀 **Skeleton loading** — shimmer placeholder while fetching
- 🍞 **Toast notifications** — contextual success / error / info feedback
- 📱 **Fully responsive** — mobile-first layout, works on all screen sizes
- ♿ **Accessible** — ARIA labels, `aria-live` regions, keyboard navigation
- 🌙 **Reduced-motion safe** — respects `prefers-reduced-motion`

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic markup & accessibility |
| CSS3 | Glassmorphism, animations, responsive grid |
| Vanilla JavaScript (ES2022) | API calls, DOM manipulation, Web Speech API |
| [MyMemory API](https://mymemory.translated.net/) | Free translation (no API key needed) |
| [Remix Icons](https://remixicon.com/) | Icon library via CDN |
| [Google Fonts](https://fonts.google.com/) | Syne (display) + Inter (body) |

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/linguaflow.git
cd linguaflow
```

### 2. Open in browser
No build step required — this is pure HTML/CSS/JS.

```bash
# Option A: Just open the file
open index.html

# Option B: Use a local dev server (recommended)
npx serve .
# or
python3 -m http.server 3000
```

### 3. That's it! 🎉
Navigate to `http://localhost:3000` and start translating.

> **Note:** Text-to-Speech requires a modern browser (Chrome, Edge, Firefox, or Safari). Internet connection is required for translations.

---

## 📁 Project Structure

```
linguaflow/
├── index.html      # Main HTML — structure, selects, panels, buttons
├── style.css       # All styles — design tokens, glassmorphism, animations
├── script.js       # Logic — API, TTS, copy, swap, toast, char counter
└── README.md       # You are here
```

---

## 🔌 API Reference

LinguaFlow uses the **MyMemory Translation API** — completely free, no key required.

**Endpoint:**
```
GET https://api.mymemory.translated.net/get?q={text}&langpair={from}|{to}
```

**Example:**
```
GET https://api.mymemory.translated.net/get?q=Hello%20world&langpair=en|fr
```

**Response:**
```json
{
  "responseStatus": 200,
  "responseData": {
    "translatedText": "Bonjour le monde",
    "match": 1
  }
}
```

**Free tier limits:** ~5000 characters per request, ~1000 requests/day per IP.

---

## 🌍 Supported Languages

| Code | Language | Code | Language |
|------|----------|------|----------|
| `en` | English   | `ja` | Japanese |
| `hi` | Hindi     | `zh` | Chinese  |
| `fr` | French    | `ar` | Arabic   |
| `es` | Spanish   | `pt` | Portuguese |
| `de` | German    | `ru` | Russian  |
| `ko` | Korean    | `it` | Italian  |
| `nl` | Dutch     | `tr` | Turkish  |
| `pl` | Polish    | `sv` | Swedish  |
| `bn` | Bengali   | `ur` | Urdu     |

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 👨‍💻 Developer

Built with ❤️ by a **CodeAlpha AI Intern**  
Connect on [LinkedIn](#) · [GitHub](#)

---

*This project was created as part of the CodeAlpha Artificial Intelligence Internship Program.*