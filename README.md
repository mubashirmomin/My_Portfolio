Mubashir Momin — Personal Portfolio

A minimalist, dark-themed developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion, featuring a continuous 120-frame scroll-scrubbed portrait background animation across the entire site.

Live Portfolio: mubashirmomin-portfolio.vercel.app

Features
Full-Page Scroll-Scrubbed Background: HTML5 <canvas> renderer (ScrollBackgroundCanvas) preloads 120 PNG frames and scrubs smoothly across total document scroll depth using requestAnimationFrame exponential damping, sub-frame alpha crossfade blending, HiDPI scaling, and prefers-reduced-motion support.
Frosted Dark UI & Readability: Translucent dark glass cards (backdrop-blur-md) and directional scrims keep typography, timelines, badges, and forms crisp over the moving background across desktop and mobile viewports.
Responsive Sticky Navigation: Active-section tracking via IntersectionObserver, smooth section scrolling, and an animated mobile drawer menu.
Technical Project Showcases: Cards for Customer Segmentation & Churn Prediction Dashboard, Animal Intrusion Detection System, and House Price Prediction Using Machine Learning, each paired with a custom inline SVG architecture schematic and repository link.
Education & Credentials: Vertical academic timeline alongside a certification card for Data Science for Engineers (NPTEL – IIT Madras).
Direct Contact & Resume:
Clickable and one-click copyable email (mubashirmomin202520@gmail.com).
View and download Resume PDF (/Mubashir_Momin_Resume.pdf) directly from the Hero, Contact section, and Footer.
Contact form wired to FormSubmit AJAX with validation, status feedback, and a mailto: fallback.
Tech Stack
Framework: React 18 + TypeScript
Build Tool: Vite 5
Styling: Tailwind CSS 3 (Space Grotesk, Inter, JetBrains Mono)
Animations: Framer Motion + custom HTML5 Canvas scroll engine
Icons: Lucide React
Project Structure
text
├── public/
│   ├── Animate_face_movement_75e1c3a0-ezgif-split/   # 120 PNG animation frames
│   └── Mubashir_Momin_Resume.pdf                     # Served resume PDF
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectIllustration.tsx
│   │   ├── Projects.tsx
│   │   ├── ScrollBackgroundCanvas.tsx
│   │   ├── SectionHeader.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts                              # Centralized portfolio data & links
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
└── tsconfig.json
Live Website

Visit the deployed portfolio on Vercel:

https://mubashirmomin-portfolio.vercel.app
Customization
Portfolio Content & Links: Edit src/data/portfolio.ts to update bio text, skills, projects, education, certifications, or social URLs.
Resume PDF: Replace public/Mubashir_Momin_Resume.pdf with an updated PDF of the same filename.
Contact Form Endpoint: By default, the contact form submits via FormSubmit (https://formsubmit.co/ajax/mubashirmomin202520@gmail.com). On the first live submission from a deployed domain, FormSubmit sends a one-time activation email to confirm ownership. To use a custom endpoint (such as Formspree), set VITE_CONTACT_ENDPOINT in your .env file:
env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
Contact
Email: mubashirmomin202520@gmail.com
GitHub: github.com/mubashirmomin
LinkedIn: linkedin.com/in/mubashir-momin-1a9894395
