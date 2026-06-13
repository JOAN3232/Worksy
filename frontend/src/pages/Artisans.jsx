import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Filter,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserRoundCheck
} from "lucide-react";
import API from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import "../styles/WorksyMarketplace.css";

const specialtyFilters = [
  "All",
  "Electrical",
  "Plumbing",
  "Cleaning",
  "Painting",
  "Carpentry"
];

const fallbackArtisans = [
  {
    _id: "verified-electricians",
    name: "Verified electricians",
    email: "electrical@worksy.com",
    averageRating: 0,
    totalReviews: 0,
    completedJobs: 0
  },
  {
    _id: "home-repair-specialists",
    name: "Home repair specialists",
    email: "repairs@worksy.com",
    averageRating: 0,
    totalReviews: 0,
    completedJobs: 0
  },
  {
    _id: "cleaning-professionals",
    name: "Cleaning professionals",
    email: "cleaning@worksy.com",
    averageRating: 0,
    totalReviews: 0,
    completedJobs: 0
  },
  {
    _id: "painting-artisans",
    name: "Painting artisans",
    email: "painting@worksy.com",
    averageRating: 0,
    totalReviews: 0,
    completedJobs: 0
  }
];

const getSpecialty = (artisan) => {
  const profile = `${artisan.name} ${artisan.email}`.toLowerCase();

  if (profile.includes("paint")) return "Painting and finishing";
  if (profile.includes("clean")) return "Cleaning and care";
  if (profile.includes("electric") || profile.includes("volt")) return "Electrical repairs";
  if (profile.includes("plumb") || profile.includes("flow")) return "Plumbing support";
  if (profile.includes("carpent") || profile.includes("wood")) return "Carpentry projects";

  return "Home service specialist";
};

const formatReviewCopy = (artisan) => {
  if (!artisan.totalReviews) return "No reviews yet";
  return `${artisan.totalReviews} ${artisan.totalReviews === 1 ? "review" : "reviews"}`;
};

const getInitials = (name) => {
  const words = name.trim().split(/\s+/);

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase();
};

const Artisans = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState("All");
  const firstName = user?.name?.split(" ")[0] || "Joan";
  const initial = user?.name?.charAt(0)?.toUpperCase() || "J";
  const visibleArtisans = useMemo(
    () => artisans.length > 0 ? artisans : fallbackArtisans,
    [artisans]
  );
  const artisanStats = useMemo(() => {
    const totalReviews = visibleArtisans.reduce((sum, artisan) => sum + artisan.totalReviews, 0);
    const completedJobs = visibleArtisans.reduce((sum, artisan) => sum + artisan.completedJobs, 0);
    const reviewedArtisans = visibleArtisans.filter((artisan) => artisan.averageRating > 0);
    const averageRating = reviewedArtisans.length
      ? reviewedArtisans.reduce((sum, artisan) => sum + artisan.averageRating, 0) / reviewedArtisans.length
      : 0;

    return {
      totalArtisans: visibleArtisans.length,
      totalReviews,
      completedJobs,
      averageRating: averageRating ? averageRating.toFixed(1) : "New"
    };
  }, [visibleArtisans]);
  const filteredArtisans = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return visibleArtisans.filter((artisan) => {
      const specialty = getSpecialty(artisan);
      const matchesSpecialty = activeSpecialty === "All" || specialty.toLowerCase().includes(activeSpecialty.toLowerCase());
      const matchesSearch = !query || [artisan.name, artisan.email, specialty]
        .some((value) => value.toLowerCase().includes(query));

      return matchesSpecialty && matchesSearch;
    });
  }, [activeSpecialty, searchTerm, visibleArtisans]);

  useEffect(() => {
    const fetchArtisans = async () => {
      setLoading(true);
      setMessage("");

      try {
        const response = await API.get("/users/artisans");
        setArtisans(response.data);

        if (response.data.length === 0) {
          setMessage("No live artisans yet. Showing service categories for now.");
        }
      } catch (err) {
        setArtisans([]);
        setMessage(err.response?.data?.message || "Could not load live artisans. Showing service categories for now.");
      } finally {
        setLoading(false);
      }
    };

    fetchArtisans();
  }, []);

  return (
    <main className="artisans-page">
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
          <Link className="worksy-nav-cta" to="/bookings">Request a Service</Link>
        </div>
      </nav>

      <section className="services-hero">
        <p>WORKSY ARTISANS</p>
        <h1>Browse Artisans</h1>
        <span>Explore trusted professionals with ratings from completed Worksy bookings.</span>
      </section>

      <section className="artisan-market-shell" aria-label="Artisan marketplace">
        <div className="artisan-market-summary">
          <div>
            <span>LIVE DIRECTORY</span>
            <h2>Find the right professional faster.</h2>
            <p>Compare verified artisans by service area, customer rating, completed work, and recent review activity.</p>
          </div>
          <div className="artisan-stat-strip">
            <article>
              <strong>{artisanStats.totalArtisans}</strong>
              <span>Artisans</span>
            </article>
            <article>
              <strong>{artisanStats.averageRating}</strong>
              <span>Avg rating</span>
            </article>
            <article>
              <strong>{artisanStats.totalReviews}</strong>
              <span>Reviews</span>
            </article>
            <article>
              <strong>{artisanStats.completedJobs}</strong>
              <span>Completed</span>
            </article>
          </div>
        </div>

        <div className="artisan-filter-panel">
          <label>
            <Search size={18} strokeWidth={1.9} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search by name, service, or email"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>
          <div className="artisan-filter-chips" aria-label="Filter artisans by specialty">
            <Filter size={16} strokeWidth={1.9} aria-hidden="true" />
            {specialtyFilters.map((specialty) => (
              <button
                className={activeSpecialty === specialty ? "active" : ""}
                type="button"
                key={specialty}
                onClick={() => setActiveSpecialty(specialty)}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>

        {(loading || message) && (
          <div className="bookings-message">
            {loading ? "Loading artisans..." : message}
          </div>
        )}

        <section className="services-grid artisan-directory-grid">
        {filteredArtisans.map((artisan) => (
          <article className="service-directory-card artisan-directory-card" key={artisan._id}>
            <div className="artisan-directory-top">
              <div className="artisan-directory-avatar" aria-hidden="true">{getInitials(artisan.name)}</div>
              <span className="artisan-directory-badge">
                <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
                Verified
              </span>
            </div>
            <h2>{artisan.name}</h2>
            <p>{getSpecialty(artisan)}</p>
            <span className="artisan-directory-email">{artisan.email}</span>
            <div className="artisan-directory-meta">
              <span>
                <Star size={15} strokeWidth={1.9} aria-hidden="true" />
                {artisan.averageRating ? artisan.averageRating.toFixed(1) : "New"}
              </span>
              <span>
                <UserRoundCheck size={15} strokeWidth={1.9} aria-hidden="true" />
                {formatReviewCopy(artisan)}
              </span>
              <span>
                <BriefcaseBusiness size={15} strokeWidth={1.9} aria-hidden="true" />
                {artisan.completedJobs} completed
              </span>
            </div>
            <Link to="/bookings">
              Request service
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </article>
        ))}
        </section>

        {!loading && filteredArtisans.length === 0 && (
          <div className="bookings-message">No artisans match that search yet.</div>
        )}

        <section className="artisan-confidence-panel">
          <div>
            <span>
              <Sparkles size={17} strokeWidth={1.9} aria-hidden="true" />
              Worksy verified network
            </span>
            <h2>Post the job once, compare responses, then choose with confidence.</h2>
          </div>
          <div className="artisan-confidence-list">
            <span><CheckCircle2 size={18} strokeWidth={1.9} aria-hidden="true" />Reviewed after completed bookings</span>
            <span><CheckCircle2 size={18} strokeWidth={1.9} aria-hidden="true" />Ratings tied to real service history</span>
            <span><CheckCircle2 size={18} strokeWidth={1.9} aria-hidden="true" />Request details stay organized</span>
          </div>
          <Link to="/bookings">
            Start a booking
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </section>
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

export default Artisans;
