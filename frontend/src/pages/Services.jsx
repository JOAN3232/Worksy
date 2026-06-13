import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AirVent,
  BadgeCheck,
  Brush,
  CalendarCheck,
  CheckCircle2,
  Camera,
  ClipboardCheck,
  Clock3,
  Droplets,
  HeartPulse,
  Home,
  PawPrint,
  PhoneCall,
  PlugZap,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wrench
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import "../styles/WorksyMarketplace.css";

const serviceGroups = [
  {
    id: "ac",
    label: "AC Repair Services",
    Icon: AirVent,
    cards: [
      { title: "AC Repair Services", count: "15 Services", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80" },
      { title: "AC Installation", count: "12 Services", image: "https://images.unsplash.com/photo-1635424710928-0544e8512eae?auto=format&fit=crop&w=800&q=80" },
      { title: "Cooling Maintenance", count: "10 Services", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80" },
      { title: "Duct Cleaning", count: "08 Services", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80" },
      { title: "Indoor Air Service", count: "07 Services", image: "https://images.unsplash.com/photo-1603712725038-e9334ae8f39f?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "cleaning",
    label: "Cleaning Solution",
    Icon: Sparkles,
    cards: [
      { title: "House Cleaning", count: "18 Services", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80" },
      { title: "Office Cleaning", count: "11 Services", image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80" },
      { title: "Deep Cleaning", count: "09 Services", image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80" },
      { title: "Move-In Cleaning", count: "13 Services", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80" },
      { title: "Carpet Cleaning", count: "06 Services", image: "https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "beauty",
    label: "Beauty & Wellness",
    Icon: HeartPulse,
    cards: [
      { title: "Home Salon", count: "15 Services", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80" },
      { title: "Makeup Artist", count: "12 Services", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80" },
      { title: "Hair Styling", count: "14 Services", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80" },
      { title: "Massage Therapy", count: "07 Services", image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80" },
      { title: "Nail Care", count: "08 Services", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "moving",
    label: "Shifting & Moving",
    Icon: Truck,
    cards: [
      { title: "Home Shifting", count: "15 Services", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=800&q=80" },
      { title: "Office Relocation", count: "08 Services", image: "https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=800&q=80" },
      { title: "Furniture Moving", count: "11 Services", image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80" },
      { title: "Packing Support", count: "13 Services", image: "https://images.unsplash.com/photo-1605283176565-115e51cc5f95?auto=format&fit=crop&w=800&q=80" },
      { title: "Truck Booking", count: "09 Services", image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "electrical",
    label: "Home Electrical",
    Icon: PlugZap,
    cards: [
      { title: "Home Electrical", count: "16 Services", image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80" },
      { title: "Lighting Setup", count: "12 Services", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80" },
      { title: "Switch Repairs", count: "08 Services", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80" },
      { title: "Wiring Check", count: "10 Services", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80" },
      { title: "Panel Service", count: "07 Services", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "plumbing",
    label: "Plumbing Service",
    Icon: Droplets,
    cards: [
      { title: "Plumbing Service", count: "15 Services", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=800&q=80" },
      { title: "Pipe Repair", count: "10 Services", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80" },
      { title: "Bathroom Fittings", count: "09 Services", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80" },
      { title: "Leak Detection", count: "08 Services", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80" },
      { title: "Water Heater", count: "06 Services", image: "https://images.unsplash.com/photo-1595514535415-dae8970c0a7c?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "mechanic",
    label: "Home Mechanic",
    Icon: Wrench,
    cards: [
      { title: "Home Mechanic", count: "13 Services", image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=800&q=80" },
      { title: "Generator Repair", count: "09 Services", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" },
      { title: "Appliance Repair", count: "14 Services", image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80" },
      { title: "Tool Repair", count: "05 Services", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80" },
      { title: "Maintenance Visit", count: "08 Services", image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "personal",
    label: "Personal Care & Wellness",
    Icon: HeartPulse,
    cards: [
      { title: "Personal Care", count: "15 Services", image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=800&q=80" },
      { title: "Fitness Coach", count: "06 Services", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80" },
      { title: "Wellness Visit", count: "09 Services", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80" },
      { title: "Elderly Support", count: "08 Services", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80" },
      { title: "Nutrition Help", count: "05 Services", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "pet",
    label: "Pet Services",
    Icon: PawPrint,
    cards: [
      { title: "Pet Grooming", count: "09 Services", image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80" },
      { title: "Pet Sitting", count: "06 Services", image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80" },
      { title: "Vet Visit Support", count: "05 Services", image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80" },
      { title: "Pet Walking", count: "08 Services", image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=800&q=80" },
      { title: "Pet Training", count: "04 Services", image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "events",
    label: "Events & Photography",
    Icon: Camera,
    cards: [
      { title: "Event Photography", count: "12 Services", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" },
      { title: "Birthday Setup", count: "08 Services", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80" },
      { title: "Videography", count: "06 Services", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80" },
      { title: "Decor Service", count: "09 Services", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80" },
      { title: "Event Planning", count: "07 Services", image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=800&q=80" }
    ]
  }
];

const bookingSteps = [
  {
    Icon: ClipboardCheck,
    title: "Choose a Service",
    text: "Pick the category that matches the work and share the details we need to brief artisans properly."
  },
  {
    Icon: BadgeCheck,
    title: "Review Trusted Offers",
    text: "Compare available professionals by skill fit, response time, profile strength, and service notes."
  },
  {
    Icon: CalendarCheck,
    title: "Book With Confidence",
    text: "Confirm your preferred artisan, agree a schedule, and keep the request organized in your dashboard."
  }
];

const serviceStats = [
  { value: "2k+", label: "service requests handled" },
  { value: "4.8", label: "average customer rating" },
  { value: "24h", label: "typical artisan response" }
];

const assuranceItems = [
  { Icon: ShieldCheck, label: "Verified profiles" },
  { Icon: Clock3, label: "Fast scheduling" },
  { Icon: Star, label: "Reviewed quality" }
];

const Services = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState(serviceGroups[0].id);
  const firstName = user?.name?.split(" ")[0] || "Joan";
  const initial = user?.name?.charAt(0)?.toUpperCase() || "J";
  const activeService = serviceGroups.find((service) => service.id === activeServiceId) || serviceGroups[0];
  const ActiveServiceIcon = activeService.Icon || Brush;

  return (
    <main className="services-page">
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
        <h1>Service</h1>
        <nav className="services-breadcrumb" aria-label="Breadcrumb">
          <Link to="/customer">
            <Home size={13} strokeWidth={1.8} aria-hidden="true" />
            Home
          </Link>
          <span aria-hidden="true">{"\u2022"}</span>
          <span aria-current="page">Service</span>
        </nav>
      </section>

      <section className="service-selector-section" aria-label="Browse services by category">
        <aside className="service-selector-list" aria-label="Service categories">
          {serviceGroups.map((service) => (
            <button
              className={activeService.id === service.id ? "active" : ""}
              type="button"
              key={service.id}
              onClick={() => setActiveServiceId(service.id)}
            >
              {service.label}
            </button>
          ))}
        </aside>

        <div className="service-selector-results">
          <h2>{activeService.label}</h2>
          <div className="service-showcase-grid">
            {activeService.cards.map((card) => (
              <Link className="service-showcase-card" to="/bookings" key={card.title}>
                <img src={card.image} alt={card.title} />
                <div className="service-showcase-meta">
                  <i className="service-showcase-icon" aria-hidden="true">
                    <ActiveServiceIcon size={24} strokeWidth={1.7} />
                  </i>
                  <span className="service-showcase-copy">
                    <b>{card.title}</b>
                    <small>{card.count}</small>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="service-care-section" aria-label="How Worksy service booking works">
        <div className="service-care-copy">
          <span>CONCIERGE SERVICE FLOW</span>
          <h2>Book dependable home help without chasing calls.</h2>
          <p>
            Worksy keeps the service process calm: describe the job, compare available artisans,
            then manage the request from one clear workspace.
          </p>
          <div className="service-care-actions">
            <Link to="/bookings">Start a Request</Link>
            <Link to="/artisans">View Artisans</Link>
          </div>
        </div>

        <div className="service-care-panel">
          <div className="service-step-grid">
            {bookingSteps.map(({ Icon, title, text }) => (
              <article key={title}>
                <i aria-hidden="true">
                  <Icon size={24} strokeWidth={1.7} />
                </i>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div className="service-stat-strip">
            {serviceStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="service-assurance-list">
            {assuranceItems.map(({ Icon, label }) => (
              <span key={label}>
                <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="service-priority-section" aria-label="Priority service support">
        <div className="service-priority-media">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1100&q=85"
            alt="Customer support team coordinating home service bookings"
          />
          <div>
            <strong>Priority Desk</strong>
            <span>Guided booking support for urgent service needs.</span>
          </div>
        </div>

        <div className="service-priority-copy">
          <span>WORKSY PREMIUM SUPPORT</span>
          <h2>Need help choosing the right artisan?</h2>
          <p>
            Tell us what you need done and we will help you shape the request clearly,
            compare options, and move faster from browsing to booking.
          </p>

          <div className="service-priority-list">
            {[
              "Service request review before posting",
              "Clear artisan comparison from one dashboard",
              "Helpful reminders from request to completion"
            ].map((item) => (
              <span key={item}>
                <CheckCircle2 size={18} strokeWidth={1.8} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>

          <div className="service-priority-actions">
            <Link to="/bookings">
              <PhoneCall size={18} strokeWidth={1.8} aria-hidden="true" />
              Talk to Support
            </Link>
            <Link to="/profile">Manage Profile</Link>
          </div>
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
          <Link to="/customer">Help Center</Link>
        </div>
      </footer>
    </main>
  );
};

export default Services;
