import { useEffect, useState } from "react";
import { TiDelete } from "react-icons/ti";

export default function ToDoList() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState(
    () => JSON.parse(localStorage.getItem("tasks")) ?? [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(taskList));
  }, [taskList]);

  function addTask(newTask) {
    setTaskList((prev) => [...prev, newTask]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (task.trim() === "") return;
    addTask(task);
    setTask("");
  }

  function deleteTask(indexDelete) {
    setTaskList((prev) => prev.filter((item, index) => index != indexDelete));
  }

  return (
    <main>
      <h1>To do List</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="add-task">Add new task</label>
        <input
          type="text"
          id="add-task"
          placeholder="eg. reading"
          className="input-text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="btn" type="submit">
          Add task
        </button>
      </form>
      {taskList && taskList.length !== 0 && (
        <>
          <h2>My to do list:</h2>
          <ol>
            {taskList.map((item, index) => (
              <li key={index}>
                <div className="to-do-list">
                  {item}{" "}
                  <button
                    className="btn btn-to-do-list"
                    onClick={() => deleteTask(index)}
                    type="button"
                  >
                    <div className="btn-delete">
                      {" "}
                      <TiDelete />
                    </div>
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </main>
  );
}
