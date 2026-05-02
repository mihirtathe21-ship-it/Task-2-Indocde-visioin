import React, { useState, useEffect } from "react";

const Form = ({ handleSubmit, editItem }) => {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (editItem) {
      setInput(editItem.name);
    }
  }, [editItem]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    handleSubmit(input);
    setInput("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Enter item..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">
        {editItem ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default Form;