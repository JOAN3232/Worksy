import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  CalendarCheck,
  Clock3,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  WalletCards
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import API from "../api/axios";
import "../styles/WorksyMarketplace.css";

const formatDate = (date) => {
  if (!date) return "Recently";

  return new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
};

const getUserId = (profileUser, authUser) => profileUser?._id || profileUser?.id || authUser?._id || authUser?.id;

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileUser, setProfileUser] = useState(user);
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const role = profileUser?.role || user?.role || "customer";
  const firstName = profileUser?.name?.split(" ")[0] || user?.name?.split(" ")[0] || "Joan";
  const initial = profileUser?.name?.charAt(0)?.toUpperCase() || user?.name?.charAt(0)?.toUpperCase() || "J";
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
  const averageRating = role === "artisan"
    ? stats?.averageRating || 0
    : 0;
  const completedCount = stats?.completedJobs || jobs.filter((job) => job.status === "completed").length;
  const activeCount = role === "artisan"
    ? stats?.assignedJobs || jobs.filter((job) => job.status === "assigned").length
    : (stats?.openJobs || 0) + (stats?.assignedJobs || 0);
  const activity = useMemo(() => {
    if (jobs.length === 0) {
      return [
        {
          title: "Profile connected",
          detail: "Live account details are loading from your Worksy backend.",
          time: "Now"
        }
      ];
    }

    return jobs.slice(0, 4).map((job) => ({
      title: job.title,
      detail: `${job.category} booking is ${job.status}.`,
      time: formatDate(job.updatedAt || job.createdAt)
    }));
  }, [jobs]);
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setMessage("");

      try {
        const profileResponse = await API.get("/users/profile");
        const liveUser = profileResponse.data.user;
        const liveRole = liveUser?.role || user?.role || "customer";
        const liveUserId = getUserId(liveUser, user);
        setProfileUser(liveUser);

        const requests = [
          API.get(`/dashboard/${liveRole}`),
          API.get(liveRole === "artisan" ? "/jobs/assigned" : "/jobs/my-jobs")
        ];

        if (liveRole === "artisan" && liveUserId) {
          requests.push(API.get(`/reviews/artisan/${liveUserId}`));
        }

        const [statsResponse, jobsResponse, reviewsResponse] = await Promise.all(requests);
        setStats(statsResponse.data);
        setJobs(jobsResponse.data);
        setReviews(reviewsResponse?.data || []);
      } catch (err) {
        setMessage(err.response?.data?.message || "Could not load live profile data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  return (
    <main className="profile-market-page">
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

      <section className="profile-market-hero">
        <div>
          <span>WORKSY PROFILE</span>
          <h1>{profileUser?.name || "Worksy User"}</h1>
          <p>{role === "artisan" ? "Verified artisan profile" : "Customer account"} for booking, reviewing, and managing home-service work.</p>
          <div className="profile-hero-actions">
            <Link to="/bookings">View bookings</Link>
            <Link to="/artisans">Browse artisans</Link>
          </div>
        </div>
        <aside className="profile-identity-card">
          <div className="profile-avatar-xl" aria-hidden="true">{initial}</div>
          <span><BadgeCheck size={16} strokeWidth={2} aria-hidden="true" /> Verified account</span>
          <h2>{roleLabel}</h2>
          <p>Lagos, Nigeria</p>
        </aside>
      </section>

      <section className="profile-market-shell" aria-label="Profile overview">
        {(loading || message) && (
          <div className={message ? "booking-detail-message error" : "booking-detail-message"}>
            {loading ? "Loading live profile data..." : message}
          </div>
        )}

        <div className="profile-stat-grid">
          <article>
            <Star size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>Average rating</span>
            <strong>{averageRating ? averageRating.toFixed(1) : "New"}</strong>
          </article>
          <article>
            <CalendarCheck size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>Completed work</span>
            <strong>{completedCount}</strong>
          </article>
          <article>
            <ShieldCheck size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>{role === "artisan" ? "Reviews" : "Total bookings"}</span>
            <strong>{role === "artisan" ? stats?.totalReviews || reviews.length : stats?.totalJobs || jobs.length}</strong>
          </article>
          <article>
            <Clock3 size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>{role === "artisan" ? "Assigned" : "Active"}</span>
            <strong>{activeCount}</strong>
          </article>
        </div>

        <div className="profile-content-grid">
          <article className="profile-market-card profile-details-card">
            <div className="profile-card-heading">
              <span>INFORMATION</span>
              <h2>Account details</h2>
            </div>
            <dl className="profile-info-list">
              <div>
                <dt><Mail size={17} strokeWidth={1.9} aria-hidden="true" /> Email</dt>
                <dd>{profileUser?.email || user?.email || "user@worksy.app"}</dd>
              </div>
              <div>
                <dt><UserRound size={17} strokeWidth={1.9} aria-hidden="true" /> Role</dt>
                <dd>{roleLabel}</dd>
              </div>
              <div>
                <dt><BadgeCheck size={17} strokeWidth={1.9} aria-hidden="true" /> Status</dt>
                <dd>Verified</dd>
              </div>
              <div>
                <dt><MapPin size={17} strokeWidth={1.9} aria-hidden="true" /> Primary city</dt>
                <dd>Lagos</dd>
              </div>
            </dl>
          </article>

          <article className="profile-market-card profile-rating-card">
            <span>RATINGS</span>
            <strong>{averageRating ? averageRating.toFixed(1) : "New"}</strong>
            <p>{role === "artisan" ? "Average from customer reviews on completed jobs." : "Customer profiles build trust through completed bookings and clear reviews."}</p>
            <div>
              <span><Star size={15} strokeWidth={2} aria-hidden="true" /> {role === "artisan" ? `${stats?.totalReviews || reviews.length} reviews` : `${completedCount} completed`}</span>
              <span><WalletCards size={15} strokeWidth={2} aria-hidden="true" /> {role === "artisan" ? `${stats?.totalApplications || 0} applications` : `${stats?.totalJobs || jobs.length} bookings`}</span>
            </div>
          </article>

          <article className="profile-market-card profile-feedback-card">
            <div className="profile-card-heading">
              <span>REVIEWS</span>
              <h2>Recent feedback</h2>
            </div>
            <div className="profile-review-list">
              {(role === "artisan" ? reviews : []).length === 0 && (
                <blockquote>
                  <strong>Live</strong>
                  <p>{role === "artisan" ? "No customer reviews yet. Completed bookings will appear here once reviewed." : "Customer feedback appears for artisans after completed bookings are reviewed."}</p>
                  <cite>Worksy</cite>
                </blockquote>
              )}
              {role === "artisan" && reviews.slice(0, 3).map((review) => (
                <blockquote key={review._id || review.comment}>
                  <strong>{Number(review.rating).toFixed(1)}</strong>
                  <p>{review.comment}</p>
                  <cite>{review.customer?.name || "Worksy customer"}</cite>
                </blockquote>
              ))}
            </div>
          </article>

          <article className="profile-market-card profile-activity-card">
            <div className="profile-card-heading">
              <span>ACTIVITY</span>
              <h2>History</h2>
            </div>
            <div className="profile-timeline">
              {activity.map((item) => (
                <div key={item.title}>
                  <i aria-hidden="true" />
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.detail}</small>
                  </span>
                  <b>{item.time}</b>
                </div>
              ))}
            </div>
          </article>
        </div>

        <section className="profile-cta-panel">
          <div>
            <span><Sparkles size={17} strokeWidth={1.9} aria-hidden="true" /> Keep your profile active</span>
            <h2>Every booking, review, and completed job strengthens trust on Worksy.</h2>
          </div>
          <div className="profile-account-actions">
            <Link to="/bookings">Manage bookings</Link>
            <button type="button" onClick={handleLogout}>Logout</button>
          </div>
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

export default Profile;
