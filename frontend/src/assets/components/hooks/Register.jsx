

import { useState } from 'react'

const Register = () => {
    const initialFormData = {
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    };
    const [formData, setFormData] = useState(initialFormData);
    const [message, setMessage] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((currentData) => ({
            ...currentData,
            [name]: value
        }));
        setMessage("");
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        setMessage(`Registration successful for ${formData.name}.`);
        setFormData(initialFormData);
    }

  return (
    <div className="register">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="register-form">
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
        <input name="password" type="password" minLength={6} value={formData.password} onChange={handleChange} placeholder="Password" required />
        <input name="confirmPassword" type="password" minLength={6} value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" required />
        <button type="submit">Register</button>
      </form>
      {message && <p role="alert">{message}</p>}
    </div>
  )
}

export default Register
