# Clement & Co. — Watch Brand Website

A full-stack ecommerce website project for Clement & Co., built with Next.js, Firebase, and TypeScript.

**Project Type:** Student Project (3rd Year BTech CSE)  
**Developer:** Single Developer  
**Purpose:** Learning project / Portfolio showcase

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

- `/src/app` - Next.js App Router pages and layouts
- `/src/components` - Reusable UI components
  - `/ui` - Generic components (Button, SectionHeader, etc.)
  - `/layout` - Global layout components (Header, Footer)
  - `/product` - Product-specific components (Cards, Gallery, Specs)
- `/src/lib` - Utility functions and Firebase configuration
- `/functions` - Firebase Cloud Functions
- `/public` - Static assets
- `/docs` - Project documentation

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Backend:** Firebase (Firestore, Cloud Functions, Hosting)
- **3D Graphics:** Three.js with React Three Fiber

## Project Status

**Current Status:** 🟢 Functional (Backend Complete, Frontend Complete, Ready for Deployment)

- ✅ **Frontend:** Complete with all pages and components
- ✅ **Backend:** Firebase infrastructure with security and validation
- ✅ **Integration:** Full data integration between frontend and Firestore
- ✅ **Advanced Features:** 3D viewer and performance optimizations implemented
- ⚠️ **Content:** Sample data present, final content can be added later
- ⚠️ **Deployment:** Ready for deployment to Firebase Hosting

See [Project Status](/docs/PROJECT_STATUS.md) for detailed status and milestone tracking.

## Documentation

Comprehensive documentation is available in the `/docs` directory:

- [Project Information](/docs/PROJECT_INFO.md) - About this student project
- [Project Status](/docs/PROJECT_STATUS.md) - Current implementation status and milestones
- [Architecture](/docs/architecture/architecture.md) - System architecture and design decisions
- [Brand Guidelines](/docs/brand/BRAND_SYSTEM.md) - Design tokens and brand standards
- [Deployment Guide](/docs/architecture/deployment.md) - Deployment procedures
- [Backend Refinement Summary](/docs/backend-refinement-summary.md) - Recent backend improvements
- [Planning Documents](/docs/planning/) - Roadmap, milestones, and risk register

## Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Copy `.env.example` to `.env.local` and fill in your Firebase configuration
3. Deploy Firestore indexes: `firebase deploy --only firestore:indexes`
4. Deploy security rules: `firebase deploy --only firestore:rules`

## Development

### Environment Variables

Required environment variables (see `docs/templates/sample_env.example`):

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## About This Project

This is a **student project** developed as part of 3rd Year BTech Computer Science Engineering coursework. The project demonstrates:

- Full-stack web development with Next.js and Firebase
- Modern React patterns and TypeScript
- Backend architecture with Cloud Functions
- 3D graphics integration with Three.js
- Responsive design and UI/UX principles

**Note:** This is a learning project and portfolio showcase. The brand "Clement & Co." is fictional and used for educational purposes.

## License

Educational / Portfolio Project
