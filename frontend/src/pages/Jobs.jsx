import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  Clock3,
  Filter,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  WalletCards
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import API from "../api/axios";
import "../styles/WorksyMarketplace.css";

const fallbackBookings = [
  {
    title: "Install new water heater",
    description: "Replace an old heater and test water pressure in a two-bedroom apartment.",
    category: "Plumbing",
    artisan: "PrimeFlow Plumbing",
    location: "Lekki, Lagos",
    budget: "N95,000",
    date: "Today, 2:00 PM",
    status: "Open",
    statusTone: "open"
  },
  {
    title: "Full living room repaint",
    description: "Premium matte finish for walls and ceiling. Materials already purchased.",
    category: "Painting",
    artisan: "Adeleke Finish Studio",
    location: "Wuse, Abuja",
    budget: "N180,000",
    date: "Tomorrow, 10:30 AM",
    status: "Reviewing",
    statusTone: "reviewing"
  },
  {
    title: "Diagnose circuit breaker trips",
    description: "Breaker trips when AC is used. Need inspection and a clean repair plan.",
    category: "Electrical",
    artisan: "VoltCraft Homes",
    location: "Yaba, Lagos",
    budget: "N45,000",
    date: "Urgent request",
    status: "Urgent",
    statusTone: "urgent"
  },
  {
    title: "Deep clean after renovation",
    description: "Post-renovation cleaning for three rooms, kitchen and balcony.",
    category: "Cleaning",
    artisan: "Ivory Clean Team",
    location: "Gwarinpa, Abuja",
    budget: "N75,000",
    date: "Fri, 9:00 AM",
    status: "Confirmed",
    statusTone: "confirmed"
  },
  {
    title: "Custom floating shelves",
    description: "Build and install four walnut-stained shelves for a home office.",
    category: "Carpentry",
    artisan: "Oakline Carpentry",
    location: "Ikeja, Lagos",
    budget: "N130,000",
    date: "Sat, 12:00 PM",
    status: "Reviewing",
    statusTone: "reviewing"
  },
  {
    title: "Office restroom plumbing check",
    description: "Inspect slow drains and replace faulty fixtures across two restrooms.",
    category: "Plumbing",
    artisan: "PrimeFlow Plumbing",
    location: "Victoria Island",
    budget: "N110,000",
    date: "Mon, 11:00 AM",
    status: "Open",
    statusTone: "open"
  }
];

const filters = ["All", "Electrical", "Plumbing", "Painting", "Cleaning", "Carpentry"];

const initialBookingForm = {
  title: "",
  category: "Plumbing",
  location: "",
  budget: "",
  description: "",
  contactName: "",
  contactPhone: "",
  contactEmail: "",
  contactPreference: "phone"
};

const formatBudget = (budget) => {
  const amount = Number(budget);

  if (Number.isNaN(amount)) {
    return budget || "Pending";
  }

  return `N${amount.toLocaleString()}`;
};

const formatBooking = (booking) => ({
  id: booking._id || booking.id || booking.title,
  title: booking.title,
  description: booking.description,
  category: booking.category,
  artisan: booking.artisan?.name || "Awaiting artisan",
  artisanId: booking.artisan?._id || booking.artisan?.id || "",
  location: booking.location,
  budget: formatBudget(booking.budget),
  date: booking.createdAt
    ? new Date(booking.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    : booking.date || "New request",
  status: booking.status ? booking.status.charAt(0).toUpperCase() + booking.status.slice(1) : "Open",
  statusTone: (booking.statusTone || booking.status || "open").toLowerCase()
});

const Jobs = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState(() => ({
    ...initialBookingForm,
    contactName: user?.name || "",
    contactEmail: user?.email || ""
  }));
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [applyingId, setApplyingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const firstName = user?.name?.split(" ")[0] || "Joan";
  const initial = user?.name?.charAt(0)?.toUpperCase() || "J";

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      setError("");

    try {
        const endpoint = user?.role === "artisan" ? "/jobs" : "/jobs/my-jobs";
        const response = await API.get(endpoint);
        const formattedBookings = response.data.map(formatBooking);
        setBookings(user?.role === "artisan"
          ? formattedBookings.filter((booking) => booking.statusTone === "open" || booking.artisanId === user?.id)
          : formattedBookings);
      } catch (err) {
        setBookings(fallbackBookings.map(formatBooking));
        setError(err.response?.data?.message || "Could not load live bookings. Showing sample bookings for now.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user?.id, user?.role]);

  const visibleBookings = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesFilter = activeFilter === "All" || booking.category === activeFilter;
      const matchesSearch = !query || [booking.title, booking.category, booking.artisan, booking.location]
        .some((value) => value.toLowerCase().includes(query));

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, bookings, searchTerm]);

  const handleFormChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleCreateBooking = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setNotice("");

    try {
      const response = await API.post("/jobs", {
        ...formData,
        contactName: formData.contactName || user?.name || "",
        contactEmail: formData.contactEmail || user?.email || "",
        budget: Number(formData.budget)
      });
      setBookings((current) => [formatBooking(response.data.job), ...current]);
      setFormData({
        ...initialBookingForm,
        contactName: user?.name || "",
        contactEmail: user?.email || ""
      });
      setNotice("Booking created successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleApplyToBooking = async (booking) => {
    setApplyingId(booking.id);
    setError("");
    setNotice("");

    try {
      await API.post("/applications/apply", {
        jobId: booking.id,
        message: `Hello, I am available to help with ${booking.title}.`
      });
      setNotice("Application submitted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not apply to this booking.");
    } finally {
      setApplyingId("");
    }
  };

  return (
    <main className="bookings-page">
      <nav className="worksy-nav">
        <Link to="/customer" className="worksy-logo" aria-label="Worksy home">
          <span>W</span>
          <strong>Worksy</strong>
        </Link>

        <button
          className="worksy-menu"
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          Menu
        </button>

        <div className={menuOpen ? "worksy-links open" : "worksy-links"}>
          <Link to="/customer" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/bookings" onClick={() => setMenuOpen(false)}>Bookings</Link>
          <Link to="/artisans" onClick={() => setMenuOpen(false)}>Artisans</Link>
          <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
        </div>

        <div className="worksy-nav-actions">
          <Link className="worksy-user" to="/profile">
            <span>{initial}</span>
            <small>{firstName}</small>
          </Link>
          <Link className="worksy-nav-cta" to="/services">Browse Services</Link>
        </div>
      </nav>

      <section className="bookings-hero">
        <div>
          <span>WORKSY BOOKINGS</span>
          <h1>Manage every service request with calm clarity.</h1>
          <p>Track bookings, compare artisan responses, confirm schedules, and keep home-service work in one premium workspace.</p>
        </div>
        <Link to="/services">
          <Plus size={18} strokeWidth={1.9} aria-hidden="true" />
          New Booking
        </Link>
      </section>

      <section className="bookings-shell" aria-label="Bookings dashboard">
        <div className="bookings-main">
          {user?.role !== "artisan" && (
          <form className="booking-create-panel" onSubmit={handleCreateBooking}>
            <div>
              <span>NEW BOOKING</span>
              <h2>Create a service request</h2>
            </div>
            <div className="booking-create-grid">
              <label>
                Service title
                <input name="title" value={formData.title} onChange={handleFormChange} placeholder="e.g. Fix bathroom leak" required />
              </label>
              <label>
                Category
                <select name="category" value={formData.category} onChange={handleFormChange}>
                  {filters.filter((filter) => filter !== "All").map((filter) => (
                    <option key={filter}>{filter}</option>
                  ))}
                </select>
              </label>
              <label>
                Location
                <input name="location" value={formData.location} onChange={handleFormChange} placeholder="Lekki, Lagos" required />
              </label>
              <label>
                Budget
                <input name="budget" type="number" min="1" value={formData.budget} onChange={handleFormChange} placeholder="95000" required />
              </label>
              <label className="booking-create-description">
                Description
                <textarea name="description" value={formData.description} onChange={handleFormChange} placeholder="Describe the service you need..." required />
              </label>
              <label>
                Contact name
                <input name="contactName" value={formData.contactName} onChange={handleFormChange} placeholder="Who should the artisan ask for?" required />
              </label>
              <label>
                Phone number
                <input name="contactPhone" type="tel" value={formData.contactPhone} onChange={handleFormChange} placeholder="e.g. 08012345678" required />
              </label>
              <label>
                Email address
                <input name="contactEmail" type="email" value={formData.contactEmail} onChange={handleFormChange} placeholder="you@example.com" />
              </label>
              <label>
                Preferred contact
                <select name="contactPreference" value={formData.contactPreference} onChange={handleFormChange}>
                  <option value="phone">Phone call</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                </select>
              </label>
            </div>
            <button type="submit" disabled={submitting || user?.role === "artisan"}>
              {submitting ? "Creating..." : "Create booking"}
            </button>
          </form>
          )}

          {(error || notice) && (
            <div className={error ? "bookings-message error" : "bookings-message"}>
              {error || notice}
            </div>
          )}

          <section className="bookings-filter-panel" aria-label="Search and filter bookings">
            <label>
              <Search size={18} strokeWidth={1.8} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search bookings, services or artisans"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </label>
            <div className="bookings-chip-row" aria-label="Booking category filters">
              <Filter size={16} strokeWidth={1.8} aria-hidden="true" />
              {filters.map((filter) => (
                <button
                  className={activeFilter === filter ? "active" : ""}
                  type="button"
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </section>

          <section className="bookings-grid" aria-label="Your bookings">
            {loading && <div className="bookings-message">Loading bookings...</div>}

            {!loading && visibleBookings.length === 0 && (
              <div className="bookings-message">No bookings match your filters yet.</div>
            )}

            {!loading && visibleBookings.map((booking) => (
              <article className="booking-card" key={booking.id}>
                <div className="booking-card-top">
                  <span>{booking.category}</span>
                  <b className={`booking-status ${booking.statusTone}`}>{booking.status}</b>
                </div>
                <h2>{booking.title}</h2>
                <p>{booking.description}</p>
                <div className="booking-artisan">
                  <i aria-hidden="true">{booking.artisan.slice(0, 1)}</i>
                  <span>
                    <small>Assigned artisan</small>
                    <strong>{booking.artisan}</strong>
                  </span>
                </div>
                <div className="booking-meta-grid">
                  <span><MapPin size={16} strokeWidth={1.8} aria-hidden="true" />{booking.location}</span>
                  <span><WalletCards size={16} strokeWidth={1.8} aria-hidden="true" />{booking.budget}</span>
                  <span><Clock3 size={16} strokeWidth={1.8} aria-hidden="true" />{booking.date}</span>
                </div>
                {user?.role === "artisan" && booking.statusTone === "open" ? (
                  <button type="button" onClick={() => handleApplyToBooking(booking)} disabled={applyingId === booking.id}>
                    {applyingId === booking.id ? "Applying..." : "Apply to booking"}
                  </button>
                ) : (
                  <Link className="booking-card-action" to={`/bookings/${booking.id}`}>View booking</Link>
                )}
              </article>
            ))}
          </section>
        </div>

        <aside className="bookings-summary" aria-label="Booking summary">
          <span>THIS WEEK</span>
          <h2>Your booking desk</h2>
          <div className="bookings-summary-stats">
            <div>
              <strong>{bookings.length}</strong>
              <small>Total bookings</small>
            </div>
            <div>
              <strong>{bookings.filter((booking) => booking.statusTone === "open" || booking.statusTone === "reviewing").length}</strong>
              <small>Awaiting review</small>
            </div>
            <div>
              <strong>{bookings.filter((booking) => booking.statusTone === "urgent").length}</strong>
              <small>Urgent request</small>
            </div>
          </div>
          <div className="booking-summary-note">
            <ShieldCheck size={22} strokeWidth={1.8} aria-hidden="true" />
            <p>Verified artisans and booking details stay organized until the job is complete.</p>
          </div>
          <Link to="/services">
            <CalendarCheck size={18} strokeWidth={1.8} aria-hidden="true" />
            Book another service
          </Link>
        </aside>
      </section>

      <footer className="worksy-footer">
        <div>
          <h2>Worksy</h2>
          <p>Premium home-service marketplace for trusted artisans and clear service requests.</p>
        </div>
        <div>
          <h3>Services</h3>
          <Link to="/services">Cleaning</Link>
          <Link to="/services">Plumbing</Link>
          <Link to="/services">Electrical</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/customer">Home</Link>
          <Link to="/artisans">Artisans</Link>
          <Link to="/profile">Profile</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link to="/bookings">Bookings</Link>
          <a href="mailto:hello@worksy.com">hello@worksy.com</a>
          <Link to="/customer">Help Center</Link>
        </div>
      </footer>
    </main>
  );
};

export default Jobs;
