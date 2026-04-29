# PulseFit — How to Run (Simple Local Setup)

## What you need installed
1. Node.js  → https://nodejs.org  (download LTS version)
2. MongoDB Compass → https://www.mongodb.com/try/download/compass

---

## One-time setup

### 1. Open MongoDB Compass
   - Open the app
   - Connection string is already: mongodb://localhost:27017
   - Click CONNECT
   - Leave it open in the background

### 2. Open terminal inside the pulsefit folder
   - Windows: Shift + Right-click the folder → "Open PowerShell here"
   - Mac: Right-click folder → "New Terminal at Folder"

### 3. Install packages (only do this ONCE)
   npm run install-all

---

## Every time you want to run the app

### Step 1 — Make sure MongoDB Compass is open and connected

### Step 2 — In terminal, run:
   npm run dev

### Step 3 — Open your browser and go to:
   http://localhost:3000

### Step 4 — Register a new account and start using PulseFit!

---

## The .env file (already set up for you)
The .env file in this folder is already configured:
   MONGO_URI=mongodb://localhost:27017/pulsefit
No changes needed. Just run the app.

---

## Where is my data stored?
MongoDB Compass will show a database called "pulsefit"
with these collections (tables):
  - users
  - workouts
  - activitylogs
  - goals

You can open MongoDB Compass anytime to view your data visually.

---

## Stopping the app
Press Ctrl + C in the terminal to stop.
