import React, { useState } from "react";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [editItem, setEditItem] = useState(null);

  // CREATE + UPDATE
  const handleSubmit = (data) => {
    if (editItem) {
      setItems(items.map(item =>
        item.id === editItem.id ? { ...item, name: data } : item
      ));
      setEditItem(null);
    } else {
      setItems([...items, { id: Date.now(), name: data }]);
    }
  };

  // DELETE
  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // EDIT
  const handleEdit = (item) => {
    setEditItem(item);
  };

  return (
    <div className="container">
      <h1>React CRUD App</h1>
      <Form handleSubmit={handleSubmit} editItem={editItem} />
      <List items={items} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default App;