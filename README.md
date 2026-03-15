<div align="center">
  <img src="public/logo_9x16.svg" alt="Project Logo" width="300" />

  ### an LLM-based restaurant search by [mariware](https://github.com/mariware)
  powered  Foursquare Places API [Live Demo: e@t](https://restaurant-finder-by-mariware.vercel.app/)
</div>

## 📖 Overview

This project provides an API that allows users to search for restaurants using **natural language queries**. The API interprets a user message (e.g., *"I'm craving some bibimbap in Seoul!"*) using an LLM, extracts structured search parameters, and retrieves matching restaurants using the Foursquare Places API.

example query:
```
/api/execute?message=I%27m%20craving%20bibimbap%20in%20Seoul!&code=[redacted]
````

example response:
```json
{
  "message": "Here are some restaurants I found:",
  "restaurants": [...]
}
````

## 🚀 Tech Stack

* **TypeScript**
* **Next.js (App Router)** – API routes
* **Zod** – schema validation
* **Jest** – unit testing
* **OpenRouter API** – LLM parsing
* **Foursquare Places API** – restaurant search

## 🛠 Setup Instructions (Local Development)

Clone the repository:
```bash
git clone https://github.com/mariware/restaurant-finder.git
cd restaurant-finder
```

Install dependencies:
```bash
npm install
```

Create an environment file and add the required variables (see below):

```bash
.env.local
```

Run the development server:
```bash
npm run dev
```

The app will start at:
```
http://localhost:3000
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root of the project.

example configuration:
```env
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_API_MODEL=your_model_name
FOURSQUARE_API_KEY=your_foursquare_api_key
```

| Variable               | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| `OPENROUTER_API_KEY`   | Authentication for OpenRouter                 |
| `OPENROUTER_API_MODEL` | LLM used for parsing natural language queries |
| `FOURSQUARE_API_KEY`   | Authentication for Foursquare Places API      |

## ▶️ Running the App

Start the development server:
```bash
npm run dev
```
For the production build:
```bash
npm run build
npm start
```

## 🧪 Running Tests
Run all tests:
```bash
npm test
```

The project uses **Jest** to test:
* the API route handler
* the LLM message parser
* the Foursquare API integration

Tests are also automatically executed in **CI using GitHub Actions** before deployment.

## 🔎 API Endpoint

The main endpoint is:
```
GET /api/execute
```

example request:
```
http://localhost:3000/api/execute?message=I%27m%20craving%20bibimbap%20in%20Seoul!&code=[redacted]
```

example response:
```json
{
  "message": "Here are some restaurants I found:",
  "restaurants": [
    {
      "id": "...",
      "name": "...",
      "address": "...",
      "category": "..."
    }
  ]
}
```

### Query Parameters
| Parameter | Description                                   |
| --------- | --------------------------------------------- |
| `message` | Natural language restaurant query             |
| `code`    | Authorization code required to access the API |

---

## 🌐 Deployed URL
The deployed application is available at [this Vercel site](https://restaurant-finder-by-mariware.vercel.app/).

## ⚠️ Assumptions, Tradeoffs, and Limitations

### Assumptions

* The LLM will return **valid JSON formatted output**. In case it doesn't, the invalid JSON is caught and a user-friendly response is returned instead.
* User queries primarily relate to **restaurant searches**. Non-restaurant queries trigger a guidance message instead of failing.

### Tradeoffs

* A free OpenRouter LLM model is being used, so **latency may be higher** than a production model.
* User typos or ambiguous phrasing are **not corrected**; queries are processed as-is.
* Using a third-party API means results depend on **Foursquare's dataset and availability**.

### Limitations

* The API only supports **restaurant-related queries**.
* If the LLM response format changes unexpectedly, parsing may fail.
* The search endpoint currently returns **a maximum of 10 restaurants**.
* Location detection relies on user-provided text (no geolocation support yet).