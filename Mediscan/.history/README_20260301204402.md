# mediScan - Personal Healthcare Assistant

A comprehensive healthcare platform that connects patients with doctors, provides AI-powered health scanning, and offers personalized healthcare management.

## Features

- **AI-Powered Health Scan** - Intelligent symptom analysis with actionable health insights
- **Doctor Directory** - Browse and connect with certified healthcare professionals
- **Telemedicine** - Video consultations and real-time chat with doctors
- **Health Dashboard** - Monitor vital signs, medications, and health trends
- **Appointment Management** - Schedule, reschedule, and manage healthcare appointments
- **Medical Records** - Secure digital storage for all health documents
- **24/7 AI Assistant** - Round-the-clock healthcare support and guidance

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Linting:** ESLint

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, and call-to-action |
| `/health-scan` | AI-powered symptom analysis tool |
| `/doctors` | Doctor directory with search and filtering |
| `/dashboard` | Personal health monitoring dashboard |
| `/appointments` | Appointment management system |
| `/login` | User authentication - sign in |
| `/signup` | User registration - create account |

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── appointments/    # Appointment management page
│   ├── dashboard/       # Health monitoring dashboard
│   ├── doctors/         # Doctor directory and search
│   ├── health-scan/     # AI symptom analysis
│   ├── login/           # Authentication - sign in
│   ├── signup/          # Authentication - registration
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Landing page hero section
│   ├── Features.tsx     # Features showcase
│   └── Footer.tsx       # Site footer
```

## Notes

- Doctor profile images are placeholders and should be replaced with actual assets.
- The AI health scan currently uses simulated responses. Integration with a real AI service is recommended for production.
- Authentication is frontend-only. A backend authentication system should be implemented for production use.
