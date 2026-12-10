
// =================================
// STUDY SPACE - TASK MANAGER
// =================================

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// Get saved tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];


// Save tasks in browser storage
function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}


// Update dashboard numbers
function updateStats() {

    const completed = tasks.filter(task => task.completed).length;

    const pending = tasks.length - completed;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}


// Display all tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        // Create task text
        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Mark task completed or pending
        checkbox.addEventListener("change", function () {

            tasks[index].completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });

        // Create delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function () {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        });

        // Add elements to task
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateStats();
}


// Add a new task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

}


// Add task when button is clicked
addTaskBtn.addEventListener("click", addTask);


// Add task when Enter is pressed
taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});



const themeBtn = document.getElementById("themeBtn");

// Load previously selected theme
if (localStorage.getItem("studyTheme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeBtn.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem(
        "studyTheme",
        isDark ? "dark" : "light"
    );

});


// Display saved tasks when website opens
displayTasks();

const studyDate= document.getElementById("studyDate");
const subjectInput= document.getElementById("subjectInput");
const activityInput= document.getElementById("activityInput");
const studyTime= document.getElementById("studyTime");
const addStudyBtn= document.getElementById("addStudyBtn");
const scheduleList= document.getElementById("scheduleList");

let schedules= JSON.parse(
    localStorage.getItem("studySchedules")
) || [];
function saveSchedules() {
    localStorage.setItem(
        "studySchedules",
        JSON.stringify(schedules)
    );
}
function displaySchedules() {
    scheduleList.innerHTML= "";
    schedules.forEach((schedule, index) => {
        const li= document.createElement("li");
        const details= document.createElement('div');
        const subject= document.createElement('strong');
        subject.textContent= schedule.subject;
        const activity= document.createElement('p');
         activity.textContent = schedule.activity;

        const dateTime = document.createElement("small");
        dateTime.textContent =
            schedule.date + " | " + schedule.time;

        details.appendChild(subject);
        details.appendChild(activity);
        details.appendChild(dateTime);
       
        const deleteBtn= document.createElement("button");
        deleteBtn.textContent= "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", function() {
            schedules.splice(index, 1);
            saveSchedules();
            displaySchedules();
        });
        li.appendChild(details);
        li.appendChild(deleteBtn);
        scheduleList.appendChild(li);
    });

}
function addSchedule() {
    const subject= subjectInput.value.trim();
    const activity= activityInput.value.trim();
    const date= studyDate.value;
    const time= studyTime.value;
    if (subject === "" || 
        activity === "" || 
        date === "" || 
        time === "") {
        alert("Please fill in all fields!");
        return;
    }   
    const newSchedule= {
        subject: subject,
        activity: activity,
        date: date,
        time: time
    };
    schedules.push(newSchedule);
    schedules.sort((a,b)=>{
        return (a.date + a.time).localeCompare(b.date + b.time);

    });
    saveSchedules();
    displaySchedules();
    subjectInput.value = "";
    activityInput.value = "";
    studyDate.value = "";
    studyTime.value = "";
}
addStudyBtn.addEventListener("click", addSchedule);
displaySchedules();

const timerDisplay = document.getElementById("timer-display");
const timerProgress = document.getElementById("timer-progress");
const timerMessage = document.getElementById("timer-message");
const startButton = document.getElementById("start-timer");
const pauseButton = document.getElementById("pause-timer");
const resetButton = document.getElementById("reset-timer");
const modeButtons = document.querySelectorAll(".mode-btn");
let completedSessions=
Number(localStorage.getItem("completedSessions")) || 0;
const completedSessionsDisplay= document.getElementById("completed-sessions");



const timerModes = {
    focus:{
        time: 25 * 60,
        message: "Time to focus on your studies!"
    },
    short:{
        time: 5 * 60,
        message: "Take a short break!"
    },
    long:{
        time: 15 * 60,
        message: "Take a long break!"
    }
};
let currentMode = "focus";
let timeLeft= timerModes.focus.time;
let timerInterval = null;


function updateTimerDisplay() {

    // Calculate minutes and seconds

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;


    // Display the remaining time

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");


    // Calculate circular progress percentage

    const totalTime = timerModes[currentMode].time;

    const progress = (timeLeft / totalTime) * 100;


    // Update the circular progress ring

    timerProgress.style.background =
        `conic-gradient(#927bab ${progress}%, #e6dcef ${progress}%)`;

}
function updateCompletedSessions() {

    // Update Study Timer counter
    completedSessionsDisplay.textContent = completedSessions;

    // Update Main Dashboard counter
    document.getElementById("dashboardSessions").textContent =
        completedSessions;

}
function saveCompletedSessions() {
    localStorage.setItem(
        "completedSessions",
        completedSessions
    );
    updateSessionCounter();
}

function startTimer() {
    if (timerInterval!== null) return;
    timerMessage.textContent= "Stay focused! youve got this!";
    timerInterval= setInterval(function(){
        if(timeLeft>0){
            timeLeft--;
            updateTimerDisplay();
        }else{
            clearInterval(timerInterval);
            timerInterval= null;
            timerMessage.textContent= "Time's up! Take a break!";
            if (currentMode === "focus") {
                completedSessions++;
                saveCompletedSessions();
            }
            
        }
    }, 1000);
}
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval= null;
    timerMessage.textContent= "Timer paused. Take your time!";
}
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval= null;
    timeLeft= timerModes[currentMode].time;
     timerMessage.textContent =
        timerModes[currentMode].message;

    updateTimerDisplay();

}
function changeMode(mode) {
    clearInterval(timerInterval);
    timerInterval= null;
    currentMode= mode;
    timeLeft= timerModes[mode].time;
    timerMessage.textContent= timerModes[mode].message;
    modeButtons.forEach(function(button){
        button.classList.toggle(
"active", button.dataset.mode === mode
        );
    });
    updateTimerDisplay();
}
startButton.addEventListener("click", startTimer);

pauseButton.addEventListener("click", pauseTimer);

resetButton.addEventListener("click", resetTimer);


modeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        changeMode(button.dataset.mode);

    });

});


// STEP 10: Show the initial timer

updateTimerDisplay(); 
updteSessionCounter();
// DISPLAY SAVED SESSION COUNT

updateCompletedSessions();


// SUBJECT TRACKER

const subjectNameInput = document.getElementById("subjectName");
const addSubjectButton = document.getElementById("addSubjectBtn");
const subjectList = document.getElementById("subjectList");

// Get previously saved subjects
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

// Display all subjects

function displaySubjects() {

    subjectList.innerHTML = "";

    subjects.forEach(function(subject, index) {

        const subjectCard = document.createElement("div");
        subjectCard.classList.add("subject-card");

        // Subject name
        const heading = document.createElement("h3");
        heading.textContent = subject.name;

        // Progress percentage
        const progressText = document.createElement("p");
        progressText.textContent = "Progress: " + subject.progress + "%";

        // Progress bar background
        const progressBar = document.createElement("div");
        progressBar.classList.add("progress-bar");

        // Actual progress
        const progressFill = document.createElement("div");
        progressFill.classList.add("progress-fill");

        progressFill.style.width = subject.progress + "%";

        // Put progress inside background
        progressBar.appendChild(progressFill);

        // Progress slider
        const progressSlider = document.createElement("input");
        progressSlider.type = "range";
        progressSlider.min = 0;
        progressSlider.max = 100;
        progressSlider.value = subject.progress;

        // Update progress when slider moves
        progressSlider.addEventListener("input", function() {

            subject.progress = Number(progressSlider.value);

            progressText.textContent =
                "Progress: " + subject.progress + "%";

            progressFill.style.width =
                subject.progress + "%";

            // Save updated progress
            localStorage.setItem("subjects", JSON.stringify(subjects));

        });

        // Add elements to card
        subjectCard.appendChild(heading);
        subjectCard.appendChild(progressText);
        subjectCard.appendChild(progressBar);
        subjectCard.appendChild(progressSlider);

        subjectList.appendChild(subjectCard);

    });

}


// Add a new subject
function addSubject() {

    const subjectName = subjectNameInput.value.trim();

    if (subjectName === "") {
        alert("Please enter a subject name!");
        return;
    }

    // Add subject to the array
   subjects.push({
    name: subjectName,
    progress: 0
});

    // Save subjects in LocalStorage
    localStorage.setItem("subjects", JSON.stringify(subjects));

    // Display updated subjects
    displaySubjects();

    // Clear input
    subjectNameInput.value = "";

}

// Add button event
addSubjectButton.addEventListener("click", addSubject);

// Display saved subjects when page opens
displaySubjects();
function updateOverallProgress() {

    if (subjects.length === 0) {
        document.getElementById("overallProgress").textContent = "0%";
        return;
    }

    const total = subjects.reduce(function(sum, subject) {
        return sum + (subject.progress || 0);
    }, 0);

    const average = Math.round(total / subjects.length);

    document.getElementById("overallProgress").textContent = average + "%";
    updateOverallProgress();
}

/* DARK MODE */

const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }

});

// Restore saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️";
}
