const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');


// GET: Fetch tasks from backend and display them
function loadTasks() {

    fetch('http://127.0.0.1:5000/api/tasks/')
        .then(response => response.json())
        .then(data => {

            console.log("Tasks from API:", data);

            taskList.innerHTML = '';

            data.forEach(task => {

                
                const li = document.createElement('li');

                const span = document.createElement('span');

                if (task.completed) {
                    span.textContent = '✅ ' + task.title;
                } else {
                    span.textContent = '⬜ ' + task.title;
                }

                li.appendChild(span);


                //complete button 
                const completeBtn = document.createElement('button');
                completeBtn.textContent = 'complete';


                

                completeBtn.addEventListener('click',()=>{
                    fetch(`http://127.0.0.1:5000/api/tasks/${task.id}/`,{

                        method:'PATCH',

                        headers:{
                            'content-type':'application/json'
                        },
                        body:JSON.stringify({
                            completed:true
                        })

                    })
                    .then(response => response.json())
                    .then(data =>{
                        console.log("updated tast:",data);

                        loadTasks();
                        
                    })
                })

                //delete btn
                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Delete';


                deleteBtn.addEventListener('click', () => {

                    fetch(`http://127.0.0.1:5000/api/tasks/${task.id}/`, {
                        method: 'DELETE'
                    })
                    .then(response => response.json())
                    .then(data => {

                        console.log("Deleted task:", data);

                        loadTasks();
                    });
                });

                li.appendChild(completeBtn);
                li.appendChild(deleteBtn);

                taskList.appendChild(li);
            });

        });
}


// POST: Create a new task
addTaskBtn.addEventListener('click', () => {

    const title = taskInput.value;

    fetch('http://127.0.0.1:5000/api/tasks/', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            title: title
        })
    })
    .then(response => response.json())
    .then(data => {

        console.log("Created task:", data);

        taskInput.value = '';

        // Reload tasks from database
        loadTasks();
    });
});


// Load tasks when the page opens
loadTasks();