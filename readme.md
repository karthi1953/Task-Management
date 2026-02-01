# Task Management Web Application

A simple full-stack Task Management Web Application built as part of a Full Stack Development Internship assessment.
The application allows users to create, view, update, and delete tasks using a clean and responsive interface.

---

## Live Demo

- Frontend: https://task-management-app-01.vercel.app/
- Backend API: https://task-management-ea4r.onrender.com/

---

## Objective

This project demonstrates core full stack development skills including frontend development, backend REST API design,
database integration, and clean code organization. The implementation follows all requirements mentioned in the assignment.

---

## Features

- Create, view, update, and delete tasks
- Filter tasks by status (Pending / In Progress / Completed)
- Responsive UI for desktop and mobile

---

## Tech Stack

Frontend: React, Bootstrap  
Backend: Node.js, Express.js, MongoDB (Mongoose)  
Deployment: Vercel, Render, MongoDB Atlas

---

## API Endpoints

GET /api/tasks  
POST /api/tasks  
PUT /api/tasks/:id  
DELETE /api/tasks/:id  

---

## Database Schema

Task:
- title (String, required)
- description (String)
- status (pending | in progress | completed)
- createdAt (Date)
- updatedAt (Date)

---

## Local Setup

Backend:
- Install dependencies
- Configure environment variables
- Start the server

Frontend:
- Install dependencies
- Configure API base URL
- Start the development server

---


