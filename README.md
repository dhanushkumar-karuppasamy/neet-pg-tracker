<div align="center">

# 🎓 NEET-PG Tracker

### *Your Ultimate Companion for NEET-PG Exam Preparation*

![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12.7.0-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.19-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**[🚀 Live Demo](https://neet-pg-tracker-44b59.web.app) • [📦 Repository](https://github.com/dhanushkumar-karuppasamy/neet-pg-tracker) • [🐛 Report Bug](https://github.com/dhanushkumar-karuppasamy/neet-pg-tracker/issues) • [✨ Request Feature](https://github.com/dhanushkumar-karuppasamy/neet-pg-tracker/issues)**

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Firebase Setup](#-firebase-setup)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)

---

## 🌟 Overview

**NEET-PG Tracker** is a comprehensive web application designed for medical students preparing for the NEET-PG examination. Track MCQs, manage timetables, schedule revisions, and analyze your preparation with intelligent insights.

**Key Benefits:**
- 📊 Centralized tracking for MCQs, topics, and revision schedules
- 📈 Real-time analytics and performance visualizations
- 🗓️ Structured timetable with Pomodoro timer integration
- 🔄 Intelligent spaced repetition system for effective revision
- 💪 Daily motivation and progress tracking

---

## ✨ Features

### 📊 **MCQ Practice Tracker**
Track MCQ attempts with detailed analytics by subject, source (Marrow, PrepLadder, etc.), and performance trends. Set goals and monitor accuracy improvements.

### 🗓️ **Intelligent Timetable Manager**
Create time-blocked study schedules, track completion, and correlate study patterns with performance.

### 📚 **Learnt Topics Database**
Organize covered topics by subject with notes, mnemonics, and mastery tracking.

### 🔄 **Smart Revision System**
Spaced repetition scheduling with automatic revision reminders and priority management.

### ⏱️ **Pomodoro Timer**
Integrated floating timer with customizable sessions and productivity tracking.

### 📈 **Analytics Dashboard**
Visualize performance with interactive charts, weekly reports, and subject-wise breakdowns.

### 🎯 **Motivation System**
Daily quotes, milestone celebrations, and progress visualization to keep you inspired.

---

## 🛠️ Tech Stack

- **Frontend**: React 19.2.3, React Router DOM 7.11.0, Context API
- **Styling**: Tailwind CSS 3.4.19
- **Charts**: Chart.js 4.5.1, React-ChartJS-2 5.3.1
- **Backend**: Firebase 12.7.0 (Firestore, Authentication, Hosting)
- **Utilities**: date-fns 4.1.0, Web Vitals
- **Build Tools**: React Scripts 5.0.1, PostCSS, Autoprefixer

---

## 🚀 Getting Started

### **Prerequisites**

Ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (v8 or higher) or **yarn** (v1.22 or higher)
- **Git** - [Download](https://git-scm.com/)
- **Firebase Account** - [Sign up](https://firebase.google.com/)

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/dhanushkumar-karuppasamy/neet-pg-tracker.git
   cd neet-pg-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure Firebase** (see [Firebase Setup](#-firebase-setup) section)

4. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### **Building for Production**

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build/` directory.

### **Deployment**

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy to Firebase Hosting
firebase deploy
```

---

## ⚙️ Configuration

Create a `.env` file in the root directory with your Firebase credentials:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

Update [src/firebase/config.js](src/firebase/config.js) with your Firebase configuration. See [Firebase Setup](#-firebase-setup) for detailed instructions.

---

##  Project Structure

```
neet-pg-tracker/
├── public/                          # Static assets
│   ├── index.html                   # HTML template
│   ├── manifest.json                # PWA manifest
│   └── firebase-messaging-sw.js     # Service worker for notifications
│
├── src/
│   ├── components/                  # Reusable UI components
│   │   ├── Dashboard/              # Dashboard-specific components
│   │   │   ├── DashboardCard.jsx   # Card component for stats display
│   │   │   └── StatsOverview.jsx   # Overview statistics component
│   │   │
│   │   ├── Layout/                 # Layout components
│   │   │   ├── Header.jsx          # Application header
│   │   │   ├── Navigation.jsx      # Navigation menu
│   │   │   └── Footer.jsx          # Application footer
│   │   │
│   │   ├── LearntTopics/           # Topic management components
│   │   │   ├── AddTopicForm.jsx    # Form to add new topics
│   │   │   ├── TopicCard.jsx       # Display individual topic
│   │   │   └── TopicDetailModal.jsx # Modal for topic details
│   │   │
│   │   ├── MCQTracker/             # MCQ tracking components
│   │   │   ├── MCQForm.jsx         # Form to log MCQ attempts
│   │   │   ├── MCQStats.jsx        # Statistics display
│   │   │   ├── MCQHistoryList.jsx  # List of past attempts
│   │   │   ├── SubjectChart.jsx    # Subject-wise performance chart
│   │   │   └── EnhancedMCQCharts.jsx # Advanced visualization
│   │   │
│   │   ├── Pomodoro/               # Pomodoro timer components
│   │   │   ├── PomodoroTimer.jsx   # Main timer component
│   │   │   └── PomodoroFloatingButton.jsx # Floating access button
│   │   │
│   │   ├── Revision/               # Revision system components
│   │   │   ├── RevisionList.jsx    # List of topics due for revision
│   │   │   ├── RevisionItem.jsx    # Individual revision item
│   │   │   └── TopicNotes.jsx      # Display topic notes
│   │   │
│   │   ├── Timetable/              # Timetable components
│   │   │   ├── TimetableView.jsx   # Main timetable display
│   │   │   ├── TimeBlock.jsx       # Individual time block
│   │   │   └── BlockCompletion.jsx # Block completion controls
│   │   │
│   │   ├── Reports/                # Reporting components
│   │   │   └── WeeklyReport.jsx    # Weekly performance report
│   │   │
│   │   ├── Notifications/          # Notification system
│   │   │   ├── NotificationBanner.jsx
│   │   │   └── NotificationManager.jsx
│   │   │
│   │   └── Motivation/             # Motivation features
│   │       └── MotivationCard.jsx  # Display motivational quotes
│   │
│   ├── pages/                      # Page-level components (routes)
│   │   ├── Home.jsx                # Dashboard/home page
│   │   ├── Login.jsx               # Authentication page
│   │   ├── MCQPage.jsx             # MCQ tracker page
│   │   ├── TimetablePage.jsx       # Timetable page
│   │   ├── LearntTopicsPage.jsx    # Topics management page
│   │   ├── RevisionPage.jsx        # Revision schedule page
│   │   └── AnalyticsPage.jsx       # Advanced analytics page
│   │
│   ├── context/                    # React Context providers
│   │   ├── AuthContext.jsx         # Authentication state
│   │   └── AppContext.jsx          # Global application state
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── useAuth.js              # Authentication logic
│   │   ├── useMCQ.js               # MCQ data management
│   │   ├── useTimetable.js         # Timetable operations
│   │   ├── useLearntTopics.js      # Topics CRUD operations
│   │   └── useRevision.js          # Revision scheduling logic
│   │
│   ├── services/                   # Business logic layer
│   │   ├── firestoreService.js     # Firestore database operations
│   │   ├── dataService.js          # Data processing and aggregation
│   │   ├── notificationService.js  # Push notification handling
│   │   └── pomodoroService.js      # Pomodoro timer logic
│   │
│   ├── utils/                      # Utility functions
│   │   ├── constants.js            # Application constants
│   │   ├── helpers.js              # General helper functions
│   │   ├── dateUtils.js            # Date manipulation utilities
│   │   ├── dateRangeUtils.js       # Date range calculations
│   │   └── motivationQuotes.js     # Collection of quotes
│   │
│   ├── firebase/                   # Firebase configuration
│   │   └── config.js               # Firebase initialization
│   │
│   ├── assets/                     # Images and static assets
│   │   └── images/
│   │
│   ├── App.js                      # Main App component
│   ├── App.css                     # Global styles
│   ├── index.js                    # Application entry point
│   └── index.css                   # Base Tailwind imports
│
├── build/                          # Production build output
├── firebase.json                   # Firebase configuration
├── firestore.rules                 # Firestore security rules
├── firestore.indexes.json          # Firestore indexes
├── package.json                    # Dependencies and scripts
├── tailwind.config.js              # Tailwind CSS configuration
└── README.md                       # This file
```

---

##  Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Register a web app and copy the configuration
3. Enable **Authentication** (Email/Password)
4. Create **Firestore Database** (start in test mode)
5. Update [src/firebase/config.js](src/firebase/config.js) with your config
6. Deploy security rules: `firebase deploy --only firestore:rules`

**Security Rules** ([firestore.rules](firestore.rules)):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## 🤝 Contributing

Contributions are welcome! 

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

**Areas for contribution**: Bug fixes, new features, documentation, UI/UX enhancements, performance optimizations.

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with ❤️ for NEET-PG Aspirants**

[🚀 Live App](https://neet-pg-tracker-44b59.web.app) • [🐛 Report Issues](https://github.com/dhanushkumar-karuppasamy/neet-pg-tracker/issues) • [💬 Discussions](https://github.com/dhanushkumar-karuppasamy/neet-pg-tracker/discussions)

*Good luck with your preparation! 🎯*

</div>
