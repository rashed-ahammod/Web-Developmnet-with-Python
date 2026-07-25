let tasks = [];

function addTask(){

    let title = document.getElementById("title").value;
    let subject = document.getElementById("subject").value;
    let priority = document.getElementById("priority").value;

    if(title=="" || subject==""){
        alert("Fill all fields");
        return;
    }

    let task = {
        title:title,
        subject:subject,
        priority:priority,
        completed:false
    };

    tasks.push(task);

    document.getElementById("title").value="";
    document.getElementById("subject").value="";

    showTasks("all");
}

function showTasks(type){

    let output="";

    let completed=0;
    let pending=0;

    for(let i=0;i<tasks.length;i++){

        if(tasks[i].completed)
            completed++;
        else
            pending++;

        if(type=="completed" && !tasks[i].completed)
            continue;

        if(type=="pending" && tasks[i].completed)
            continue;

        output += "<div class='task";

        if(tasks[i].completed){
            output += " completed";
        }

        output += "'>";

        output += "<h3>"+tasks[i].title+"</h3>";

        output += "<p>Subject : "+tasks[i].subject+"</p>";

        output += "<p>Priority : "+tasks[i].priority+"</p>";

        if(tasks[i].completed)
            output += "<p>Status : Completed</p>";
        else
            output += "<p>Status : Pending</p>";

        output += "<button onclick='completeTask("+i+")'>Complete</button>";

        output += "<button onclick='deleteTask("+i+")'>Delete</button>";

        output += "</div>";
    }

    document.getElementById("taskList").innerHTML=output;

    document.getElementById("counter").innerHTML=
    "Total : "+tasks.length+
    " | Completed : "+completed+
    " | Pending : "+pending;
}

function completeTask(index){

    tasks[index].completed=true;

    showTasks("all");
}

function deleteTask(index){

    tasks.splice(index,1);

    showTasks("all");
}

function showTime(){

    let now = new Date();

    document.getElementById("time").innerHTML=
    "Today : "+
    now.toLocaleDateString()+
    "<br>"+
    now.toLocaleTimeString();
}

setInterval(showTime,1000);

showTime();

function darkMode(){

    document.body.classList.toggle("dark");

}