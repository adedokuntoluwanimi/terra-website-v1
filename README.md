# TerraCode Analytics Website

A professional, static marketing website for TerraCode Analytics and the GAIA geophysical inference platform.

## Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Authentication**: Firebase Auth (Google, Apple, Email/Password)
- **Icons**: Lucide React
- **Hosting Target**: Hostinger (static)

## Project Structure

```
terracode-website/
├── public/
│   ├── favicon.png          # Browser favicon
│   └── logo.png              # TerraCode logo
├── src/
│   ├── assets/images/        # Static images
│   ├── components/           # Reusable components
│   │   ├── Layout.jsx        # Main layout wrapper
│   │   ├── Header.jsx        # Navigation header
│   │   ├── Footer.jsx        # Site footer
│   │   └── AuthModal.jsx     # Authentication modal
│   ├── contexts/             # React contexts
│   │   ├── AuthContext.jsx   # Firebase auth state
│   │   └── CartContext.jsx   # Multi-app selection cart
│   ├── pages/                # Page components
│   │   ├── HomePage.jsx
│   │   ├── CompanyPage.jsx
│   │   ├── GaiaPlatformPage.jsx
│   │   ├── MethodsPage.jsx
│   │   ├── MethodDetailPage.jsx
│   │   ├── PricingPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── ConfirmationPage.jsx
│   │   ├── BlogPage.jsx
│   │   ├── BlogPostPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── styles/
│   │   └── index.css         # Tailwind + custom styles
│   ├── firebase.js           # Firebase configuration
│   ├── App.jsx               # Route definitions
│   └── main.jsx              # Entry point
├── .env.example              # Environment variables template
├── index.html                # HTML entry point
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)

2. Enable Authentication and add providers:
   - Email/Password
   - Google
   - Apple

3. Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
cp .env.example .env
```

4. Get your Firebase config from:
   - Firebase Console → Project Settings → General → Your apps → Web app

### 3. Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 4. Production Build

```bash
npm run build
```

This creates a `dist/` folder with static files ready for deployment.

## Deployment to Hostinger

### Option 1: Manual Upload

1. Run `npm run build`
2. Upload contents of `dist/` folder to Hostinger's `public_html` directory
3. Create/update `.htaccess` for SPA routing (see below)

### Option 2: Git Deployment

1. Connect your repository to Hostinger
2. Set build command: `npm install && npm run build`
3. Set publish directory: `dist`

### .htaccess for SPA Routing

Create a `.htaccess` file in your Hostinger `public_html` directory:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```

## Firebase Auth Integration

The website triggers Firebase Auth for user authentication. After successful auth:

1. User identity is established (global TerraCode identity)
2. User can proceed with checkout
3. Entitlements would be created in your backend (not included in this frontend)
4. Access URLs would be issued for purchased GAIA apps

**Note**: This website is the **frontend only**. You'll need to implement:
- Payment processing (Stripe, etc.)
- Entitlement creation API
- Access URL generation
- Integration with your GAIA apps on GCP

## GAIA Apps Configuration

GAIA application data is defined in `src/contexts/CartContext.jsx`. To add new methods:

1. Add entry to the `gaiaApps` object
2. Set appropriate status: `'live'`, `'coming-soon'`, or `'planned'`
3. Define tiers for live apps

## Customization

### Colors

Edit `tailwind.config.js` to modify the color palette:
- `terra` - Primary grayscale palette
- `accent` - Accent color (currently blue)
- `status` - Status indicator colors

### Content

- **Blog posts**: Edit `src/pages/BlogPage.jsx` and `src/pages/BlogPostPage.jsx`
- **Methods/Apps**: Edit `src/contexts/CartContext.jsx`
- **Company info**: Edit `src/pages/CompanyPage.jsx`

## Architecture Notes

### Website Boundaries (per spec)

The website is responsible for:
- ✅ Company and platform information
- ✅ Method discovery and qualification
- ✅ Authentication initiation
- ✅ App selection and checkout flow
- ✅ Access delivery (URL display)

The website does NOT:
- ❌ Execute geophysical processing
- ❌ Handle data uploads
- ❌ Display dashboards or app UIs
- ❌ Enforce access after handoff

### Multi-App Model

- Each GAIA app is independent
- Subscriptions are per-app
- No global GAIA subscription
- Combined checkout creates separate entitlements

## License

Proprietary - TerraCode Analytics
