let tasks = [];

function addTask(){

    let taskText =
    document.getElementById("taskInput").value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let task = {
        name: taskText
    };

    tasks.push(task);

    displayTasks();

    document.getElementById("taskInput").value="";
    function addTask(){

    let taskText =
    document.getElementById("taskInput").value;

    let taskDate =
    document.getElementById("taskDate").value;

    let taskTime =
    document.getElementById("taskTime").value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let task = {
        name: taskText,
        date: taskDate,
        time: taskTime,
        completed: false
    };

    tasks.push(task);

    displayTasks();

    document.getElementById("taskInput").value="";
    document.getElementById("taskDate").value="";
    document.getElementById("taskTime").value="";
}

}

function displayTasks(){

    let taskList =
    document.getElementById("taskList");

    taskList.innerHTML="";

    tasks.forEach(function(task,index){

        let li =
        document.createElement("li");

        li.innerHTML=`
            ${task.name}
              <button class="completeBtn"
    onclick="completeTask(${index})">
    Complete
    </button>
            <button class="deleteBtn"
            onclick="deleteTask(${index})">
            Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}
function completeTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    displayTasks();
}
<button class="completeBtn"
onclick="completeTask(${index})">

${task.completed ? '✅ Completed' : 'Complete'}

</button>
function deleteTask(index){

    tasks.splice(index,1);

    displayTasks();
}