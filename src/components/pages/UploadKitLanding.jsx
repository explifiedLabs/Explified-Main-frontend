import React, { useState, useRef } from "react";

const USE_CASES = [
  {
    title: "Print on demand",
    desc: "Posters, mugs, phone cases and canvas prints with the customer's own artwork.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 9V3h12v6" />
        <rect x="3" y="9" width="18" height="8" rx="2" />
        <path d="M6 14h12v7H6z" />
      </svg>
    ),
  },
  {
    title: "Photo gifts",
    desc: "Photo books, calendars, framed prints and pet portraits from a single JPG or PNG.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.4 14.5 16 10 4 20" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="9" cy="9" r="2" />
      </svg>
    ),
  },
  {
    title: "Custom apparel",
    desc: "Logo tees, embroidered caps and team kits where the vector or print file comes from the buyer.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.4 7.5 12 3 3.6 7.5 12 12z" />
        <path d="M3.6 7.5V16.5L12 21l8.4-4.5V7.5" />
        <path d="M12 12v9" />
      </svg>
    ),
  },
  {
    title: "Business printing",
    desc: "Business cards, flyers, stickers and labels submitted as print-ready PDFs.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M9 15h6M9 11h2" />
      </svg>
    ),
  },
  {
    title: "Engraving & laser",
    desc: "Jewelry, tumblers and plaques where the exact design has to come from the customer.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m12 3 1.9 5.6L20 10l-4.8 3.6L17 20l-5-3.3L7 20l1.8-6.4L4 10l6.1-1.4z" />
      </svg>
    ),
  },
  {
    title: "Signage & decals",
    desc: "Banners, wall art and vehicle decals that start from a sized artwork file.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
  },
  {
    title: "Made-to-order",
    desc: "Any product where production waits on a document, a measurement sheet or a reference image.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Services & quotes",
    desc: "Repairs, alterations and quote requests that need a photo before you can price the job.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 20h16M6 20V8l6-4 6 4v12" />
        <path d="M10 20v-5h4v5" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    title: "Install from the App Store",
    desc: "One click. UploadKit is free, so there's nothing to approve or budget.",
  },
  {
    title: "Create an upload field",
    desc: "Name it, choose JPG, PNG or PDF, set a size limit and decide whether customers can add multiple files.",
  },
  {
    title: "Add it to product pages",
    desc: "The upload field appears above add to cart on the products you pick, matching your theme.",
  },
  {
    title: "Review and fulfil",
    desc: "Open the dashboard to view, crop or rotate images, download files, mark orders completed and export to CSV.",
  },
];

const FEATURES = [
  {
    title: "No-code setup",
    desc: "Add file uploads to any product page without touching theme code. Managed entirely from Shopify admin.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
      </svg>
    ),
  },
  {
    title: "Drag-and-drop uploads",
    desc: "Customers drop a file or browse for it. JPG, PNG and PDF are accepted out of the box.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 16V5M7.5 9.5 12 5l4.5 4.5" />
        <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
      </svg>
    ),
  },
  {
    title: "Rules per upload field",
    desc: "Allowed file types, a size limit and single or multiple files, configured for each field you create.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6h16M4 12h10M4 18h6" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    title: "Crop & rotate images",
    desc: "Fix orientation and framing on submitted images before they go to production.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2v14a2 2 0 0 0 2 2h14" />
        <path d="M18 22V8a2 2 0 0 0-2-2H2" />
      </svg>
    ),
  },
  {
    title: "Submissions dashboard",
    desc: "View and download every customer file by order, then mark it completed when the job ships.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18M9 20V10" />
      </svg>
    ),
  },
  {
    title: "CSV export",
    desc: "Export order details to CSV for your print partner or production sheet. File data stays in the dashboard.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v12M8 11l4 4 4-4" />
        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      </svg>
    ),
  },
];

const MARQUEE_TAGS = [
  { lead: "Photo mug", text: "JPG upload" },
  { lead: "Business cards", text: "print-ready PDF" },
  { lead: "Custom tee", text: "logo PNG" },
  { lead: "Pet portrait", text: "photo upload" },
  { lead: "Wedding invites", text: "PDF proof" },
  { lead: "Canvas print", text: "high-res image" },
  { lead: "Engraved tumbler", text: "design file" },
  { lead: "Vehicle decal", text: "artwork" },
  { lead: "Repair quote", text: "damage photo" },
  { lead: "Photo book", text: "multiple files" },
];

const FAQ_ITEMS = [
  {
    q: "Is UploadKit really free?",
    a: "Yes. UploadKit is listed as a free app on the Shopify App Store, developed by Explified.",
    defaultOpen: true,
  },
  {
    q: "Which file types can customers upload?",
    a: "JPG, PNG and PDF files, through drag and drop or a file browser. You choose which types each upload field accepts.",
  },
  {
    q: "Can I set a file size limit or allow multiple files per order?",
    a: "Yes. Each upload field has its own allowed types, size limit and single-or-multiple setting, so a poster product can accept one large PNG while a photo book accepts many.",
  },
  {
    q: "Where do I see the files customers upload?",
    a: "In the UploadKit dashboard inside your Shopify admin. View and download submissions by order, crop or rotate images, mark orders completed and export order details to CSV.",
  },
  {
    q: "Do I need to edit my theme code?",
    a: "No. UploadKit adds the upload field to product pages without coding and is managed from the Shopify admin.",
  },
  {
    q: "What data does the app access?",
    a: "The App Store listing shows the app can view customer details tied to uploads, view order history for the last 60 days, and edit products, collections, the Online Store theme and custom data. Full details are in the developer's privacy policy.",
  },
];

export default function UploadKitLanding() {
  const [activeTab, setActiveTab] = useState("store");
  const [visibleScreens, setVisibleScreens] = useState({
    wide: true,
    s1: true,
    s2: true,
  });
  const playgroundRef = useRef(null);

  const handleGoDemo = () => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setActiveTab("store");
    playgroundRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <div className="uk-landing">
      <style>{`
        .uk-landing {
          --uk-brand: #23b5b5;
          --uk-brand-ink: #04201F;
          --uk-brand-hover: #3DCACA;
          --uk-brand-deep: #168A8A;
          --uk-bg: #0B1416;
          --uk-bg-2: #0F1B1E;
          --uk-surface: #13222A;
          --uk-surface-2: #1A2D36;
          --uk-surface-3: #21394A;
          --uk-line: rgba(255, 255, 255, 0.08);
          --uk-line-strong: rgba(255, 255, 255, 0.22);
          --uk-text: #EAF4F4;
          --uk-muted: #93A9AB;
          --uk-faint: #5F767A;
          --uk-amber: #F5B841;
          --uk-rose: #FF6B8B;
          --uk-ok: #4CDB9A;
          --uk-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.7);
          --uk-r-sm: 8px;
          --uk-r-md: 14px;
          --uk-r-lg: 24px;
          --uk-r-pill: 999px;

          background: var(--uk-bg);
          color: var(--uk-text);
          font-family: inherit;
          font-size: 16px;
          line-height: 1.55;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }

        .uk-landing *, .uk-landing *::before, .uk-landing *::after {
          box-sizing: border-box;
        }

        .uk-landing img, .uk-landing svg, .uk-landing canvas {
          display: block;
          max-width: 100%;
        }

        .uk-landing a {
          color: inherit;
          text-decoration: none;
        }

        .uk-landing h1, .uk-landing h2, .uk-landing h3, .uk-landing p {
          margin: 0;
        }

        .uk-landing h1, .uk-landing h2, .uk-landing h3 {
          font-weight: 700;
          letter-spacing: -0.025em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .uk-landing h2 {
          font-size: clamp(1.9rem, 1.2rem + 2.4vw, 3rem);
        }

        .uk-landing h3 {
          font-size: 1.15rem;
          letter-spacing: -0.01em;
        }

        .uk-landing p {
          text-wrap: pretty;
        }

        .uk-landing code, .uk-landing .uk-mono {
          font-family: inherit;
        }

        .uk-muted {
          color: var(--uk-muted);
        }

        .uk-wrap {
          width: min(1180px, 100% - 2rem);
          margin-inline: auto;
        }

        .uk-landing :focus-visible {
          outline: 2px solid var(--uk-brand);
          outline-offset: 3px;
          border-radius: var(--uk-r-sm);
        }

        .uk-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--uk-brand);
        }

        .uk-eyebrow::before {
          content: "";
          width: 18px;
          height: 2px;
          background: var(--uk-brand);
          border-radius: 2px;
        }

        /* Buttons - high specificity to prevent global/Tailwind overrides */
        .uk-landing .uk-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.9rem 1.35rem;
          border-radius: var(--uk-r-pill);
          font-family: inherit;
          font-weight: 600;
          line-height: 1;
          cursor: pointer;
          transition: background 0.18s, color 0.18s, transform 0.18s, border-color 0.18s, box-shadow 0.18s;
          white-space: nowrap;
        }

        .uk-landing .uk-btn:active {
          transform: translateY(1px);
        }

        .uk-landing .uk-btn-primary,
        .uk-landing a.uk-btn-primary,
        .uk-landing button.uk-btn-primary {
          background-color: var(--uk-brand);
          color: #04201F;
          border: 1px solid var(--uk-brand);
          box-shadow: 0 8px 24px -10px rgba(35, 181, 181, 0.7);
        }

        .uk-landing .uk-btn-primary:hover,
        .uk-landing a.uk-btn-primary:hover,
        .uk-landing button.uk-btn-primary:hover {
          background-color: var(--uk-brand-hover);
          border-color: var(--uk-brand-hover);
          color: #04201F;
        }

        .uk-landing .uk-btn-ghost,
        .uk-landing a.uk-btn-ghost,
        .uk-landing button.uk-btn-ghost {
          background-color: transparent;
          color: var(--uk-text);
          border: 1px solid var(--uk-line-strong);
        }

        .uk-landing .uk-btn-ghost:hover,
        .uk-landing a.uk-btn-ghost:hover,
        .uk-landing button.uk-btn-ghost:hover {
          border-color: var(--uk-text);
          color: var(--uk-text);
        }

        .uk-landing .uk-btn-sm {
          padding: 0.65rem 1rem;
          font-size: 0.95rem;
        }

        /* Hero */
        .uk-hero {
          position: relative;
          padding: clamp(3rem, 6vw, 5.5rem) 0 clamp(3rem, 5vw, 5rem);
          overflow: hidden;
        }

        .uk-hero::before {
          content: "";
          position: absolute;
          inset: -20% -10% auto;
          height: 70%;
          background:
            radial-gradient(45% 55% at 20% 30%, color-mix(in srgb, var(--uk-brand) 22%, transparent), transparent 65%),
            radial-gradient(35% 45% at 85% 20%, color-mix(in srgb, var(--uk-brand) 12%, transparent), transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        .uk-hero-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: clamp(2rem, 4vw, 4rem);
          align-items: center;
        }

        .uk-hero h1 {
          font-size: clamp(2.6rem, 1.5rem + 4.4vw, 4.8rem);
          font-weight: 700;
          letter-spacing: -0.035em;
          margin-top: 1.1rem;
        }

        .uk-hero h1 em {
          font-style: normal;
          color: var(--uk-brand);
        }

        .uk-hero-lede {
          font-size: clamp(1.05rem, 1rem + 0.4vw, 1.22rem);
          color: var(--uk-muted);
          max-width: 50ch;
          margin-top: 1.4rem;
        }

        .uk-hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 2rem;
        }

        .uk-hero-facts {
          display: flex;
          flex-wrap: wrap;
          gap: 1.1rem 2rem;
          margin-top: 2.4rem;
          padding-top: 1.4rem;
          border-top: 1px solid var(--uk-line);
          color: var(--uk-muted);
          font-size: 0.93rem;
        }

        .uk-hero-facts b {
          display: block;
          color: var(--uk-text);
          font-weight: 600;
        }

        /* Playground */
        .uk-playground {
          background: var(--uk-surface);
          border: 1px solid var(--uk-line);
          border-radius: var(--uk-r-lg);
          box-shadow: var(--uk-shadow);
          overflow: hidden;
        }

        .uk-pg-tabs {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.7rem 0.8rem;
          border-bottom: 1px solid var(--uk-line);
        }

        .uk-tabs {
          display: flex;
          gap: 0.25rem;
          background: var(--uk-bg-2);
          border: 1px solid var(--uk-line);
          border-radius: var(--uk-r-pill);
          padding: 0.25rem;
        }

        .uk-landing .uk-tab {
          padding: 0.45rem 0.9rem;
          border-radius: var(--uk-r-pill);
          font-family: inherit;
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--uk-muted);
          background: transparent;
          border: 0;
          cursor: pointer;
          transition: all 0.15s;
        }

        .uk-landing .uk-tab[aria-selected="true"] {
          background-color: var(--uk-brand);
          color: #04201F;
        }

        .uk-pg-live {
          font-size: 0.8rem;
          color: var(--uk-muted);
          display: flex;
          align-items: center;
          gap: 0.45rem;
          padding-right: 0.4rem;
        }

        .uk-pg-live .uk-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--uk-ok);
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--uk-ok) 22%, transparent);
        }

        /* Storefront panel */
        .uk-store {
          padding: 1.1rem;
          background: var(--uk-bg-2);
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 1rem;
        }

        .uk-store-img {
          aspect-ratio: 1;
          border-radius: var(--uk-r-md);
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(70% 60% at 30% 25%, color-mix(in srgb, var(--uk-brand) 55%, transparent), transparent 70%),
            radial-gradient(50% 50% at 80% 80%, color-mix(in srgb, var(--uk-amber) 35%, transparent), transparent 70%),
            var(--uk-surface-2);
        }

        .uk-store-img .uk-mug {
          position: absolute;
          inset: 18% 20%;
          border-radius: 18px 18px 22px 22px;
          background: var(--uk-surface);
          border: 1px solid var(--uk-line-strong);
          display: grid;
          place-items: center;
          overflow: hidden;
        }

        .uk-store-img .uk-mug::after {
          content: "";
          position: absolute;
          right: -26%;
          top: 22%;
          width: 36%;
          height: 46%;
          border: 9px solid var(--uk-surface);
          border-left: 0;
          border-radius: 0 40px 40px 0;
        }

        .uk-store-img .uk-mug img {
          width: 70%;
          height: 70%;
          object-fit: cover;
          border-radius: 8px;
          transition: transform 0.25s;
        }

        .uk-store-img .uk-mug .uk-ph {
          font-size: 0.72rem;
          color: var(--uk-faint);
          text-align: center;
          padding: 0 1rem;
        }

        .uk-store-info {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          min-width: 0;
        }

        .uk-store-info .uk-ttl {
          font-weight: 700;
          font-size: 1.05rem;
          letter-spacing: -0.01em;
        }

        .uk-store-info .uk-price {
          color: var(--uk-muted);
          font-size: 0.9rem;
        }

        .uk-field-label {
          font-size: 0.82rem;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .uk-field-label .uk-req {
          color: var(--uk-rose);
          font-weight: 500;
          font-size: 0.75rem;
        }

        .uk-dropzone {
          border: 1.5px dashed var(--uk-line-strong);
          border-radius: var(--uk-r-md);
          padding: 1rem;
          display: grid;
          place-items: center;
          text-align: center;
          gap: 0.35rem;
          background: var(--uk-surface);
          transition: border-color 0.15s, background 0.15s, transform 0.15s;
          cursor: default;
          min-height: 118px;
        }

        .uk-dropzone svg {
          width: 28px;
          height: 28px;
          color: var(--uk-brand);
        }

        .uk-dropzone b {
          font-size: 0.9rem;
        }

        .uk-dropzone small {
          font-size: 0.75rem;
          color: var(--uk-faint);
        }

        .uk-files {
          display: grid;
          gap: 0.45rem;
        }

        .uk-file {
          display: grid;
          grid-template-columns: 40px 1fr auto;
          align-items: center;
          gap: 0.6rem;
          padding: 0.45rem 0.55rem;
          border: 1px solid var(--uk-line);
          border-radius: 10px;
          background: var(--uk-surface);
          font-size: 0.82rem;
          animation: uk-pop 0.25s;
        }

        .uk-file .uk-thumb {
          width: 40px;
          height: 40px;
          border-radius: 7px;
          overflow: hidden;
          background: var(--uk-surface-2);
          display: grid;
          place-items: center;
          font-size: 0.6rem;
          font-weight: 700;
          color: var(--uk-brand);
        }

        .uk-file .uk-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.25s;
        }

        .uk-file .uk-name {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-weight: 600;
        }

        .uk-file .uk-meta {
          color: var(--uk-faint);
          font-size: 0.72rem;
        }

        .uk-file .uk-acts {
          display: flex;
          gap: 0.2rem;
        }

        .uk-landing .uk-icon-btn {
          width: 28px;
          height: 28px;
          border-radius: 7px;
          display: grid;
          place-items: center;
          color: var(--uk-muted);
          background: transparent;
          border: 1px solid transparent;
          cursor: pointer;
          padding: 0;
        }

        .uk-landing .uk-icon-btn:hover {
          color: var(--uk-text);
          border-color: var(--uk-line-strong);
        }

        .uk-icon-btn svg {
          width: 15px;
          height: 15px;
        }

        .uk-cart-row {
          display: flex;
          gap: 0.5rem;
          align-items: center;
          margin-top: auto;
        }

        .uk-cart-row .uk-btn {
          flex: 1;
        }

        .uk-cart-badge {
          font-size: 0.8rem;
          color: var(--uk-muted);
          white-space: nowrap;
        }

        /* Field settings strip */
        .uk-settings {
          padding: 0.9rem 1.1rem 1.1rem;
          border-top: 1px solid var(--uk-line);
          display: grid;
          gap: 0.7rem;
        }

        .uk-settings-h {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--uk-faint);
        }

        .uk-ctl {
          display: grid;
          grid-template-columns: 96px 1fr;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.88rem;
        }

        .uk-ctl > span, .uk-ctl > label {
          color: var(--uk-muted);
        }

        .uk-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .uk-landing .uk-chip {
          padding: 0.38rem 0.75rem;
          border-radius: var(--uk-r-pill);
          border: 1px solid var(--uk-line-strong);
          font-family: inherit;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--uk-muted);
          background: transparent;
          cursor: pointer;
          transition: all 0.15s;
        }

        .uk-landing .uk-chip:hover {
          color: var(--uk-text);
          border-color: var(--uk-text);
        }

        .uk-landing .uk-chip[aria-pressed="true"] {
          background-color: var(--uk-brand);
          color: #04201F;
          border-color: var(--uk-brand);
        }

        .uk-toggle {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--uk-muted);
          cursor: pointer;
        }

        .uk-switch {
          display: inline-block;
          width: 30px;
          height: 17px;
          flex: none;
          border-radius: 999px;
          background: var(--uk-surface-3);
          position: relative;
        }

        .uk-switch::after {
          content: "";
          position: absolute;
          top: 2px;
          left: 2px;
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: #fff;
        }

        .uk-switch.on {
          background: var(--uk-brand);
        }

        .uk-switch.on::after {
          transform: translateX(13px);
        }

        .uk-range-preview {
          display: grid;
          gap: 0.35rem;
          color: var(--uk-muted);
          font-size: 0.8rem;
        }

        .uk-range-track {
          height: 6px;
          border-radius: 999px;
          background: var(--uk-surface-3);
          overflow: hidden;
        }

        .uk-range-track i {
          display: block;
          width: 38%;
          height: 100%;
          border-radius: inherit;
          background: var(--uk-brand);
        }

        .uk-pg-note {
          font-size: 0.78rem;
          color: var(--uk-faint);
        }

        /* Dashboard panel */
        .uk-dash {
          padding: 1.1rem;
          background: var(--uk-bg-2);
        }

        .uk-dash-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.8rem;
        }

        .uk-dash-head h4 {
          margin: 0;
          font-size: 0.95rem;
          font-weight: 700;
        }

        .uk-dash-head .uk-btn-sm {
          font-size: 0.82rem;
          padding: 0.5rem 0.8rem;
        }

        .uk-table {
          border: 1px solid var(--uk-line);
          border-radius: var(--uk-r-md);
          overflow: hidden;
          background: var(--uk-surface);
          font-size: 0.82rem;
        }

        .uk-tr {
          display: grid;
          grid-template-columns: 1.2fr 1.6fr 0.9fr 1fr;
          gap: 0.6rem;
          align-items: center;
          padding: 0.6rem 0.8rem;
          border-bottom: 1px solid var(--uk-line);
        }

        .uk-tr:last-child {
          border-bottom: 0;
        }

        .uk-tr.th {
          background: var(--uk-surface-2);
          font-weight: 600;
          color: var(--uk-muted);
          font-size: 0.72rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .uk-tr .uk-ord {
          font-weight: 600;
        }

        .uk-tr .uk-fl {
          display: flex;
          gap: 0.3rem;
          flex-wrap: wrap;
        }

        .uk-tr .uk-fl span {
          padding: 0.15rem 0.45rem;
          border-radius: 6px;
          background: var(--uk-surface-2);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--uk-brand);
        }

        .uk-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.2rem 0.55rem;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
        }

        .uk-badge.pending {
          background: color-mix(in srgb, var(--uk-amber) 18%, transparent);
          color: var(--uk-amber);
        }

        .uk-badge.done {
          background: color-mix(in srgb, var(--uk-ok) 18%, transparent);
          color: var(--uk-ok);
        }

        .uk-tr .uk-acts {
          display: flex;
          gap: 0.3rem;
          justify-content: flex-end;
        }

        .uk-empty {
          padding: 1.6rem;
          text-align: center;
          color: var(--uk-faint);
          font-size: 0.85rem;
        }



        @keyframes uk-pop {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: none; }
        }

        /* Sections */
        .uk-section {
          padding: clamp(3.5rem, 7vw, 6.5rem) 0;
        }

        .uk-section-head {
          max-width: 36ch;
          margin-bottom: clamp(2rem, 4vw, 3rem);
        }

        .uk-section-head h2 {
          margin-top: 0.9rem;
        }

        .uk-section-head p {
          color: var(--uk-muted);
          margin-top: 1rem;
          font-size: 1.05rem;
          max-width: 52ch;
        }

        .uk-alt {
          background: var(--uk-bg-2);
          border-top: 1px solid var(--uk-line);
          border-bottom: 1px solid var(--uk-line);
        }

        /* Use cases */
        .uk-usecases {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.9rem;
        }

        .uk-uc {
          position: relative;
          padding: 1.4rem 1.3rem;
          border: 1px solid var(--uk-line);
          border-radius: var(--uk-r-md);
          background: var(--uk-surface);
          overflow: hidden;
          transition: border-color 0.2s, transform 0.2s;
        }

        .uk-uc:hover {
          border-color: var(--uk-brand);
          transform: translateY(-2px);
        }

        .uk-uc::after {
          content: "";
          position: absolute;
          inset: auto -30% -40% auto;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: color-mix(in srgb, var(--uk-brand) 14%, transparent);
          filter: blur(10px);
        }

        .uk-uc .uk-ic {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: color-mix(in srgb, var(--uk-brand) 16%, transparent);
          color: var(--uk-brand);
          display: grid;
          place-items: center;
          margin-bottom: 0.9rem;
        }

        .uk-uc .uk-ic svg {
          width: 20px;
          height: 20px;
        }

        .uk-uc h3 {
          font-size: 1.02rem;
          margin-bottom: 0.35rem;
        }

        .uk-uc p {
          font-size: 0.9rem;
          color: var(--uk-muted);
        }

        /* Steps */
        .uk-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.2rem;
          counter-reset: step;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .uk-step {
          position: relative;
          padding: 1.4rem 0 0;
          border-top: 2px solid var(--uk-line);
        }

        .uk-step::before {
          counter-increment: step;
          content: "0" counter(step);
          position: absolute;
          top: -0.8rem;
          left: 0;
          padding: 0 0.4rem;
          background: var(--uk-bg-2);
          color: var(--uk-brand);
          font-family: inherit;
          font-weight: 600;
          font-size: 0.85rem;
        }

        .uk-step h3 {
          margin-bottom: 0.4rem;
        }

        .uk-step p {
          color: var(--uk-muted);
          font-size: 0.95rem;
        }

        /* Features */
        .uk-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid var(--uk-line);
          border-radius: var(--uk-r-lg);
          overflow: hidden;
          background: var(--uk-surface);
        }

        .uk-feature {
          padding: 1.8rem;
          border-right: 1px solid var(--uk-line);
          border-bottom: 1px solid var(--uk-line);
        }

        .uk-feature:nth-child(3n) {
          border-right: 0;
        }

        .uk-feature:nth-last-child(-n+3) {
          border-bottom: 0;
        }

        .uk-feature .uk-glyph {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          margin-bottom: 1.1rem;
          background: color-mix(in srgb, var(--uk-brand) 16%, transparent);
          color: var(--uk-brand);
        }

        .uk-feature .uk-glyph svg {
          width: 20px;
          height: 20px;
        }

        .uk-feature h3 {
          margin-bottom: 0.5rem;
        }

        .uk-feature p {
          color: var(--uk-muted);
          font-size: 0.95rem;
        }

        /* Screens */
        .uk-screens {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.2rem;
        }

        .uk-screens figure {
          margin: 0;
          border: 1px solid var(--uk-line);
          border-radius: var(--uk-r-lg);
          overflow: hidden;
          background: var(--uk-surface);
          box-shadow: var(--uk-shadow);
        }

        .uk-screens figure.wide {
          grid-column: 1 / -1;
        }

        .uk-screens img {
          width: 100%;
          height: auto;
          aspect-ratio: 16 / 9;
          object-fit: cover;
          object-position: top;
        }

        .uk-screens figcaption {
          padding: 0.9rem 1.1rem;
          font-size: 0.9rem;
          color: var(--uk-muted);
          border-top: 1px solid var(--uk-line);
          display: flex;
          justify-content: space-between;
          gap: 1rem;
        }

        .uk-screens figcaption b {
          color: var(--uk-text);
          font-weight: 600;
        }

        /* Split */
        .uk-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.2rem;
        }

        .uk-col {
          padding: 2rem;
          border: 1px solid var(--uk-line);
          border-radius: var(--uk-r-lg);
          background: var(--uk-surface);
        }

        .uk-col.brandy {
          background: linear-gradient(160deg, color-mix(in srgb, var(--uk-brand) 18%, var(--uk-surface)), var(--uk-surface) 70%);
          border-color: color-mix(in srgb, var(--uk-brand) 40%, var(--uk-line));
        }

        .uk-col h3 {
          font-size: 1.35rem;
          margin: 0.6rem 0 1.2rem;
        }

        .uk-checklist {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 0.8rem;
        }

        .uk-checklist li {
          display: flex;
          gap: 0.7rem;
          align-items: flex-start;
          color: var(--uk-muted);
          font-size: 0.98rem;
        }

        .uk-checklist li::before {
          content: "";
          flex: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          margin-top: 0.15rem;
          background: color-mix(in srgb, var(--uk-brand) 22%, transparent);
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2323b5b5' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 10.5l3.2 3L15 7'/%3E%3C/svg%3E");
          background-size: 14px;
          background-position: center;
          background-repeat: no-repeat;
        }

        /* Marquee */
        .uk-marquee {
          overflow: hidden;
          border-top: 1px solid var(--uk-line);
          border-bottom: 1px solid var(--uk-line);
          padding: 1rem 0;
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }

        .uk-marquee-track {
          display: flex;
          gap: 0.6rem;
          width: max-content;
          animation: uk-scroll 42s linear infinite;
        }

        .uk-marquee:hover .uk-marquee-track {
          animation-play-state: paused;
        }

        .uk-tag {
          padding: 0.55rem 1rem;
          border-radius: var(--uk-r-pill);
          border: 1px solid var(--uk-line-strong);
          font-weight: 500;
          white-space: nowrap;
          color: var(--uk-muted);
          font-size: 0.93rem;
        }

        .uk-tag em {
          font-style: normal;
          color: var(--uk-text);
          font-weight: 600;
        }

        @keyframes uk-scroll {
          to {
            transform: translateX(-50%);
          }
        }

        /* FAQ */
        .uk-faq {
          max-width: 760px;
        }

        .uk-faq details {
          border-top: 1px solid var(--uk-line);
        }

        .uk-faq details:last-child {
          border-bottom: 1px solid var(--uk-line);
        }

        .uk-faq summary {
          list-style: none;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem 0;
          font-weight: 600;
          font-size: 1.06rem;
        }

        .uk-faq summary::-webkit-details-marker {
          display: none;
        }

        .uk-faq summary::after {
          content: "+";
          font-size: 1.5rem;
          font-weight: 400;
          color: var(--uk-brand);
          transition: transform 0.2s;
        }

        .uk-faq details[open] summary::after {
          transform: rotate(45deg);
        }

        .uk-faq details p {
          color: var(--uk-muted);
          padding: 0 0 1.3rem;
          max-width: 62ch;
        }

        /* CTA */
        .uk-cta-band {
          position: relative;
          border: 1px solid color-mix(in srgb, var(--uk-brand) 35%, var(--uk-line));
          border-radius: var(--uk-r-lg);
          padding: clamp(2.2rem, 5vw, 4rem);
          text-align: center;
          overflow: hidden;
          background:
            radial-gradient(60% 90% at 10% 100%, color-mix(in srgb, var(--uk-brand) 26%, transparent), transparent 60%),
            radial-gradient(50% 80% at 95% 0%, color-mix(in srgb, var(--uk-brand) 16%, transparent), transparent 60%),
            var(--uk-surface);
        }

        .uk-cta-band h2 {
          max-width: 22ch;
          margin-inline: auto;
        }

        .uk-cta-band p {
          color: var(--uk-muted);
          margin: 1rem auto 1.8rem;
          max-width: 48ch;
        }

        .uk-cta-band .uk-btns {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        /* Responsive */
        @media (max-width: 1020px) {
          .uk-hero-grid { grid-template-columns: 1fr; }
          .uk-usecases { grid-template-columns: 1fr 1fr; }
          .uk-steps { grid-template-columns: 1fr 1fr; row-gap: 2.2rem; }
          .uk-features { grid-template-columns: 1fr 1fr; }
          .uk-feature:nth-child(3n) { border-right: 1px solid var(--uk-line); }
          .uk-feature:nth-child(2n) { border-right: 0; }
          .uk-feature:nth-last-child(-n+3) { border-bottom: 1px solid var(--uk-line); }
          .uk-feature:nth-last-child(-n+2) { border-bottom: 0; }
          .uk-split { grid-template-columns: 1fr; }
        }

        @media (max-width: 760px) {
          .uk-store { grid-template-columns: 1fr; }
          .uk-store-img { aspect-ratio: 16 / 8; }
          .uk-store-img .uk-mug { inset: 12% 28%; }
          .uk-usecases, .uk-steps, .uk-features, .uk-screens { grid-template-columns: 1fr; }
          .uk-screens figure.wide { grid-column: auto; }
          .uk-feature { border-right: 0 !important; border-bottom: 1px solid var(--uk-line) !important; }
          .uk-feature:last-child { border-bottom: 0 !important; }
          .uk-ctl { grid-template-columns: 1fr; gap: 0.35rem; }
          .uk-tr { grid-template-columns: 1fr 1fr; }
          .uk-tr.th { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .uk-marquee-track { animation: none; }
          .uk-landing * { transition: none !important; animation: none !important; }
        }
      `}</style>

      <main id="top">
        {/* HERO */}
        <section className="uk-hero" aria-labelledby="uk-hero-title">
          <div className="uk-wrap uk-hero-grid">
            <div>
              <span className="uk-eyebrow">Free Shopify file upload app</span>
              <h1 id="uk-hero-title">
                Let customers upload their files{" "}
                <em>right on the product page.</em>
              </h1>
              <p className="uk-hero-lede">
                UploadKit turns any Shopify product page into a custom file
                upload experience. Customers drag and drop images or PDFs before
                add to cart. You review, download and export every submission
                from one dashboard. No code, no theme edits.
              </p>
              <div className="uk-hero-cta">
                <a
                  className="uk-btn uk-btn-primary"
                  href="https://apps.shopify.com/upload-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Install free on Shopify
                </a>
                <button
                  className="uk-btn uk-btn-ghost"
                  type="button"
                  onClick={handleGoDemo}
                >
                  View the UI preview
                </button>
              </div>
              <div className="uk-hero-facts" aria-label="Key facts">
                <div>
                  <b>Free</b>No plan, no trial clock
                </div>
                <div>
                  <b>JPG · PNG · PDF</b>Drag and drop or browse
                </div>
                <div>
                  <b>Rules per field</b>Types, size limit, multiple files
                </div>
                <div>
                  <b>Dashboard + CSV</b>View, download, export
                </div>
              </div>
            </div>

            {/* LIVE PLAYGROUND */}
            <div
              className="uk-playground"
              ref={playgroundRef}
              aria-label="UploadKit UI preview"
            >
              <div className="uk-pg-tabs">
                <div className="uk-tabs" role="tablist" aria-label="Demo view">
                  <button
                    className="uk-tab"
                    role="tab"
                    id="uk-tab-store"
                    aria-selected={activeTab === "store"}
                    aria-controls="uk-panel-store"
                    type="button"
                    onClick={() => setActiveTab("store")}
                  >
                    Customer view
                  </button>
                  <button
                    className="uk-tab"
                    role="tab"
                    id="uk-tab-dash"
                    aria-selected={activeTab === "dash"}
                    aria-controls="uk-panel-dash"
                    type="button"
                    onClick={() => setActiveTab("dash")}
                  >
                    Merchant dashboard
                  </button>
                </div>
                <span className="uk-pg-live">
                  <span className="uk-dot" aria-hidden="true"></span>UI preview,
                  sample content
                </span>
              </div>

              {/* Customer panel: visual-only product page preview */}
              <div
                id="uk-panel-store"
                role="tabpanel"
                aria-labelledby="uk-tab-store"
                hidden={activeTab !== "store"}
              >
                <div className="uk-store">
                  <div className="uk-store-img" aria-hidden="true">
                    <div className="uk-mug">
                      <span className="uk-ph">Your design appears here</span>
                    </div>
                  </div>
                  <div className="uk-store-info">
                    <div className="uk-ttl">Custom Photo Mug, 11 oz</div>
                    <div className="uk-price">$18.00 · Printed to order</div>
                    <div className="uk-field-label">
                      <span>Upload your artwork</span>
                      <span className="uk-req">Required</span>
                    </div>
                    <div
                      className="uk-dropzone"
                      aria-label="Illustrative file upload area"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 16V5M7.5 9.5 12 5l4.5 4.5" />
                        <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                      </svg>
                      <b>Drag &amp; drop or browse</b>
                      <small>JPG, PNG, PDF · up to 10 MB</small>
                    </div>

                    <div className="uk-files">
                      <div className="uk-file">
                        <div className="uk-thumb">JPG</div>
                        <div>
                          <div className="uk-name">custom-mug-artwork.png</div>
                          <div className="uk-meta">2.4 MB · image preview</div>
                        </div>
                        <span className="uk-badge done">Ready</span>
                      </div>
                    </div>

                    <div className="uk-cart-row">
                      <span className="uk-btn uk-btn-primary uk-btn-sm">
                        Add to cart
                      </span>
                      <span className="uk-cart-badge">Cart (0)</span>
                    </div>
                  </div>
                </div>

                <div className="uk-settings">
                  <div className="uk-settings-h">
                    Field settings, as set in the admin
                  </div>
                  <div className="uk-ctl">
                    <span>File types</span>
                    <div className="uk-chips" aria-label="Accepted file types">
                      <span className="uk-chip" aria-pressed="true">
                        JPG
                      </span>
                      <span className="uk-chip" aria-pressed="true">
                        PNG
                      </span>
                      <span className="uk-chip" aria-pressed="true">
                        PDF
                      </span>
                    </div>
                  </div>
                  <div className="uk-ctl">
                    <span>Size limit</span>
                    <div className="uk-range-preview">
                      <span>10 MB</span>
                      <div className="uk-range-track">
                        <i />
                      </div>
                    </div>
                  </div>
                  <div className="uk-ctl">
                    <span>Behavior</span>
                    <div className="uk-chips">
                      <span className="uk-toggle">
                        <i className="uk-switch on" />
                        Multiple files
                      </span>
                      <span className="uk-toggle">
                        <i className="uk-switch on" />
                        Required before add to cart
                      </span>
                    </div>
                  </div>
                  <p className="uk-pg-note">
                    Preview only — file selection and cart actions are not
                    enabled on this landing page.
                  </p>
                </div>
              </div>

              {/* Merchant panel: sample dashboard rows, not live submissions */}
              <div
                id="uk-panel-dash"
                role="tabpanel"
                aria-labelledby="uk-tab-dash"
                hidden={activeTab !== "dash"}
              >
                <div className="uk-dash">
                  <div className="uk-dash-head">
                    <h4>Submissions</h4>
                    <span className="uk-btn uk-btn-ghost uk-btn-sm">
                      Export CSV
                    </span>
                  </div>
                  <div className="uk-table">
                    <div className="uk-tr th">
                      <span>Order</span>
                      <span>Files</span>
                      <span>Status</span>
                      <span style={{ textAlign: "right" }}>Actions</span>
                    </div>
                    <div className="uk-tr">
                      <span className="uk-ord">#1042</span>
                      <span className="uk-fl">
                        <span>mug-artwork.png</span>
                      </span>
                      <span>
                        <span className="uk-badge pending">Pending</span>
                      </span>
                      <span className="uk-acts" aria-hidden="true">
                        <span className="uk-icon-btn">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 3v12M8 11l4 4 4-4" />
                            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                          </svg>
                        </span>
                        <span className="uk-icon-btn">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4 4L19 7" />
                          </svg>
                        </span>
                      </span>
                    </div>
                    <div className="uk-tr">
                      <span className="uk-ord">#1041</span>
                      <span className="uk-fl">
                        <span>portrait-final.pdf</span>
                      </span>
                      <span>
                        <span className="uk-badge done">Completed</span>
                      </span>
                      <span className="uk-acts" aria-hidden="true">
                        <span className="uk-icon-btn">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 3v12M8 11l4 4 4-4" />
                            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                          </svg>
                        </span>
                        <span className="uk-icon-btn">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4 4L19 7" />
                          </svg>
                        </span>
                      </span>
                    </div>
                  </div>
                  <p className="uk-pg-note" style={{ marginTop: "0.8rem" }}>
                    Sample submission rows shown for visual reference.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section
          className="uk-section"
          id="usecases"
          aria-labelledby="uk-uc-title"
        >
          <div className="uk-wrap">
            <div className="uk-section-head">
              <span className="uk-eyebrow">Built for custom products</span>
              <h2 id="uk-uc-title">
                Every store that needs a file before it can ship
              </h2>
              <p>
                Print on demand, personalization and made-to-order businesses
                all run on customer files. UploadKit collects them at the moment
                of purchase.
              </p>
            </div>
            <div className="uk-usecases">
              {USE_CASES.map((uc) => (
                <article className="uk-uc" key={uc.title}>
                  <div className="uk-ic" aria-hidden="true">
                    {uc.icon}
                  </div>
                  <h3>{uc.title}</h3>
                  <p>{uc.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how"
          className="uk-section uk-alt"
          aria-labelledby="uk-how-title"
        >
          <div className="uk-wrap">
            <div className="uk-section-head">
              <span className="uk-eyebrow">How it works</span>
              <h2 id="uk-how-title">
                From install to first customer file in minutes
              </h2>
              <p>
                Everything happens inside the Shopify admin. No developer, no
                Liquid.
              </p>
            </div>
            <ol className="uk-steps">
              {STEPS.map((st) => (
                <li className="uk-step" key={st.title}>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FEATURES */}
        <section
          className="uk-section"
          id="features"
          aria-labelledby="uk-features-title"
        >
          <div className="uk-wrap">
            <div className="uk-section-head">
              <span className="uk-eyebrow">Features</span>
              <h2 id="uk-features-title">
                A product page file upload that behaves like part of your store
              </h2>
              <p>Lightweight on the storefront, organized in the admin.</p>
            </div>
            <div className="uk-features">
              {FEATURES.map((f) => (
                <article className="uk-feature" key={f.title}>
                  <div className="uk-glyph" aria-hidden="true">
                    {f.icon}
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DASHBOARD SCREENS */}
        <section
          id="dashboard"
          className="uk-section uk-alt"
          aria-labelledby="uk-dash-title"
        >
          <div className="uk-wrap">
            <div className="uk-section-head">
              <span className="uk-eyebrow">Inside the app</span>
              <h2 id="uk-dash-title">One dashboard for every customer file</h2>
              <p>Screens from the live Shopify App Store listing.</p>
            </div>
            <div className="uk-screens">
              {visibleScreens.wide && (
                <figure className="wide">
                  <img
                    src="https://cdn.shopify.com/app-store/listing_images/514cec16a801ccab6935b02e32a91d27/desktop_screenshot/CJDl_M_JjpUDEAE=.png"
                    width="1600"
                    height="900"
                    loading="lazy"
                    alt="UploadKit dashboard in Shopify admin showing customer file submissions"
                    onError={() =>
                      setVisibleScreens((p) => ({ ...p, wide: false }))
                    }
                  />
                  <figcaption>
                    <b>Dashboard</b>
                    <span>View, download and manage submissions</span>
                  </figcaption>
                </figure>
              )}
              {visibleScreens.s1 && (
                <figure>
                  <img
                    src="https://cdn.shopify.com/app-store/listing_images/514cec16a801ccab6935b02e32a91d27/desktop_screenshot/CPydktDJjpUDEAE=.png"
                    width="1600"
                    height="900"
                    loading="lazy"
                    alt="UploadKit upload widget on a Shopify storefront product page"
                    onError={() =>
                      setVisibleScreens((p) => ({ ...p, s1: false }))
                    }
                  />
                  <figcaption>
                    <b>Storefront widget</b>
                    <span>What customers see</span>
                  </figcaption>
                </figure>
              )}
              {visibleScreens.s2 && (
                <figure>
                  <img
                    src="https://cdn.shopify.com/app-store/listing_images/514cec16a801ccab6935b02e32a91d27/desktop_screenshot/CMKhnNDJjpUDEAE=.png"
                    width="1600"
                    height="900"
                    loading="lazy"
                    alt="Creating an upload field in UploadKit with file type and size settings"
                    onError={() =>
                      setVisibleScreens((p) => ({ ...p, s2: false }))
                    }
                  />
                  <figcaption>
                    <b>Field builder</b>
                    <span>Types, limits, multiple files</span>
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>

        {/* CUSTOMER / MERCHANT */}
        <section className="uk-section" aria-labelledby="uk-split-title">
          <div className="uk-wrap">
            <div className="uk-section-head">
              <span className="uk-eyebrow">Two sides, one flow</span>
              <h2 id="uk-split-title">
                Simple for the customer. Organized for you.
              </h2>
            </div>
            <div className="uk-split">
              <div className="uk-col">
                <span className="uk-eyebrow">Customer</span>
                <h3>Upload in seconds, before checkout</h3>
                <ul className="uk-checklist">
                  <li>Drag and drop or browse from any device</li>
                  <li>Instant feedback on file type and size</li>
                  <li>Preview before adding to cart</li>
                  <li>One file or several, depending on the product</li>
                </ul>
              </div>
              <div className="uk-col brandy">
                <span className="uk-eyebrow">Merchant</span>
                <h3>Every file tied to its order</h3>
                <ul className="uk-checklist">
                  <li>Dashboard of submissions inside Shopify admin</li>
                  <li>Download, crop and rotate images</li>
                  <li>Mark orders completed as you fulfil</li>
                  <li>Export order details to CSV for production</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div
          className="uk-marquee"
          aria-label="Products merchants collect files for with UploadKit"
        >
          <div className="uk-marquee-track">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
              <span className="uk-tag" key={idx}>
                <em>{tag.lead}</em> {tag.text}
              </span>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <section className="uk-section" id="faq" aria-labelledby="uk-faq-title">
          <div className="uk-wrap">
            <div className="uk-section-head">
              <span className="uk-eyebrow">FAQ</span>
              <h2 id="uk-faq-title">Questions merchants ask</h2>
            </div>
            <div className="uk-faq">
              {FAQ_ITEMS.map((item, idx) => (
                <details key={idx} open={item.defaultOpen}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="uk-section" aria-labelledby="uk-cta-title">
          <div className="uk-wrap">
            <div className="uk-cta-band">
              <h2 id="uk-cta-title">
                Stop chasing files by email. Collect them at checkout.
              </h2>
              <p>
                Install UploadKit free, create your first upload field and start
                taking custom orders from your Shopify product pages today.
              </p>
              <div className="uk-btns">
                <a
                  className="uk-btn uk-btn-primary"
                  href="https://apps.shopify.com/upload-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Install free on Shopify
                </a>
                <button
                  className="uk-btn uk-btn-ghost"
                  type="button"
                  onClick={handleGoDemo}
                >
                  Back to UI preview
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
