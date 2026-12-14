# Incident Tracker
A MERN app for logging production incidents and tracking them to resolution.

## Status
In development. Backend first, React frontend next.

## Tech stack
MongoDB, Express.js, React.js, Node.js

## Run the backend
1. cd server
2. npm install
3. Copy .env.example to .env and fill in the values
4. npm run dev

## Features
Register and login (JWT), create and delete incidents, severity levels, status workflow. Notes are available through the API.

## Screenshots
![Login](screenshots/login.png)
![Incidents](screenshots/incidents.png)
![Code0_1](screenshots/code0_1.png)
![Code0_2](screenshots/code0_2.png)
![Code0_3](screenshots/code0_3.png)

## Run the frontend
cd client, npm install, npm run dev

## AI usage
Starting code came from Claude. I used Code0 for:
1. Understanding the project: it explained the create-incident flow (route, JWT middleware, Mongoose, MongoDB). I compared this with the code.
2. Stats API: it generated GET /stats to count the user's incidents by status. I reviewed it but have not added it.
3. Code review: it reported SQL injection, XSS and missing type checks. I checked these: the app uses MongoDB, login checks input types and React escapes text, so the main claims did not apply.

## Known limitations
Refreshing logs you out. No notes screen or search. Limited testing.
