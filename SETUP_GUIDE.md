# ====================================================
#  PulseFit — Complete Setup Guide
# ====================================================

## 📦 package.json Files Explained

### 1. ROOT package.json  (pulsefit/package.json)
This is the MAIN package file that runs EVERYTHING.

Scripts:
  npm run dev          → Starts BOTH server + client at same time
  npm run server       → Starts only the backend (port 5000)
  npm run client       → Starts only the frontend (port 3000)
  npm run build        → Builds React for production
  npm run install-all  → Installs ALL packages (root + client)

### 2. CLIENT package.json  (pulsefit/client/package.json)
This runs the React frontend only.
The "proxy": "http://localhost:5000" line tells React to
forward API calls to your backend automatically.

---

## ✅ STEP-BY-STEP: How to Run PulseFit

### STEP 1 — Install Node.js
Download from: https://nodejs.org  (choose LTS version)
After install, verify:
  node --version   → should show v18 or higher
  npm --version    → should show v9 or higher

### STEP 2 — Extract the ZIP
Unzip pulsefit.zip anywhere on your computer.
You will get a folder called "pulsefit".

### STEP 3 — Open Terminal in the pulsefit folder
Windows: Right-click the folder → "Open in Terminal"
Mac:     Right-click the folder → "New Terminal at Folder"

### STEP 4 — Install all packages
Run this ONE command (installs everything):
  npm run install-all

Wait for it to finish (takes 2–3 minutes).

### STEP 5 — Set up MongoDB (see section below)

### STEP 6 — Create the .env file
Copy the example file:
  Windows: copy .env.example .env
  Mac/Linux: cp .env.example .env

Open .env in any text editor and fill it in:
  MONGO_URI=<your MongoDB connection string>
  JWT_SECRET=anyrandomlongstring123456

### STEP 7 — Start the app
  npm run dev

You will see:
  ✅ MongoDB Connected
  ✅ PulseFit API running on port 5000
  ✅ React app opens at http://localhost:3000

---

## 🍃 HOW TO CONNECT MONGODB (Detailed)

You have TWO options. Option B (Atlas) is recommended for beginners.

---

### OPTION A — MongoDB Atlas (FREE cloud database, easiest)

This stores your data in the cloud. No installation needed.

#### A1. Create a free account
Go to: https://www.mongodb.com/cloud/atlas/register
Sign up with Google or email. It's completely free.

#### A2. Create a free cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0 Sandbox)
3. Choose any cloud provider (AWS is fine)
4. Choose a region close to you
5. Click "Create Cluster" — wait ~2 minutes

#### A3. Create a database user
1. In the left menu click "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username (e.g., pulsefit_user)
5. Enter a password — SAVE THIS, you'll need it!
6. Under "Database User Privileges" select "Read and write to any database"
7. Click "Add User"

#### A4. Allow your IP address
1. In the left menu click "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access From Anywhere" (easiest for development)
   → This adds 0.0.0.0/0
4. Click "Confirm"

#### A5. Get your connection string
1. In the left menu click "Database"
2. Click "Connect" next to your cluster
3. Choose "Connect your application"
4. Choose Driver: Node.js, Version: 5.5 or later
5. Copy the connection string. It looks like:
   mongodb+srv://pulsefit_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

#### A6. Put it in your .env file
Open pulsefit/.env and set:
  MONGO_URI=mongodb+srv://pulsefit_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/pulsefit?retryWrites=true&w=majority

IMPORTANT: Replace <password> with your actual password.
Add /pulsefit before the ? — this names your database "pulsefit".

---

### OPTION B — Local MongoDB (runs on your computer)

#### B1. Download MongoDB Community Server
Go to: https://www.mongodb.com/try/download/community
Choose your OS, download and install.

#### B2. Start MongoDB
Windows: It starts automatically as a service after install.
Mac: Run in terminal:
  brew tap mongodb/brew
  brew install mongodb-community
  brew services start mongodb-community

#### B3. Set your .env
  MONGO_URI=mongodb://localhost:27017/pulsefit

That's it! MongoDB will create the "pulsefit" database automatically.

---

## 📄 Final .env File Example

NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://pulsefit_user:mypassword123@cluster0.abc123.mongodb.net/pulsefit?retryWrites=true&w=majority
JWT_SECRET=pulsefit_secret_key_make_this_long_and_random_abc123xyz
CLIENT_URL=http://localhost:3000

---

## 🚀 Running the App — Summary

1. npm run install-all    ← do this ONCE
2. Create .env file       ← do this ONCE  
3. npm run dev            ← do this EVERY TIME to start

Open browser: http://localhost:3000
Register a new account → Start tracking!

---

## ❓ Common Errors & Fixes

ERROR: "MongoServerError: bad auth"
FIX: Wrong password in MONGO_URI. Double-check the password.

ERROR: "Network timeout" or "ECONNREFUSED"
FIX: Your IP isn't whitelisted. Go to Atlas → Network Access → Add your IP.

ERROR: "Port 3000 already in use"
FIX: Something else is using port 3000. Run: npx kill-port 3000

ERROR: "nodemon: command not found"
FIX: Run: npm install -g nodemon

ERROR: React shows blank page
FIX: Make sure backend is running on port 5000 first.

---

## 🌐 Ports Used

Frontend (React):  http://localhost:3000
Backend (Express): http://localhost:5000
API base URL:      http://localhost:5000/api

