import React, { useState} from "react";

const Formbody = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    date: "",
  });

  const [message, setMessage] = useState("");
//e stands for event.in this line:jse is the event object that React automatically passes to event handlers like onChange, onClick, onSubmit, etc.

  const handleChange = (e) => {
    const { name, value } = e.target;
//This updates the formData state without removing the other fields.prev is the previous state (e.g., { name: "John", email: "", ... })...prev keeps all existing fields.[name]: value dynamically updates the right field.
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

     const { name, email, phone, gender, date } = formData;

    if (!name || !email || !phone || !gender || !date) {
      setMessage("Please fill all the fields!");
      return;
    }
  try{
     const response = await fetch("http://localhost:5000/api/submit",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(formData)
    });
   const result = await response.json();
    console.log("Server response:", result);

    setMessage("Form submitted successfully!");
  } catch (error) {
    console.error("Submission failed:", error);
    setMessage("Something went wrong. Please try again.");
  }
};

  return (
    <div className="form-container">
      <h1>REGISTRATION FORM</h1>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" type="text" onChange={handleChange} value={formData.name} />

        <label>Email</label>
        <input name="email" type="email" onChange={handleChange} value={formData.email} />

        <label>Phone</label>
        <input name="phone" type="tel" onChange={handleChange} value={formData.phone} />

        <label>Gender</label>
        <div>
          <label>
            <input type="radio" name="gender" value="male" onChange={handleChange} /> Male
          </label>
          <label>
            <input type="radio" name="gender" value="female" onChange={handleChange} /> Female
          </label>
        </div>

        <label>Date of Birth</label>
        <input name="date" type="date" onChange={handleChange} value={formData.date} />

        <button type="submit">Register</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Formbody;
