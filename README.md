# ShopTalk — Voice Command Shopping Assistant (MVP)

## 🚀 Live Demo

Deployed Application:
👉 https://shoptalk01.vercel.app/

The application is fully deployed and publicly accessible.
No local setup is required—users can interact directly via the browser using voice commands.

## Overview

**ShopTalk** is a browser-based, voice-driven shopping list application that allows users to add, remove, and manage shopping items using natural language voice commands.  
The app focuses on simplicity, accuracy, and fast interaction, delivering a clean MVP without unnecessary complexity.

---

## Key Features

### 🎤 Voice Interaction
- Microphone-based voice input using browser speech recognition
- Real-time speech-to-text conversion
- English language support

### 🧠 Natural Language Processing
- Rule-based intent parsing (no ML training)
- Supported intents:
  - **Add** items (with optional quantity)
  - **Remove** items (with optional quantity)
  - **View** shopping list
  - **Clear** entire list
- Default quantity handling (quantity = 1 if not specified)

### 🛒 Shopping List Management
- Add items to the list
- Increment quantity if item already exists
- Decrease quantity or remove item when quantity reaches zero
- In-memory persistence for session duration

### 🧩 Canonical Product Resolution
- Product names are normalized against a CSV-based product catalog
- Prevents semantic duplicates such as:
  - `apple`, `apples`, `an apple`
- Ensures a single canonical entry per product

### 💡 Smart Suggestions (Lightweight)
- When a generic item is spoken (e.g., **“add sugar”**), the app suggests specific variants:
  - white sugar
  - brown sugar
  - powdered sugar
- Suggestions are read-only and do not auto-add items
- Token-based matching against the dataset (no predictive ML)

### 🖥️ UI / UX
- Single-page interface
- Real-time list updates
- Displays recognized voice command
- Clear success, error, and suggestion messages
- Minimalist and mobile-friendly layout

---

## Supported Voice Commands

| Command | Example |
|------|------|
| Add item | “Add milk” |
| Add with quantity | “Add 2 apples” |
| Remove item | “Remove apple” |
| Remove with quantity | “Remove 3 bananas” |
| View list | “Show my list” |
| Clear list | “Remove all” |
| Suggestions | “Add sugar” |

---

## Tech Stack

### Frontend
- HTML
- CSS
- Vanilla JavaScript
- Web Speech API (browser-based)

### Backend
- Node.js
- Express.js
- Modular service-based architecture

### Data
- CSV-based product catalog
- In-memory storage for shopping list (MVP scope)

---

## Error Handling

- Empty or unclear voice input
- Unsupported or unknown commands
- Non-specific items trigger suggestions instead of failures
- Graceful fallback messages for all invalid states

---

## Deployment

- Backend serves both API and static frontend
- Deployed on a free-tier cloud platform
- Application is accessible via a public URL
- No local setup required for end users

---

## Limitations (MVP Scope)

- English-only voice input
- In-memory data (no persistence across restarts)
- No user authentication
- No price comparison or brand filtering
- No advanced ML-based recommendations

---

## Future Enhancements

- Persistent database storage
- User profiles and saved lists
- Click-to-add from suggestions
- Category-based filtering
- Multi-item voice commands
- Multilingual support

---

## Project Status

✅ MVP Complete  
✅ All acceptance criteria satisfied  
✅ Ready for evaluation and deployment

---

## Author

Built as part of an MVP assessment to demonstrate:
- Backend design
- NLP handling
- Voice-first UX
- Clean architecture
- Scope control
