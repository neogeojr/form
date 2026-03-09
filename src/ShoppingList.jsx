import React, { useState } from "react";
import Item from "./Item";
import NewItemForm from "./NewItemForm";
import { v4 as uuid } from "uuid";

const ShoppingList = () => {
  const INITIAL_STATE = [
    { id: uuid(), name: "Peanut Butter", qty: 2 },
    { id: uuid(), name: "Whole Milk", qty: 1 },
  ];
  const [items, setItems] = useState(INITIAL_STATE);

  //const addItem = (name, qty) => {
  // setItems((items) => [...items, { id: uuid(), name, qty }]); //specific items
  const addItem = (newItem) => {
    setItems((items) => [...items, { ...newItem, id: uuid() }]); //all items
  };

  return (
    <div>
      <h3>Shopping List</h3>
      <NewItemForm addItem={addItem} />
      <div>
        {items.map(({ id, name, qty }) => (
          <Item key={id} id={id} name={name} qty={qty} />
        ))}
      </div>
    </div>
  );
};

export default ShoppingList;
