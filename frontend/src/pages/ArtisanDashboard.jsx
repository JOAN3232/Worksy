import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Star,
  WalletCards
} from "lucide-react";
import API from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import "../styles/WorksyMarketplace.css";

const formatBudget = (budget) => {
  const amount = Number(budget);

  if (Number.isNaN(amount)) {
    return budget || "Pending";
  }

  return `N${amount.toLocaleString()}`;
};

const formatDate = (date) => {
  if (!date) return "Recently";

  return new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
};

const getUserId = (user) => user?._id || user?.id;

const ArtisanDashboard = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const [assignedJobs, setAssignedJobs] = useState([]);
  const [openJobs, setOpenJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [applyingId, setApplyingId] = useState("");
  const [completingId, setCompletingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const firstName = user?.name?.split(" ")[0] || "Artisan";
  const initial = user?.name?.charAt(0)?.toUpperCase() || "A";
  const userId = getUserId(user);
  const appliedJobIds = useMemo(
    () => new Set(applications.map((application) => application.job?._id || application.job?.id || application.job)),
    [applications]
  );
  const availableJobs = useMemo(
    () => openJobs.filter((job) => !appliedJobIds.has(job._id || job.id)).slice(0, 4),
    [appliedJobIds, openJobs]
  );

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setMessage("");

    try {
      const requests = [
        API.get("/dashboard/artisan"),
        API.get("/jobs/assigned"),
        API.get("/jobs"),
        API.get("/applications/my-applications")
      ];

      if (userId) {
        requests.push(API.get(`/reviews/artisan/${userId}`));
      }

      const [statsResponse, assignedResponse, jobsResponse, applicationsResponse, reviewsResponse] = await Promise.all(requests);
      setStats(statsResponse.data);
      setAssignedJobs(assignedResponse.data);
      setOpenJobs(jobsResponse.data.filter((job) => job.status === "open"));
      setApplications(applicationsResponse.data);
      setReviews(reviewsResponse?.data || []);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load artisan workspace.");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDashboard();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchDashboard]);

  const handleApply = async (job) => {
    setApplyingId(job._id);
    setMessage("");

    try {
      await API.post("/applications/apply", {
        jobId: job._id,
        message: `Hello, I am available to help with ${job.title}.`
      });
      setMessage("Application submitted successfully.");
      await fetchDashboard();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not apply to this booking.");
    } finally {
      setApplyingId("");
    }
  };

  const handleCompleteJob = async (jobId) => {
    setCompletingId(jobId);
    setMessage("");

    try {
      await API.put(`/jobs/complete/${jobId}`);
      setMessage("Job marked as completed.");
      await fetchDashboard();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not complete this job.");
    } finally {
      setCompletingId("");
    }
  };

  return (
    <main className="artisan-workspace-page">
      <nav className="worksy-nav">
        <Link to="/artisan" className="worksy-logo" aria-label="Worksy artisan home">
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
          <Link to="/artisan" onClick={() => setMenuOpen(false)}>Studio</Link>
          <Link to="/jobs" onClick={() => setMenuOpen(false)}>Open Jobs</Link>
          <Link to="/my-jobs" onClick={() => setMenuOpen(false)}>Assigned</Link>
          <Link to="/artisans" onClick={() => setMenuOpen(false)}>Directory</Link>
          <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
        </div>

        <div className="worksy-nav-actions">
          <Link className="worksy-user" to="/profile">
            <span>{initial}</span>
            <small>{firstName}</small>
          </Link>
          <Link className="worksy-nav-cta" to="/jobs">Find Jobs</Link>
        </div>
      </nav>

      <section className="artisan-studio-hero">
        <div>
          <span>ARTISAN STUDIO</span>
          <h1>Good work wins better work, {firstName}.</h1>
          <p>Track assigned jobs, apply to open bookings, complete work, and build a reputation customers can trust.</p>
          <div>
            <Link to="/jobs">Browse open jobs</Link>
            <Link to="/profile">View profile</Link>
          </div>
        </div>
        <aside>
          <BadgeCheck size={28} strokeWidth={1.8} aria-hidden="true" />
          <strong>{stats?.averageRating ? stats.averageRating.toFixed(1) : "New"}</strong>
          <span>Average rating</span>
          <small>{stats?.totalReviews || 0} customer reviews</small>
        </aside>
      </section>

      <section className="artisan-studio-shell" aria-label="Artisan workspace">
        {(loading || message) && (
          <div className={message && !message.includes("successfully") && !message.includes("completed") ? "booking-detail-message error" : "booking-detail-message"}>
            {loading ? "Loading artisan workspace..." : message}
          </div>
        )}

        <div className="artisan-studio-stats">
          <article>
            <Star size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>Rating</span>
            <strong>{stats?.averageRating ? stats.averageRating.toFixed(1) : "New"}</strong>
          </article>
          <article>
            <Send size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>Applications</span>
            <strong>{stats?.totalApplications || applications.length}</strong>
          </article>
          <article>
            <BriefcaseBusiness size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>Assigned</span>
            <strong>{stats?.assignedJobs || assignedJobs.filter((job) => job.status === "assigned").length}</strong>
          </article>
          <article>
            <CheckCircle2 size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>Completed</span>
            <strong>{stats?.completedJobs || assignedJobs.filter((job) => job.status === "completed").length}</strong>
          </article>
        </div>

        <div className="artisan-studio-grid">
          <section className="artisan-studio-panel artisan-studio-main">
            <div className="artisan-studio-heading">
              <div>
                <span>ASSIGNED JOBS</span>
                <h2>Your active work</h2>
              </div>
              <Link to="/my-jobs">View all</Link>
            </div>

            <div className="artisan-job-list">
              {assignedJobs.length === 0 && <p>No assigned jobs yet. Apply to open bookings to start getting work.</p>}
              {assignedJobs.slice(0, 4).map((job) => (
                <article key={job._id}>
                  <div>
                    <span className={`artisan-job-status ${job.status}`}>{job.status}</span>
                    <h3>{job.title}</h3>
                    <p>{job.description}</p>
                  </div>
                  <div className="artisan-job-meta">
                    <span><MapPin size={15} strokeWidth={1.9} aria-hidden="true" />{job.location}</span>
                    <span><WalletCards size={15} strokeWidth={1.9} aria-hidden="true" />{formatBudget(job.budget)}</span>
                    <span><CalendarCheck size={15} strokeWidth={1.9} aria-hidden="true" />{formatDate(job.createdAt)}</span>
                  </div>
                  <div className="artisan-job-contact">
                    <strong>{job.contactName || job.customer?.name || "Customer"}</strong>
                    <a href={job.contactPhone ? `tel:${job.contactPhone}` : undefined} aria-disabled={!job.contactPhone}>
                      <Phone size={15} strokeWidth={1.9} aria-hidden="true" />
                      {job.contactPhone || "No phone added"}
                    </a>
                    <a href={job.contactEmail || job.customer?.email ? `mailto:${job.contactEmail || job.customer?.email}` : undefined} aria-disabled={!job.contactEmail && !job.customer?.email}>
                      <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                      {job.contactEmail || job.customer?.email || "No email added"}
                    </a>
                    {job.contactPhone && (
                      <a href={`https://wa.me/${job.contactPhone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                        <MessageCircle size={15} strokeWidth={1.9} aria-hidden="true" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                  <div className="artisan-job-actions">
                    <Link to={`/bookings/${job._id}`}>View details</Link>
                    {job.status === "assigned" && (
                      <button type="button" onClick={() => handleCompleteJob(job._id)} disabled={completingId === job._id}>
                        {completingId === job._id ? "Completing..." : "Mark completed"}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="artisan-studio-panel">
            <div className="artisan-studio-heading compact">
              <div>
                <span>OPEN BOOKINGS</span>
                <h2>Apply now</h2>
              </div>
            </div>

            <div className="artisan-opportunity-list">
              {availableJobs.length === 0 && <p>No new open bookings to apply for right now.</p>}
              {availableJobs.map((job) => (
                <article key={job._id}>
                  <strong>{job.title}</strong>
                  <span>{job.category} - {job.location}</span>
                  <small>{formatBudget(job.budget)}</small>
                  <button type="button" onClick={() => handleApply(job)} disabled={applyingId === job._id}>
                    {applyingId === job._id ? "Applying..." : "Apply"}
                    <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </aside>

          <section className="artisan-studio-panel">
            <div className="artisan-studio-heading compact">
              <div>
                <span>APPLICATIONS</span>
                <h2>Sent requests</h2>
              </div>
            </div>
            <div className="artisan-application-list">
              {applications.length === 0 && <p>No applications sent yet.</p>}
              {applications.slice(0, 4).map((application) => (
                <article key={application._id}>
                  <ShieldCheck size={18} strokeWidth={1.9} aria-hidden="true" />
                  <span>
                    <strong>{application.job?.title || "Booking"}</strong>
                    <small>{application.job?.status || "open"} - {formatDate(application.createdAt)}</small>
                  </span>
                </article>
              ))}
            </div>
          </section>

          <section className="artisan-studio-panel">
            <div className="artisan-studio-heading compact">
              <div>
                <span>REVIEWS</span>
                <h2>Customer trust</h2>
              </div>
            </div>
            <div className="artisan-review-list">
              {reviews.length === 0 && <p>No reviews yet. Completed, reviewed jobs will appear here.</p>}
              {reviews.slice(0, 3).map((review) => (
                <blockquote key={review._id}>
                  <strong>{Number(review.rating).toFixed(1)}</strong>
                  <p>{review.comment}</p>
                  <cite>{review.customer?.name || "Worksy customer"}</cite>
                </blockquote>
              ))}
            </div>
          </section>
        </div>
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
          <Link to="/artisan">Artisan Studio</Link>
        </div>
      </footer>
    </main>
  );
};

export default ArtisanDashboard;
