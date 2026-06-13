import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Pencil,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Trash2,
  ShieldCheck,
  UserRound,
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

const formatStatus = (status) => {
  if (!status) return "Open";
  return status.charAt(0).toUpperCase() + status.slice(1);
};

const makeEditForm = (booking) => ({
  title: booking?.title || "",
  category: booking?.category || "",
  location: booking?.location || "",
  budget: booking?.budget || "",
  description: booking?.description || "",
  contactName: booking?.contactName || booking?.customer?.name || "",
  contactPhone: booking?.contactPhone || "",
  contactEmail: booking?.contactEmail || booking?.customer?.email || "",
  contactPreference: booking?.contactPreference || "phone"
});

const initialReviewForm = {
  rating: "5",
  comment: ""
};

const BookingDetails = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState(null);
  const [applications, setApplications] = useState([]);
  const [editForm, setEditForm] = useState(makeEditForm(null));
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [applicationsLoading, setApplicationsLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [acceptingId, setAcceptingId] = useState("");
  const [reviewForm, setReviewForm] = useState(initialReviewForm);
  const [existingReview, setExistingReview] = useState(null);
  const [reviewNotice, setReviewNotice] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const firstName = user?.name?.split(" ")[0] || "Joan";
  const initial = user?.name?.charAt(0)?.toUpperCase() || "J";

  useEffect(() => {
    const fetchBooking = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await API.get(`/jobs/${bookingId}`);
        setBooking(response.data);
        setEditForm(makeEditForm(response.data));

        if (user?.role === "customer") {
          setApplicationsLoading(true);
          const applicationsResponse = await API.get(`/applications/job/${bookingId}`);
          setApplications(applicationsResponse.data);

          if (response.data.status === "completed") {
            const reviewResponse = await API.get(`/reviews/job/${bookingId}`);
            setExistingReview(reviewResponse.data.review);
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || "Could not load this booking.");
      } finally {
        setLoading(false);
        setApplicationsLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId, user?.role]);

  const statusTone = booking?.status || "open";
  const canManage = user?.role === "customer" && booking?.status === "open";
  const artisanName = booking?.artisan?.name || "Awaiting artisan";
  const customerName = booking?.customer?.name || firstName;
  const createdDate = booking?.createdAt
    ? new Date(booking.createdAt).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })
    : "Recently created";
  const updatedDate = booking?.updatedAt
    ? new Date(booking.updatedAt).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })
    : createdDate;
  const contactName = booking?.contactName || booking?.customer?.name || customerName;
  const contactPhone = booking?.contactPhone || "";
  const contactEmail = booking?.contactEmail || booking?.customer?.email || "";
  const contactPreference = booking?.contactPreference
    ? booking.contactPreference.charAt(0).toUpperCase() + booking.contactPreference.slice(1)
    : "Phone";

  const handleEditChange = (event) => {
    setEditForm({ ...editForm, [event.target.name]: event.target.value });
  };

  const handleUpdateBooking = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const response = await API.put(`/jobs/${bookingId}`, {
        ...editForm,
        budget: Number(editForm.budget)
      });
      setBooking(response.data.job);
      setEditForm(makeEditForm(response.data.job));
      setIsEditing(false);
      setNotice("Booking updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update this booking.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBooking = async () => {
    const confirmed = window.confirm("Delete this booking? This cannot be undone.");

    if (!confirmed) return;

    setDeleting(true);
    setError("");
    setNotice("");

    try {
      await API.delete(`/jobs/${bookingId}`);
      navigate("/bookings");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete this booking.");
    } finally {
      setDeleting(false);
    }
  };

  const handleAcceptApplication = async (applicationId) => {
    setAcceptingId(applicationId);
    setError("");
    setNotice("");

    try {
      const response = await API.put(`/applications/accept/${applicationId}`);
      setBooking(response.data.job);
      setEditForm(makeEditForm(response.data.job));
      setNotice("Artisan accepted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not accept this artisan.");
    } finally {
      setAcceptingId("");
    }
  };

  const handleCompleteBooking = async () => {
    setCompleting(true);
    setError("");
    setNotice("");

    try {
      const response = await API.put(`/jobs/customer-complete/${bookingId}`);
      setBooking(response.data.job);
      setEditForm(makeEditForm(response.data.job));
      setExistingReview(null);
      setNotice("Booking marked as completed.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not complete this booking.");
    } finally {
      setCompleting(false);
    }
  };

  const handleReviewChange = (event) => {
    setReviewForm({ ...reviewForm, [event.target.name]: event.target.value });
  };

  const handleCreateReview = async (event) => {
    event.preventDefault();
    setReviewing(true);
    setError("");
    setNotice("");
    setReviewNotice("");

    try {
      const response = await API.post("/reviews", {
        jobId: bookingId,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment
      });
      setReviewForm(initialReviewForm);
      setExistingReview(response.data.review);
      setReviewNotice("Review submitted successfully.");
      setNotice("Review submitted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit this review.");
    } finally {
      setReviewing(false);
    }
  };

  return (
    <main className="booking-details-page">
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

      <section className="booking-detail-hero">
        <Link to="/bookings">
          <ArrowLeft size={17} strokeWidth={1.9} aria-hidden="true" />
          Back to bookings
        </Link>
        <span>BOOKING DETAILS</span>
        {loading && <h1>Loading booking...</h1>}
        {!loading && error && <h1>Booking unavailable</h1>}
        {!loading && booking && <h1>{booking.title}</h1>}
      </section>

      {(error || notice) && (
        <div className={error ? "booking-detail-message error" : "booking-detail-message"}>
          {error || notice}
        </div>
      )}

      {booking && (
        <section className="booking-detail-shell" aria-label="Booking details">
          <article className="booking-detail-card">
            <div className="booking-detail-topline">
              <span>{booking.category}</span>
              <b className={`booking-status ${statusTone}`}>{formatStatus(booking.status)}</b>
            </div>

            {canManage && (
              <div className="booking-detail-actions">
                <button type="button" onClick={() => setIsEditing((current) => !current)}>
                  <Pencil size={16} strokeWidth={1.8} aria-hidden="true" />
                  {isEditing ? "Close editor" : "Edit booking"}
                </button>
                <button type="button" onClick={handleDeleteBooking} disabled={deleting}>
                  <Trash2 size={16} strokeWidth={1.8} aria-hidden="true" />
                  {deleting ? "Deleting..." : "Delete booking"}
                </button>
              </div>
            )}

            {user?.role === "customer" && booking.status === "assigned" && (
              <div className="booking-complete-panel">
                <div>
                  <CheckCircle2 size={22} strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    <strong>Ready to close this booking?</strong>
                    <small>Mark it completed once the artisan has finished the work.</small>
                  </span>
                </div>
                <button type="button" onClick={handleCompleteBooking} disabled={completing}>
                  {completing ? "Completing..." : "Mark as completed"}
                </button>
              </div>
            )}

            {isEditing ? (
              <form className="booking-detail-edit" onSubmit={handleUpdateBooking}>
                <label>
                  Title
                  <input name="title" value={editForm.title} onChange={handleEditChange} required />
                </label>
                <label>
                  Category
                  <input name="category" value={editForm.category} onChange={handleEditChange} required />
                </label>
                <label>
                  Location
                  <input name="location" value={editForm.location} onChange={handleEditChange} required />
                </label>
                <label>
                  Budget
                  <input name="budget" type="number" min="1" value={editForm.budget} onChange={handleEditChange} required />
                </label>
                <label className="booking-detail-edit-description">
                  Description
                  <textarea name="description" value={editForm.description} onChange={handleEditChange} required />
                </label>
                <label>
                  Contact name
                  <input name="contactName" value={editForm.contactName} onChange={handleEditChange} required />
                </label>
                <label>
                  Phone number
                  <input name="contactPhone" type="tel" value={editForm.contactPhone} onChange={handleEditChange} required />
                </label>
                <label>
                  Email address
                  <input name="contactEmail" type="email" value={editForm.contactEmail} onChange={handleEditChange} />
                </label>
                <label>
                  Preferred contact
                  <select name="contactPreference" value={editForm.contactPreference} onChange={handleEditChange}>
                    <option value="phone">Phone call</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                  </select>
                </label>
                <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
              </form>
            ) : (
              <p>{booking.description}</p>
            )}

            <div className="booking-detail-metrics">
              <div>
                <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>Location</span>
                <strong>{booking.location}</strong>
              </div>
              <div>
                <WalletCards size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>Budget</span>
                <strong>{formatBudget(booking.budget)}</strong>
              </div>
              <div>
                <CalendarCheck size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>Created</span>
                <strong>{createdDate}</strong>
              </div>
            </div>

            <div className="booking-detail-people">
              <div>
                <i aria-hidden="true"><UserRound size={20} strokeWidth={1.8} /></i>
                <span>
                  <small>Customer</small>
                  <strong>{customerName}</strong>
                </span>
              </div>
              <div>
                <i aria-hidden="true"><ShieldCheck size={20} strokeWidth={1.8} /></i>
                <span>
                  <small>Assigned artisan</small>
                  <strong>{artisanName}</strong>
                </span>
              </div>
            </div>

            <section className="booking-contact-panel" aria-label="Customer contact information">
              <div>
                <span>CUSTOMER CONTACT</span>
                <h2>{contactName}</h2>
                <p>Preferred contact: {contactPreference}</p>
              </div>
              <div className="booking-contact-grid">
                <a href={contactPhone ? `tel:${contactPhone}` : undefined} aria-disabled={!contactPhone}>
                  <Phone size={18} strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    <small>Phone</small>
                    <strong>{contactPhone || "No phone added"}</strong>
                  </span>
                </a>
                <a href={contactEmail ? `mailto:${contactEmail}` : undefined} aria-disabled={!contactEmail}>
                  <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    <small>Email</small>
                    <strong>{contactEmail || "No email added"}</strong>
                  </span>
                </a>
                {contactPhone && (
                  <a href={`https://wa.me/${contactPhone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                    <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      <small>WhatsApp</small>
                      <strong>Message customer</strong>
                    </span>
                  </a>
                )}
              </div>
            </section>

            {user?.role === "customer" && (
              <section className="booking-applications-panel" aria-label="Artisan applications">
                <div>
                  <span>ARTISAN APPLICATIONS</span>
                  <h2>Choose who handles this booking</h2>
                </div>

                {applicationsLoading && <p>Loading applications...</p>}

                {!applicationsLoading && applications.length === 0 && (
                  <p>No artisans have applied yet. Once they do, you can accept one here.</p>
                )}

                {!applicationsLoading && applications.map((application) => (
                  <article key={application._id}>
                    <div>
                      <i aria-hidden="true">{application.artisan?.name?.slice(0, 1) || "A"}</i>
                      <span>
                        <strong>{application.artisan?.name || "Artisan"}</strong>
                        <small>{application.artisan?.email || "Verified Worksy artisan"}</small>
                      </span>
                    </div>
                    <p>{application.message}</p>
                    <button
                      type="button"
                      disabled={booking.status !== "open" || acceptingId === application._id}
                      onClick={() => handleAcceptApplication(application._id)}
                    >
                      {acceptingId === application._id ? "Accepting..." : booking.status === "open" ? "Accept artisan" : "Booking assigned"}
                    </button>
                  </article>
                ))}
              </section>
            )}

            {user?.role === "customer" && booking.status === "completed" && booking.artisan && (
              <section className="booking-review-panel" aria-label="Leave a review">
                <div>
                  <span>LEAVE A REVIEW</span>
                  <h2>How was your service?</h2>
                  <p>
                    {existingReview
                      ? "You have already reviewed this booking."
                      : "Your review will help future customers choose trusted artisans."}
                  </p>
                </div>
                {(reviewNotice || existingReview) && (
                  <div className="booking-review-success">
                    <CheckCircle2 size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span>{reviewNotice || "Review already submitted."}</span>
                  </div>
                )}

                {existingReview ? (
                  <div className="booking-review-existing">
                    <strong>{existingReview.rating}/5</strong>
                    <p>{existingReview.comment}</p>
                  </div>
                ) : (
                  <form onSubmit={handleCreateReview}>
                    <label>
                      Rating
                      <select name="rating" value={reviewForm.rating} onChange={handleReviewChange}>
                        <option value="5">5 - Excellent</option>
                        <option value="4">4 - Very good</option>
                        <option value="3">3 - Good</option>
                        <option value="2">2 - Fair</option>
                        <option value="1">1 - Poor</option>
                      </select>
                    </label>
                    <label>
                      Comment
                      <textarea
                        name="comment"
                        value={reviewForm.comment}
                        onChange={handleReviewChange}
                        placeholder="Share what went well..."
                        required
                      />
                    </label>
                    <button type="submit" disabled={reviewing}>
                      <Star size={16} strokeWidth={1.8} aria-hidden="true" />
                      {reviewing ? "Submitting..." : "Submit review"}
                    </button>
                  </form>
                )}
              </section>
            )}
          </article>

          <aside className="booking-detail-side">
            <span>STATUS TIMELINE</span>
            <h2>Progress</h2>
            <div className="booking-timeline">
              <div className="active">
                <i aria-hidden="true" />
                <span>
                  <strong>Request created</strong>
                  <small>{createdDate}</small>
                </span>
              </div>
              <div className={booking.status === "assigned" || booking.status === "completed" ? "active" : ""}>
                <i aria-hidden="true" />
                <span>
                  <strong>Artisan assigned</strong>
                  <small>{booking.artisan ? artisanName : "Waiting for assignment"}</small>
                </span>
              </div>
              <div className={booking.status === "completed" ? "active" : ""}>
                <i aria-hidden="true" />
                <span>
                  <strong>Completed</strong>
                  <small>{booking.status === "completed" ? updatedDate : "Not completed yet"}</small>
                </span>
              </div>
            </div>

            <div className="booking-detail-note">
              <Clock3 size={21} strokeWidth={1.8} aria-hidden="true" />
              <p>Keep this page for status, artisan assignment, budget, and request details.</p>
            </div>
          </aside>
        </section>
      )}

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

export default BookingDetails;
