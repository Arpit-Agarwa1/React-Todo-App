import React, { useState } from "react";
import Form from "./Form";
import List from "./List";
import "./Todo.css";
export default function Home() {
  const [input, setInput] = useState("");
  const [tasks, setTask] = useState([]);
  const [isEdit, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  function handelSubmit(e) {
    e.preventDefault();

    if (isEdit) {
      setTask(
        tasks.map((obj) => {
          return obj.id == editId ? { ...obj, task: input } : obj;
        })
      );
      setIsEditing(false);
      setEditId(null);
    } else {
      setTask([...tasks, { id: Date.now(), task: input }]);
    }
    setInput("");
  }

  function handelEdit(idtoEdit) {
    setIsEditing(true);
    setEditId(idtoEdit);

    const taskToEdit = tasks.find((obj) => {
      return obj.id === idtoEdit;
    });
    setInput(taskToEdit.task);
  }

  function handelDelete(id) {
    setTask(
      tasks.filter((obj) => {
        return obj.id != id;
      })
    );
  }
  function handelCompletion(e, idToMarkComplete) {
    setTask(
      tasks.map((obj) => {
        return obj.id === idToMarkComplete
          ? e.target.checked
            ? { ...obj, completed: true }
            : { ...obj, completed: false }
          : obj;
      })
    );
  }

  return (
    <>
      <Form input={input} setInput={setInput} handelSubmit={handelSubmit} />
      <List
        tasks={tasks}
        handelEdit={handelEdit}
        handelDelete={handelDelete}
        handelCompletion={handelCompletion}
      />
    </>
  );
}
