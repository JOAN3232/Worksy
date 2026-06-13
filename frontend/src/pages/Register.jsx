import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import "../styles/Auth.css";

const slides = [
  { tag: "Electrical", title: "Find trusted artisans.", text: "Post jobs or apply with a clean profile.", items: ["Wiring", "Lighting", "Repairs"] },
  { tag: "Plumbing", title: "Manage jobs with ease.", text: "Keep quotes, updates and reviews together.", items: ["Leaks", "Installations", "Maintenance"] },
  { tag: "Cleaning", title: "Book trusted cleaners.", text: "Simple requests for homes and offices.", items: ["Homes", "Offices", "Renovations"] },
  { tag: "Carpentry", title: "Post, assign and review work.", text: "Coordinate fittings, furniture and repairs.", items: ["Fittings", "Furniture", "Doors"] },
  { tag: "Painting", title: "Review skilled painters.", text: "Turn completed jobs into visible trust.", items: ["Rooms", "Offices", "Finishes"] }
];

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/register", formData);
      login(res.data.user, res.data.token);

      navigate(res.data.user.role === "customer" ? "/customer" : "/artisan");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-box">
        <aside className="auth-showcase">
          <div className="auth-brand">
            <span className="brand-mark">W</span>
            <strong>Worksy</strong>
          </div>

          <div className="auth-preview" aria-hidden="true">
            <div className="preview-topbar">
              <span className="preview-brand">
                <span className="preview-mark">W</span>
                Worksy
              </span>
              <strong>Ready</strong>
            </div>
            <div className="preview-job active">
              <span>{slide.tag}</span>
              <strong>{slide.items[0]}</strong>
              <small>New account path</small>
            </div>
            <div className="preview-grid">
              <div>
                <span>Trades</span>
                <strong>5</strong>
              </div>
              <div>
                <span>Roles</span>
                <strong>2</strong>
              </div>
            </div>
            <div className="preview-route">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="slide-content" key={slide.tag}>
            <span>{slide.tag}</span>
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>

            <div className="auth-metrics">
              <div>
                <strong>5</strong>
                <small>Core trades</small>
              </div>
              <div>
                <strong>2</strong>
                <small>Role paths</small>
              </div>
            </div>

            <div className="slide-cards">
              {slide.items.map((item, index) => (
                <div className={index === 0 ? "slide-card active" : "slide-card"} key={item}>
                  <strong>{index + 1}</strong>
                  <small>{item}</small>
                </div>
              ))}
            </div>

            <div className="slide-dots" aria-label="Artisan category slides">
              {slides.map((item, index) => (
                <button
                  className={index === activeSlide ? "active" : ""}
                  type="button"
                  key={item.tag}
                  aria-label={`Show ${item.tag}`}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>
        </aside>

        <section className="auth-panel">
          <div className="auth-panel-topline">
            <span>Get started</span>
            <strong>02</strong>
          </div>

          <div className="auth-header">
            <h2>Create your account</h2>
            <p>Choose how you want to work.</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <span className="field-control">
                <input
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </span>
            </label>

            <label>
              Email
              <span className="field-control">
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </span>
            </label>

            <label>
              Password
              <span className="field-control">
                <input
                  type="password"
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </span>
            </label>

            <div className="auth-field-label">
              <span>Account type</span>
              <div className="role-picker">
                <label className="role-option">
                  <input
                    type="radio"
                    name="role"
                    value="customer"
                    checked={formData.role === "customer"}
                    onChange={handleChange}
                  />
                  <span>
                    <strong>Customer</strong>
                    <small>Post jobs and hire artisans</small>
                  </span>
                </label>

                <label className="role-option">
                  <input
                    type="radio"
                    name="role"
                    value="artisan"
                    checked={formData.role === "artisan"}
                    onChange={handleChange}
                  />
                  <span>
                    <strong>Artisan</strong>
                    <small>Find jobs and offer services</small>
                  </span>
                </label>
              </div>
            </div>

            <button disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/">Sign in</Link>
          </p>
        </section>
      </section>
    </main>
  );
};

export default Register;
