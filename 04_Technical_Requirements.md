# 04 — Technical Requirements
## Muhammad Ibrahim — Personal Portfolio Website

## 1. Technical Overview

The portfolio must be developed as a modern, responsive, production-ready web application.

The architecture should prioritize:
- Performance and fast loading.
- Maintainable and scalable code.
- Secure content management.
- Responsive layouts.
- SEO and discoverability.
- Smooth animations without compromising usability.
- Simple future updates to projects, skills and content.

The implementation must follow the approved Product Overview, Features Requirements and UI/UX Requirements documents.

## 2. Recommended Technology Stack

Use the following stack unless the development environment provides a strong compatibility reason to adjust it.

### Frontend
- Next.js with App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Framer Motion for animations.
- Lucide Icons.

### Backend
- Next.js server-side functionality and API routes.
- Supabase for backend services where required.

### Database
- Supabase PostgreSQL.

### Additional Services
- Git and GitHub for version control.
- Vercel for deployment.
- Supabase Storage for project images and media if needed.

Do not introduce unnecessary paid services. Prefer free-tier-compatible services wherever practical.

## 3. Application Architecture

Use a modular architecture with clear separation of concerns.

Main application areas:

1. Public Portfolio Website
2. Projects and Case Studies
3. Skills and Technologies
4. Services
5. Contact and Inquiry Management
6. Admin Dashboard
7. Backend and Database Services

The public website must work independently of the admin dashboard.

If backend credentials are not configured, the public site should still provide a polished demonstration experience using clearly identified local sample data.

## 4. Recommended Folder Structure

Organize the project approximately as follows:

```text
muhammad-ibrahim-portfolio/
│
├── public/
│   ├── images/
│   ├── projects/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── work/
│   │   ├── skills/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── admin/
│   │   └── api/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── hero/
│   │   ├── projects/
│   │   ├── skills/
│   │   ├── contact/
│   │   ├── animations/
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   ├── validations/
│   │   ├── utilities/
│   │   └── constants/
│   │
│   ├── hooks/
│   ├── types/
│   ├── data/
│   └── styles/
│
├── supabase/
│   ├── migrations/
│   └── seed.sql
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

This structure may be refined during implementation, but keep the code modular and organized.

## 5. Database Requirements

Use PostgreSQL through Supabase if backend functionality is enabled.

### 5.1 Profiles Table

Stores portfolio owner information.

Suggested fields:
- id
- full_name
- professional_title
- biography
- profile_image
- location
- linkedin_url
- github_url
- phone
- created_at
- updated_at

Only display contact details that the owner has supplied and approved for public display.

Do not create an email-management feature for the owner.

### 5.2 Projects Table

Stores portfolio projects.

Suggested fields:
- id
- title
- slug
- short_description
- full_description
- category
- thumbnail
- gallery
- technologies
- live_url
- github_url
- project_type
- featured
- display_order
- published
- created_at
- updated_at

Project types should distinguish:
- Concept Project
- Personal Project
- Client Project

Never classify a concept project as a real client project.

### 5.3 Skills Table

Suggested fields:
- id
- name
- category
- icon
- description
- display_order
- visible
- created_at
- updated_at

Do not generate fabricated proficiency percentages.

### 5.4 Services Table

Suggested fields:
- id
- title
- description
- icon
- display_order
- visible
- created_at
- updated_at

### 5.5 Inquiries Table

Suggested fields:
- id
- sender_name
- sender_email
- subject
- message
- status
- created_at
- updated_at

The sender's email is collected so the portfolio owner can respond to the inquiry. It is not an owner email-management feature.

### 5.6 Site Settings Table

Suggested fields:
- id
- setting_key
- setting_value
- updated_at

Use this for manageable public-site settings such as social links, visibility controls and selected content preferences.

Do not store secrets or private credentials in this table.

## 6. Database Relationships

- Projects are independent portfolio records.
- Skills may be grouped by category.
- Services are independent records.
- Inquiries are independent submissions.
- Site settings store configurable website preferences.
- Profile information represents the portfolio owner.

Use normalized data where appropriate. Avoid unnecessary duplication.

## 7. API Requirements

Use secure server-side operations for data that should not be directly accessible to anonymous users.

Suggested API functionality:

### Projects
- GET published projects.
- GET project by slug.
- CREATE project.
- UPDATE project.
- DELETE project.

### Skills
- GET visible skills.
- CREATE skill.
- UPDATE skill.
- DELETE skill.

### Services
- GET visible services.
- CREATE service.
- UPDATE service.
- DELETE service.

### Inquiries
- Submit a contact inquiry.
- Retrieve inquiries for authorized administrators.
- Update inquiry status.
- Delete inquiries when authorized.

### Settings
- Retrieve public settings.
- Update settings through authorized admin operations.

Use appropriate HTTP methods, status codes and error responses.

Validate all incoming data on the server.

## 8. Authentication and Authorization

If Supabase is used, implement Supabase Authentication for the admin dashboard.

Requirements:
- Admin login.
- Secure logout.
- Protected admin routes.
- Session management.
- Server-side authorization checks.
- Unauthorized-access handling.

Public visitors must not be able to access administrative functionality.

Do not create public admin registration.

Admin access should be provisioned securely by the project owner.

## 9. Roles and Permissions

Initial role model:

### Administrator
- Manage projects.
- Manage skills.
- Manage services.
- View inquiries.
- Update inquiry status.
- Manage approved site settings.
- Access the admin dashboard.

### Public Visitor
- Browse portfolio pages.
- View published projects.
- View visible skills and services.
- Submit contact inquiries.
- Access approved social links.

Keep the permission model extensible for future roles.

## 10. Security Requirements

Implement:

- Environment variables for secrets.
- Server-side validation.
- Input sanitization.
- Secure authentication.
- Authorization checks.
- Supabase Row Level Security (RLS).
- Rate limiting for public inquiry submissions.
- Protection against spam.
- Safe file upload validation.
- Secure HTTP configuration in production.
- Appropriate error handling.

Never expose the Supabase service role key in frontend code.

A public Supabase publishable/anon key may be used where appropriate, provided RLS policies correctly restrict access.

Do not commit `.env` files containing secrets to GitHub.

## 11. Validation Requirements

Contact form:
- Name is required.
- Email must have a valid format.
- Message is required.
- Enforce reasonable length limits.
- Display understandable validation errors.

Project management:
- Project title is required.
- Slug must be unique.
- Description must be validated.
- URLs must use valid formats.
- Uploaded images must use supported formats and size limits.

Skills:
- Skill name is required.
- Category is required.

All validation must also run on the server. Client-side validation alone is insufficient.

## 12. Contact Inquiry System

Implement a functional contact form.

Fields:
- Visitor name.
- Visitor email.
- Subject.
- Message.

Expected flow:

1. Visitor completes the form.
2. Frontend validates the input.
3. Server validates the submission again.
4. Spam and rate-limit checks run.
5. Inquiry is saved securely.
6. Visitor receives a clear success or error message.
7. Administrator can review the inquiry in the dashboard.

Do not display fabricated contact details.

Do not require an owner email-management screen.

## 13. File and Media Management

Support project thumbnail and gallery images.

Requirements:
- Image format validation.
- File size limits.
- Descriptive filenames where practical.
- Optimized image delivery.
- Responsive image sizing.
- Accessible alternative text.
- Appropriate fallback images.

Use local assets or Supabase Storage depending on deployment requirements.

Do not upload arbitrary files without validation.

## 14. Search and Filtering

The Work page should support:

- Search by project title.
- Filter by category.
- Filter by technology where practical.
- Clear filters.
- Helpful empty search results.

Filtering should be responsive and should not require unnecessary page reloads.

## 15. Animations and Performance

Implement animations using Framer Motion or an equivalent suitable library.

Requirements:
- Scroll-triggered section reveals.
- Smooth page transitions where appropriate.
- Subtle hover interactions.
- Project card interactions.
- Navigation transitions.
- Respect `prefers-reduced-motion`.
- Avoid excessive animation and layout shifts.

Performance targets:
- Optimize images.
- Lazy-load below-the-fold media.
- Avoid unnecessary JavaScript.
- Minimize layout shifts.
- Use efficient component rendering.
- Maintain smooth scrolling on ordinary laptops and mobile devices.

## 16. SEO Requirements

Implement:

- Unique page titles.
- Meta descriptions.
- Open Graph metadata.
- Social sharing images.
- Semantic HTML.
- Canonical URLs where appropriate.
- Sitemap.
- Robots.txt.
- Descriptive image alt text.
- Clean URLs and project slugs.

The website should communicate the owner's professional identity clearly to search engines and visitors.

## 17. Analytics

Provide a privacy-conscious approach to understanding website performance.

Potential metrics:
- Page views.
- Project page visits.
- Contact form submissions.
- Popular projects.
- Traffic sources.

Do not introduce invasive tracking by default.

Analytics must be optional and documented.

## 18. Error Handling and Application States

Implement:

- Loading states.
- Empty states.
- Form validation states.
- Network error states.
- Authentication error states.
- Not-found pages.
- Server error pages.
- Upload failure states.
- Database connection failure handling.

Errors should be understandable to visitors and actionable for administrators.

Never expose stack traces, database credentials or internal server details publicly.

## 19. Deployment Requirements

Recommended deployment:

- Frontend: Vercel.
- Database and backend: Supabase.
- Version control: GitHub.

Deployment checklist:
- Production environment variables configured.
- Database migrations applied.
- RLS policies tested.
- Admin account provisioned.
- Public pages tested.
- Contact form tested.
- Mobile responsiveness tested.
- SEO metadata checked.
- Production build passes.
- No secrets committed to the repository.

## 20. Environment Variables

Create a `.env.example` file containing placeholders for the required environment variables.

For example:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Only include variables actually required by the chosen implementation.

Never place real credentials in `.env.example`.

Keep the service role key server-side only.

## 21. Testing Requirements

Test the following:

### Public Website
- All navigation links.
- Homepage sections.
- Work page.
- Project details.
- Skills page.
- About page.
- Contact page.

### Admin Dashboard
- Authentication.
- Route protection.
- Project CRUD.
- Skills CRUD.
- Services CRUD.
- Inquiry management.
- Settings management.

### Security
- Unauthorized access.
- RLS policies.
- Input validation.
- Spam prevention.
- File upload restrictions.

### Responsive Testing
- Desktop.
- Laptop.
- Tablet.
- Mobile.

### Performance
- Initial loading.
- Image optimization.
- Animation smoothness.
- Navigation responsiveness.

## 22. Documentation

Provide a complete README containing:

- Project overview.
- Technology stack.
- Installation instructions.
- Development commands.
- Environment variable setup.
- Supabase configuration.
- Database migration instructions.
- Admin setup.
- Build instructions.
- Deployment instructions.

Clearly explain which features work without external credentials and which require configuration.

## 23. Final Technical Acceptance Criteria

The project is technically complete when:

1. The application runs locally.
2. The public pages work correctly.
3. Navigation works across all pages.
4. Projects display correctly.
5. Skills display correctly.
6. The contact form validates submissions.
7. Admin routes are protected.
8. Database access follows secure policies.
9. No secret keys are exposed.
10. Responsive layouts work across devices.
11. Animations respect accessibility preferences.
12. SEO metadata is implemented.
13. The production build succeeds.
14. Setup and deployment documentation is complete.

**Final instruction:** Build a reliable, maintainable and secure portfolio platform. Do not sacrifice functionality, security or performance for visual effects.