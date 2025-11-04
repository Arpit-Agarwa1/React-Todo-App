import React from "react";

export default function Form({ input, setInput, handelSubmit }) {
  return (
    <form action="" onSubmit={handelSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your Task"
      />

      <button type="submit">Add Task</button>
    </form>
  );
}
