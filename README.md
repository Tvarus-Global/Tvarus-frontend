# TVARUS Global - Next.js Medical Tourism Platform

TVARUS Global is a modern, premium web application built with Next.js 16 to facilitate medical tourism in India. It connects patients with top-tier hospitals, expert doctors, treatment packages, visa assistance, and travel support.

---

## 🚀 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [HeroUI (formerly NextUI)](https://heroui.com/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) (replaces React Context)
- **Data Fetching:** [TanStack React Query v5](https://tanstack.com/query/latest)
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 🛠️ Getting Started

### 1. Clone & Install Dependencies
First, install the package dependencies:
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and customize the variables:
```bash
cp .env.example .env.local
```

### 3. Run the Development Server
Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production
To build the application for production:
```bash
npm run build
```

---

## 📂 Project Architecture

```
tvarus/
├── src/
│   ├── app/            # App Router pages and layouts
│   ├── components/     # UI, layout, and shared React components
│   ├── config/         # Site and navigation configurations
│   ├── constants/      # App-wide constants
│   ├── data/           # Static or mock data files
│   ├── features/       # Feature-based modular logic (admin, auth, hospitals, etc.)
│   ├── hooks/          # Custom utility React hooks
│   ├── lib/            # Third-party client setups (Axios, etc.)
│   ├── providers/      # Global React providers (QueryClient, HeroUI)
│   ├── services/       # Global service layer/API modules
│   ├── stores/         # Zustand global stores (Auth, Currency)
│   ├── types/          # Global TypeScript interfaces
│   └── utils/          # Helper and utility functions
├── public/             # Static assets (images, icons, robots.txt)
└── next.config.ts      # Next.js configurations
```
