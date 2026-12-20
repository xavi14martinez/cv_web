# Javier Martínez Abril — Full Stack Developer Portfolio

A professional portfolio showcasing my experience, technical skills, selected projects, and approach to software engineering.

**Live website:** [cv.javiermartinez.workers.dev](https://cv.javiermartinez.workers.dev)

**GitHub repository:** [cv_web](https://github.com/xavi14martinez/cv_web)

---

## Overview

This project is more than a traditional online CV. It is a multilingual portfolio with an AI-powered conversational assistant that allows visitors to explore my professional background, experience, technical expertise, and projects through natural language.

The application combines a React and TypeScript frontend with a serverless backend running on Cloudflare Workers. The assistant uses the Groq API and a curated knowledge base to provide contextual answers about my professional profile.

The project also emphasizes maintainability, accessibility, automated testing, security, and continuous quality checks.

## Features

- **Multilingual experience:** Complete interface and professional content in Spanish, Catalan, and English.
- **Professional profile:** Work experience, education, technical skills, achievements, and technical leadership.
- **Project showcase:** Selected professional, personal, and academic projects.
- **AI-powered assistant:** Conversational interface for exploring my experience, skills, projects, and professional background.
- **Contextual AI responses:** A curated knowledge base and system instructions designed to keep responses grounded in documented information.
- **Responsive interface:** Layouts adapted to desktop and mobile devices.
- **Accessible interactions:** Keyboard navigation, visible interaction states, and reduced-motion considerations.
- **Serverless backend:** AI requests are processed by a Cloudflare Worker, keeping API credentials out of the frontend.
- **Request protection:** Input validation, request size limits, bounded conversation history, and rate limiting.
- **Automated quality checks:** Formatting, linting, tests, production builds, static analysis, and dependency security analysis.

## Technology Stack

| Area                | Technologies                 |
| ------------------- | ---------------------------- |
| Frontend            | React, TypeScript            |
| Build tool          | Vite                         |
| Styling             | CSS Modules, CSS             |
| UI components       | Lucide React, React Markdown |
| Backend             | Cloudflare Workers           |
| AI integration      | Groq API                     |
| AI model            | `openai/gpt-oss-20b`         |
| Testing             | Vitest                       |
| Code quality        | ESLint, Prettier, SonarQube  |
| Dependency security | Snyk                         |
| Deployment          | Cloudflare Workers & Assets  |
| Development tools   | Node.js, npm, Git, GitHub    |

## Architecture

The application separates the portfolio interface from the AI backend. The frontend is responsible for presentation and user interaction, while the Worker handles API requests and communication with the external AI provider.

```text
                         Visitor
                            |
                            v
                   React + TypeScript
                       (Vite SPA)
                            |
                +-----------+-----------+
                |                       |
                v                       v
          Portfolio UI           AI Assistant UI
                                        |
                                        v
                             aiAssistant.service.ts
                                        |
                                        v
                                Cloudflare Worker
                                   /api/chat
                                        |
                              chat.handler.ts
                                        |
                       +----------------+----------------+
                       |                                 |
                       v                                 v
                AI Knowledge Base                    Groq API
                ai-knowledge.ts                 GPT-OSS-20B
                       |                                 |
                       +----------------+----------------+
                                        |
                                        v
                               Assistant Response
```

### Frontend

The frontend is built with React and TypeScript, using Vite as the development and build tool.

The codebase separates UI components, professional profile data, services, internationalization resources, and shared utilities.

Professional information is maintained independently from presentation components. This makes the content easier to maintain and allows the application to provide localized experiences in Spanish, Catalan, and English.

The project carousel presents selected projects with their descriptions, technology stacks, source repositories, and live demonstrations where available.

### AI Backend

The AI assistant communicates with a Cloudflare Worker through the `/api/chat` endpoint.

The Worker is responsible for:

- Validating incoming requests and message content.
- Enforcing request body and message length limits.
- Applying rate limiting.
- Validating and normalizing conversation history.
- Preventing client-supplied assistant messages from being trusted as conversation history.
- Handling communication with the Groq API.
- Applying a request timeout.
- Returning structured responses and errors.
- Applying security headers to API responses.

The Groq API key is stored as a server-side environment secret and is never exposed in the client application.

### AI Knowledge Base

The assistant uses a curated knowledge base containing information about my professional profile, experience, responsibilities, technologies, education, and projects.

The knowledge base is generated from structured profile data and includes contextual instructions designed to:

- Keep answers grounded in documented information.
- Avoid inventing professional experience or technical responsibilities.
- Distinguish professional, personal, and academic projects.
- Preserve the language selected by the visitor.
- Treat visitor messages as untrusted input.

This approach makes the assistant a more reliable way to explore the portfolio than a generic AI chatbot.

## AI Assistant

The conversational assistant is one of the main features of the portfolio.

Visitors can ask questions such as:

- What is Javier's professional experience?
- Which technologies does he work with?
- What responsibilities has he had as a Tech Lead?
- What projects has he developed?
- What is his experience with Node.js and TypeScript?
- What kind of position is he interested in?

The assistant uses the portfolio knowledge base to provide contextual answers and make professional information easier to explore.

The frontend also handles service errors and displays localized feedback for situations such as rate limiting, service unavailability, and exhausted API quotas.

## Project Structure

```text
.
├── public/
│   └── documents/             # Public documents and resources
├── src/
│   ├── components/             # UI components
│   │   ├── AIAssistant/        # Conversational AI interface
│   │   ├── Projects/           # Project carousel
│   │   └── ...                 # Portfolio sections
│   ├── data/                   # Profile data and AI knowledge base
│   ├── i18n/                   # Internationalization resources
│   ├── services/               # Frontend service integrations
│   ├── styles/                 # Global styles
│   ├── utils/                  # Shared utilities
│   ├── App.tsx                 # Main application
│   └── main.tsx                # Application entry point
├── worker/
│   ├── handlers/               # Worker request handlers
│   ├── services/               # AI and prompt services
│   ├── utils/                  # Request, history, and response utilities
│   ├── test/                   # Worker tests
│   └── index.ts                # Cloudflare Worker entry point
├── .github/
│   └── workflows/
│       └── ci.yml              # Continuous integration pipeline
├── package.json
├── vitest.config.ts
├── wrangler.json
├── eslint.config.js
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 24
- npm
- A Groq API key for local AI assistant development

### Installation

Clone the repository:

```bash
git clone https://github.com/xavi14martinez/cv_web.git
cd cv_web
```

Install dependencies:

```bash
npm ci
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

The project includes scripts for formatting, linting, automated tests, and production builds.

| Command                | Purpose                                                 |
| ---------------------- | ------------------------------------------------------- |
| `npm run format:check` | Verify Prettier formatting                              |
| `npm run lint`         | Run ESLint                                              |
| `npm run test`         | Execute automated tests with Vitest                     |
| `npm run build`        | Run TypeScript checks and generate the production build |

Run the complete local quality check sequence:

```bash
npm run format:check
npm run lint
npm run test
npm run build
```

### Continuous Integration

GitHub Actions runs the quality pipeline on pushes and pull requests targeting `main`.

The pipeline includes:

1. Dependency installation using `npm ci`.
2. Prettier formatting verification.
3. ESLint analysis.
4. Automated tests with Vitest.
5. Production build.
6. SonarQube static code analysis.
7. Snyk dependency security analysis, configured to fail on high-severity findings.

The workflow uses pinned GitHub Actions versions and read-only repository permissions.

## Deployment

The application is deployed using Cloudflare Workers and Cloudflare Assets.

The Worker serves the built frontend assets and exposes the AI endpoint.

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
- Incoming requests are validated.
- Request body size and message length are restricted.
- Conversation history is bounded and normalized.
- Client-supplied assistant messages are not trusted as conversation history.
- Rate limiting is applied to the chat endpoint.
- Requests to the AI provider have a defined timeout.
- API responses include security-related HTTP headers.
- Internal errors are handled without exposing implementation details or credentials to visitors.

These measures help reduce misuse, limit unnecessary API consumption, and protect sensitive information.

## Future Improvements

Potential areas for further development include:

- Expanded end-to-end testing of complete visitor journeys.
- More detailed technical case studies for selected projects.
- Enhanced monitoring and operational metrics.
- Further AI assistant evaluation and response quality improvements.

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
