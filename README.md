# FS QUALITY Storefront

## Run locally

```bash
npm install
npm run dev
```

## Configure EmailJS

Create an EmailJS account and an email template containing these variables:

- `to_email`
- `name`
- `email`
- `reply_to`
- `message`
- `customer_name`
- `phone_number`
- `alternative_phone_number`
- `customer_email`
- `delivery_address`
- `delivery_town`
- `delivery_local_government`
- `delivery_state`
- `selected_colour`
- `quantity`
- `additional_requirements`
- `payment_method`
- `order_date`

In the EmailJS template settings, set:

- **To Email:** `{{to_email}}`
- **Subject:** `New FS QUALITY order from {{customer_name}}`
- **Reply To:** `{{reply_to}}`
- **Email body:** `{{message}}`

The `message` variable contains the full order summary. The earlier generic email will continue to omit order details until this template is updated and saved.

Create `.env.local` in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_ORDER_EMAIL=your_actual_gmail_address@gmail.com
```

Restart the development server after changing environment variables.
Alternative phone number and customer email are optional; delivery town, local government area and state are required.

## Change products and contact details

- Edit the `products` array near the top of `src/App.jsx` to change names, quantities, prices and images.
- Replace gallery entries in `galleryItems`.
- Update the WhatsApp number in the `wa.me` link.
- Update the footer phone number and `VITE_ORDER_EMAIL`.

## Add your own media

Place uploaded images or videos in `src/assets`, import them in `src/App.jsx`, and replace the relevant `image` or `src` values. Prefer verified Tomi product photographs over generic watch imagery. Do not claim packaging or features that have not been verified.

## Deploy to GitHub Pages

The included GitHub Actions workflow builds the app and deploys `dist` on pushes to `main`.

1. Push the project to the `main` branch on GitHub.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. In **Settings → Secrets and variables → Actions**, add these repository secrets:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_ORDER_EMAIL`
4. Open the **Actions** tab and confirm the Pages deployment workflow succeeds.

The Vite build uses relative asset paths so it works from a GitHub project page URL.

## Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Set Framework Preset to Vite.
4. Add the four `VITE_*` variables in Vercel Project Settings.
5. Deploy.
