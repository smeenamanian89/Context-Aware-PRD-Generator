# Context-Aware PRD Generator

## Overview

Context-Aware PRD Generator is an innovative application designed to dramatically streamline the product management process by automatically generating comprehensive Product Requirements Documents (PRDs). Leveraging the power of Google Gemini AI, it synthesizes fragmented data from various sources—such as competitor documentation, user interview transcripts, analytics dashboards, and historical PRDs—into a structured and prioritized PRD.

This tool not only creates essential PRD components like user stories, acceptance criteria, and potential KPIs for each feature but also scores features based on their projected business impact, highlights potential risks, and identifies key dependencies.

## Value Proposition

*   **Saves Weeks of PM Time:** Automates the laborious task of compiling and structuring PRDs, freeing up Product Managers to focus on strategic thinking and execution.
*   **Reduces Ambiguity:** Ensures clarity and conciseness in requirements by processing diverse inputs into a unified, coherent document.
*   **Ensures Data-Backed Decisions:** Integrates competitive analysis, user feedback, and analytical insights directly into feature prioritization and design.

## Key Features

*   **Automated PRD Generation:** Creates a full PRD from raw, unstructured data inputs.
*   **Contextual Data Synthesis:** Understands and integrates information from competitor docs, user feedback, analytics, and past PRDs.
*   **Feature Prioritization:** Assigns a "Business Impact Score" (1-10) to each feature, enabling quick prioritization.
*   **Comprehensive Feature Details:** For each feature, generates:
    *   `featureName` and `description`
    *   `userStories`
    *   `acceptanceCriteria`
    *   `potentialKpis`
    *   Identified `risks`
    *   Key `dependencies`
*   **Overall Risk & Dependency Summary:** Provides a high-level overview of critical risks and inter-dependencies for the entire product initiative.
*   **User-Friendly Interface:** Intuitive web interface for inputting data and viewing the generated PRD.

## How It Works

The application operates by taking multiple text inputs, which represent various data sources typically used in product discovery. These inputs, along with a custom prompt outlining the desired PRD structure and focus, are sent to the Google Gemini AI model. The model then processes this information, applies its reasoning capabilities as an "expert Product Manager assistant," and generates a PRD formatted as a JSON object, adhering to a predefined schema. This structured JSON is then beautifully rendered on the UI.

## Setup and Usage

1.  **API Key Configuration:** The application expects a Google Gemini API key to be available via `process.env.API_KEY`. In the AI Studio environment, you will be prompted to select an API key if one is not already configured.
    *   **Note:** For advanced models like `gemini-3-pro-preview` (used in this application), a paid Google Cloud Project API key is required. A link to the billing documentation (`ai.google.dev/gemini-api/docs/billing`) is provided within the API key selection dialog.
2.  **Input Data:** Fill in the various text areas with your fragmented data:
    *   **Competitor Feature Data:** Details about competitor products, features, and market positioning.
    *   **User Feedback Transcripts:** Summaries or raw transcripts from user interviews, surveys, or support channels.
    *   **Analytics Dashboards Data:** Key metrics, user behavior patterns, and performance insights.
    *   **Past PRDs / Product Documentation:** Existing product documents, design specs, or previous PRDs for contextual understanding.
    *   **Your Specific Prompt:** Guide the AI on what kind of PRD you need, for example: "Generate a prioritized PRD with business impact scores, user stories, acceptance criteria, and potential KPIs for each feature. Highlight risks and dependencies automatically." (Sample prompt is pre-filled).
3.  **Generate PRD:** Click the "Generate PRD" button. The AI will process your request, and the generated, structured PRD will appear on the right side of the screen.
4.  **Review and Refine:** Examine the generated PRD, which will be sorted by business impact score, and use it as a robust starting point for further discussions and refinements.

## Technologies Used

*   **Frontend:** React, TypeScript, Tailwind CSS
*   **AI Model:** Google Gemini API (`gemini-3-pro-preview`)
*   **Module Bundling:** ES Modules via `importmap`

## Disclaimer

This application is developed for **educational and demonstration purposes** to showcase the capabilities of the Google Gemini API in a product management context. While it provides a powerful starting point for PRD generation, the output should always be reviewed, validated, and refined by human Product Managers. It is a prototype and not intended for production use without comprehensive testing, security audits, and further development. Always exercise human oversight and judgment when utilizing AI-generated content in critical business processes.
