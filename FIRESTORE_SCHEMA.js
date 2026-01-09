// ============================================
// FIRESTORE DATABASE SCHEMA DOCUMENTATION
// ============================================

/**
 * COLLECTION STRUCTURE
 * 
 * This document defines the complete Firestore database schema
 * for the NEET PG Tracker application.
 */

// ============================================
// 1. USERS COLLECTION
// ============================================
/**
 * Collection: users
 * Document ID: {userId} (Firebase Auth UID)
 * 
 * Purpose: Store user profile information
 * 
 * Schema:
 * {
 *   name: string,              // User's full name
 *   email: string,             // User's email address
 *   createdAt: timestamp,      // Account creation timestamp
 *   fcmToken: string | null    // Firebase Cloud Messaging token for notifications
 * }
 * 
 * Example:
 * users/abc123xyz {
 *   name: "Dr. Rajesh Kumar",
 *   email: "rajesh@example.com",
 *   createdAt: Timestamp(2026-01-07 10:30:00),
 *   fcmToken: "eXaMpLeToKeN123..."
 * }
 */

// ============================================
// 2. DAILY SCHEDULE COLLECTION
// ============================================
/**
 * Collection: dailySchedule
 * Document ID: {date_blockId} (e.g., "2026-01-07_block1")
 * 
 * Purpose: Store daily study schedule blocks
 * 
 * Schema:
 * {
 *   userId: string,            // Reference to user
 *   date: string,              // Format: YYYY-MM-DD
 *   blockId: string,           // Unique block identifier (e.g., "block1", "morning1")
 *   blockName: string,         // Name/Subject of the study block
 *   startTime: string,         // Format: HH:MM (24-hour)
 *   endTime: string,           // Format: HH:MM (24-hour)
 *   status: string,            // "pending" | "completed" | "partial"
 *   notes: string,             // Optional - topics covered, observations
 *   completedAt: timestamp | null,  // Completion timestamp
 *   createdAt: timestamp       // Creation timestamp
 * }
 * 
 * Example:
 * dailySchedule/2026-01-07_block1 {
 *   userId: "abc123xyz",
 *   date: "2026-01-07",
 *   blockId: "block1",
 *   blockName: "Anatomy - Cardiovascular System",
 *   startTime: "09:00",
 *   endTime: "11:00",
 *   status: "completed",
 *   notes: "Covered heart anatomy, coronary circulation",
 *   completedAt: Timestamp(2026-01-07 11:05:00),
 *   createdAt: Timestamp(2026-01-07 08:00:00)
 * }
 */

// ============================================
// 3. REVISION QUEUE COLLECTION
// ============================================
/**
 * Collection: revisionQueue
 * Document ID: Auto-generated
 * 
 * Purpose: Manage spaced repetition revisions (4-day rule)
 * 
 * Schema:
 * {
 *   userId: string,            // Reference to user
 *   topic: string,             // Topic name to revise
 *   subject: string,           // Optional - Subject name
 *   originalDate: string,      // Format: YYYY-MM-DD (completion date)
 *   revisionDate: string,      // Format: YYYY-MM-DD (originalDate + 4 days)
 *   status: string,            // "pending" | "completed"
 *   completedAt: timestamp | null,  // Completion timestamp
 *   sourceBlockId: string,     // Optional - reference to original schedule block
 *   createdAt: timestamp       // Creation timestamp
 * }
 * 
 * Example:
 * revisionQueue/rev001 {
 *   userId: "abc123xyz",
 *   topic: "Cardiovascular System",
 *   subject: "Anatomy",
 *   originalDate: "2026-01-07",
 *   revisionDate: "2026-01-11",
 *   status: "pending",
 *   completedAt: null,
 *   sourceBlockId: "2026-01-07_block1",
 *   createdAt: Timestamp(2026-01-07 11:05:00)
 * }
 */

// ============================================
// 4. MCQ STATS COLLECTION
// ============================================
/**
 * Collection: mcqStats
 * Document ID: Auto-generated
 * 
 * Purpose: Track MCQ practice statistics
 * 
 * Schema:
 * {
 *   userId: string,            // Reference to user
 *   date: string,              // Format: YYYY-MM-DD
 *   subject: string,           // Subject name
 *   totalQuestions: number,    // Total questions attempted
 *   correctAnswers: number,    // Number of correct answers
 *   score: number,             // Percentage (calculated: correctAnswers/totalQuestions * 100)
 *   timeTaken: number | null,  // Optional - Time in minutes
 *   createdAt: timestamp       // Creation timestamp
 * }
 * 
 * Example:
 * mcqStats/mcq001 {
 *   userId: "abc123xyz",
 *   date: "2026-01-07",
 *   subject: "Anatomy",
 *   totalQuestions: 50,
 *   correctAnswers: 42,
 *   score: 84,
 *   timeTaken: 45,
 *   createdAt: Timestamp(2026-01-07 15:30:00)
 * }
 */

// ============================================
// 5. DAILY MOTIVATION COLLECTION
// ============================================
/**
 * Collection: dailyMotivation
 * Document ID: {date} (e.g., "2026-01-07")
 * 
 * Purpose: Store daily motivation quotes
 * 
 * Schema:
 * {
 *   date: string,              // Format: YYYY-MM-DD
 *   text: string,              // Motivation quote text
 *   displayedAt: timestamp     // When it was first displayed
 * }
 * 
 * Example:
 * dailyMotivation/2026-01-07 {
 *   date: "2026-01-07",
 *   text: "Success is the sum of small efforts repeated day in and day out.",
 *   displayedAt: Timestamp(2026-01-07 06:00:00)
 * }
 */

// ============================================
// INDEXES REQUIRED
// ============================================
/**
 * Create these composite indexes in Firebase Console:
 * 
 * Collection: dailySchedule
 * - userId (Ascending) + date (Ascending) + startTime (Ascending)
 * - userId (Ascending) + date (Descending)
 * 
 * Collection: revisionQueue
 * - userId (Ascending) + status (Ascending) + revisionDate (Ascending)
 * - userId (Ascending) + revisionDate (Descending)
 * 
 * Collection: mcqStats
 * - userId (Ascending) + date (Descending)
 * - userId (Ascending) + date (Ascending) + date (Ascending)
 */

// ============================================
// NAMING CONVENTIONS
// ============================================
/**
 * 1. Collection names: camelCase (e.g., dailySchedule, revisionQueue)
 * 2. Field names: camelCase (e.g., userId, startTime, revisionDate)
 * 3. Date format: YYYY-MM-DD (e.g., "2026-01-07")
 * 4. Time format: HH:MM in 24-hour format (e.g., "09:00", "14:30")
 * 5. Document IDs:
 *    - users: Firebase Auth UID
 *    - dailySchedule: {date}_{blockId} (e.g., "2026-01-07_block1")
 *    - dailyMotivation: {date} (e.g., "2026-01-07")
 *    - revisionQueue: Auto-generated
 *    - mcqStats: Auto-generated
 */

// ============================================
// USAGE EXAMPLES
// ============================================

/*
// 1. Creating a daily schedule block
await addDailyScheduleBlock(userId, {
  date: "2026-01-07",
  blockId: "block1",
  blockName: "Anatomy - Heart",
  startTime: "09:00",
  endTime: "11:00",
  notes: ""
});

// 2. Adding a revision (4 days after completion)
await addRevisionToQueue(userId, {
  topic: "Cardiovascular System",
  subject: "Anatomy",
  originalDate: "2026-01-07",
  revisionDate: "2026-01-11",
  sourceBlockId: "2026-01-07_block1"
});

// 3. Recording MCQ practice
await addMCQStats(userId, {
  date: "2026-01-07",
  subject: "Anatomy",
  totalQuestions: 50,
  correctAnswers: 42,
  timeTaken: 45
});

// 4. Setting daily motivation
await setDailyMotivation("2026-01-07", "Believe you can and you're halfway there.");
*/
