# Indian Election Assistant 🇮🇳

A modern, highly interactive web application designed to guide Indian citizens through the democratic electoral process. The **Election Assistant** provides a comprehensive set of tools, local authentication, and an integrated offline chatbot to make voting information accessible, secure, and easy to understand.

## ✨ Key Features

- **Offline-First Smart Assistant:** A fully self-contained chat interface powered by a custom keyword-matching algorithm. It accurately answers queries about the Election Commission of India (ECI), Electronic Voting Machines (EVMs), EPIC cards, and more without needing external API keys.
- **Voter Process Wizard:** An interactive, step-by-step guide helping users verify their registration, explore voting options (In-Person, Postal Ballot, Home Voting), and understand ID requirements.
- **Polling Booth Locator:** Detailed instructions on how to find polling booths using the official NVSP portal, Voter Helpline App, and SMS services.
- **Registration Status Dashboard:** A personalized dashboard mocking the electoral roll status, assigning EPIC numbers, and displaying assembly constituency details.
- **Premium Glassmorphism UI:** Built with custom CSS, offering a stunning dark-themed aesthetic with modern hover effects, deep contrasts, and micro-animations.
- **Local Authentication:** Uses `better-sqlite3` to provide a robust local authentication system (Registration and Login workflows).

---

## 🏗️ Architecture

The application is built entirely on the Next.js framework, utilizing React Server Components and local backend routes for SQLite data management.

```mermaid
graph TD
    User([Voter / User]) -->|Interacts| UI[Next.js Frontend UI]
    
    subgraph Frontend [Client-Side Application]
        UI --> Wizard[Process Wizard]
        UI --> Status[Registration Status Page]
        UI --> ChatWidget[Election Assistant Chat]
        UI --> Options[Voting Options & Booth Locator]
    end

    subgraph Logic [Client-Side Logic]
        ChatWidget --> QAEngine[Keyword Matching Engine\nelectionQA.js]
        QAEngine -->|Returns| LocalDB[(Local Knowledge Base\n30+ ECI Topics)]
    end

    subgraph Backend [Next.js API Routes]
        UI -->|Fetch / POST| AuthAPI[Auth Endpoints]
        AuthAPI --> Register[api/auth/register]
        AuthAPI --> Login[api/auth/login]
    end

    subgraph Database [Local Storage]
        Register --> SQLite[(election.db\nbetter-sqlite3)]
        Login --> SQLite
    end
```

---

## 🗺️ User Flow

Below is the standard journey for a user navigating the application.

```mermaid
sequenceDiagram
    actor User
    participant App as Frontend (Next.js)
    participant DB as SQLite DB
    participant Bot as Offline Assistant

    User->>App: Visits Homepage
    App->>User: Displays 3D Spline animation & Options
    
    User->>App: Clicks "Create Account"
    App->>DB: Stores User Credentials
    DB-->>App: Returns Success
    App-->>User: Redirects to Login / Dashboard
    
    User->>App: Interacts with Process Wizard
    App-->>User: Guides through Registration, Options, ID, Booth
    
    User->>App: Opens Floating Chatbot
    User->>Bot: Asks "What is an EVM?"
    Bot-->>User: Instantly replies with local EVM details
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SiddBali/Election-Assistant.git
   cd Election-Assistant
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deployment

This project is optimized for deployment on Google Cloud Run using Google Cloud Buildpacks, which automatically containerize the Next.js application along with the SQLite database.

```bash
# Authenticate with Google Cloud
gcloud auth login
gcloud config set project <your-project-id>

# Deploy directly from source
gcloud run deploy election-app --source . --region us-central1 --allow-unauthenticated
```
