import { useState } from "react";

function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData(formData);

    // Clear form after submission
    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  // Check if form is valid
  const isFormValid =
    formData.name &&
    formData.email &&
    formData.password;

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "25px",
        borderRadius: "12px",
        backgroundColor: "#0f172a",
        color: "white",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        📝 Mini Signup Form
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          type="submit"
          disabled={!isFormValid}
          style={{
            ...buttonStyle,
            opacity: isFormValid ? 1 : 0.5,
            cursor: isFormValid ? "pointer" : "not-allowed",
          }}
        >
          🚀 Submit
        </button>
      </form>

      {submittedData && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#1e293b",
            borderRadius: "10px",
          }}
        >
          <h3>✅ Submitted Data:</h3>
          <p>👤 Name: {submittedData.name}</p>
          <p>📧 Email: {submittedData.email}</p>
          <p>🔒 Password: {submittedData.password}</p>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  fontSize: "15px",
};

export default SignupForm;
