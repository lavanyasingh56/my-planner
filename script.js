let tasks = [];

function getTime(hourId, minuteId, ampmId) {
    let hour = document.getElementById(hourId).value;
    let minute = document.getElementById(minuteId).value;
    let ampm = document.getElementById(ampmId).value;

    if (hour === "" || minute === "") {
        return "";
    }

    return hour + ":" + minute + " " + ampm;
}


function addTask() {

    let startTime = getTime(
        "startHour",
        "startMinute",
        "startAMPM"
    );

    let endTime = getTime(
        "endHour",
        "endMinute",
        "endAMPM"
    );

    let taskName = document.getElementById("taskInput").value;

    let subject = document.getElementById("subject").value;

    let priority = document.getElementById("priority").value;


    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }


    let task = {
        id: Date.now(),
        start: startTime,
        end: endTime,
        name: taskName,
        subject: subject,
        priority: priority,
        completed: false
    };


    tasks.push(task);

    displayTasks();


    // Clear task box
    document.getElementById("taskInput").value = "";

    // Clear times
    document.getElementById("startHour").value = "";
    document.getElementById("startMinute").value = "";
    document.getElementById("endHour").value = "";
    document.getElementById("endMinute").value = "";
}


function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";


    tasks.forEach(function(task) {

        let card = document.createElement("div");

        card.className = "task-card";


        if (task.completed) {
            card.classList.add("completed");
        }


        // CHECKBOX
        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;


        checkbox.onchange = function() {

            task.completed = checkbox.checked;

            displayTasks();

        };


        // TASK INFO
        let info = document.createElement("div");

        info.className = "task-info";


        let name = document.createElement("div");

        name.className = "task-name";

        name.textContent = task.name;


        let time = document.createElement("div");

        time.className = "task-time";

        if (task.start && task.end) {

            time.textContent =
                task.start + " → " + task.end;

        } else {

            time.textContent = "No time set";

        }


        let subject = document.createElement("div");

        subject.className = "task-subject";

        subject.textContent =
            task.subject + " • " + task.priority + " priority";


        info.appendChild(name);

        info.appendChild(time);

        info.appendChild(subject);


        // DELETE BUTTON
        let deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "🗑️";


        deleteButton.onclick = function() {

            tasks = tasks.filter(function(t) {

                return t.id !== task.id;

            });

            displayTasks();

        };


        card.appendChild(checkbox);

        card.appendChild(info);

        card.appendChild(deleteButton);


        taskList.appendChild(card);

    });


    updateProgress();
}


function updateProgress() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    document.getElementById("totalCount").textContent = total;

    document.getElementById("completedCount").textContent = completed;


    let percentage = 0;


    if (total > 0) {

        percentage = (completed / total) * 100;

    }


    document.getElementById("progress").style.width =
        percentage + "%";
}