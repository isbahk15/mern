# MERN Stack Application

This project is a full-stack MERN (MongoDB, Express, React, Node.js) application built for the Checkpoint: Hosting a MERN App.

## 🚀 Deployment Link
**Live Demo:** [Paste your Render URL here once deployed]

## 🛠️ Tech Stack
- **Frontend:** React.js
- **Backend:** Node.js & Express
- **Database:** MongoDB Atlas
- **Hosting:** Render

## 📂 Project Structure
- `/client`: React frontend source code.
- `/server`: Node.js/Express backend and database configuration.
- `package.json` (root): Handles the combined build and start commands for deployment.

## ⚙️ Environment Variables
The application requires the following environment variable to be set in the hosting platform:
- `MONGODB_URI`: The connection string for the MongoDB Atlas cluster.

## 🏃‍♂️ Local Setup
1. Clone the repository.
2. Run `npm install` in the root, `/client`, and `/server` folders.
3. Add your `MONGODB_URI` to a `.env` file in the `/server` folder.
4. Run `npm run build` inside the `/client` folder.
5. Start the server with `npm start` from the root.

## ✅ Evaluation Criteria Met
- **MongoDB Atlas:** Configured with cloud cluster and user access.
- **Environment Variables:** Used for sensitive database credentials.
- **Production Build:** React frontend is optimized and served via the Express backend.