import React, { useState } from "react";

function App() {
  const [form, setForm] = useState("");
  const [values, setValues] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = form.trim();
    if (trimmed === "") return;

    // If editing
    if (editIndex !== null) {
      const updated = [...values];
      updated[editIndex] = trimmed;
      setValues(updated);
      setEditIndex(null);
      setForm("");
      return;
    }

    // Adding new item
    setValues((prev) => [...prev, trimmed]);
    setForm("");
  }

  function handleEdit(index) {
    setEditIndex(index);
    setForm(values[index]);
  }

  function handleDelete(index) {
    setValues(values.filter((_, i) => i !== index)); // removes item
  }

  return (
    <div>
      <h1>CRUD</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={form}
          onChange={(e) => setForm(e.target.value)}
          placeholder="Enter text..."
        />
        <button type="submit">{editIndex !== null ? "Update" : "Add"}</button>
      </form>

      <ul>
        {values.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <button onClick={() => handleEdit(index)}>Edit</button>{" "}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
