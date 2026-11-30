# 📡 Global AI Radar

**An AI-powered live breakthrough tracking dashboard.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-global--ai--radar.onrender.com-00d8ff?style=for-the-badge&logo=render&logoColor=white)](https://global-ai-radar.onrender.com)
[![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)]()

---

## 🚀 Overview

The AI landscape moves faster than anyone can track across dozens of browser tabs. **Global AI Radar** cuts through the noise by aggregating, filtering, and surfacing major AI breakthroughs, model releases, research papers, and industry shifts in one unified, real-time command center.

🔗 **Live Dashboard:** [global-ai-radar.onrender.com](https://global-ai-radar.onrender.com)

---

## ✨ Key Features

- **⚡ Live Breakthrough Feed:** Real-time tracking of major announcements from leading labs and platforms (OpenAI, Google DeepMind, Anthropic, NVIDIA, Hugging Face, and top AI publications).
- **🧠 AI-Powered Curation & Summaries:** Automated filtering and concise breakdowns so you get the signal without the clickbait.
- **🎯 Unified Command Center:** Designed with a clean, high-contrast dark interface built for fast scanning by developers, researchers, and enthusiasts.
- **📱 Responsive Design:** Seamless tracking across desktop and mobile browsers.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript *(update with React/Next.js/Tailwind if applicable)*
- **Backend / Data Pipeline:** Node.js / Python *(update with your backend & news/LLM APIs)*
- **Deployment:** Render

---

## 💻 Local Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/zaidoutlook1/global-ai-radar.git](https://github.com/zaidoutlook1/global-ai-radar.git)
   cd global-ai-radar
---

## 🔑 Environment Variables & API Keys

For security, `.env` is excluded from this repository via `.gitignore`. To run the dashboard locally or deploy your own instance, you must supply your own API key(s).

| Variable | Required | Description | Example |
| :--- | :---: | :--- | :--- |
| `API_KEY` | Yes | Primary AI / news aggregation API key used to fetch and summarize breakthroughs | `your_api_key_here` |
| `PORT` | No | Local server port (Render injects this automatically in production) | `3000` |

> [!IMPORTANT]
> Never commit your real `.env` file or hardcode API keys into public source files.

---

## ☁️ Deploying on Render

This project is configured for one-click Web Service hosting on [Render](https://render.com):

1. **Fork or push** this repository to your GitHub account.
2. In your **Render Dashboard**, click **New +** → **Web Service** and connect your `global-ai-radar` repository.
3. Configure the service settings:
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Open the **Environment** tab in Render, click **Add Environment Variable**, and add your `API_KEY` (do **not** upload your `.env` file to GitHub).
5. Click **Create Web Service** to build and launch your live dashboard.

> [!NOTE]
> On Render's free tier, web services spin down after 15 minutes of inactivity and take ~30–60 seconds to wake up on the next request.

