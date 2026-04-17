# AI Global Impact Analyzer

## Overview

AI Global Impact Analyzer is a decision-support system that evaluates how global macroeconomic and geopolitical events affect businesses, sectors, and strategic outcomes.

The system converts unstructured global events into structured, investor-grade insights, including risk assessment, opportunity mapping, actionable recommendations, and resilience scoring.

It is designed for analysts, investors, operators, and decision-makers who need fast, structured interpretation of global developments.

---

## Why This Project Matters

Global macro events such as interest rate changes, geopolitical tensions, and regulatory shifts have direct and immediate impact on businesses.

However, interpreting these effects requires domain expertise and time.

This system bridges that gap by:

* Translating global events into structured business impact
* Quantifying risks and opportunities
* Providing prioritized, actionable recommendations
* Enabling faster, data-driven decision-making

It is particularly useful for:

* Investors evaluating macro exposure
* Operators adapting to external shocks
* Analysts generating structured insights at scale

---

## Key Capabilities

### Structured Impact Analysis

* Converts global events into business-specific impact
* Produces structured outputs: risks, headwinds, opportunities, actions
* Enforces consistent schema via prompt engineering

### Risk and Opportunity Quantification

* Each factor includes:

  * Label
  * Weight (0–10 scale)
  * Visual importance (UI bars)

### Actionable Recommendations

* Actions include:

  * Title
  * Description
  * Priority ranking

### Sector Impact Mapping

* Identifies affected sector
* Classifies impact as positive or negative

### Resilience Scoring

* Score: 0–10
* Includes confidence level
* Provides reasoning for business adaptability

### Production-Safe Architecture

* Robust JSON parsing and normalization
* Handles malformed or partial LLM outputs
* Prevents UI crashes due to missing fields
* Timeout handling for local inference

---

## System Architecture

### Backend

* FastAPI (Python)
* Structured prompt engineering
* JSON extraction and validation
* Ollama integration (local LLM inference)

### Frontend

* React (Dashboard.jsx)
* Tailwind CSS
* Component-driven architecture
* Fully dynamic rendering

### AI Layer

* Ollama
* Model: `llama3:instruct`
* Local inference (no external API dependency)

---

## How It Works

1. **User Input**

   * Global event + business context

2. **Prompt Engineering Layer**

   * Enforces strict structured JSON output
   * Includes weights, priorities, and classifications

3. **LLM Inference**

   * Processed via Ollama (`llama3:instruct`)
   * Fully local execution

4. **Post-Processing Layer**

   * Extracts and validates JSON
   * Fixes malformed outputs
   * Normalizes schema

5. **Frontend Rendering**

   * Displays weighted risks and opportunities
   * Shows prioritized actions
   * Visualizes resilience score and confidence

---

## Key Differentiators

* **Structured Outputs (Not Text)**
  Generates machine-readable insights instead of generic summaries

* **Quantified Decision Signals**
  Risk weights, priorities, and confidence scores

* **Local LLM Deployment**
  Fully offline inference using Ollama

* **Production-Safe Design**
  Handles malformed AI outputs gracefully

* **Investor-Grade UI**
  Designed for clarity, prioritization, and fast interpretation

---

## Project Structure

```
stability-patch/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend-v2/
│   ├── src/
│   │   └── components/
│   │       └── Dashboard.jsx
│   ├── public/
│   │   └── screenshots/
│   │       ├── dashboard-1.png
│   │       ├── dashboard-2.png
│   │       ├── dashboard-3.png
│   │       ├── dashboard-4.png
│   │       ├── dashboard-5.png
│   │       ├── dashboard-6.png
│
├── README.md
└── .gitignore
```

---

## Setup Instructions

### Install Ollama

Download from:
https://ollama.com

Run:

```
ollama pull llama3:instruct
ollama serve
```

---

### Backend Setup

```
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

---

### Frontend Setup

```
cd frontend-v2
npm install
npm run dev
```

---

## Example Scenarios

### Commodities / Portfolio Management

**Input**

* Event: Gold prices surge due to geopolitical uncertainty
* Business: Commodity trader

**Output**

* Risk: Market volatility
* Opportunity: Inflation hedge
* Actions: Portfolio rebalancing, risk management
* Sector: Precious metals (positive)
* Resilience: Moderate

---

### Venture Capital / Startups

**Input**

* Event: Interest rate hikes
* Business: VC-funded startup

**Output**

* Risk: Reduced funding availability
* Headwind: Higher borrowing costs
* Action: Diversify funding sources
* Sector: Venture-backed startups (negative)
* Resilience: Low

---

### Logistics / Energy Transition

**Input**

* Event: Middle East energy shifts
* Business: Logistics company

**Output**

* Risks: Fuel costs, competition
* Opportunities: Sustainable logistics demand
* Actions: Fuel diversification, green investments
* Sector: Logistics (mixed impact)
* Resilience: Moderate

---

### ESG / Manufacturing

**Input**

* Event: ESG regulations
* Business: High-emission manufacturing

**Output**

* Risks: Compliance costs
* Opportunities: Clean technology
* Actions: Emission reduction strategy
* Sector: Manufacturing (negative)
* Resilience: Low

---

### Real Estate / Monetary Policy

**Input**

* Event: Interest rate cuts
* Business: Real estate developer

**Output**

* Opportunity: Increased demand
* Risk: Over-supply
* Actions: Pricing strategy, product diversification
* Sector: Real estate (positive)
* Resilience: High

---

## Dashboard Preview

### Commodities Impact

![Dashboard](./frontend-v2/public/screenshots/dashboard-1.png)

### Interest Rate Impact

![Dashboard](./frontend-v2/public/screenshots/dashboard-2.png)

### Logistics and Energy

![Dashboard](./frontend-v2/public/screenshots/dashboard-3.png)

### Risk and Opportunity Visualization

![Dashboard](./frontend-v2/public/screenshots/dashboard-4.png)

### ESG and Manufacturing Impact

![Dashboard](./frontend-v2/public/screenshots/dashboard-5.png)

### Real Estate and Rate Cuts

![Dashboard](./frontend-v2/public/screenshots/dashboard-6.png)

---

## Design Principles

* Structured over narrative output
* Quantification over qualitative interpretation
* Action-oriented insights
* UI optimized for decision workflows
* Fail-safe backend architecture

---

## Known Challenges Addressed

* Inconsistent LLM JSON formatting
* Partial responses from local models
* UI failures due to undefined fields
* Latency in local inference
* Schema drift across prompt versions

---

## Future Enhancements

* Real-time news ingestion
* Portfolio-level aggregation
* Multi-event scenario comparison
* Historical backtesting
* Cloud deployment and scaling

---

## Author

**Yash Chordiya**
AI Engineer

* Email: [yashchordiya7@gmail.com](mailto:yashchordiya7@gmail.com)
* LinkedIn: https://linkedin.com/in/yash-chordiya20
* GitHub: https://github.com/yashchordiya07


## Disclaimer

This system provides AI-generated analytical insights for informational purposes only.
It should not be considered financial, investment, or business advice.
