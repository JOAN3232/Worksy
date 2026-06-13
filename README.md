# Worksy

Worksy is a home-service marketplace where customers can post service bookings and artisans can apply for jobs. The app supports separate customer and artisan dashboards, authentication, booking management, artisan applications, job completion, reviews, profiles, and customer contact details for assigned work.

## Tech Stack

- Frontend: React, Vite, React Router, Axios, Lucide icons
- Backend: Node.js, Express, MongoDB, Mongoose, JWT authentication
- Styling: Custom CSS with responsive layouts for desktop, tablet, and mobile

## Main Features

- Customer and artisan registration/login
- Role-based routing for customers and artisans
- Customer dashboard with service overview
- Artisan dashboard for applications, assigned jobs, reviews, and completed work
- Booking creation with title, category, location, budget, description, and contact details
- Artisan applications for open bookings
- Customer accepts an artisan for a booking
- Assigned artisans can see customer contact information
- Customer can mark a booking complete and leave a review
- Public artisan directory with artisan ratings and completed jobs
- Profile page with backend data and logout button

## How The Website Works

Customers use Worksy to request home services. After logging in as a customer, they can create a booking by adding the service details, budget, location, and contact information. Artisans can view open jobs and apply to the ones they want. The customer reviews applications and accepts one artisan. After the artisan is assigned, the artisan can see the customer's contact details so they can communicate about the job.

When the work is finished, the booking can be marked as completed. The customer can then leave a review, and that review contributes to the artisan's rating in the artisan directory and dashboard.

## User Roles

### Customer

A customer can:

- Create bookings
- View their own bookings
- Edit or delete open bookings
- View artisan applications
- Accept an artisan
- Mark assigned bookings as complete
- Leave reviews
- View profile information
- Log out from the profile page

### Artisan

An artisan can:

- View open bookings
- Apply to jobs
- View assigned jobs
- See customer contact information for assigned jobs
- Mark assigned jobs as complete
- View applications, ratings, and reviews
- View profile information
- Log out from the profile page

## Important Pages

- `/` - Login page
- `/register` - Signup page
- `/customer` - Customer dashboard
- `/artisan` - Artisan dashboard
- `/services` - Services page
- `/bookings` - Customer bookings / artisan open jobs
- `/bookings/:bookingId` - Booking details
- `/artisans` - Artisan directory
- `/profile` - User profile and logout

## Backend API Overview

The backend runs on:

```bash
http://localhost:5000
```

Main API groups:

- `/api/auth` - register and login
- `/api/users` - profile and artisans directory
- `/api/jobs` - bookings, assigned jobs, completion
- `/api/applications` - artisan applications and customer acceptance
- `/api/reviews` - booking reviews and artisan reviews
- `/api/dashboard` - customer and artisan dashboard stats

## Setup Instructions

Install dependencies in both folders:

```bash
cd backend
npm install
```

```bash
cd frontend
npm install
```

Create a backend `.env` file inside the `backend` folder:

```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run server
```

Start the frontend in another terminal:

```bash
npm run dev
```

Frontend URL:

```bash
http://localhost:5173
```

Backend URL:

```bash
http://localhost:5000
```

## Test Accounts

You can register new users from the signup page. If the demo users exist in the database, these can also be used:

```text
Customer
Email: customer@worksy.test
Password: worksy123

Artisan
Email: artisan@worksy.test
Password: worksy123
```

## Suggested Testing Flow

1. Register or log in as a customer.
2. Create a booking from the bookings page.
3. Add contact name, phone number, email, and preferred contact method.
4. Log out from the profile page.
5. Log in as an artisan.
6. Open jobs and apply to the new booking.
7. Log back in as the customer.
8. Open the booking details and accept the artisan.
9. Log back in as the artisan.
10. Check the assigned job and confirm the customer contact details are visible.
11. Mark the job completed.
12. Log in as the customer and leave a review.

## Responsiveness

The frontend uses responsive CSS breakpoints for desktop, tablet, and mobile screens. Navigation, cards, booking grids, forms, profile sections, and dashboard layouts collapse into single-column or scrollable layouts on smaller screens.

Recommended manual screen checks:

- Desktop: 1440px wide
- Laptop/tablet: 1024px wide
- Tablet: 768px wide
- Mobile: 390px wide

## Verification Commands

Run frontend linting:

```bash
npm run lint
```

Run frontend production build:

```bash
npm run build
```

Run backend syntax checks manually with Node if needed:

```bash
node --check backend/server.js
```

## Notes

- Customer contact details are stored on bookings.
- Public open-job listings do not expose customer phone or email.
- Assigned artisans can see customer contact details so they can communicate after being accepted.
- Authentication uses JWT stored in local storage.
- Role-based protection prevents customers from opening the artisan dashboard and artisans from opening the customer dashboard.
