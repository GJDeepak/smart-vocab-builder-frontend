# Smart Spaced-Repetition Vocab Builder - Frontend

A modern React-based frontend for the Smart Spaced-Repetition Vocabulary Builder application.

The application helps users build vocabulary by adding words, reviewing them through a spaced repetition system, and tracking learning progress.

---

# Tech Stack

* React 19
* Vite
* React Router DOM
* React Query (TanStack Query)
* Tailwind CSS
* Lucide React Icons
* React Hot Toast

---

# Features

## Authentication

* User Registration
* User Login
* JWT-based Authentication
* Protected Routes
* Persistent Login State

---

## Dashboard

Users can:

* View all saved vocabulary words
* See total vocabulary count
* See words due for review
* Track learning progress
* Add new vocabulary words

---

## Smart Word Ingestion

When a user enters a word:

1. Frontend sends request to backend
2. Backend fetches definition from Dictionary API
3. Word is saved in MongoDB
4. UI automatically refreshes
5. New word appears in dashboard

---

## Review Mode

The Review page allows users to:

* Review words due today
* Reveal definitions
* View example sentences
* Mark words as:

  * Got It Right
  * Needs Work

Words are automatically rescheduled based on performance.

---

## Developer Test Mode

To simplify testing:

### Normal Mode

| Action       | Next Review |
| ------------ | ----------- |
| Got It Right | 3 Days      |
| Needs Work   | 1 Day       |

### Developer Mode

| Action       | Next Review |
| ------------ | ----------- |
| Got It Right | 3 Minutes   |
| Needs Work   | 1 Minute    |

This enables reviewers to test the complete review cycle within a few minutes.

---

# Project Structure

src/

├── api/

├── components/

├── context/

├── hooks/

├── pages/

├── routes/

├── utils/

├── App.jsx

└── main.jsx

---

# Installation

## Clone Repository

```bash
git clone https://github.com/GJDeepak/smart-vocab-builder-frontend.git
cd frontend
```

---

## Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory.

```env
VITE_API_URL=http://localhost:5000/api
```

---

# Running the Application

## Development Mode

```bash
npm run dev
```

Application runs on:

```bash
http://localhost:5173
```

---

## Production Build

```bash
npm run build
```

---

## Preview Production Build

```bash
npm run preview
```

---

# Application Workflow

## Step 1: Register

Create a new account using:

* Name
* Email
* Password

After successful registration, a JWT token is generated.

---

## Step 2: Login

Login using:

* Email
* Password

Authenticated users are redirected to the Dashboard.

---

## Step 3: Add Vocabulary Words

Enter a word into the input field.

Example:

```text
beautiful
```

The backend:

* Retrieves definition
* Retrieves example sentence
* Stores the word in MongoDB

Dashboard updates automatically.

---

## Step 4: Review Words

Navigate to:

```text
Review Page
```

The system displays words due for review.

For each word:

1. View the word
2. Click Reveal
3. Read definition
4. Select:

* Got It Right
* Needs Work

---

## Step 5: Spaced Repetition Scheduling

Review actions update the next review date automatically.

This creates an adaptive learning cycle.

---

# State Management

React Query is used for:

* API requests
* Caching
* Background refetching
* Mutation handling
* Optimistic UI updates

Benefits:

* Cleaner code
* Better performance
* Reduced unnecessary requests

---

# UI & UX Considerations

Implemented:

* Responsive layout
* Loading states
* Empty states
* Error handling
* Toast notifications
* Modern dashboard design
* Mobile-friendly navigation

---

# Future Enhancements

Potential improvements:

* Dark Mode
* Word Categories
* Pronunciation Audio
* Learning Statistics
* User Profile Management
* Difficulty Levels
* AI-powered Example Generation

---

# Author

Jothi Deepak G

GitHub: 
https://github.com/GJDeepak

LinkedIn:
https://www.linkedin.com/in/jothideepak/