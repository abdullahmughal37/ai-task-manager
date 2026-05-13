import React, { useEffect, useState } from "react";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const API = "http://localhost:3000/tasks";

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!title.trim()) return alert("Enter task!");

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Task Manager</h1>

        <div className="inputBox">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your task..."
          />
          <button onClick={addTask}>+ Add</button>
        </div>

        <div className="taskList">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet 🚀</p>
          ) : (
            tasks.map((task) => (
              <div className="taskItem" key={task._id}>
                <span>{task.title}</span>
                <button onClick={() => deleteTask(task._id)}>✕</button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
        }

        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }

        .card {
          background: #ffffff;
          padding: 30px;
          border-radius: 16px;
          width: 380px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.2);
          text-align: center;
          transition: 0.3s;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        h1 {
          margin-bottom: 20px;
          color: #333;
        }

        .inputBox {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        input {
          flex: 1;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ddd;
          outline: none;
          transition: 0.3s;
        }

        input:focus {
          border-color: #4facfe;
          box-shadow: 0 0 5px rgba(79,172,254,0.5);
        }

        button {
          padding: 12px 15px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          color: white;
          cursor: pointer;
          font-weight: bold;
          transition: 0.3s;
        }

        button:hover {
          transform: scale(1.05);
        }

        .taskList {
          max-height: 250px;
          overflow-y: auto;
        }

        .taskItem {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #f9f9f9;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 10px;
          transition: 0.3s;
        }

        .taskItem:hover {
          background: #eef6ff;
        }

        .taskItem span {
          flex: 1;
          text-align: left;
          color: #333;
        }

        .taskItem button {
          background: #ff4d4d;
          padding: 6px 10px;
          font-size: 14px;
        }

        .taskItem button:hover {
          background: #cc0000;
        }

        .empty {
          color: #888;
          font-style: italic;
        }

        /* Scrollbar */
        .taskList::-webkit-scrollbar {
          width: 6px;
        }

        .taskList::-webkit-scrollbar-thumb {
          background: #ccc;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;