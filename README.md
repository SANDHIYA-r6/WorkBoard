# WorkBoard – MERN Task Management Application

WorkBoard is a Trello-inspired task management application built using the MERN stack. It helps users organize and manage tasks through a simple Kanban board.

## Features

- **Task Management:** Create and delete tasks.
- **Kanban Board:** Organize tasks into three columns: To Do, In Progress, and Done.
- **Drag and Drop:** Move tasks between columns using drag-and-drop functionality.
- **Task Details:** View task titles, descriptions, and priorities.
- **Priority Levels:** Assign High, Medium, or Low priority to tasks.
- **Database Integration:** Store tasks and their status in MongoDB.
- **Persistent Data:** Tasks remain saved after refreshing the application.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- @hello-pangea/dnd

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
WorkBoard/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Header.js
│   │   ├── Body.js
│   │   ├── Board.js
│   │   ├── Column.js
│   │   └── TaskCard.js
│   │
│   └── styles/
│
├── App.js
├── index.js
├── index.html
├── index.css
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/SANDHIYA-r6/WorkBoard.git
cd WorkBoard
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

### 5. Start the backend

From the backend folder, run:

```bash
node server.js
```

The backend runs on:

`http://localhost:5000`

### 6. Start the frontend

Open another terminal, navigate to the main WorkBoard folder, and run:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Database

MongoDB is used to store task information, including:

- Title
- Description
- Priority
- Status

## GitHub Repository

https://github.com/SANDHIYA-r6/WorkBoard

## Demo Video

Watch the WorkBoard application demo:

[Click here to watch the demo](https://drive.google.com/file/d/1uKJs72zMd0Uktg5Dffq7q_3OwkFpZLt-/view?usp=sharing)
