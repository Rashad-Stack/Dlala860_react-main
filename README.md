# Study Hall - Interactive Learning Platform

A modern, feature-rich study platform built with React, TypeScript, and Vite. Study Hall provides an interactive environment for students to collaborate, track progress, and enhance their learning experience through virtual study rooms and gamification.

## 🚀 Demo

*Live demo coming soon...*

## 🛠️ Tech Stack

- **Frontend Framework:** React 19.1.0
- **Build Tool:** Vite 7.0.4
- **Language:** TypeScript 5.8.3
- **Styling:** Tailwind CSS 4.1.11
- **UI Components:** Radix UI + shadcn/ui
- **State Management:** Redux Toolkit + Redux Persist
- **Routing:** React Router 7.6.3
- **Forms:** React Hook Form + Zod validation
- **Charts:** ApexCharts + React ApexCharts
- **Icons:** Lucide React + React Icons
- **Animations:** Motion (Framer Motion)
- **Theme:** next-themes (Dark/Light mode)
- **Notifications:** Sonner
- **Date Handling:** date-fns
- **Carousel:** Embla Carousel
- **Development:** ESLint, Prettier, TypeScript ESLint

## ✨ Features

- 🏠 **Landing Page** - Modern hero section with pricing and how-it-works
- 🎯 **Dashboard** - Personalized study hub with progress tracking
- 🏫 **Study Rooms** - Virtual collaborative study spaces
- 📊 **Progress Tracking** - Visual progress monitoring and analytics
- 🏆 **Leaderboard** - Gamified learning with competitive elements
- 👥 **Social Features** - Online friends and study groups
- 📈 **Analytics Charts** - Real-time data visualization
- 🔐 **Authentication** - Secure login/signup system
- 🌙 **Dark/Light Mode** - Theme switching capability
- 📱 **Responsive Design** - Mobile-first approach
- 🎨 **Modern UI** - Clean, accessible interface with shadcn/ui
- 🔔 **Notifications** - Toast notifications for user feedback
- 📅 **Date Picker** - Advanced date/time selection
- 🎛️ **Data Tables** - Sortable, filterable data presentation
- 🎨 **Charts & Graphs** - Interactive data visualization

## 📂 Project Structure

```
src/
├── assets/           # Static assets (images, icons, SVGs)
│   ├── icons/        # PNG icons
│   ├── images/       # Images and graphics
│   └── svgs/         # SVG icons and illustrations
├── components/       # Reusable UI components
│   ├── Auth/         # Authentication components
│   ├── Charts/       # Chart components (ApexCharts)
│   ├── Dashboard/    # Dashboard-specific components
│   ├── DataTable/    # Data table components
│   ├── Home/         # Landing page components
│   ├── Modal/        # Modal components
│   ├── Messages/     # Message components
│   └── ui/           # shadcn/ui components
├── hooks/            # Custom React hooks
│   ├── use-mobile.ts
│   ├── useFullscreen.ts
│   └── useCurrentUser.ts
├── layouts/          # Page layouts
│   ├── HomeLayout.tsx
│   └── DashboardLayout.tsx
├── lib/              # Utility functions
│   └── utils.ts      # Common utilities
├── pages/            # Page components
│   ├── Auth/         # Authentication pages
│   ├── Dashboard/    # Dashboard pages
│   ├── Home/         # Landing page
│   ├── Room/         # Individual study room
│   ├── Rooms/        # Study rooms listing
│   ├── Progress/     # Progress tracking
│   ├── Leaderboard/  # Leaderboard page
│   └── NotFoundPage/ # 404 page
├── providers/        # React context providers
├── redux/            # Redux store and slices
│   ├── api/          # API configuration
│   ├── endpoints/    # API endpoints
│   ├── slices/       # Redux slices
│   ├── hooks.ts      # Redux hooks
│   └── store.ts      # Store configuration
├── routes/           # Application routing
│   └── index.tsx     # Route definitions
├── theme/            # Theme configuration
├── types/            # TypeScript type definitions
│   ├── bookings.ts
│   ├── user.type.ts
│   └── index.ts
├── utils/            # Helper functions
│   ├── convertToFormData.ts
│   ├── dateFormate.ts
│   ├── fileUtils.ts
│   └── timeConverter.ts
├── App.tsx           # Main App component
├── main.tsx          # Application entry point
└── index.css         # Global styles
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (version 16 or higher)
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Dlala860_react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

### Development

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm run dev
# or
bun run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create a production build:

```bash
npm run build
# or
yarn build
# or
pnpm run build
# or
bun run build
```

Preview the production build:

```bash
npm run preview
# or
yarn preview
# or
pnpm run preview
# or
bun run preview
```

## 📜 Available Scripts

- `npm run dev` – Start development server with hot reload
- `npm run build` – Build the project for production
- `npm run preview` – Preview the production build locally
- `npm run lint` – Run ESLint to check code quality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgements

- **React** - A JavaScript library for building user interfaces
- **Vite** - Next generation frontend tooling
- **Tailwind CSS** - A utility-first CSS framework
- **shadcn/ui** - Beautifully designed components
- **Radix UI** - Low-level UI primitives
- **Redux Toolkit** - The official, opinionated, batteries-included toolset for Redux
- **React Router** - Declarative routing for React
- **ApexCharts** - Modern charting library
- **Lucide** - Beautiful & consistent icon toolkit
- **Motion** - A production-ready motion library for React

---

Built with ❤️ using React, TypeScript, and Vite
