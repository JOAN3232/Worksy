import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import "../styles/Auth.css";

const slides = [
  {
    tag: "Electrical",
    title: "Find trusted artisans.",
    text: "Compare skilled artisans and keep every job clear.",
    items: ["Circuit checks", "Lighting installs", "Emergency repair"]
  },
  {
    tag: "Plumbing",
    title: "Manage jobs with ease.",
    text: "Post the issue, review quotes, assign with confidence.",
    items: ["Leak repair", "Fixture installs", "Pressure checks"]
  },
  {
    tag: "Painting",
    title: "Review skilled painters.",
    text: "Choose reviewed artisans for cleaner finishes.",
    items: ["Interior paint", "Office refresh", "Finishing work"]
  },
  {
    tag: "Cleaning",
    title: "Book trusted cleaners.",
    text: "Schedule home and office cleaning with less effort.",
    items: ["Deep cleaning", "Move-in prep", "Office care"]
  },
  {
    tag: "Carpentry",
    title: "Post, assign and review work.",
    text: "Repair, fit and build with reviewed local talent.",
    items: ["Furniture repair", "Custom shelves", "Door fitting"]
  }
];

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [activeSlide, setActiveSlide] = useState(0);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      const res = await API.post("/auth/login", formData);
      login(res.data.user, res.data.token);

      navigate(res.data.user.role === "customer" ? "/customer" : "/artisan");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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
              <strong>Live</strong>
            </div>
            <div className="preview-job active">
              <span>{slide.tag}</span>
              <strong>{slide.items[0]}</strong>
              <small>3 artisans available</small>
            </div>
            <div className="preview-grid">
              <div>
                <span>Avg. rating</span>
                <strong>4.9</strong>
              </div>
              <div>
                <span>Response</span>
                <strong>18m</strong>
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
                <strong>24/7</strong>
                <small>Job access</small>
              </div>
              <div>
                <strong>2 roles</strong>
                <small>One platform</small>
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
            <span>Welcome back</span>
            <strong>01</strong>
          </div>

          <div className="auth-header">
            <h2>Sign in to Worksy</h2>
            <p>Continue where you left off.</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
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
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </span>
            </label>

            <div className="auth-row">
              <span>Secure session</span>
            </div>

            <button disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="auth-switch">
            New to Worksy? <Link to="/register">Create an account</Link>
          </p>
        </section>
      </section>
    </main>
  );
};

export default Login;
