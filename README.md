<div align="center">

# 🎓 NEET-PG Tracker

### *Your Ultimate Companion for NEET-PG Exam Preparation*

![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12.7.0-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.19-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**[Live Demo](#) • [Report Bug](#) • [Request Feature](#)**

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Core Concepts](#-core-concepts)
- [Project Structure](#-project-structure)
- [Usage Guide](#-usage-guide)
- [Firebase Setup](#-firebase-setup)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**NEET-PG Tracker** is a comprehensive, data-driven web application meticulously designed to empower medical students preparing for the **NEET-PG (National Eligibility cum Entrance Test - Postgraduate)** examination. This platform combines modern productivity methodologies with intelligent analytics to transform your preparation journey into a systematic, measurable, and optimized process.

### 🎯 Why NEET-PG Tracker?

Preparing for NEET-PG requires managing thousands of topics, practicing countless MCQs, and maintaining consistent revision cycles. This application addresses the common challenges faced by aspirants:

- ✅ **Scattered Preparation** → Centralized tracking system
- ✅ **No Performance Insights** → Real-time analytics & visualizations
- ✅ **Inconsistent Study Habits** → Structured timetable management
- ✅ **Revision Chaos** → Intelligent spaced repetition system
- ✅ **Motivation Drops** → Daily inspiration & progress milestones

---

## ✨ Key Features

### 📊 **MCQ Practice Tracker**
Track every MCQ attempt with granular details and gain actionable insights into your performance.

- **Smart Analytics**: Performance breakdown by subject, source (Marrow, PrepLadder, etc.), and difficulty
- **Visual Dashboards**: Interactive charts showing accuracy trends, weak areas, and improvement patterns
- **Historical Records**: Complete history of all attempts with filtering and sorting capabilities
- **Target Setting**: Set daily/weekly MCQ goals and track completion rates

### 🗓️ **Intelligent Timetable Manager**
Create dynamic study schedules that adapt to your preparation phase.

- **Time Block System**: Divide your day into focused study blocks with subject allocation
- **Completion Tracking**: Mark blocks as complete and monitor daily adherence
- **Flexible Scheduling**: Easy drag-and-drop interface for quick adjustments
- **Performance Integration**: See how your timetable correlates with MCQ performance

### 📚 **Learnt Topics Database**
Maintain a comprehensive repository of all topics you've covered.

- **Categorization**: Organize topics by subject, system, and importance level
- **Note Attachments**: Add personal notes, mnemonics, and key points
- **Search & Filter**: Quickly find any topic with powerful search functionality
- **Progress Tracking**: Visual indicators of mastery level for each topic

### 🔄 **Smart Revision System**
Never forget what you've learned with scientifically-backed revision schedules.

- **Spaced Repetition**: Automatic calculation of optimal revision intervals
- **Priority Management**: Flag high-yield topics for frequent review
- **Revision Reminders**: Get notified when topics are due for revision
- **Performance Linking**: Focus revisions on topics with lower MCQ accuracy

### ⏱️ **Pomodoro Timer**
Boost productivity with the proven Pomodoro Technique integrated seamlessly.

- **Floating Timer**: Access timer from any page without interruption
- **Customizable Sessions**: Set work and break durations based on your preference
- **Session Tracking**: Log completed Pomodoro sessions for productivity analytics
- **Audio Notifications**: Gentle alerts for session transitions

### 📈 **Advanced Analytics Dashboard**
Transform data into insights with comprehensive visualization tools.

- **Multi-dimensional Charts**: Line, bar, pie, and radar charts for different metrics
- **Date Range Filtering**: Analyze performance across custom time periods
- **Comparative Analysis**: Compare current performance with previous weeks/months
- **Subject-wise Breakdown**: Identify strong and weak subjects instantly
- **Weekly Reports**: Automated generation of detailed performance summaries

### 🎯 **Motivation System**
Stay inspired throughout your preparation journey.

- **Daily Quotes**: Curated motivational quotes for medical aspirants
- **Milestone Celebrations**: Achievement badges and progress milestones
- **Progress Visualization**: See how far you've come with cumulative charts

---

## 🛠️ Tech Stack

### **Frontend Framework**
- **React 19.2.3**: Latest version with concurrent features and automatic batching
- **React Router DOM 7.11.0**: Advanced routing with data loading and navigation
- **React Context API**: Centralized state management without external libraries

### **Styling & UI**
- **Tailwind CSS 3.4.19**: Utility-first CSS framework for rapid UI development
- **Custom Components**: Reusable component library with consistent design system
- **Responsive Design**: Mobile-first approach ensuring seamless experience across devices

### **Data Visualization**
- **Chart.js 4.5.1**: Powerful charting library for data visualization
- **React-ChartJS-2 5.3.1**: React wrapper for Chart.js with optimized performance

### **Backend & Database**
- **Firebase 12.7.0**: Complete backend solution
  - **Firestore**: NoSQL cloud database with real-time synchronization
  - **Authentication**: Secure user authentication with email/password
  - **Cloud Functions**: Serverless backend logic (extensible)
  - **Hosting**: Fast, secure web hosting with global CDN

### **Utilities**
- **date-fns 4.1.0**: Modern date utility library for date manipulation and formatting
- **Web Vitals**: Monitor core web vitals for performance optimization

### **Development Tools**
- **React Scripts 5.0.1**: Zero-config build tooling with Webpack and Babel
- **PostCSS 8.5.6**: CSS transformation and optimization
- **Autoprefixer**: Automatic vendor prefix addition for cross-browser compatibility

---

## 🏗️ Architecture

### **Design Patterns**

1. **Component-Based Architecture**: Modular, reusable components following single responsibility principle
2. **Context + Hooks Pattern**: State management using React Context with custom hooks for business logic
3. **Service Layer Pattern**: Separation of concerns with dedicated service modules
4. **Repository Pattern**: Data access abstraction through Firestore service layer

### **State Management Flow**

```
User Action → Component → Custom Hook → Service Layer → Firebase → State Update → Re-render
```

### **Key Architectural Decisions**

- **Context over Redux**: Simpler state management for this application's scope
- **Custom Hooks**: Encapsulate business logic for reusability and testing
- **Firebase Integration**: Real-time data sync without managing backend infrastructure
- **Service Abstraction**: Easy to swap Firebase with another backend if needed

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
   git clone https://github.com/yourusername/neet-pg-tracker.git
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

### **Environment Variables**

Create a `.env` file in the root directory:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### **Firebase Configuration**

Update [src/firebase/config.js](src/firebase/config.js) with your Firebase project credentials. See detailed setup in [Firebase Setup](#-firebase-setup).

### **Tailwind Configuration**

Customize theme, colors, and utilities in [tailwind.config.js](tailwind.config.js):

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        // Add custom colors
      }
    }
  }
}
```

---

## 💡 Core Concepts

### **1. MCQ Tracking System**

The MCQ tracker is built on the principle that **what gets measured gets improved**.

**How it works:**
- Log each MCQ attempt with metadata (subject, source, correct/incorrect, date)
- Data is stored in Firestore with user-specific collections
- Custom hooks (`useMCQ`) provide CRUD operations and real-time updates
- Analytics engine processes data to generate insights

**Key Metrics Tracked:**
- Overall accuracy percentage
- Subject-wise performance
- Source-wise comparison (Marrow vs PrepLadder, etc.)
- Time-based trends (daily, weekly, monthly)
- Question difficulty vs accuracy correlation

### **2. Timetable Management**

Implements **time-blocking methodology** for focused study sessions.

**How it works:**
- Create time blocks with start/end times and subject assignments
- Each block can be marked as completed
- Firestore stores blocks with date associations
- `useTimetable` hook manages state and synchronization

**Benefits:**
- Reduces decision fatigue
- Ensures balanced subject coverage
- Provides accountability through completion tracking
- Identifies optimal study times through analytics

### **3. Learnt Topics Database**

Based on the **Zettelkasten method** of knowledge management.

**How it works:**
- Each topic is a standalone entry with metadata
- Topics can be linked conceptually through categories
- Notes and key points are attached to each topic
- Search and filtering enable quick retrieval

**Data Structure:**
```javascript
{
  topicId: "unique-id",
  name: "Topic Name",
  subject: "Anatomy",
  category: "Neuroanatomy",
  notes: "Personal notes and mnemonics",
  masteryLevel: 3, // 1-5 scale
  dateAdded: timestamp,
  lastRevised: timestamp
}
```

### **4. Revision System**

Implements **spaced repetition algorithm** for optimal memory retention.

**How it works:**
- Topics are scheduled for revision at increasing intervals
- Algorithm: 1 day → 3 days → 7 days → 15 days → 30 days
- User can mark revision as completed, which updates the next revision date
- High-priority topics can have custom intervals

**Scientific Basis:**
Based on Ebbinghaus's forgetting curve, which shows that information is lost over time without deliberate reinforcement.

### **5. Pomodoro Integration**

Applies the **Pomodoro Technique** for sustained focus.

**How it works:**
- Default: 25 minutes of focused work + 5 minutes break
- After 4 Pomodoros, take a longer break (15-30 minutes)
- Timer runs in a floating component accessible from all pages
- Sessions are logged and tied to the current activity

**Benefits:**
- Prevents burnout through regular breaks
- Improves concentration quality
- Creates natural checkpoints for progress review

### **6. Analytics Engine**

Transforms raw data into **actionable insights** through visualization.

**Key Visualizations:**
- **Line Charts**: Performance trends over time
- **Bar Charts**: Subject-wise comparisons
- **Pie Charts**: Distribution of study time or MCQ sources
- **Radar Charts**: Multi-dimensional skill assessment

**Data Processing:**
- Custom utility functions aggregate data by various dimensions
- Date range filtering allows historical comparisons
- Caching strategies prevent redundant calculations

---

## 📁 Project Structure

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

## 📖 Usage Guide

### **First Time Setup**

1. **Sign Up / Login**
   - Navigate to the login page
   - Create an account with email and password
   - Verify your email (if enabled)

2. **Initial Configuration**
   - Set your NEET-PG exam date
   - Configure daily study hours goal
   - Select preferred MCQ sources

### **Daily Workflow**

#### **Morning Routine**
1. Check today's timetable
2. Review revision items due today
3. Read motivational quote on dashboard

#### **During Study**
1. Start Pomodoro timer when beginning a session
2. Log MCQs immediately after practice
3. Mark timetable blocks as complete

#### **After Study**
1. Add newly covered topics to Learnt Topics
2. Schedule revisions for today's topics
3. Review daily stats on dashboard

#### **Weekly Review**
1. Navigate to Analytics page
2. Generate weekly report
3. Identify weak subjects
4. Adjust next week's timetable accordingly

### **Feature-Specific Guides**

#### **Logging MCQs**
```
1. Go to MCQ Tracker page
2. Click "Add MCQ Attempt"
3. Fill in:
   - Subject
   - Source (Marrow/PrepLadder/etc.)
   - Total questions attempted
   - Correct answers
   - Date (defaults to today)
4. Submit
5. View updated statistics instantly
```

#### **Creating a Timetable**
```
1. Navigate to Timetable page
2. Select date
3. Click "Add Time Block"
4. Set start time, end time, and subject
5. Save
6. Drag blocks to adjust timing
7. Mark blocks complete during the day
```

#### **Managing Revisions**
```
1. Go to Revision page
2. View topics due today (highlighted)
3. Click on a topic to review notes
4. Mark as revised when complete
5. System automatically schedules next revision
```

---

## 🔥 Firebase Setup

### **Step 1: Create Firebase Project**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `neet-pg-tracker`
4. Disable Google Analytics (optional)
5. Click "Create Project"

### **Step 2: Register Web App**

1. In project overview, click Web icon (`</>`)
2. Register app with nickname: `NEET-PG Tracker Web`
3. Enable Firebase Hosting (optional)
4. Copy the configuration object

### **Step 3: Enable Authentication**

1. Go to "Authentication" in Firebase Console
2. Click "Get Started"
3. Enable "Email/Password" sign-in method
4. Optionally enable other providers (Google, Facebook)

### **Step 4: Create Firestore Database**

1. Go to "Firestore Database"
2. Click "Create Database"
3. Start in **Test Mode** (change to production later)
4. Choose location closest to your users
5. Click "Enable"

### **Step 5: Configure Security Rules**

Copy the contents of [firestore.rules](firestore.rules) to your Firestore Rules tab:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User-specific data
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### **Step 6: Set Up Indexes**

Deploy Firestore indexes using Firebase CLI:

```bash
firebase deploy --only firestore:indexes
```

Or manually create indexes as needed when Firestore suggests them.

### **Step 7: Update Application Configuration**

1. Copy your Firebase config object
2. Update [src/firebase/config.js](src/firebase/config.js):

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### **Step 8: Test Connection**

1. Run `npm start`
2. Try signing up with a test account
3. Check Firebase Console → Authentication to see the user
4. Add an MCQ entry and verify it appears in Firestore

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### **How to Contribute**

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### **Contribution Guidelines**

- Follow existing code style and conventions
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation for new features
- Test thoroughly before submitting PR
- Ensure all tests pass

### **Areas for Contribution**

- 🐛 Bug fixes
- ✨ New features (see issues tagged `enhancement`)
- 📝 Documentation improvements
- 🎨 UI/UX enhancements
- ⚡ Performance optimizations
- 🧪 Test coverage improvements

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 NEET-PG Tracker

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

- **Medical Students Community**: For valuable feedback and feature suggestions
- **React Team**: For an amazing framework
- **Firebase Team**: For robust backend infrastructure
- **Tailwind Labs**: For excellent utility-first CSS framework
- **Chart.js Contributors**: For powerful data visualization

---

## 📞 Support

Need help? Here's how to get support:

- 📧 **Email**: support@neetpgtracker.com
- 💬 **Discord**: [Join our community](#)
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/neet-pg-tracker/issues)
- 📖 **Documentation**: [Wiki](https://github.com/yourusername/neet-pg-tracker/wiki)

---

## 🗺️ Roadmap

### **Version 2.0 (Planned)**
- [ ] Mobile app (React Native)
- [ ] Offline mode with sync
- [ ] Collaborative study groups
- [ ] AI-powered weak area identification
- [ ] Video lecture integration
- [ ] Custom quiz generation
- [ ] Export data to PDF/Excel

### **Version 1.5 (In Progress)**
- [ ] Dark mode toggle
- [ ] Advanced filtering in analytics
- [ ] Import MCQ data from CSV
- [ ] Customizable revision intervals
- [ ] Email/Push notifications

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with ❤️ for NEET-PG Aspirants**

*Good luck with your preparation! 🎯*

</div>