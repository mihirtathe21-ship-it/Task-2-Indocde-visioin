import React from "react";

const List = ({ items, onDelete, onEdit }) => {
  return (
    <div>
      {items.map(item => (
        <div key={item.id} className="item">
          <span>{item.name}</span>
          <div>
            <button onClick={() => onEdit(item)}>Edit</button>
            <button onClick={() => onDelete(item.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default List;