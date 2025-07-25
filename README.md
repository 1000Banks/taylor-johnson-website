# Taylor & Johnson - Professional Home Services

A modern, responsive website for a professional home services company built with React, TypeScript, and Tailwind CSS.

## 🏠 About

Taylor & Johnson is a comprehensive home services platform offering professional maintenance, repair, and renovation services. From plumbing and electrical work to general repairs and painting, we provide reliable solutions for homeowners and businesses.

## ✨ Features

- **Modern Design**: Clean, professional interface with responsive layout
- **Service Showcase**: Interactive marquee displaying all available services  
- **Contact Forms**: Integrated contact form with service selection and validation
- **Multiple Pages**: Home, Services, About, and 404 pages
- **Mobile Optimized**: Fully responsive design for all devices
- **Smooth Navigation**: React Router with smooth scrolling to sections
- **Toast Notifications**: User feedback for form submissions
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🛠 Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite with SWC for fast compilation  
- **Styling**: Tailwind CSS v3 with custom design system
- **UI Components**: shadcn/ui (Radix UI based)
- **Routing**: React Router DOM v6
- **Form Handling**: React Hook Form with validation
- **State Management**: React Query (configured)
- **Icons**: Lucide React
- **Development**: ESLint, TypeScript strict mode

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Taylor_and_Johnson_Project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Available Scripts

- `npm run dev` - Start development server on port 8080
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Header.tsx      # Navigation component
│   ├── Footer.tsx      # Footer component
│   ├── HeroSection.tsx # Landing page hero
│   ├── ServicesSection.tsx # Services marquee
│   ├── WhyChooseUs.tsx # Value propositions
│   ├── BottomSection.tsx # Statistics section
│   ├── TestimonialsSection.tsx # Customer reviews
│   ├── ContactForm.tsx # Contact form
│   └── ScrollToHash.tsx # Smooth scrolling utility
├── layouts/            # Layout components
│   └── MainLayout.tsx  # Main app layout
├── pages/              # Page components
│   ├── Index.tsx       # Home page
│   ├── Services.tsx    # Services detail page
│   ├── About.tsx       # About page
│   └── NotFound.tsx    # 404 page
├── lib/                # Utility functions
│   └── utils.ts        # Class name utilities
└── App.tsx             # Main app component
```

## 🎨 Design System

### Colors
- **Primary Green**: `hsl(142 76% 36%)` - Main brand color
- **Orange Accent**: `hsl(14 90% 65%)` - CTA buttons and highlights  
- **Dark Blue**: `hsl(230 35% 25%)` - Section backgrounds
- **Light Gray**: `hsl(210 20% 98%)` - Background sections

### Custom Features
- **Marquee Animation**: Auto-scrolling services display with pause on hover
- **Smooth Scrolling**: Hash-based navigation to page sections
- **Responsive Grid**: Mobile-first responsive layouts
- **Interactive Elements**: Hover effects and transitions throughout

## 📧 Contact Information

- **Phone**: 1-800-HOME-FIX
- **Email**: info@taylorandjohnson.com
- **Hours**: Mon-Sat 8AM-8PM | Emergency 24/7

## 🔧 Services Offered

- HVAC Services
- General Repairs  
- Plumbing Services
- Electrical Work
- Property Inspections
- Painting & Renovation

## 📄 License

Copyright © 2024 Taylor & Johnson. All rights reserved.

## 🤝 Contributing

This is a proprietary project for Taylor & Johnson. For any inquiries or support, please contact the development team.

---

Built with ❤️ by Taylor & Johnson Development Team