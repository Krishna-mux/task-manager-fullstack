console.log("SCRIPT STARTED", Date.now());
// ==========================================
// 1. DOM ELEMENTS
// ==========================================

const signupSection = document.getElementById('signupSection');
const loginSection = document.getElementById('loginSection');
const taskSection = document.getElementById('taskSection');

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

const signupUsername = document.getElementById('signupUsername');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const signupBtn = document.getElementById('signupBtn');

const loginUsername = document.getElementById('loginUsername');
const loginPassword = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');

const logoutBtn = document.getElementById('logoutBtn');


// ==========================================
// 2. INITIAL PAGE DISPLAY
// ==========================================

// Initially display Signup and Login sections
signupSection.style.display = 'block';
loginSection.style.display = 'block';

// Hide Task Manager until user logs in
taskSection.style.display = 'none';


// ==========================================
// 3. DISPLAY MANAGEMENT FUNCTIONS
// ==========================================

// Display Task Manager after successful login
function showTaskSection() {

    signupSection.style.display = 'none';
    loginSection.style.display = 'none';
    taskSection.style.display = 'block';

    // Fetch and display user's tasks
    loadTasks();
}


// Display Signup and Login after logout
function showAuthSection() {

    signupSection.style.display = 'block';
    loginSection.style.display = 'block';
    taskSection.style.display = 'none';
}


// ==========================================
// 4. CSRF TOKEN AND COOKIE FUNCTIONS
// ==========================================

// Read a specific cookie value from browser cookies
function getCookie(name) {

    let cookieValue = null;

    if (document.cookie && document.cookie !== "") {

        const cookies = document.cookie.split(';');

        for (let cookie of cookies) {

            cookie = cookie.trim();

            if (cookie.startsWith(name + '=')) {

                cookieValue = decodeURIComponent(
                    cookie.substring(name.length + 1)
                );

                break;
            }
        }
    }

    return cookieValue;
}


// Request CSRF token from Django backend
function getCsrfToken() {

    return fetch('http://127.0.0.1:8000/api/csrf/', {
        method: 'GET',
        credentials: 'include'
    });
}


// ==========================================
// 5. USER SIGNUP FUNCTIONALITY
// ==========================================

signupBtn.addEventListener('click', () => {

    // Get signup form values
    const username = signupUsername.value;
    const email = signupEmail.value;
    const password = signupPassword.value;

    // First obtain CSRF cookie
    getCsrfToken()

        .then(() => {

            // Send signup details to Django
            return fetch('http://127.0.0.1:8000/api/signup/', {

                method: 'POST',
                credentials: 'include',

                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken')
                },

                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            });
        })

        .then(response => response.json())

        .then(data => {

            console.log('Signup response:', data);

        })

        .catch(error => {
            console.error('Signup error:', error);
        });
});


// ==========================================
// 6. USER LOGIN FUNCTIONALITY
// ==========================================

loginBtn.addEventListener('click', () => {

    // Get login form values
    const username = loginUsername.value;
    const password = loginPassword.value;

    // Obtain CSRF token before login request
    getCsrfToken()

        .then(() => {

            // Send login credentials to Django
            return fetch('http://127.0.0.1:8000/api/login/', {

                method: 'POST',
                credentials: 'include',

                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken')
                },

                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });
        })

        .then(response => response.json())

        .then(data => {

            // Check login response
            if (data.message === 'Login successful') {

                // Open Task Manager after successful login
                showTaskSection();

            } else {

                console.log('Login failed:', data.error);

            }
        })

        .catch(error => {
            console.error('Login error:', error);
        });
});


// ==========================================
// 7. SESSION CHECKING
// ==========================================

// Check whether the user is already logged in
// This function runs whenever the page loads

function checkSession() {

    fetch('http://127.0.0.1:8000/api/tasks/', {
        credentials: 'include'
    })

    .then(response => {

        // If user is not authenticated, remain on login page
        if (response.status === 401) return;

        // Otherwise display Task Manager
        showTaskSection();

    })

    .catch(error => {
        console.error('Session check failed:', error);
    });
}


// Execute session check when script loads
checkSession();


// ==========================================
// 8. USER LOGOUT FUNCTIONALITY
// ==========================================

logoutBtn.addEventListener('click', () => {

    // Send logout request to Django
    fetch('http://127.0.0.1:8000/api/logout/', {

        method: 'POST',
        credentials: 'include',

        headers: {
            'X-CSRFToken': getCookie('csrftoken')
        }
    })

    .then(response => response.json())

    .then(data => {

        console.log('Logout response:', data);

        // Clear existing tasks from frontend
        taskList.innerHTML = '';

        // Return to Signup and Login sections
        showAuthSection();

    })

    .catch(error => {
        console.error('Logout error:', error);
    });
});


// ==========================================
// 9. GET TASKS - FETCH AND DISPLAY
// ==========================================

function loadTasks() {

    // Request tasks belonging to logged-in user
    fetch('http://127.0.0.1:8000/api/tasks/', {

        method: 'GET',
        credentials: 'include'

    })

    .then(response => response.json())

    .then(data => {

        // Clear previously displayed tasks
        taskList.innerHTML = '';

        // Loop through every task received from backend
        data.forEach(task => {

            const li = document.createElement('li');
            const span = document.createElement('span');

            // Display task completion status
            if (task.completed) {

                span.textContent = '✅ ' + task.title;

            } else {

                span.textContent = '⬜ ' + task.title;

            }

            li.appendChild(span);


            // ----------------------------------
            // 9A. COMPLETE TASK - PATCH REQUEST
            // ----------------------------------

            const completeBtn = document.createElement('button');
            completeBtn.type = 'button';
            completeBtn.textContent = 'Complete';

            completeBtn.addEventListener('click', () => {

                fetch(`http://127.0.0.1:8000/api/tasks/${task.id}/`, {

                    method: 'PATCH',
                    credentials: 'include',

                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },

                    body: JSON.stringify({
                        completed: true
                    })

                })

                .then(response => response.json())

                .then(data => {

                    console.log('Updated task:', data);

                    // Refresh task list after updating
                    loadTasks();

                });
            });


            // ----------------------------------
            // 9B. DELETE TASK - DELETE REQUEST
            // ----------------------------------

            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.textContent = 'Delete';

            deleteBtn.addEventListener('click', () => {

                fetch(`http://127.0.0.1:8000/api/tasks/${task.id}/`, {

                    method: 'DELETE',
                    credentials: 'include',

                    headers: {
                        'X-CSRFToken': getCookie('csrftoken')
                    }

                })

                .then(response => response.json())

                .then(data => {

                    console.log('Deleted task:', data);

                    // Refresh task list after deletion
                    loadTasks();

                });
            });


            // Add buttons to task element
            li.appendChild(completeBtn);
            li.appendChild(deleteBtn);

            // Add task element to frontend list
            taskList.appendChild(li);

        });

    })

    .catch(error => {
        console.error('Task loading error:', error);
    });
}


// ==========================================
// 10. CREATE TASK - POST REQUEST
// ==========================================

addTaskBtn.addEventListener('click', () => {

    // Get task title from input field
    const title = taskInput.value;
    if (title.trim() === '') {
    alert('Please enter a task!');
    return;
}

    // Send new task to Django backend
    fetch('http://127.0.0.1:8000/api/tasks/', {

        method: 'POST',
        credentials: 'include',

        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
        },

        body: JSON.stringify({
            title: title
        })

    })

    .then(response => response.json())

    .then(data => {

        console.log('Created task:', data);

        // Clear input field
        taskInput.value = '';

        // Fetch updated task list
        loadTasks();

    })

    .catch(error => {
        console.error('Task creation error:', error);
    });
});
