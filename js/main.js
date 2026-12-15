
/*

New user:
workouts = [] 
goal = 0
filter = all
key = "mtm6302-workout-log"
workouts have an id, name, type, minutes, and date 

HTML elements:
workoutform, name, type, minutes, date, formmessage
goalform, goalinput, progresstext, progressmessage, fill
filter, workoutlist, clearall, clearmessage

Save:
- Turn object into json string
- Save in localStorage

Load:
- Get saved data from localStorage
- Stop if no data is saved
- Update workouts and goal with saved data

Opening app:
- Load any saved data
- If goal saved data was there, set the goal to saved numbers
- Show saved workouts 

showProgress:
- Go through workouts and add up minutes from monday-sunday
- Show completed minutes and goal
- Update goal bar 
- If minutes hits the goal, show completion message

addWorkout:
- If any field is missing, show error message
- If minutes is less than 1 or more than 300 show an error
- Save data, update workout list and progress
- Show "workout added" message 

deleteWorkout:
- Delete button is clicked
- Get workout id 
- Save data and update workout list and progress
- Show "Workout deleted"

saveGoal:
- Get goal number
- Update goal, save data and show progress

clearAll:
- Empty workouts list and set goal to 0
- Remove saved data from localStorage
- Show "successfully cleared" message

Don't need an API

*/

const goalForm = document.getElementById("goalform")
const goalInput = document.getElementById("goalinput")
const progressText = document.getElementById("progresstext")
const progressMessage = document.getElementById("progressmessage")
const fill = document.getElementById("fill")
const workoutForm = document.getElementById("workoutform")
const nameInput = document.getElementById("name")
const typeInput = document.getElementById("type")
const minutesInput = document.getElementById("minutes")
const dateInput = document.getElementById("date")
const formMessage = document.getElementById("formmessage")
const filterInput = document.getElementById("filter")
const workoutList = document.getElementById("workoutlist")
const clearButton = document.getElementById("clearall")
const clearMessage = document.getElementById("clearmessage")

const storageKey = "mtm6302-workout-log"
let workouts = []
let goal = 0
let filter = "all"

function loadData() {
    const saved = localStorage.getItem(storageKey)

    if (saved) {
        const data = JSON.parse(saved)
        workouts = data.workouts
        goal = data.goal
    }
}

function saveData() {
    const data = {
        workouts: workouts,
        goal: goal
    }
    localStorage.setItem(storageKey, JSON.stringify(data))
}

function getWeekStart() {
    const today = new Date()
    const day = today.getDay()
    let daysSinceMonday = day - 1
    if (day === 0) {
        daysSinceMonday = 6
    }
    const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - daysSinceMonday)
    return monday
}

function makeDate(dateValue) {
    const parts = dateValue.split("-")
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
}

function getWeekMinutes() {
    const monday = getWeekStart()
    const nextMonday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 7)
    let total = 0

    for (const workout of workouts) {
        const workoutDate = makeDate(workout.date)
        if (workoutDate >= monday && workoutDate < nextMonday) {
            total += workout.minutes
        }
    }
    return total
}

function updateProgress() {
    const weekMinutes = getWeekMinutes()

    progressText.textContent = weekMinutes + " / " + goal + " Minutes Completed!"

    if (goal === 0) {
        progressMessage.textContent = "Set a weekly goal to start"
        fill.style.width = "0%"
        return
    }

    let percent = (weekMinutes / goal) * 100
    if (percent > 100) {
        percent = 100
    }
    fill.style.width = percent + "%"

    if (weekMinutes >= goal) {
        progressMessage.textContent = "Goal reached!"
    } else {
        progressMessage.textContent = "You're getting there big boy!"
    }
}

function updateList() {
    workoutList.innerHTML = ""

    for (const workout of workouts) {
        if (filter !== "all" && workout.type !== filter) {
            continue
        }

        const item = document.createElement("li")
        item.innerHTML = `
            <h3>${workout.name}</h3>
            <span data-type="${workout.type.toLowerCase()}">${workout.type}</span>
            <p>${workout.minutes} minutes</p>
            <button class="delete" data-id="${workout.id}">Delete</button>
            <time datetime="${workout.date}">${workout.date.replaceAll("-", "/")}</time>
        `
        workoutList.appendChild(item)
    }
}

function updatePage() {
    updateList()
    updateProgress()
}

function addWorkout(event) {
    event.preventDefault()

    const name = nameInput.value.trim()
    const type = typeInput.value
    const minutes = Number(minutesInput.value)
    const date = dateInput.value

    if (nameInput.value !== "" && name === "") {
        formMessage.textContent = "Please enter an exercise"
        return
    }
    if (name === "" || type === "" || minutesInput.value === "" || date === "") {
        formMessage.textContent = "Required fields missing"
        return
    }
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 300) {
        formMessage.textContent = "Minutes must be a whole number from 1 to 300"
        return
    }

    const workout = {
        id: Date.now(),
        name: name,
        type: type,
        minutes: minutes,
        date: date
    }
    workouts.push(workout)
    saveData()

    workoutForm.reset()
    formMessage.textContent = "Workout added"
    clearMessage.textContent = ""
    updatePage()
}

function deleteWorkout(event) {
    if (!event.target.classList.contains("delete")) {
        return
    }

    const id = Number(event.target.dataset.id)
    workouts = workouts.filter(function(workout) {
        return workout.id !== id
    })
    saveData()

    formMessage.textContent = "Workout deleted"
    updatePage()
}

function saveGoal(event) {
    event.preventDefault()

    const enteredGoal = Number(goalInput.value)

    if (goalInput.value.trim() === "" || !Number.isInteger(enteredGoal) || enteredGoal <= 0) {
        progressMessage.textContent = "Enter a whole number of minutes"
        return
    }

    goal = enteredGoal
    saveData()
    goalInput.value = ""
    updateProgress()
}

function changeFilter() {
    filter = filterInput.value
    updateList()
}

function clearAll() {
    workouts = []
    goal = 0
    filter = "all"
    filterInput.value = "all"
    localStorage.removeItem(storageKey)

    formMessage.textContent = ""
    clearMessage.textContent = "Successfully cleared"
    updatePage()
}

goalForm.addEventListener("submit", saveGoal)
workoutForm.addEventListener("submit", addWorkout)
workoutList.addEventListener("click", deleteWorkout)
filterInput.addEventListener("change", changeFilter)
clearButton.addEventListener("click", clearAll)

loadData()
updatePage()