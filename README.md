# mtm6302-final-shva0005

Purpose
Workout Log with Weekly Goal helps those who exercise a few times a week and want to keep track of their workouts by tracking how many minutes they have excersized toward a weekly goal.

Features
F1 Add a workout: enter an exercise name, a type (Cardio, Strength or Stretching), minutes from 1 to 300, and a date. Empty fields, a spaces-only name, or minutes outside 1 to 300 show a message and nothing is added.
F2 View and delete workouts: every saved workout appears in a list with its type tag, minutes, date and a Delete button.
F3 Filter by type: the "Filter by type" menu shows All, Cardio, Strength or Stretching workouts.
F4 Weekly totals: the app adds up the minutes logged from Monday to Sunday of the current week.
F5 Weekly goal: set a goal in minutes. A progress bar fills as minutes are logged, and "Goal reached!" appears once the goal is met.
Clear all: removes every workout and the goal, and shows "Successfully cleared".

Usage
Type desired goal in minutes and click save goal.
Fill in fields under Add Workout and click the add workout button.
Use filter by type to show certain added workouts.
Click delete on a workout to remove it, or clear all to reset. 

Data sources
The app doesn't use any API. All data comes from the user.

Limitations
Workouts can be added and deleted but not edited
Can only be used on one browser on the one device to see stored data

Technical summary 
Variables: workouts, goal and filter hold the app's data.
Objects: each workout is an object made in addWorkout() and kept in workouts array
Logic: addWorkout() checks the inputs, and getWeekMinutes() adds up this week's minutes.
DOM updates: updateList() and updateProgress() change what's on the page.
Local Storage: saveData() saves, loadData() loads and clearAll() clears.

Reflection and client feedback
I learned that being a developer is not an easy task, because from what I thought was going to be a simple workout log app turned out to be a bigger headache than I thought from first glance. I did not contact my client until the last day and asked for his opinions and any feedback with no expectation that he would reply before the deadline but he did. I got the response "I think it looks great. No suggestions from my side!", so if the client is happy then so am I. 

