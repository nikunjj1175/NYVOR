# Unisex Perfume Store

A mobile-first, premium unisex perfume storefront designed primarily for visitors coming from an Instagram bio link. Customers can browse products without creating an account. Clicking **Buy Now** opens WhatsApp with a pre-filled enquiry/order message addressed to the store's configured WhatsApp number.

The project includes a secure admin panel for managing products, categories, discounts, product images, homepage banners, and store settings.

> **Important WhatsApp behavior:** The website can open WhatsApp with a pre-filled message using a `wa.me` link. The customer must still press **Send** in WhatsApp. A normal website cannot silently send a WhatsApp message from the customer's account.

## Implementation status

- **Phase 1 — Foundation:** implemented. Next.js App Router (JavaScript), Tailwind CSS, Redux Toolkit, MongoDB connection helper, luxury theme tokens, and environment validation are in place.
- **Phases 2–6:** not started. Store pages, admin CRUD, Cloudinary, SEO extras, and deployment come next.

---

## 1. Project Goals

- Present perfumes in a premium, trustworthy, mobile-friendly storefront.
- Make product discovery simple for Instagram visitors.
- Convert product interest into WhatsApp conversations.
- Let the store owner manage the catalogue without editing code.
- Keep customer login optional; browsing and WhatsApp enquiries must work without login.
- Build a foundation that can later support cart, online payments, order tracking, and customer accounts if needed.

## 2. Technology Stack

Use current stable, mutually compatible versions when setting up the project.

- **Next.js** — App Router, JavaScript, server components, route handlers, metadata and SEO.
- **MongoDB** — product, category, banner, admin and store-settings data.
- **Redux Toolkit** — shared client state where genuinely needed (for example, catalogue filters or UI state). Do not put server-fetched catalogue data into Redux unnecessarily.
- **Tailwind CSS** — responsive styling and reusable design system.
- **Cloudinary** — product and banner image uploads/storage.
- **Admin authentication** — secure server-side authentication with hashed passwords and protected admin routes/API endpoints.

Do not add customer login as a requirement. Only admin authentication is required.

## 3. Customer Website Pages

### Home page `/`

- Premium hero section with editable banner, headline, supporting text and CTA.
- Featured products and best sellers.
- New arrivals and active offers.
- Product categories (Men, Women, Unisex, or categories managed by admin).
- Brand introduction and trust/benefit section.
- Footer with contact and policy links.
- Floating WhatsApp contact action, configurable from admin settings.

### Product listing `/products`

- Responsive product grid.
- Search by product name.
- Filter by category, price range and availability.
- Sort by newest, price low-to-high and price high-to-low.
- Show product image, name, selling price, original price (when discounted), discount badge and availability.
- Pagination or load-more behavior for larger catalogues.

### Product details `/product/[slug]`

- Product image gallery.
- Product name, description, category and fragrance details.
- Available size/variant and price, if applicable.
- Original price, selling price and discount.
- Stock/availability status.
- Prominent **Buy Now on WhatsApp** button.
- Related products.
- SEO title, description and social sharing metadata.

### Informational pages

- `/about`
- `/contact`
- `/privacy-policy`
- `/shipping-policy`
- `/return-policy`

Policy content should be editable or easy for the owner to update. Do not make unsupported claims about shipping, returns, ingredients, authenticity or product performance.

## 4. WhatsApp Buy Now Flow

When a visitor clicks **Buy Now** on a product:

1. Build a readable message containing product name, selected size/variant (if any), displayed price, product page URL and an optional quantity.
2. Encode the message safely with `encodeURIComponent`.
3. Open WhatsApp using the configured store number in international format, digits only, without `+`, spaces or hyphens.
4. Use the `https://wa.me/<PHONE>?text=<ENCODED_MESSAGE>` format.
5. Support WhatsApp app or WhatsApp Web according to the visitor's device/browser.

Suggested message:

```text
Hello! I am interested in this perfume.

Product: [Product Name]
Size: [Selected Size]
Price: ₹[Selling Price]
Product link: [Product URL]

Please share more details and availability.
```

Requirements:
- The WhatsApp number must come from admin-managed store settings, with an environment-variable fallback for initial setup.
- Never hardcode the phone number in multiple components.
- Validate that the number contains the country code and digits only.
- If the number is not configured, show a helpful admin/setup message rather than generating a broken link.
- Do not claim that the message is sent automatically. WhatsApp opens with the text pre-filled; the customer sends it manually.
- Add a separate general WhatsApp contact button on the home and contact pages.

## 5. Admin Panel

Admin routes should be protected. Unauthenticated visitors must not be able to access admin pages or admin APIs.

### Admin login `/admin/login`

- Email and password login.
- Secure password hashing (Argon2 or bcrypt).
- Server-side session/authentication.
- Secure, HttpOnly, SameSite cookies.
- Rate-limit login attempts.
- No public admin registration page.
- Provide a secure one-time seed/setup script or documented process to create the first admin.
- Never store plain-text passwords or expose secrets to the browser.

### Admin dashboard `/admin/dashboard`

Show useful summary cards:
- Total products.
- Active products.
- Inactive/out-of-stock products.
- Categories count.
- Active offers.
- WhatsApp enquiry click count, if click analytics are implemented.

Clearly label enquiry clicks as clicks, not confirmed orders or sales.

### Product management `/admin/products`

Admin can:
- Add, view, edit and delete products.
- Activate/deactivate products.
- Mark products as featured or best seller.
- Set stock/availability status.
- Add multiple product images, choose a primary image, reorder and remove images.
- Add product variants/sizes with separate prices where required.

Suggested product fields:
- `name`
- `slug` (unique)
- `shortDescription`
- `description`
- `categoryId`
- `gender` or audience (`men`, `women`, `unisex`)
- `fragranceFamily`
- `topNotes`
- `middleNotes`
- `baseNotes`
- `sizes` / variants
- `images` (Cloudinary URLs and public IDs)
- `mrp`
- `sellingPrice`
- `discountType` (`none`, `percentage`, `fixed`)
- `discountValue`
- `isFeatured`
- `isBestSeller`
- `isActive`
- `stockStatus`
- `createdAt`
- `updatedAt`

Price rules:
- Validate all prices as non-negative numbers.
- Calculate the final selling price on the server.
- Do not allow a discount to produce a negative price or exceed the original price.
- Display the original price and discount only when a valid discount exists.
- Keep one clear source of truth for pricing; avoid saving conflicting computed prices.

### Category management `/admin/categories`

- Add, edit, activate/deactivate and delete categories.
- Category name, unique slug, description and optional image.
- Prevent deleting a category that is still assigned to products unless products are reassigned first.

### Banner management `/admin/banners`

- Upload/replace desktop and mobile banner images.
- Edit heading, subtitle, CTA label and CTA destination.
- Set display order and active/inactive status.

### Store settings `/admin/settings`

- Brand/store name and logo.
- Store WhatsApp number (international digits-only format).
- Default WhatsApp message.
- Contact email/phone and social links.
- Currency (default INR / ₹).
- SEO defaults and social sharing image.
- About and policy page content, if implemented as editable content.

## 6. Responsive Design Requirements

Build mobile-first because most visitors will arrive from Instagram.

- Support small phones (320px and above), larger phones, tablets, laptops and desktops.
- Use a clean mobile header with logo, menu and optional WhatsApp shortcut.
- Product grid: typically 2 columns on phones, 3 on tablets and 4 on desktop; adapt based on available width.
- Use large, clear product photography and consistent image aspect ratios.
- Keep product details and Buy Now action easy to reach.
- Consider a sticky mobile Buy Now bar on product detail pages, without covering content.
- Use accessible font sizes, contrast, focus states and touch targets.
- Avoid horizontal overflow.
- Optimize images and avoid layout shifts.

## 7. Visual Direction

Initial suggested theme: **Luxury Black & Gold**.

- Premium, minimal and elegant rather than crowded.
- Dark charcoal/black, warm white/ivory and restrained gold accents.
- Use gold for key accents and CTA details, not for every element.
- Strong product photography with consistent backgrounds.
- Clear typography and generous spacing.
- Use subtle hover and transition effects; keep mobile interactions fast.
- Make the storefront feel premium while keeping product prices and discounts easy to read.

The brand name and final logo are not yet supplied. Use a temporary configurable placeholder and make the brand name/logo editable through settings. Do not invent a permanent brand identity.

## 8. Suggested Folder Structure

Use a maintainable App Router structure. Adjust names if needed, but keep storefront, admin, data access and shared components separated.

```text
perfume-store/
├── public/
├── src/
│   ├── app/
│   │   ├── (store)/
│   │   │   ├── page.js
│   │   │   ├── products/page.js
│   │   │   ├── product/[slug]/page.js
│   │   │   ├── about/page.js
│   │   │   ├── contact/page.js
│   │   │   └── [policy pages]/
│   │   ├── admin/
│   │   │   ├── login/page.js
│   │   │   └── (protected)/
│   │   │       ├── layout.js
│   │   │       ├── dashboard/page.js
│   │   │       ├── products/
│   │   │       ├── categories/
│   │   │       ├── banners/
│   │   │       └── settings/page.js
│   │   └── api/
│   │       ├── products/
│   │       ├── categories/
│   │       ├── banners/
│   │       ├── settings/
│   │       ├── admin/auth/
│   │       └── uploads/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── storefront/
│   │   └── admin/
│   ├── lib/
│   │   ├── mongodb.js
│   │   ├── cloudinary.js
│   │   ├── auth.js
│   │   └── validations/
│   ├── models/
│   ├── redux/
│   │   ├── store.js
│   │   └── slices/
│   ├── hooks/
│   └── utils/
├── scripts/
│   └── create-admin.js
├── .env.example
├── .gitignore
├── README.md
└── package.json
```

## 9. Environment Variables

Create `.env.local` locally and keep it out of Git. Commit only `.env.example` with placeholder values.

```env
MONGODB_URI=
MONGODB_DB_NAME=perfume_store

NEXT_PUBLIC_SITE_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

ADMIN_SESSION_SECRET=
INITIAL_ADMIN_EMAIL=
INITIAL_ADMIN_PASSWORD=

# Optional fallback; prefer managing the number from admin settings.
WHATSAPP_PHONE_NUMBER=
```

Security:
- Never prefix private secrets with `NEXT_PUBLIC_`.
- Never expose MongoDB credentials, Cloudinary API secret or admin session secret to client code.
- Validate environment variables at startup and show actionable setup errors.
- Do not commit `.env.local`.

## 10. Data Models

At minimum create MongoDB models/collections for:

- **Admin** — email, passwordHash, role, timestamps.
- **Product** — fields listed in Product Management.
- **Category** — name, slug, description, image, active status.
- **Banner** — images, text, CTA, order, active status.
- **StoreSettings** — brand information, WhatsApp number, currency, social links and SEO defaults.
- **EnquiryEvent** (optional) — product ID, timestamp and non-sensitive event metadata for counting WhatsApp clicks.

Use indexes for unique slugs/emails and frequently queried fields. Add pagination to catalogue APIs. Validate and sanitize all input on the server.

## 11. API Requirements

Use Next.js Route Handlers. Example API groups:

### Public
- `GET /api/products` — active products with pagination, search, filters and sorting.
- `GET /api/products/[slug]` — one active product by slug.
- `GET /api/categories` — active categories.
- `GET /api/banners` — active banners.
- `GET /api/settings/public` — only public store settings; never return secrets.

### Admin (authenticated)
- `POST /api/admin/auth/login`
- `POST /api/admin/auth/logout`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `GET /api/admin/products/[id]`
- `PATCH /api/admin/products/[id]`
- `DELETE /api/admin/products/[id]`
- CRUD endpoints for categories and banners.
- `GET/PATCH /api/admin/settings`
- Secure image upload/signature endpoint for Cloudinary.

Every admin endpoint must independently verify the authenticated admin on the server. Hiding admin UI is not security.

## 12. SEO and Instagram Sharing

- Add unique page titles and meta descriptions.
- Generate canonical URLs using `NEXT_PUBLIC_SITE_URL`.
- Add Open Graph and Twitter metadata, especially product image/title/description.
- Generate `sitemap.xml` and `robots.txt`.
- Use readable product slugs.
- Add Product structured data only when all required values are accurate and available.
- Optimize images and use descriptive alt text.
- Ensure Instagram in-app browser can navigate and open WhatsApp links.

## 13. Performance, Accessibility and Quality

- Use Next.js image optimization where compatible with Cloudinary.
- Lazy-load below-the-fold images.
- Keep client components limited to interactive areas.
- Use server components for read-only pages where practical.
- Add loading, empty, error and not-found states.
- Add form validation with clear messages.
- Use accessible labels, keyboard navigation and visible focus states.
- Avoid unnecessary dependencies and duplicated components.
- Keep code readable and consistent.

## 14. Security Checklist

- Protect all admin pages and admin APIs.
- Hash admin passwords.
- Use secure, HttpOnly, SameSite cookies and rotate session identifiers appropriately.
- Rate-limit login and sensitive endpoints.
- Validate all request bodies and uploaded files.
- Restrict image upload type and size.
- Use Cloudinary signed uploads or server-side upload with secrets kept private.
- Sanitize rich text/content before rendering.
- Do not trust client-supplied prices or discount calculations.
- Avoid exposing private settings in public APIs.
- Add CSRF protection where required by the chosen cookie-auth approach.
- Do not create a public admin registration route.
- Do not store customer personal information unless a future feature genuinely requires it.

## 15. Development Roadmap

### Phase 1 — Foundation

Status: **done**.

- Initialize Next.js JavaScript project.
- Install and configure Tailwind CSS and Redux Toolkit.
- Connect MongoDB.
- Set up reusable layout, typography and theme tokens.
- Add environment validation.

### Phase 2 — Storefront
- Build responsive header, footer and navigation.
- Build home page and product listing.
- Build product details and image gallery.
- Add search, filters and sorting.
- Add WhatsApp Buy Now and contact actions.

### Phase 3 — Admin and Authentication
- Implement secure admin login/session.
- Build admin layout and dashboard.
- Implement product and category CRUD.
- Implement banner and store settings management.
- Protect all admin APIs.

### Phase 4 — Images and Content
- Integrate Cloudinary.
- Add multi-image product uploads and image ordering.
- Add banner uploads.
- Add validation and safe deletion/replacement behavior.

### Phase 5 — Quality and SEO
- Test mobile, tablet and desktop layouts.
- Test WhatsApp deep links on Android, iOS and desktop.
- Test all admin CRUD operations and permissions.
- Add metadata, sitemap, robots and social sharing previews.
- Optimize images and page performance.

### Phase 6 — Deployment
- Deploy to a production hosting platform compatible with Next.js.
- Provision MongoDB Atlas and Cloudinary.
- Configure production environment variables and domain.
- Create the first admin securely.
- Test production URLs and WhatsApp number.
- Add backups and basic monitoring.

## 16. Acceptance Checklist

The project is ready for launch when:

- [ ] Visitors can browse products without logging in.
- [ ] Home page and catalogue work on mobile, tablet and desktop.
- [ ] Product details show correct images, prices and discounts.
- [ ] Search, filters and sorting work.
- [ ] Buy Now opens WhatsApp with the correct store number and product-specific pre-filled message.
- [ ] Customer can manually send the message from WhatsApp.
- [ ] Admin login is secure and there is no public admin registration.
- [ ] Admin can add, edit, activate/deactivate and delete products.
- [ ] Admin can manage categories, discounts, images and banners.
- [ ] Admin can update WhatsApp number and public store details.
- [ ] Public APIs never expose secrets or inactive products.
- [ ] Product pages have working metadata and share previews.
- [ ] No critical errors appear in production.

## 17. Instructions for Cursor AI

Use this README as the source of truth for the project.

**Work in small, verifiable phases. Do not generate the entire application in one response.**

1. First inspect the existing repository. If it is empty, scaffold the project using the current stable Next.js App Router with JavaScript (not TypeScript).
2. Before coding, provide a concise implementation plan, dependency list and proposed schema/API structure.
3. Implement Phase 1 only. Explain the files created and exact commands to run.
4. Run lint/build checks where available, fix errors, and do not proceed while the current phase is broken.
5. Continue phase by phase in the roadmap. Keep this README updated when implementation decisions change.
6. Build reusable components and consistent form validation. Do not duplicate business logic.
7. Use server-side validation and authorization for every admin mutation.
8. Never invent real product data, brand identity, contact details, credentials or policy promises. Use clearly marked demo data/placeholders until supplied.
9. Do not claim an integration works until it has been tested. Clearly identify any setup that requires credentials or manual action.
10. At the end, provide setup instructions, `.env.example`, admin creation instructions, test results and deployment steps.

**First task for Cursor:** Read this README, inspect the repository, and implement only Phase 1. Do not start building all pages or admin CRUD until the foundation is working.

---

## 18. Details Still to Be Supplied by the Owner

- Final brand/store name and logo.
- WhatsApp number with country code.
- Product catalogue, prices, sizes and images.
- Final domain name.
- Cloudinary credentials and MongoDB connection string.
- Final shipping, return and privacy policy wording.

Until these are supplied, use configuration placeholders and sample products clearly marked as demo content.

## 19. Phase 1 setup

### Commands

```bash
npm install
copy .env.example .env.local
npm run dev
```

On PowerShell you can also use `Copy-Item .env.example .env.local`.

Then open [http://localhost:3000](http://localhost:3000). Health check: [http://localhost:3000/api/health](http://localhost:3000/api/health).

MongoDB is **not** required to render the foundation homepage. `GET /api/health` reports whether `MONGODB_URI` is present and only attempts a live connection when it is set.

### Dependencies used in Phase 1

- `next`, `react`, `react-dom`
- `tailwindcss`
- `@reduxjs/toolkit`, `react-redux`
- `mongoose`
- `zod`

Cloudinary, admin auth, and catalogue APIs are deferred to later phases.

### Planned schema (not implemented yet)

- `admins`, `products`, `categories`, `banners`, `storesettings`, optional `enquiryevents`

### Planned public APIs (not implemented yet)

- `GET /api/products`, `GET /api/products/[slug]`, `GET /api/categories`, `GET /api/banners`, `GET /api/settings/public`
