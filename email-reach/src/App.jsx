import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    company: "",
  });

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^[6-9]\d{9}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setResult("");
  };

  const validateForm = () => {
    const newErrors = {};

    // Required field validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!mobileRegex.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setResult("");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setResult("success");
    }
  };

  return (
    <div className="page">

      {/* Header */}
      <header className="header">
        <div className="logo">ReachMail</div>

        <nav>
          <a href="#home">Home</a>
          <a href="#validation">Validation</a>
          <a href="#about">About</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="badge">EMAIL VALIDATION SYSTEM</span>

          <h1>
            Validate Your Email
            <br />
            <span>Before You Reach Out</span>
          </h1>

          <p>
            A simple and reliable email validation system that checks
            required fields and validates email addresses using
            regular expressions.
          </p>

          <a href="#validation" className="hero-button">
            Start Validation
          </a>
        </div>
      </section>

      {/* Validation Section */}
      <section className="validation-section" id="validation">
        <div className="form-container">

          <div className="form-heading">
            <span>VALIDATION</span>
            <h2>Check Your Details</h2>
            <p>
              Enter your information below. Fields marked with *
              are required.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="form-group">
              <label>
                Full Name <span>*</span>
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />

              {errors.name && (
                <small className="error">{errors.name}</small>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label>
                Email Address <span>*</span>
              </label>

              <input
                type="text"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (
                <small className="error">{errors.email}</small>
              )}
            </div>

            {/* Mobile */}
            <div className="form-group">
              <label>
                Mobile Number <span>*</span>
              </label>

              <input
                type="text"
                name="mobile"
                placeholder="10-digit mobile number"
                value={formData.mobile}
                onChange={handleChange}
                maxLength="10"
              />

              {errors.mobile && (
                <small className="error">{errors.mobile}</small>
              )}
            </div>

            {/* Company */}
            <div className="form-group">
              <label>Company / Organization</label>

              <input
                type="text"
                name="company"
                placeholder="Enter company name"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="validate-button">
              Validate Details
            </button>

          </form>

          {/* Success Result */}
          {result === "success" && (
            <div className="success-box">
              <div className="success-icon">✓</div>

              <div>
                <strong>Validation Successful</strong>
                <p>
                  All required fields are valid and the email
                  format is correct.
                </p>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <span>ABOUT</span>

        <h2>Simple. Fast. Easy.</h2>

        <p>
          ReachMail provides basic client-side validation for
          user information and email addresses. It checks
          required fields and uses regular expressions to
          identify correctly formatted email addresses.
        </p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 ReachMail. Email Validation System.</p>
      </footer>

    </div>
  );
}

export default App;