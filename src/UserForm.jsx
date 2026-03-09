import React, { useState } from "react";

const UserForm = () => {
  //   const [username, setUsername] = useState("");
  //   const [email, setEmail] = useState("");

  const intitialState = {
    username: "",
    email: "",
    password: "",
  };

  // Adding both sets of state into one object
  const [formData, setFormData] = useState(intitialState);

  // Controlled input; single source of 'truth'
  const handleChange = (event) => {
    const { name, value } = event.target;
    // console.log(event.target.name);
    // console.log(event.target.value);
    setFormData((data) => ({
      ...data,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { username, email, password } = formData;
    alert(`Created user, ${username} w/email ${email} & password ${password}`);
    setFormData(intitialState);
  };

  // input name should match form key
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="username">UserName: </label>
      <input
        id="username"
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
      />
      <br />
      <label htmlFor="email">Email: </label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="email"
        value={formData.email}
        onChange={handleChange}
      />
      <br />
      <label htmlFor="password">Password: </label>
      <input
        id="password"
        type="password"
        name="password"
        placeholder="password"
        value={formData.password}
        onChange={handleChange}
      />
      <br />
      <button>Add me to List</button>
    </form>
  );
};

export default UserForm;
