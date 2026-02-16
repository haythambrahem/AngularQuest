# 🎮 AngularQuest - Learn Angular Like Duolingo

An interactive, gamified platform to learn Angular framework progressively.

## 🛠️ Tech Stack

**Frontend:**
- Angular 18+ (Standalone Components)
- TypeScript
- SCSS
- Angular Material
- Monaco Editor (Code Editor)
- Chart.js (Progress Charts)

**Backend:**
- Spring Boot 3.2+
- Java 17
- Spring Security (JWT)
- Spring Data JPA
- PostgreSQL

**DevOps:**
- Docker & Docker Compose
- GitHub Copilot

## 📋 Prerequisites

- Node.js 18+
- Java 17+
- Docker & Docker Compose
- Maven 3.8+
- Git

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/haythambrahem/AngularQuest.git
cd angularquest
```

### 2. Start the database with Docker
```bash
docker-compose up -d
```

### 3. Run the Backend
```bash
cd backend
./mvnw spring-boot:run
```

### 4. Run the Frontend
```bash
cd frontend/frontend
npm install
npm start
```

The application will be available at `http://localhost:4200`

---

## 🎉 Admin Panel - Complete Guide

The Admin Panel provides a comprehensive interface for creating and managing lessons and exercises. This guide covers all features and workflows.

### ✅ Features Overview

| Feature | Description |
|---------|-------------|
| **Admin Dashboard** | Central hub showing statistics and lesson management |
| **Lesson Editor** | Complete form for creating/editing lessons with details and exercises tabs |
| **Exercise Editor** | Monaco-based code editor for creating interactive exercises |
| **CRUD Operations** | Full Create, Read, Update, Delete functionality |
| **Drag & Drop** | Reorder exercises within lessons using up/down controls |
| **Publish/Unpublish** | Toggle lesson visibility for learners |
| **Duplicate Lessons** | Clone existing lessons with all exercises |

---

### 📝 Step-by-Step Guide

#### Step 1: Access the Admin Dashboard

Navigate to `/admin` to access the Admin Dashboard. You must be logged in with an **ADMIN** role.

**Dashboard Features:**
- **Statistics Cards**: View total lessons, published lessons, and total exercises
- **Lessons Table**: See all lessons with their order, category, difficulty, and status
- **Quick Actions**: Edit, toggle publish, duplicate, or delete any lesson

#### Step 2: Create a New Lesson

1. Click the **"+ New Lesson"** button in the Admin Dashboard
2. You'll be redirected to the Lesson Editor (`/admin/lesson/new`)

#### Step 3: Fill in Lesson Details

The Lesson Editor has a comprehensive form with the following sections:

**Basic Information (Required):**
| Field | Description | Validation |
|-------|-------------|------------|
| Title | Lesson title | Min 3 characters |
| Description | Brief lesson description | Min 10 characters |
| Category | Select from: BASICS, COMPONENTS, TEMPLATES, DIRECTIVES, SERVICES, ROUTING, FORMS, HTTP, RXJS, TESTING, ADVANCED | Required |
| Difficulty | BEGINNER, INTERMEDIATE, ADVANCED | Required |
| XP Reward | Points earned upon completion | Min 10 |
| Estimated Minutes | Approximate completion time | Min 1 |

**Content (Optional):**
| Field | Description |
|-------|-------------|
| Theory | Markdown-supported theory content |

**Media (Optional):**
| Field | Description |
|-------|-------------|
| Video URL | Link to a video tutorial |
| Thumbnail URL | Preview image for the lesson |

**Publishing:**
| Field | Description |
|-------|-------------|
| Published | Toggle to make the lesson visible to users |

#### Step 4: Save the Lesson

Click **"Save Lesson"** to create/update the lesson. You'll see a success message when saved.

#### Step 5: Add Exercises (Edit Mode Only)

After saving a lesson, you can add exercises:

1. Click on the **"📚 Exercises"** tab
2. Click **"+ Add Exercise"** or **"+ Create First Exercise"**

#### Step 6: Create Exercises with Code Editor

The Exercise Editor provides a powerful interface for creating interactive coding exercises.

**Exercise Types:**
| Type | Description | Code Editor |
|------|-------------|-------------|
| `MULTIPLE_CHOICE` | Select from options | No |
| `CODE_COMPLETION` | Complete partial code | Yes (Monaco) |
| `CODE_FROM_SCRATCH` | Write code from scratch | Yes (Monaco) |
| `BUG_FIX` | Find and fix bugs | Yes (Monaco) |
| `DRAG_AND_DROP` | Arrange elements | No |
| `TRUE_FALSE` | True/False questions | No |

**Exercise Fields:**
| Field | Description | Required |
|-------|-------------|----------|
| Title | Exercise title | ✅ |
| Description | Brief description | ✅ |
| Type | Exercise type (see above) | ✅ |
| Points | Points awarded | ✅ |
| Question | The question/task text | ✅ |
| Hint | Optional hint for users | ❌ |
| Starter Code | Initial code (code exercises) | ❌ |
| Solution | Correct answer/code | ✅ |
| Test Cases | JSON array of validation tests | ❌ |

**Monaco Code Editor:**
- For code-based exercises, the Monaco editor provides:
  - Syntax highlighting for TypeScript/JavaScript
  - Auto-completion
  - Code formatting
  - Dark theme

#### Step 7: Publish the Lesson

To make a lesson visible to learners:

**Option A - From Lesson Editor:**
1. Check the **"Publish Lesson"** checkbox
2. Click **"Save Lesson"**

**Option B - From Admin Dashboard:**
1. Find the lesson in the table
2. Click the **📤/📥** toggle button

---

### 🔄 Managing Lessons

#### Edit a Lesson
1. In the Admin Dashboard, click the **✏️** button on any lesson
2. Modify the details in the Lesson Editor
3. Click **"Save Lesson"**

#### Delete a Lesson
1. In the Admin Dashboard, click the **🗑️** button
2. Confirm the deletion in the dialog
> ⚠️ **Warning**: Deleting a lesson is **permanent** and also deletes all its exercises! This action cannot be undone.

#### Duplicate a Lesson
1. Click the **📋** button to duplicate a lesson
2. A copy will be created with "(Copy)" appended to the title
3. The duplicate is automatically set as unpublished

#### Reorder Exercises
In the Exercises tab of the Lesson Editor:
1. Use the **▲** (up) and **▼** (down) buttons to reorder
2. Changes are saved automatically to the server

---

### 🔐 Access Control

The Admin Panel requires **ADMIN** role access:
- All `/api/admin/*` endpoints are protected with `@PreAuthorize("hasRole('ADMIN')")`
- Unauthorized users cannot access admin features
- JWT token must contain ADMIN role

---

### 📊 API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/lessons` | Get all lessons |
| POST | `/api/admin/lessons` | Create a new lesson |
| PUT | `/api/admin/lessons/{id}` | Update a lesson |
| DELETE | `/api/admin/lessons/{id}` | Delete a lesson |
| POST | `/api/admin/lessons/{id}/toggle-publish` | Toggle publish status |
| POST | `/api/admin/lessons/{id}/duplicate` | Duplicate a lesson |
| POST | `/api/admin/lessons/reorder` | Reorder lessons |
| POST | `/api/admin/lessons/{lessonId}/exercises` | Create exercise |
| PUT | `/api/admin/exercises/{id}` | Update exercise |
| POST | `/api/admin/lessons/{lessonId}/exercises/reorder` | Reorder exercises |
| GET | `/api/admin/stats` | Get admin statistics |

---

### 💡 Tips for Creating Great Lessons

1. **Start Simple**: Begin with basic concepts before advancing
2. **Use Theory Section**: Write clear explanations with Markdown formatting
3. **Mix Exercise Types**: Combine multiple choice with coding exercises
4. **Provide Hints**: Help learners without giving away the answer
5. **Set Appropriate XP**: Higher difficulty = higher XP reward
6. **Test Before Publishing**: Verify exercises work correctly before making them public
7. **Use Starter Code**: For coding exercises, provide a starting point

---

## 📄 License

This project is licensed under the MIT License.
