# 🏋️ FitForge — Modern Gym & Fitness Platform

A modern, attractive, responsive, and SEO-friendly gym website built with **React** and a scalable backend. FitForge combines a public-facing gym marketing website with member features, workout tracking, membership management, trainer profiles, and an admin dashboard.

> **Project status:** Planning / Development  
> **Primary goal:** Build a production-style gym platform with a fully functional frontend and backend.

---

## 📌 Project Overview

FitForge is a complete gym and fitness platform designed for gyms, fitness studios, personal trainers, and their members.

The platform will allow visitors to:

- Explore gym facilities and services
- View membership plans
- Meet trainers
- Browse workout programs
- Read fitness-related blog posts
- Contact the gym
- Book a free trial or consultation
- Register and purchase memberships

Registered members will be able to:

- Manage their profiles
- View their active memberships
- Track workouts
- Monitor fitness progress
- View assigned workout plans
- Book trainer sessions
- Manage bookings and payments

Administrators will be able to:

- Manage members
- Manage trainers
- Manage membership plans
- Manage workout programs
- Manage bookings
- Manage blog content
- View dashboard analytics

---

# 🎯 Project Goals

1. Build an attractive and professional gym website.
2. Create a fully responsive experience for mobile, tablet, and desktop.
3. Use React for a component-based frontend.
4. Build a secure and scalable backend API.
5. Connect the frontend and backend with real API requests.
6. Implement authentication and role-based access.
7. Optimize pages for search engines.
8. Create a clean, maintainable, and reusable codebase.
9. Provide a smooth user experience with clear calls to action.
10. Deploy the application for public access.

---

# 🧰 Technology Stack

## Frontend

- React
- Vite
- React Router
- Tailwind CSS
- JavaScript or TypeScript
- Axios or Fetch API
- React Hook Form
- Zod for form validation
- TanStack Query for server-state management
- Framer Motion for animations
- Lucide React for icons
- React Helmet Async for page metadata

## Backend

- Node.js
- Express.js
- REST API architecture
- JWT-based authentication
- bcrypt for password hashing
- Zod or express-validator for validation
- Multer or a cloud storage service for file uploads

## Database

- PostgreSQL
- Prisma ORM

## Payments

- Razorpay for India-based payments
- Optional Stripe integration for international payments

## Testing

- Vitest
- React Testing Library
- Supertest
- Playwright

## Deployment

- Frontend: Vercel, Netlify, or AWS S3 + CloudFront
- Backend: AWS EC2, Render, Railway, or another Node.js hosting service
- Database: PostgreSQL on a managed database service
- Images: Cloudinary, Amazon S3, or another object-storage service

---

# 🗂️ Main Website Pages

## Public Pages

### 1. Home Page

The home page should immediately communicate the gym's value and encourage visitors to take action.

Functional sections:

- Hero banner with an attractive gym image or video
- Primary CTA: `Join Now`
- Secondary CTA: `Book a Free Trial`
- Gym statistics:
  - Active members
  - Professional trainers
  - Years of experience
  - Available programs
- Featured services
- Popular membership plans
- Trainer highlights
- Success stories
- Before-and-after gallery
- Testimonials
- Facilities showcase
- Frequently asked questions
- Location and opening hours
- Contact CTA
- Footer with navigation and social links

### 2. About Page

- Gym introduction
- Mission and vision
- Gym story
- Core values
- Gym facilities
- Certifications and achievements
- Team introduction
- Image gallery

### 3. Services Page

Display all gym services using reusable service cards.

Possible services:

- Strength training
- Muscle building
- Weight loss
- Personal training
- Functional training
- Cross-training
- Cardio training
- Group fitness classes
- Nutrition guidance
- Rehabilitation-focused fitness
- Women’s fitness programs

Functional features:

- Service details
- Service categories
- Search and filtering
- Trainer association
- Booking CTA

### 4. Membership Plans Page

Display membership plans with clear pricing and benefits.

Features:

- Monthly, quarterly, half-yearly, and yearly plans
- Plan comparison
- Benefits and limitations
- Featured plan badge
- Pricing toggle
- Discount display
- Membership purchase CTA
- FAQ section
- Terms and conditions

### 5. Trainers Page

- Trainer listing
- Trainer profile cards
- Trainer specialization
- Experience
- Certifications
- Availability
- Social links
- Individual trainer profile pages
- Book a session button

### 6. Workout Programs Page

- Beginner programs
- Muscle-building programs
- Fat-loss programs
- Strength programs
- Mobility programs
- Home workout programs

Features:

- Program difficulty
- Workout duration
- Target muscle groups
- Equipment requirements
- Program details
- Member-only program access where applicable

### 7. Gallery Page

- Gym interior photos
- Equipment gallery
- Member transformation gallery
- Trainer gallery
- Video gallery
- Category filters
- Responsive image grid
- Lightbox preview

### 8. Blog Page

SEO-focused fitness content.

Features:

- Blog listing
- Categories
- Search
- Tags
- Featured posts
- Author details
- Publication date
- Reading time
- Related articles
- Social sharing
- Individual SEO-friendly blog URLs

Suggested categories:

- Muscle building
- Weight loss
- Nutrition
- Workout tips
- Recovery
- Gym beginners
- Fitness motivation

### 9. Contact Page

- Contact form
- Gym address
- Google Maps integration
- Phone number
- Email address
- Opening hours
- Social media links
- Form success and error states

### 10. Free Trial / Consultation Page

- Name
- Email
- Phone number
- Preferred date
- Preferred time
- Fitness goal
- Preferred service
- Message
- Form validation
- Booking confirmation
- Admin notification

---

# 👤 Member Features

## Authentication

- Member registration
- Login
- Logout
- Password hashing
- JWT access tokens
- Refresh-token strategy
- Protected routes
- Forgot password
- Reset password
- Email verification
- Session management
- Role-based authorization

User roles:

- `MEMBER`
- `TRAINER`
- `ADMIN`

## Member Dashboard

The dashboard should display:

- Welcome message
- Active membership
- Membership expiry date
- Upcoming bookings
- Workout summary
- Progress summary
- Assigned trainer
- Recent activity
- Notifications
- Quick-action buttons

## Member Profile

Members can:

- View and edit their profile
- Upload a profile picture
- Update phone number
- Set fitness goals
- Add emergency contact details
- Update preferences
- Change password

## Membership Management

Members can:

- View current plan
- View plan benefits
- See start and expiry dates
- View payment history
- Renew membership
- Upgrade or downgrade where allowed
- View invoices
- Cancel or request cancellation according to gym policy

## Workout Tracking

Members can:

- View assigned workout plans
- View exercises
- See sets, repetitions, and rest periods
- Record completed workouts
- Track weights and repetitions
- Add workout notes
- View workout history
- Mark workouts as completed

## Fitness Progress

Optional member progress tracking:

- Weight tracking
- Body measurements
- Body-fat percentage, if available
- Progress photos
- Strength records
- Progress charts
- Goal tracking

> Sensitive health and body data should be handled carefully, with appropriate privacy controls and secure storage.

## Trainer Booking

Members can:

- Browse trainers
- View trainer availability
- Select a date and time
- Book a personal training session
- Cancel or reschedule according to policy
- View booking status
- Receive booking confirmation

## Notifications

- Membership expiry reminders
- Booking confirmations
- Booking changes
- New workout-plan notifications
- Payment confirmations
- Important gym announcements

---

# 🧑‍🏫 Trainer Features

Trainers can:

- Log in to a trainer dashboard
- Manage their profile
- Set availability
- View assigned members
- Create workout plans
- Assign exercises
- Update workout plans
- Review member workout history
- Add progress notes
- Manage training bookings
- Mark sessions as completed
- Communicate important instructions to members

Trainer permissions must be restricted so trainers can access only authorized member and workout data.

---

# 🛠️ Admin Dashboard

The admin dashboard should include:

## Dashboard Analytics

- Total members
- Active memberships
- Expired memberships
- Total trainers
- Revenue summary
- Upcoming bookings
- New enquiries
- Popular membership plans
- Membership growth chart

## Member Management

- View members
- Search members
- Filter by status
- Add members
- Edit member details
- Deactivate accounts
- View membership history

## Trainer Management

- Add trainers
- Edit trainer profiles
- Upload trainer photos
- Manage specializations
- Manage availability
- Activate or deactivate trainers

## Membership Management

- Create plans
- Edit plans
- Archive plans
- Set pricing
- Add benefits
- Set duration
- Configure promotional discounts

## Workout Management

- Create exercises
- Create workout programs
- Add instructions
- Add images or videos
- Set difficulty levels
- Assign programs to members

## Booking Management

- View all bookings
- Approve or reject bookings
- Reschedule bookings
- Cancel bookings
- Manage trainer schedules

## Content Management

- Create, edit, publish, and delete blog posts
- Manage categories and tags
- Manage testimonials
- Manage FAQs
- Manage gallery images
- Manage homepage content

## Payment Management

- View payment records
- View successful and failed payments
- Issue refunds where applicable
- View invoices
- Export payment reports

## Enquiry Management

- View contact enquiries
- Update enquiry status
- Assign enquiries to staff
- Add internal notes

---

# 🎨 UI/UX Requirements

The website must be visually attractive, modern, and easy to use.

## Design Direction

Suggested design style:

- Premium fitness brand appearance
- Strong typography
- High-quality gym imagery
- Clear spacing and visual hierarchy
- Bold but consistent call-to-action buttons
- Modern cards and dashboards
- Subtle animations
- Professional dark or light theme
- Consistent design system

## Responsive Design

The website must work correctly on:

- Mobile phones
- Tablets
- Laptops
- Desktop monitors
- Large screens

Responsive requirements:

- Mobile navigation menu
- Responsive grids
- Flexible images and videos
- Touch-friendly buttons
- Readable typography
- No horizontal overflow
- Responsive tables and dashboards
- Accessible forms
- Proper spacing at every breakpoint

## User Experience

- Clear navigation
- Visible loading states
- Skeleton loaders where appropriate
- Empty states
- Error messages
- Success notifications
- Confirmation dialogs for destructive actions
- Accessible keyboard navigation
- Visible focus indicators
- Consistent button behavior
- Smooth page transitions
- Fast interactions

## Accessibility

Target WCAG 2.2 AA principles where practical:

- Semantic HTML
- Proper heading hierarchy
- Descriptive image alt text
- Keyboard accessibility
- Sufficient color contrast
- Labels for form controls
- Accessible error messages
- Reduced-motion support
- Screen-reader-friendly navigation

---

# 🔍 SEO Requirements

SEO must be implemented from the beginning.

## On-Page SEO

Every public page should have:

- Unique page title
- Unique meta description
- One clear H1 heading
- Logical H2 and H3 structure
- SEO-friendly URLs
- Descriptive image alt text
- Internal links
- Relevant keywords used naturally
- Canonical URL where needed
- Open Graph metadata
- Twitter/X card metadata

## Technical SEO

- Semantic HTML
- Fast page loading
- Responsive design
- Clean URL structure
- XML sitemap
- Robots.txt
- Canonical tags
- 404 page
- Redirect handling
- HTTPS in production
- Optimized images
- Lazy loading for non-critical images
- WebP or AVIF image formats where supported
- Avoid duplicate content
- Avoid indexing private dashboard pages

## Structured Data

Use JSON-LD structured data where relevant:

- `Organization`
- `LocalBusiness` or an appropriate gym-related business type
- `WebSite`
- `BreadcrumbList`
- `Article`
- `FAQPage` only when the visible page content qualifies

## Local SEO

For a physical gym:

- Business name, address, and phone consistency
- Gym opening hours
- Embedded map
- Location-specific landing page where useful
- Local business structured data
- Testimonials and reviews
- Clear contact information

## SEO Content Strategy

Publish useful, original content such as:

- Beginner gym guides
- Muscle-building workout tips
- Weight-loss training advice
- Exercise technique guides
- Recovery and sleep articles
- Nutrition basics
- Gym membership FAQs
- Local fitness guides

SEO performance should be evaluated using:

- Google Search Console
- Google Analytics
- Lighthouse
- Core Web Vitals
- Search indexing checks

> SEO rankings cannot be guaranteed. Content quality, technical performance, competition, and search-engine changes affect results.

---

# 🔐 Security Requirements

The backend must implement:

- Password hashing using bcrypt or Argon2
- Input validation
- Authentication middleware
- Role-based authorization
- Rate limiting
- CORS configuration
- Secure HTTP headers
- Protection against common injection attacks
- Secure cookie settings where cookies are used
- Server-side authorization checks
- File-upload validation
- File-size limits
- Environment variables for secrets
- No secrets committed to Git
- Sanitized error responses
- Audit logs for sensitive admin actions
- Database backups
- HTTPS in production

Payment status must always be verified on the backend using the payment provider's trusted response or webhook. The frontend must never be treated as the source of truth for payment success.

---

# 🗃️ Suggested Project Structure

```text
fitforge/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   ├── forms/
│       │   ├── cards/
│       │   └── ui/
│       ├── features/
│       │   ├── auth/
│       │   ├── memberships/
│       │   ├── workouts/
│       │   ├── bookings/
│       │   ├── progress/
│       │   └── payments/
│       ├── layouts/
│       ├── pages/
│       │   ├── public/
│       │   ├── member/
│       │   ├── trainer/
│       │   └── admin/
│       ├── hooks/
│       ├── lib/
│       ├── services/
│       ├── routes/
│       ├── schemas/
│       ├── store/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   └── package.json
│
├── docs/
│   ├── api.md
│   ├── database.md
│   └── deployment.md
│
├── .env.example
├── .gitignore
├── docker-compose.yml
├── README.md
└── package.json
```

---

# 🧩 Core Database Models

The database should be designed around the following entities:

## User

- id
- name
- email
- passwordHash
- phone
- role
- avatarUrl
- isVerified
- createdAt
- updatedAt

## TrainerProfile

- id
- userId
- bio
- specialization
- certifications
- experienceYears
- availability
- profileImage

## MembershipPlan

- id
- name
- description
- durationInDays
- price
- benefits
- isActive
- createdAt
- updatedAt

## Membership

- id
- userId
- planId
- startDate
- endDate
- status
- autoRenew
- createdAt

## Payment

- id
- userId
- membershipId
- provider
- providerPaymentId
- amount
- currency
- status
- paidAt
- createdAt

## Exercise

- id
- name
- description
- muscleGroup
- difficulty
- equipment
- videoUrl
- imageUrl

## WorkoutPlan

- id
- name
- description
- difficulty
- createdBy
- durationWeeks
- isPublished

## WorkoutPlanExercise

- id
- workoutPlanId
- exerciseId
- sets
- repetitions
- restSeconds
- instructions

## MemberWorkout

- id
- userId
- workoutPlanId
- completedAt
- notes

## Booking

- id
- memberId
- trainerId
- bookingDate
- startTime
- endTime
- status
- notes

## ProgressRecord

- id
- userId
- weight
- bodyMeasurements
- progressPhotoUrl
- notes
- recordedAt

## BlogPost

- id
- title
- slug
- excerpt
- content
- coverImageUrl
- authorId
- status
- publishedAt
- createdAt
- updatedAt

## ContactEnquiry

- id
- name
- email
- phone
- subject
- message
- status
- createdAt

---

# 🔌 REST API Requirements

All API routes should use a consistent response format and proper HTTP status codes.

## Authentication

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
GET    /api/auth/me
```

## Users

```text
GET    /api/users/me
PATCH  /api/users/me
PATCH  /api/users/me/password
```

## Memberships

```text
GET    /api/membership-plans
GET    /api/membership-plans/:id
POST   /api/memberships
GET    /api/memberships/me
POST   /api/memberships/:id/renew
```

## Trainers

```text
GET    /api/trainers
GET    /api/trainers/:id
GET    /api/trainers/:id/availability
PATCH  /api/trainers/me
```

## Workouts

```text
GET    /api/workout-plans
GET    /api/workout-plans/:id
GET    /api/workouts/me
POST   /api/workouts/log
GET    /api/workouts/history
```

## Bookings

```text
GET    /api/bookings/me
POST   /api/bookings
PATCH  /api/bookings/:id
DELETE /api/bookings/:id
```

## Payments

```text
POST   /api/payments/create-order
POST   /api/payments/verify
POST   /api/payments/webhook
GET    /api/payments/me
```

## Blog

```text
GET    /api/blog/posts
GET    /api/blog/posts/:slug
POST   /api/blog/posts              # Admin
PATCH  /api/blog/posts/:id          # Admin
DELETE /api/blog/posts/:id          # Admin
```

## Contact

```text
POST   /api/contact
GET    /api/contact                 # Admin
PATCH  /api/contact/:id             # Admin
```

---

# 🧪 Testing Requirements

## Frontend Testing

Test:

- Navigation
- Forms
- Validation
- Login and logout
- Protected routes
- Membership plan selection
- Workout logging
- Booking flows
- Responsive layouts
- Loading and error states

## Backend Testing

Test:

- Registration
- Login
- Authentication middleware
- Role permissions
- CRUD operations
- Validation failures
- Unauthorized access
- Payment verification
- Booking conflicts
- Database operations

## End-to-End Testing

Important user journeys:

1. Visitor opens the homepage.
2. Visitor views membership plans.
3. Visitor submits a free-trial form.
4. User registers and logs in.
5. Member purchases a membership.
6. Member views the dashboard.
7. Member books a trainer session.
8. Member logs a workout.
9. Admin manages a membership or booking.

---

# ⚡ Performance Requirements

- Optimize image sizes
- Use responsive image sources
- Lazy-load non-critical images
- Minimize unnecessary JavaScript
- Use code splitting for dashboards
- Cache appropriate API responses
- Avoid unnecessary re-renders
- Use pagination for large lists
- Compress production assets
- Monitor Core Web Vitals
- Provide useful loading states

---

# 🌐 Environment Variables

Create a `.env` file for local development.

Example:

```env
# Server
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/fitforge"

# Authentication
JWT_SECRET="replace_with_a_secure_secret"
JWT_REFRESH_SECRET="replace_with_another_secure_secret"
CLIENT_URL="http://localhost:5173"

# Payments
RAZORPAY_KEY_ID="your_key_id"
RAZORPAY_KEY_SECRET="your_key_secret"

# Storage
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

Never commit real secrets to GitHub.

---

# 🚀 Local Development Setup

## 1. Clone the repository

```bash
git clone <your-repository-url>
cd fitforge
```

## 2. Install dependencies

Install dependencies for both the client and server.

```bash
cd client
npm install

cd ../server
npm install
```

## 3. Configure environment variables

Create `.env` files based on `.env.example`.

## 4. Configure the database

- Create a PostgreSQL database.
- Add the database connection string.
- Run Prisma migrations.
- Seed development data.

Example commands:

```bash
npx prisma migrate dev
npx prisma db seed
```

## 5. Start the frontend

```bash
cd client
npm run dev
```

## 6. Start the backend

```bash
cd server
npm run dev
```

The default development URLs may be:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

---

# 📦 Recommended Scripts

## Client

```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint .",
  "test": "vitest"
}
```

## Server

```json
{
  "dev": "nodemon src/server.js",
  "start": "node src/server.js",
  "lint": "eslint .",
  "test": "vitest"
}
```

---

# 📈 Development Roadmap

## Phase 1 — Project Foundation

- [ ] Create React + Vite project
- [ ] Set up Tailwind CSS
- [ ] Create reusable layout components
- [ ] Create color and typography system
- [ ] Set up React Router
- [ ] Build responsive navigation and footer
- [ ] Configure Git and GitHub

## Phase 2 — Public Website

- [ ] Build homepage
- [ ] Build About page
- [ ] Build Services page
- [ ] Build Membership Plans page
- [ ] Build Trainers page
- [ ] Build Gallery page
- [ ] Build Contact page
- [ ] Build Free Trial page
- [ ] Add animations and responsive behavior

## Phase 3 — Backend Foundation

- [ ] Set up Node.js and Express
- [ ] Configure PostgreSQL and Prisma
- [ ] Create database schema
- [ ] Create API structure
- [ ] Add validation
- [ ] Add error-handling middleware
- [ ] Add logging

## Phase 4 — Authentication

- [ ] Implement registration
- [ ] Implement login
- [ ] Implement logout
- [ ] Add protected routes
- [ ] Add role-based authorization
- [ ] Add password reset flow

## Phase 5 — Member Features

- [ ] Build member dashboard
- [ ] Add profile management
- [ ] Add membership management
- [ ] Add workout plans
- [ ] Add workout logging
- [ ] Add progress tracking
- [ ] Add trainer bookings
- [ ] Add notifications

## Phase 6 — Admin and Trainer Features

- [ ] Build admin dashboard
- [ ] Build trainer dashboard
- [ ] Add member management
- [ ] Add plan management
- [ ] Add workout management
- [ ] Add booking management
- [ ] Add content management
- [ ] Add analytics

## Phase 7 — Payments

- [ ] Integrate payment provider
- [ ] Create payment orders on the backend
- [ ] Verify payments server-side
- [ ] Add webhook handling
- [ ] Generate invoices
- [ ] Handle payment failures

## Phase 8 — SEO and Performance

- [ ] Add page titles and descriptions
- [ ] Add Open Graph metadata
- [ ] Add sitemap
- [ ] Add robots.txt
- [ ] Add structured data
- [ ] Optimize images
- [ ] Test Core Web Vitals
- [ ] Add 404 page
- [ ] Verify indexing configuration

## Phase 9 — Testing and Deployment

- [ ] Add unit tests
- [ ] Add integration tests
- [ ] Add end-to-end tests
- [ ] Test on mobile devices
- [ ] Test accessibility
- [ ] Configure production environment
- [ ] Deploy frontend
- [ ] Deploy backend
- [ ] Configure database
- [ ] Enable HTTPS
- [ ] Configure monitoring
- [ ] Create backup strategy

---

# ✅ Definition of Done

The project will be considered complete when:

- [ ] All major public pages are functional.
- [ ] The frontend is connected to the backend.
- [ ] Authentication works securely.
- [ ] Role-based access is enforced server-side.
- [ ] Members can manage memberships and workouts.
- [ ] Members can book trainer sessions.
- [ ] Admins can manage users, plans, trainers, and content.
- [ ] Payment verification works correctly.
- [ ] Forms include validation and useful error messages.
- [ ] The website is responsive on mobile, tablet, and desktop.
- [ ] Public pages have SEO metadata.
- [ ] Sitemap and robots.txt are configured.
- [ ] Accessibility checks have been performed.
- [ ] Automated tests cover critical workflows.
- [ ] Secrets are not committed to the repository.
- [ ] The application is deployed and documented.

---

# 🤝 Contribution Guidelines

1. Create a feature branch.
2. Use clear and descriptive commit messages.
3. Keep components reusable.
4. Validate all user input.
5. Add tests for important functionality.
6. Do not commit secrets.
7. Update documentation when behavior changes.
8. Open a pull request for review.

---

# 📄 License

Choose a license before publishing the project publicly.

Possible options:

- MIT License
- Apache License 2.0
- Proprietary / All rights reserved

---

# 💡 Future Enhancements

Possible future features:

- QR-based gym check-in
- Attendance tracking
- NFC or biometric integration
- Nutrition and meal planning
- AI workout recommendations
- AI fitness assistant
- Live group classes
- Gym equipment maintenance tracking
- Multiple gym branches
- Referral and loyalty programs
- Push notifications
- Mobile application using React Native
- Subscription billing
- Wearable-device integrations

---

## ⭐ Project Vision

FitForge aims to provide a professional digital experience for gyms and their members by combining a high-converting marketing website, secure member tools, useful fitness features, and an easy-to-manage administration system.

**Build consistently. Train intelligently. Grow stronger.**
