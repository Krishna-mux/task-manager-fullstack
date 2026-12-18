# Task Manager – Full Stack Web Application

A dynamic full-stack Task Manager application built using **Python, Django, JavaScript, HTML, CSS, and SQLite**. The application allows users to create accounts, log in securely, and manage their personal tasks through a responsive web interface.

## 1. Project Overview

The Task Manager is designed to provide a simple and user-friendly way to manage daily activities.

Each registered user can:
- Create a new account.
- Log in and log out.
- Add new tasks.
- View their existing tasks.
- Mark tasks as completed.
- Delete tasks.
- Access only their own tasks after authentication.

The application uses Django on the backend to handle authentication, database operations, and API requests. The frontend communicates with the backend using JavaScript Fetch API.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Django | Backend framework |
| JavaScript (ES6+) | Frontend functionality and API communication |
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive UI |
| SQLite | Database |
| Django ORM | Database operations |
| Fetch API | Frontend-backend communication |
| Git & GitHub | Version control and source code hosting |
| VS Code | Development environment |

## 3. Project Architecture

The application follows a frontend-backend architecture.

**Frontend**
- HTML structures the application.
- CSS handles the user interface.
- JavaScript handles user interactions.
- Fetch API sends HTTP requests to Django.

**Backend**
- Django receives API requests.
- Views process business logic.
- Django ORM communicates with SQLite.
- Django authentication manages user sessions.

**Database**
- Stores registered users.
- Stores tasks associated with individual users.

## 4. Project Folder Structure

```text
Task-Manager/
│
├── backend/
│   │
│   ├── backend/
│   │   ├── settings.py
│   │   └── urls.py
│   │
│   ├── tasks/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── views.py
│   │   └── urls.py
│   │
│   ├── db.sqlite3
│   └── manage.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── venv/
└── .gitignore
```

## 5. Application Features

### User Registration
- New users can register using a username, email, and password.
- Django's built-in User model stores user information.
- Passwords are stored using Django's password-hashing mechanism.
- Duplicate usernames are checked before registration.

### User Login
- Users authenticate using their username and password.
- Django's `authenticate()` function validates credentials.
- Django's `login()` function creates an authenticated session.

### User Logout
- Users can securely log out.
- Django's `logout()` function clears the authenticated session.

### Task Management
- Create tasks dynamically.
- Retrieve tasks from the database.
- Update task completion status.
- Delete individual tasks.

### User-Specific Task Management
- Every task is associated with a registered user.
- Users can retrieve and manage only their own tasks.
- Django ORM filters tasks using the authenticated user.

### Security
- Authentication checks protect task endpoints.
- CSRF protection is used for unsafe HTTP requests.
- Session cookies maintain login status.
- User-specific database queries prevent access to other users' tasks through the task API.

## 6. Database Design

The project uses **SQLite** as its database.

Two important database tables are used:

### User Table

Django's built-in User model manages registered users.

Important fields include:
- `id`
- `username`
- `email`
- `password`

### Task Table

The Task model stores individual tasks.

| Field | Data type | Description |
|---|---|---|
| id | AutoField | Primary key |
| title | CharField | Task description |
| completed | BooleanField | Completion status |
| user_id | ForeignKey | Associated user |

### Model Relationship

One user can have multiple tasks.

**Relationship: One-to-Many**

```text
User
  |
  | 1
  |
  |------ Task 1
  |
  |------ Task 2
  |
  |------ Task 3
```

The `user` field uses a ForeignKey relationship with Django's configured User model.

`on_delete=models.CASCADE` ensures that associated tasks are deleted when their user is deleted.

## 7. API Endpoints

The frontend communicates with Django through the following REST-style API endpoints.

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/csrf/` | Obtain CSRF cookie |
| POST | `/api/signup/` | Register a new user |
| POST | `/api/login/` | Authenticate user |
| POST | `/api/logout/` | Log out user |

### Task APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks/` | Retrieve logged-in user's tasks |
| POST | `/api/tasks/` | Create a new task |
| PATCH | `/api/tasks/<id>/` | Update task completion status |
| DELETE | `/api/tasks/<id>/` | Delete a task |

### HTTP Methods

- **GET:** Retrieve data.
- **POST:** Create new data.
- **PATCH:** Update selected fields.
- **DELETE:** Remove data.

## 8. How Frontend and Backend Communicate

The application uses JavaScript Fetch API to communicate with Django.

Example request:

```javascript
fetch('http://127.0.0.1:8000/api/tasks/', {
    method: 'POST',
    credentials: 'include',
    headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCookie('csrftoken')
    },
    body: JSON.stringify({
        title: 'Learn Django'
    })
});
```

### Request Flow

1. User interacts with the frontend.
2. JavaScript collects the required information.
3. Fetch API sends an HTTP request.
4. Django receives the request.
5. The view processes the request.
6. Django ORM performs the database operation.
7. Django returns a JSON response.
8. JavaScript updates the frontend dynamically.

## 9. Installation and Setup

### Prerequisites

- Python installed.
- Visual Studio Code.
- Git installed.
- A modern web browser.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Krishna-mux/task-manager-fullstack.git
```

### Step 2: Navigate to the Project

```bash
cd task-manager-fullstack
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 4: Activate the Virtual Environment

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 5: Install Backend Dependencies

Install Django and the CORS package used by the project:

```bash
pip install django django-cors-headers
```

### Step 6: Navigate to the Backend

```bash
cd backend
```

### Step 7: Apply Database Migrations

```bash
python manage.py migrate
```

### Step 8: Start Django Development Server

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

### Step 9: Run the Frontend

Open the `frontend` folder in VS Code and launch `index.html` using Live Server.

Frontend URL:

`http://127.0.0.1:5500/`

Ensure the frontend origin is allowed in Django's CORS configuration.

## 10. GitHub Repository

**Repository:** Task Manager – Full Stack Application

GitHub URL:

https://github.com/Krishna-mux/task-manager-fullstack

Current main branch includes:
- Task CRUD functionality.
- User authentication.
- User-specific task management.
- Frontend and backend integration.
- UI styling and layout improvements.

## 11. Learning Outcomes

Through this project, the following concepts were implemented and practised:

- Building backend applications using Django.
- Designing database models and ForeignKey relationships.
- Understanding Django ORM operations.
- Implementing user registration and authentication.
- Managing sessions and CSRF protection.
- Developing REST-style API endpoints.
- Integrating JavaScript with a Python backend.
- Handling JSON requests and responses.
- Performing CRUD operations.
- Using Git and GitHub for version control.

## 12. Future Enhancements

Potential improvements for future versions:

- Password reset functionality.
- Task editing functionality.
- Task due dates and priorities.
- Search and filter tasks.
- Improved form validation and error messages.
- Automated testing.
- Deployment to a cloud hosting platform.

---

**Project:** Task Manager

**Category:** Full Stack Web Development

**Backend:** Python + Django

**Frontend:** HTML + CSS + JavaScript

**Database:** SQLite

**Version Control:** Git + GitHub