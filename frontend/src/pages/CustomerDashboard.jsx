import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "../styles/WorksyMarketplace.css";

const popularServices = [
  { title: "Electric & Plumbing", type: "electric" },
  { title: "Car Mechanic", type: "mechanic" },
  { title: "AC Repair Services", type: "ac" },
  { title: "Cleaning Solution", type: "cleaning" },
  { title: "Beauty & Wellness", type: "beauty" },
  { title: "Home Shifting", type: "moving" },
  { title: "Painting Service", type: "painting" },
  { title: "Carpentry Works", type: "carpentry" },
  { title: "Generator Repair", type: "generator" },
  { title: "Appliance Repair", type: "appliance" },
  { title: "Laundry Service", type: "laundry" },
  { title: "Pest Control", type: "pest" }
];

const recommendedServices = [
  { title: "Plumbing & Sanitary Services", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=700&q=80" },
  { title: "House Cleaning Services", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80" },
  { title: "Home Shifting Services", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=700&q=80" },
  { title: "AC Repair Services", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=700&q=80" },
  { title: "Home Electrical Repairs", rating: "4.6", reviews: "121 Review", price: "From $90", image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=700&q=80" },
  { title: "Home Painting Services", rating: "4.7", reviews: "98 Review", price: "From $120", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=700&q=80" },
  { title: "Furniture Assembly", rating: "4.6", reviews: "88 Review", price: "From $75", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80" },
  { title: "Appliance Repair", rating: "4.5", reviews: "112 Review", price: "From $85", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80" }
];

const homeServices = [
  { title: "Washing Machine Repair", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=700&q=80" },
  { title: "Plumbing & Sanitary Services", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=700&q=80" },
  { title: "House Cleaning Services", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80" },
  { title: "Home Shifting Services", rating: "4.5", reviews: "154 Review", price: "From $100", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=700&q=80" },
  { title: "AC Repair Services", rating: "4.6", reviews: "128 Review", price: "From $100", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=700&q=80" },
  { title: "Furniture Assembly", rating: "4.6", reviews: "96 Review", price: "From $80", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80" }
];

const trendingServices = [
  { title: "Plumbing & Sanitary Services", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80" },
  { title: "Plumbing & Sanitary Services", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=700&q=80" },
  { title: "Plumbing & Sanitary Services", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=700&q=80" },
  { title: "Plumbing & Sanitary Services", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=700&q=80" },
  { title: "Plumbing & Sanitary Services", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=700&q=80" },
  { title: "Plumbing & Sanitary Services", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=700&q=80" }
];

const trendingCategories = [
  "House Cleaning",
  "Deep Cleaning",
  "Pest Control",
  "Plumbing Services",
  "Car Mechanic",
  "Home Painting",
  "Furniture Assembly",
  "Handyman",
  "Home Renovation",
  "Home Salon"
];

const testimonials = [
  {
    company: "Great Software Service Company",
    text: "Feel free to customize the key features based on the services and strategies you offer in each plan. This breakdown helps various potential clients understand Worksy better.",
    name: "Mr. Daniel Scott",
    role: "Founder at Egenslab",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80"
  },
  {
    company: "Trusted Home Service Client",
    text: "Worksy helped me compare artisans, review applications, and book a reliable professional without losing track of the request.",
    name: "Ada Williams",
    role: "Homeowner",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80"
  },
  {
    company: "Premium Repair Customer",
    text: "The platform made the whole service process calmer, clearer, and easier to manage from the first quote to the final review.",
    name: "Tomi Balogun",
    role: "Customer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80"
  }
];

const makeServiceImage = (markup) => `data:image/svg+xml;utf8,${encodeURIComponent(markup)}`;

const serviceImages = {
  cleaning: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#FFF3E8"/>
      <path d="M28 39h26v34H28z" fill="#55B8F0" stroke="#11120D" stroke-width="4"/>
      <path d="M52 27h13v46H52z" fill="#F6C84F" stroke="#11120D" stroke-width="4"/>
      <path d="M58 65c14 2 24 10 27 24H45c1-11 5-19 13-24Z" fill="#F6C84F" stroke="#11120D" stroke-width="4"/>
      <path d="M18 34c5-8 13-8 18 0M20 19h4M74 18h5" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  beauty: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#FFF1F3"/>
      <circle cx="45" cy="42" r="18" fill="#FFD6A8" stroke="#11120D" stroke-width="4"/>
      <path d="M25 43c2-18 14-28 30-24 11 3 17 11 18 22-9-12-25-14-37-5-5 4-8 7-11 7Z" fill="#8FC8F0" stroke="#11120D" stroke-width="4"/>
      <path d="M28 76c4-12 14-18 28-18s24 6 28 18H28Z" fill="#F4A7B5" stroke="#11120D" stroke-width="4"/>
      <path d="M35 49c6 5 14 5 20 0" fill="none" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
      <path d="M72 45h12v18H72z" fill="#F6C84F" stroke="#11120D" stroke-width="4"/>
    </svg>
  `),
  moving: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#F3F6EA"/>
      <path d="M20 49 48 25l28 24-6 7-22-19-22 19Z" fill="#FF8CA0" stroke="#11120D" stroke-width="4"/>
      <path d="M30 50h36v27H30z" fill="#FFFBF4" stroke="#11120D" stroke-width="4"/>
      <path d="M42 57h13v20H42z" fill="#70BFEA" stroke="#11120D" stroke-width="4"/>
      <path d="M20 29c-6 13 0 27 12 33M77 68c6-13 0-27-12-33" fill="none" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  electric: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#FFF7D8"/>
      <path d="M38 18h20v18H38z" fill="#F6C84F" stroke="#11120D" stroke-width="4"/>
      <path d="M31 36h35v35H31z" fill="#FFD6A8" stroke="#11120D" stroke-width="4"/>
      <path d="M28 67h41v14H28z" fill="#F59A3D" stroke="#11120D" stroke-width="4"/>
      <path d="M47 36v45M77 43c8 7 8 17 0 25M22 76c8-9 8-17 0-26" fill="none" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  mechanic: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#EDF7FC"/>
      <circle cx="38" cy="39" r="17" fill="#FFD6A8" stroke="#11120D" stroke-width="4"/>
      <path d="M20 39c0-15 10-24 23-24s23 9 23 24H20Z" fill="#55B8F0" stroke="#11120D" stroke-width="4"/>
      <path d="M21 61h42v19H21z" fill="#F59A3D" stroke="#11120D" stroke-width="4"/>
      <path d="M58 66h25l7 8v7H62z" fill="#FF8CA0" stroke="#11120D" stroke-width="4"/>
      <circle cx="68" cy="81" r="5" fill="#11120D"/><circle cx="86" cy="81" r="5" fill="#11120D"/>
    </svg>
  `),
  ac: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#F3F0E8"/>
      <path d="M38 22h42v23H38z" fill="#E7EEF2" stroke="#11120D" stroke-width="4"/>
      <path d="M46 51h26M50 58h18" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 65c17-8 30-11 42-4l-5 13c-13-5-24 0-34 7Z" fill="#FFD6A8" stroke="#11120D" stroke-width="4"/>
      <circle cx="31" cy="42" r="14" fill="#93D862" stroke="#11120D" stroke-width="4"/>
      <path d="m24 42 5 5 9-11" fill="none" stroke="#11120D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `),
  painting: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#FFF1E8"/>
      <path d="M21 29h46v18H21z" fill="#FF8CA0" stroke="#11120D" stroke-width="4"/>
      <path d="M63 32h10c6 0 10 4 10 10s-4 10-10 10H48" fill="none" stroke="#11120D" stroke-width="4"/>
      <path d="M39 47h17v34H39z" fill="#F6C84F" stroke="#11120D" stroke-width="4"/>
      <path d="M30 72c10-8 25-8 35 0" fill="none" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  carpentry: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#F4EFE4"/>
      <path d="M22 63h52v16H22z" fill="#C99B63" stroke="#11120D" stroke-width="4"/>
      <path d="M32 30h18v33H32z" fill="#E3B273" stroke="#11120D" stroke-width="4"/>
      <path d="M54 34l18 18-8 8-18-18z" fill="#70BFEA" stroke="#11120D" stroke-width="4"/>
      <path d="M24 24h14M58 22h12" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  generator: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#EFF5FF"/>
      <path d="M24 42h48v31H24z" fill="#70BFEA" stroke="#11120D" stroke-width="4"/>
      <path d="M32 32h32v10H32z" fill="#F6C84F" stroke="#11120D" stroke-width="4"/>
      <circle cx="38" cy="74" r="7" fill="#11120D"/>
      <circle cx="66" cy="74" r="7" fill="#11120D"/>
      <path d="M36 54h16M60 54h4" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  appliance: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#F1F8F1"/>
      <path d="M30 18h38v60H30z" fill="#E7EEF2" stroke="#11120D" stroke-width="4"/>
      <circle cx="49" cy="55" r="15" fill="#93D862" stroke="#11120D" stroke-width="4"/>
      <path d="M38 28h20M62 28h2" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
      <path d="M42 55c5 5 11 5 16 0" fill="none" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  laundry: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#EEF8FF"/>
      <path d="M27 20h42v58H27z" fill="#FFFBF4" stroke="#11120D" stroke-width="4"/>
      <circle cx="48" cy="55" r="17" fill="#70BFEA" stroke="#11120D" stroke-width="4"/>
      <path d="M36 31h14M58 31h2" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 55c8-7 16 7 24 0" fill="none" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
  pest: makeServiceImage(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="28" fill="#FFF7D8"/>
      <ellipse cx="48" cy="54" rx="18" ry="22" fill="#F59A3D" stroke="#11120D" stroke-width="4"/>
      <circle cx="48" cy="29" r="11" fill="#93D862" stroke="#11120D" stroke-width="4"/>
      <path d="M30 45 18 36M66 45l12-9M29 62l-13 5M67 62l13 5M42 24l-8-9M54 24l8-9" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
      <path d="M43 51h10M43 62h10" stroke="#11120D" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `)
};

const ServiceArt = ({ type }) => (
  <img className="service-art" src={serviceImages[type] || serviceImages.cleaning} alt="" aria-hidden="true" />
);

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const recommendedRef = useRef(null);
  const homeRef = useRef(null);
  const feedbackRef = useRef(null);

  const scrollPopularServices = (direction) => {
    const carousel = document.querySelector(".popular .service-carousel");
    carousel?.scrollBy({ left: direction * 384, behavior: "smooth" });
  };

  const scrollRecommended = (direction) => {
    recommendedRef.current?.scrollBy({ left: direction * 430, behavior: "smooth" });
  };

  const scrollHomeServices = (direction) => {
    homeRef.current?.scrollBy({ left: direction * 430, behavior: "smooth" });
  };

  const scrollFeedback = (direction) => {
    feedbackRef.current?.scrollBy({ left: direction * 760, behavior: "smooth" });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const carousel = recommendedRef.current;
      if (!carousel) return;

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (carousel.scrollLeft >= maxScroll - 12) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: 430, behavior: "smooth" });
      }
    }, 4200);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const carousel = feedbackRef.current;
      if (!carousel) return;

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (carousel.scrollLeft >= maxScroll - 12) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: 760, behavior: "smooth" });
      }
    }, 4800);

    return () => clearInterval(timer);
  }, []);

  const firstName = user?.name?.split(" ")[0] || "Joan";
  const initial = user?.name?.charAt(0)?.toUpperCase() || "J";

  return (
    <main className="worksy-page">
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

      <section className="worksy-hero" id="home">
        <div className="hero-float hero-float-moving" aria-hidden="true">
          <ServiceArt type="moving" />
        </div>
        <div className="hero-float hero-float-cleaning" aria-hidden="true">
          <ServiceArt type="cleaning" />
        </div>
        <div className="hero-float hero-float-mechanic" aria-hidden="true">
          <ServiceArt type="mechanic" />
        </div>
        <div className="hero-float hero-float-beauty" aria-hidden="true">
          <ServiceArt type="beauty" />
        </div>

        <div className="worksy-hero-copy">
          <p className="worksy-pill">On Demand Service Marketplace</p>
          <h1>
            From Cleaning To Repairs
            <br />
            We Handle It All
          </h1>
          <span className="hero-swoosh" aria-hidden="true" />
          <p className="worksy-hero-text">
            Book trusted artisans, compare service requests, and manage home repairs from one clean workspace.
          </p>
          <div className="worksy-hero-actions">
            <Link to="/bookings">Request a Service</Link>
            <a href="#services">Browse Services</a>
          </div>
        </div>

        <div className="worksy-search-wrap">
          <form className="worksy-search">
            <div className="worksy-location">
              <span className="location-icon" aria-hidden="true" />
              <span>Location</span>
              <strong>Lagos</strong>
            </div>
            <span className="worksy-divider" />
            <label>
              <span className="search-icon" aria-hidden="true" />
              <input type="search" placeholder="Plumbing, painting, electrical" />
            </label>
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      <section className="worksy-section popular" id="services">
        <div className="popular-heading">
          <div>
            <span>POPULAR SERVICES</span>
            <h2>Popular Services</h2>
          </div>
          <a href="#services">View All Service {">"}</a>
        </div>

        <div className="popular-carousel-wrap">
          <button className="popular-arrow prev" type="button" aria-label="Previous services" onClick={() => scrollPopularServices(-1)}>‹</button>
          <div className="service-carousel">
            {popularServices.map((service) => (
              <article className="category-card" key={service.title}>
                <ServiceArt type={service.type} />
                <h3>{service.title}</h3>
              </article>
            ))}
          </div>
          <button className="popular-arrow next" type="button" aria-label="Next services" onClick={() => scrollPopularServices(1)}>›</button>
        </div>
      </section>

      <section className="worksy-section">
        <div className="recommended-heading">
          <h2>Recommended</h2>
          <Link to="/bookings">View All Service {">"}</Link>
        </div>

        <div className="recommended-carousel-wrap">
          <button className="recommended-arrow prev" type="button" aria-label="Previous recommended services" onClick={() => scrollRecommended(-1)}>‹</button>
          <div className="recommended-carousel" ref={recommendedRef}>
            {recommendedServices.map((service) => (
              <article className="recommended-card" key={service.title}>
                <img src={service.image} alt={service.title} />
                <div>
                  <h3>{service.title}</h3>
                  <p><span>★</span> <strong>{service.rating}</strong> ({service.reviews})</p>
                  <b>{service.price}</b>
                </div>
              </article>
            ))}
          </div>
          <button className="recommended-arrow next" type="button" aria-label="Next recommended services" onClick={() => scrollRecommended(1)}>›</button>
        </div>
      </section>

      <section className="home-services">
        <div className="home-services-heading">
          <h2>For Your Home</h2>
          <div>
            <button type="button" aria-label="Previous home services" onClick={() => scrollHomeServices(-1)}>‹</button>
            <button type="button" aria-label="Next home services" onClick={() => scrollHomeServices(1)}>›</button>
          </div>
        </div>

        <div className="home-services-carousel" ref={homeRef}>
          {homeServices.map((service) => (
            <article className="home-service-card" key={service.title}>
              <img src={service.image} alt={service.title} />
              <div>
                <h3>{service.title}</h3>
                <p><span>★</span> <strong>{service.rating}</strong> ({service.reviews})</p>
                <b>{service.price}</b>
              </div>
            </article>
          ))}
        </div>

        <a className="home-services-view" href="#services">View All Service {">"}</a>
      </section>

      <section className="installment-banner">
        <div className="installment-art shoppers" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="installment-copy">
          <h2>Buy Now Pay Letter In Installment!</h2>
          <p>For Any Service You Purchase Now</p>
          <Link to="/bookings">Request a Service</Link>
        </div>
        <div className="installment-percent" aria-hidden="true">%</div>
      </section>

      <section className="trending-services">
        <div className="trending-heading">
          <h2>Trending Services</h2>
          <a href="#services">View All Service {">"}</a>
        </div>

        <div className="trending-layout">
          <aside className="trending-sidebar">
            <div className="trending-chip-grid">
              {trendingCategories.map((category) => (
                <Link to="/bookings" key={category}>{category}</Link>
              ))}
            </div>
            <a className="trending-view" href="#services">View All Service</a>
            <div className="special-offer">
              <strong>Special Offer</strong>
              <span>This Weekend Only</span>
              <b>Up to 50%</b>
            </div>
          </aside>

          <div className="trending-grid">
            {trendingServices.map((service, index) => (
              <article className="trending-card" key={`${service.title}-${index}`}>
                <img src={service.image} alt={service.title} />
                <div>
                  <h3>{service.title}</h3>
                  <p><span>★</span> <strong>4.5</strong> (154 Review)</p>
                  <b>From $100</b>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="easy-steps" id="artisans">
        <span>HOW ITS WORK</span>
        <h2>Easiest Way To Get A Service</h2>
        <div className="easy-step-line">
          <article>
            <small>Step-04</small>
            <h3>Make An Appointment</h3>
            <p>Choose your preferred service and tell us what needs to be done.</p>
          </article>
          <article>
            <small>Step-05</small>
            <h3>Get Free Consultation</h3>
            <p>Compare artisan responses, ratings, timelines, and transparent prices.</p>
          </article>
          <article>
            <small>Step-06</small>
            <h3>Reserve Your Spot</h3>
            <p>Confirm your artisan and track the job through your Worksy workspace.</p>
          </article>
        </div>
      </section>

      <section className="client-feedback">
        <div className="feedback-heading">
          <h2>Client Feedback That<br />Speaks Volumes</h2>
          <div>
            <button type="button" aria-label="Previous feedback" onClick={() => scrollFeedback(-1)}>‹</button>
            <button type="button" aria-label="Next feedback" onClick={() => scrollFeedback(1)}>›</button>
          </div>
        </div>

        <div className="feedback-slider" ref={feedbackRef}>
          {testimonials.map((item) => (
            <article className="feedback-slide" key={item.name}>
              <div className="feedback-media">
                <img src={item.image} alt={item.name} />
                <span>▶</span>
              </div>
              <div className="feedback-card">
                <strong>“</strong>
                <small>{item.company}</small>
                <p>{item.text}</p>
                <div />
                <span>{item.name}, {item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="worksy-cta">
        <div className="cta-copy">
          <span>WORKSY NOTES</span>
          <h2>Get home-service tips, trusted artisan picks, and seasonal offers.</h2>
          <p>Join the Worksy newsletter for useful maintenance reminders and curated service recommendations.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email address" aria-label="Email address" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
        <div className="newsletter-stamp" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <footer className="worksy-footer">
        <div>
          <h2>Worksy</h2>
          <p>Premium home-service marketplace for trusted artisans and clear service requests.</p>
        </div>
        <div>
          <h3>Services</h3>
          <a href="#services">Cleaning</a>
          <a href="#services">Plumbing</a>
          <a href="#services">Electrical</a>
        </div>
        <div>
          <h3>Company</h3>
          <a href="#home">Home</a>
          <a href="#artisans">Artisans</a>
          <Link to="/profile">Profile</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link to="/bookings">Bookings</Link>
          <a href="mailto:hello@worksy.com">hello@worksy.com</a>
          <a href="#home">Help Center</a>
        </div>
      </footer>
    </main>
  );
};

export default CustomerDashboard;
