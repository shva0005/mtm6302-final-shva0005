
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
