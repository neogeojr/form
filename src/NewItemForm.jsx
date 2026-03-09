import React, { useState } from "react";

const NewItemForm = ({ addItem }) => {
  const INTITIAL_STATE = {
    name: "",
    qty: "",
  };
  const [formData, setFormData] = useState(INTITIAL_STATE);
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((formdata) => ({
      ...formData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, value } = formData;
    // addItem(name, value);  // passing specific values
    addItem({ ...formData }); // passing all avaialble values
    setFormData(INTITIAL_STATE);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Product: </label>
      <input
        id="name"
        type="text"
        name="name"
        placeholder="Item Name"
        value={formData.name}
        onChange={handleChange}
      />

      <label htmlFor="qty">Quantity: {formData.qty}</label>
      <input
        //  slider input
        id="qty"
        type="range"
        min="1"
        max="10"
        name="qty"
        value={formData.qty}
        onChange={handleChange}
      />

      {/*  Manual input
      <input
        id="qty"
        type="text"
        name="qty"
        placeholder="Quantity"
        value={formData.qty}
        onChange={handleChange}
      /> */}
      <button>Add Item</button>
      <p>
        {formData.name} : {formData.qty}
      </p>
    </form>
  );
};

export default NewItemForm;
