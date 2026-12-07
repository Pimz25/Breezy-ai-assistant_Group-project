# Breezy – AI-Assisted Air Quality Health Advisor

Breezy is an AI-assisted web platform that translates real-time air pollution data into **clear health insights and personalized safety recommendations**.

The system integrates environmental monitoring APIs, machine-readable pollutant data, and a conversational AI assistant to help users understand the health impact of air pollution and take preventive actions.

The project aims to bridge the gap between **complex environmental data and practical health decision-making**, especially for users living in highly polluted urban environments.

The application demonstrates how **data-driven systems and AI interfaces can support public health awareness and environmental decision support**.

---

# Key Features

### Real-Time Air Quality Monitoring

Displays live Air Quality Index (AQI) and pollutant concentrations including:

- PM2.5
- PM10
- NO₂
- SO₂
- O₃
- CO

Data is retrieved through the **OpenWeather Air Pollution API** and presented through an accessible dashboard.

### AI-Powered Health Assistant

An integrated conversational AI assistant helps users interpret air quality metrics and understand their health implications.

The assistant can:

- Explain AQI levels and pollutant effects
- Provide health advice based on pollution levels
- Recommend protective actions for sensitive groups

### Personalized Health Recommendations

Users receive tailored safety guidance depending on AQI levels and health sensitivity profiles such as:

- children
- elderly
- individuals with respiratory conditions

### Air Quality Forecasting

Short-term AQI predictions (24–48 hours) help users plan outdoor activities and minimize pollution exposure.

### Interactive Environmental Education

Additional modules promote environmental awareness through:

- eco-friendly daily tips
- air pollution educational insights
- environmental initiatives

### User Accounts & Personalization

Registered users can:

- save preferences
- configure air quality alerts
- customize health advisory settings

---

# System Overview

Breezy follows a **modular full-stack architecture** designed for scalability and rapid deployment.

### Frontend

Next.js (React) with Tailwind CSS and shadcn/ui components provides an accessible and responsive interface for both desktop and mobile devices.

### Backend & APIs

The backend integrates multiple external services:

- **OpenWeather API** – real-time AQI and pollutant data
- **Gemini API** – conversational AI assistant
- **Firebase** – authentication and database services

### Cloud Deployment

The platform is deployed on **Vercel**, supporting seamless CI/CD workflows and fast global delivery.

---

# Technology Stack

### Framework

Next.js 14 (App Router)

### Frontend

React
Tailwind CSS
shadcn/ui

### Backend & APIs

Node.js
REST APIs

### AI Integration

Gemini API

### Authentication & Database

Firebase Authentication
Firestore Database

### Deployment

Vercel

---

# My Contributions

My role focused on **full-stack development, database, and authentication**.

### Frontend Development

Designed and implemented a part of application interface using React and Next.js.
Built responsive, quiz (mini game) components, popup notifications, user account interface.

### User Account Authentication

Design _account security cycle_ for users by combination of **NextAuth.js**, **uuid**, **bcryptjs** and **Firebase**.

### Backend & Database Design

Connected frontend components with backend APIs for:

- Alert notifications system
- Log in/out logic
- Quiz (mini game) gameplay

Designed the **Firestore database schema** for user accounts, preferences, quiz contents, and alert configuration.

### Testing & Optimization

Conducted usability testing and bug identification.
Improved performance and reliability by resolving runtime issues and optimizing API calls.

### Agile Development

Participated in sprint planning and retrospectives to refine backlog tasks and ensure sprint deliverables were completed.

---

# Getting Started

### Prerequisites

Node.js 18 or later
npm or yarn

---

### Installation

Clone the repository

```
git clone https://github.com/Pimz25/Breezy-ai-assistant_Group-project.git
mv Breezy-ai-assistant_Group-project breezy && cd breezy
```

Install dependencies

```
npm install
```

Create an environment file

```
.env.local
```

Add required environment variables.

---

### Required Environment Variables

```
OPENWEATHER_API_KEY=
GEMINI_API_KEY=

AUTH_SECRET=
AUTH_URL=http://localhost:3000

# OAuth sign-in (optional; only needed for Google / GitHub login)
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

---

### Run the Development Server

```
npm run dev
```

Open:

```
http://localhost:3000
```

---

# Deployment (Vercel)

1. Push the repository to GitHub, then on [vercel.com](https://vercel.com) choose **Add New → Project** and import it. The framework preset is detected as **Next.js**; keep the default build command (`next build`) and output settings.
2. In **Settings → Environment Variables**, add every variable from the list above, except `AUTH_URL` (Vercel detects the deployment URL automatically).
   - Generate `AUTH_SECRET` with `npx auth secret` or `openssl rand -base64 32`.
3. Deploy.
4. If you use Google or GitHub sign-in, add the production callback URLs to the OAuth apps:
   - `https://<your-domain>/api/auth/callback/google`
   - `https://<your-domain>/api/auth/callback/github`
5. In the Firebase console, make sure Firestore is enabled and its security rules allow the app to read and write the `users` collection.


---

# Acknowledgement of AI Assistance

The deployment stage of this project was completed with the help of Claude Code, an AI coding assistant developed by Anthropic. Its involvement stopped at deployment. The application itself, including its design and every feature described above, was built by our team during the course.

Several problems stood between the existing code and a working deployment on Vercel, and Claude Code was responsible for finding and fixing them. The npm lockfile no longer matched `package.json`, so a clean install failed. More seriously, Google and GitHub sign-in sent a request to `http://localhost:3000`, which would have broken as soon as the site went live. It also noticed that the authentication middleware loaded Firestore and bcryptjs inside the Edge Runtime, where neither belongs; the fix was to split the authentication configuration so that only Edge-compatible code reaches the middleware. The list of environment variables and the Vercel instructions in this README are its work as well.

Once these changes were in place, it checked that the production build succeeded and that the main pages and authentication endpoints responded correctly on a local server. I asked for all of this to be done on a separate branch. That way I could go through each modification myself before merging it into the main codebase.
