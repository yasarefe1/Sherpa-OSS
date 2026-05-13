# 🏔️ Sherpa OSS

> Turn more website visitors into customers with an open-source AI Sales Agent.

Sherpa OSS is a ready-to-deploy, customizable AI sales widget and dashboard for modern websites. Powered by Google's Gemini Flash model, it engages visitors, answers product questions 24/7, and passively captures qualified leads.

## ✨ Features

- **Instant AI Responses**: Lightning-fast, intelligent conversations powered by Gemini 2.5 Flash.
- **Lead Capture Mechanism**: Automatically extracts and logs emails when visitors express interest.
- **Customizable Widget**: Easily adjust theme colors and the agent's system prompt (Business Context) directly from the dashboard.
- **Lead Management**: Internal dashboard view for tracking captured leads and conversation metrics.
- **Open Source & Extensible**: Built on React, Tailwind CSS, and Vite. Fork it and mold it to your specific use case.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- A Google Gemini API Key. Get one from [Google AI Studio](https://aistudio.google.com/).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/sherpa-oss.git
   cd sherpa-oss
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   Add your key to the `.env` file:
   ```env
   GEMINI_API_KEY="your_api_key_here"
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the local URL (usually `http://localhost:3000`).

## 🛠️ Built With
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Google GenAI SDK](https://github.com/google/genai-js)
- [Lucide Icons](https://lucide.dev/)
- [Framer Motion](https://motion.dev/)

## 📝 Configuration

You can configure your agent's behavior directly in the "Settings" tab of the Sherpa dashboard:
*   **Theme Color**: Matches the widget to your brand's color palette.
*   **AI Agent Context**: The system prompt that gives your agent its knowledge base, pricing details, and directives.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
