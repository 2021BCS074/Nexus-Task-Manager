# Nexus Task Manager 🚀

A professional, high-performance productivity dashboard built to streamline task management with real-time alerts and data persistence.

## 🌟 Key Features
- **User Authentication:** Secure Sign-Up and Login flow using serialized JSON storage.
- **Persistent Storage:** Utilizes Browser `localStorage` to ensure tasks remain saved after page refreshes.
- **Smart Deadlines:** Visual "Red Alert" pulse animation for tasks due today.
- **Browser Notifications:** System-level desktop alerts to remind users of upcoming deadlines.
- **Responsive Design:** Clean, modern UI/UX optimized for both Desktop and Mobile users.

## 🛠️ Technical Stack
- **Frontend:** HTML5, CSS3 (Custom Variables & Keyframe Animations)
- **Logic:** Vanilla JavaScript (ES6+)
- **Storage:** Web Storage API (localStorage)
- **APIs:** Web Notifications API

## 📂 Project Structure
- `index.html` - Entry point with dynamic Login/Signup toggle.
- `dashboard.html` - Main productivity interface.
- `style.css` - Modern slate-theme styling and animations.
- `auth.js` - Handles user registration and credential validation.
- `app.js` - Manages task CRUD operations and notification logic.

## 🚀 How to Run
1. Clone the repository.
2. Open `index.html` in any modern web browser.
3. Register a new account and start managing your tasks!