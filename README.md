# Javier Martínez Abril — Developer Portfolio

A personal portfolio showcasing my professional experience, technical skills, projects, and approach to software engineering.

**Live website:** [cv.javiermartinez.workers.dev](https://cv.javiermartinez.workers.dev)

**GitHub repository:** [cv_web](https://github.com/xavi14martinez/cv_web)

---

## Overview

This project is more than a traditional online CV. It is a multilingual portfolio featuring an AI-powered assistant that allows visitors to explore my professional background, experience, technical expertise, and projects through natural language conversations.

The application combines a modern React frontend with a serverless backend running on Cloudflare Workers, integrating the Groq API to provide AI-powered responses based on a curated knowledge base about my professional profile.

## Features

- **Multilingual interface:** Available in Spanish, Catalan, and English.
- **Professional profile:** Education, work experience, technical skills, and professional achievements.
- **Project showcase:** An overview of selected professional, personal, and academic projects.
- **Technical leadership:** Information about my experience coordinating development teams, mentoring developers, reviewing code, and contributing to technical decisions.
- **AI-powered assistant:** A conversational assistant that answers questions about my experience, skills, projects, and professional background.
- **Responsive design:** Adapted to desktop and mobile devices.
- **Serverless backend:** AI requests are processed through a Cloudflare Worker, keeping API credentials out of the frontend.

## Technology Stack

| Area              | Technologies                |
| ----------------- | --------------------------- |
| Frontend          | React, TypeScript           |
| Build tool        | Vite                        |
| Styling           | CSS Modules, CSS            |
| Backend           | Cloudflare Workers          |
| AI integration    | Groq API                    |
| AI model          | `openai/gpt-oss-20b`        |
| Deployment        | Cloudflare Workers & Assets |
| Development tools | Git, GitHub, npm            |

## Architecture

The application follows a frontend/backend separation, with the AI integration handled by a dedicated serverless backend.

```text
                    Visitor
                       |
                       v
              React + TypeScript
                  (Vite SPA)
                       |
             +---------+---------+
             |                   |
             v                   v
       Portfolio UI        AI Assistant UI
                                 |
                                 v
                       aiAssistant.service.ts
                                 |
                                 v
                       Cloudflare Worker
                          /api/chat
                                 |
                    +------------+------------+
                    |                         |
                    v                         v
              AI Knowledge Base          Groq API
              ai-knowledge.ts          GPT-OSS-20B
                    |                         |
                    +------------+------------+
                                 |
                                 v
                         Assistant Response
```

### Frontend

The frontend is built with React and TypeScript, using Vite as the development server and build tool.

The codebase separates the main application, reusable components, profile data, services, and internationalization resources.

The professional information is maintained independently for each supported language, making it easier to update and maintain the portfolio.

### AI Backend

The AI assistant communicates with a Cloudflare Worker through the `/api/chat` endpoint.

The Worker:

- Validates incoming requests and message content.
- Applies request size and message length limits.
- Enforces rate limiting.
- Maintains a controlled conversation history.
- Sends requests to the Groq API.
- Returns the assistant's response to the frontend.

The Groq API key is stored as a server-side environment secret and is never exposed in the client application.

### AI Knowledge Base

The assistant uses a curated knowledge base containing information about my professional profile.

This approach helps keep responses focused on documented information about my experience, responsibilities, technologies, education, and projects, rather than relying on generic AI-generated assumptions.

The knowledge base is generated according to the language selected by the visitor.

## AI Assistant

One of the main features of this portfolio is its conversational AI assistant.

Instead of navigating through different sections of a traditional CV, visitors can ask questions such as:

- What is Javier's professional experience?
- Which technologies does he work with?
- What responsibilities did he have as a Tech Lead?
- What projects has he developed?
- What is his experience with Node.js and TypeScript?
- What kind of position is he currently looking for?

The assistant uses the portfolio's knowledge base to provide contextual answers and make professional information easier to explore.

The system prompt also includes rules designed to prevent the assistant from inventing professional experience, technical responsibilities, or achievements that are not documented in the portfolio.

## Project Structure

```text
.
├── public/
│   └── documents/             # Public documents and resources
├── src/
│   ├── components/            # Reusable UI components
│   │   └── AIAssistant/       # AI assistant interface
│   ├── data/                  # Profile data and AI knowledge base
│   │   ├── ai-knowledge.ts
│   │   ├── profile.ts
│   │   ├── profile.ca.ts
│   │   └── profile.en.ts
│   ├── services/              # Frontend service integrations
│   │   └── aiAssistant.service.ts
│   ├── i18n/                  # Internationalization resources
│   ├── styles/                # Global styles
│   ├── App.tsx                # Main application
│   └── main.tsx               # Application entry point
├── worker/
│   └── index.ts               # Cloudflare Worker and AI endpoint
├── index.html
├── package.json
├── wrangler.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A Groq API key (required for the AI assistant)

### Installation

Clone the repository:

```bash
git clone https://github.com/xavi14martinez/cv_web.git
cd cv_web
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

For local Worker development, create a `.dev.vars` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

This file contains sensitive credentials and must never be committed to the repository.

### Run Locally

Start the frontend development server:

```bash
npm run dev
```

This starts the Vite development server and runs the frontend application.

To test the application together with its Cloudflare Worker backend, first build the frontend assets:

```bash
npm run build
```

Then start the local Cloudflare development environment:

```bash
npx wrangler dev
```

The Worker serves the built frontend assets and handles requests to the `/api/chat` endpoint.

## Build and Quality Checks

Build the production application:

```bash
npm run build
```

Run the linter:

```bash
npm run lint
```

## Deployment

The application is deployed using Cloudflare Workers and Cloudflare Assets.

The production deployment is connected to the GitHub repository. Changes merged into the `main` branch trigger the configured production deployment process.

The Groq API key is configured as a Cloudflare Worker secret and is not stored in the repository.

To configure or update the secret manually:

```bash
npx wrangler secret put GROQ_API_KEY
```

To deploy manually from a local environment:

```bash
npm run build
npx wrangler deploy
```

## Security Considerations

Security is an important part of the application, particularly because it integrates an external AI service.

The backend implements several safeguards:

- API credentials are stored as server-side secrets.
- Incoming request content is validated.
- Request body size is restricted.
- Message length is limited.
- Conversation history is bounded.
- Rate limiting is applied to the chat endpoint.

These measures help reduce misuse, limit unnecessary API consumption, and prevent sensitive credentials from being exposed in the browser.

## Future Improvements

Potential improvements include:

- Automated tests for the frontend and Worker API.
- Expanded accessibility and keyboard navigation.
- Enhanced monitoring and error handling.
- Additional AI assistant capabilities.
- More detailed technical case studies for selected projects.

## About Me

I am a Computer Engineer and Full Stack Developer with six years of experience building web applications, primarily using **Node.js, TypeScript, and Angular**.

My professional experience also includes backend development, API design, database integration, software architecture, code reviews, mentoring, and technical team coordination.

I have worked as a Senior Full Stack Developer and Tech Lead, combining hands-on development with technical decision-making and collaboration across development teams.

I am particularly interested in building maintainable software, improving development workflows, and exploring how AI can enhance software products and developer experiences.

## Contact

- **Portfolio:** [cv.javiermartinez.workers.dev](https://cv.javiermartinez.workers.dev)
- **LinkedIn:** [linkedin.com/in/javiermartinezabril14](https://www.linkedin.com/in/javiermartinezabril14/)
- **GitHub:** [github.com/xavi14martinez](https://github.com/xavi14martinez)

---

_Built with React, TypeScript, Cloudflare Workers, and AI integration._
