# 🚀 FailFast AI - Hackathon Project Failure Predictor

<div align="center">

![FailFast AI Banner](https://img.shields.io/badge/FailFast_AI-Hackathon_Helper-blueviolet?style=for-the-badge&logo=rocket)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat-square&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-black?style=flat-square&logo=express)
![Gemini AI](https://img.shields.io/badge/Gemini_AI-2.0_Flash-blue?style=flat-square&logo=google)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

**Stop building projects that judges won't even look at twice.**

*FailFast AI predicts why your hackathon project might fail before you waste 48 hours on it.*

[🎯 Features](#-features) • [⚡ Quick Start](#-quick-start) • [📖 Usage](#-usage) • [🛠️ Tech Stack](#️-tech-stack)

</div>

---

## 🎯 What is FailFast AI?

FailFast AI is an **AI-powered hackathon assistant** that helps teams avoid common pitfalls before they start building. It uses **Google Gemini AI** to analyze your project idea, team skills, and presentation to predict potential failure points.

### 💡 The Problem

> 80% of hackathon projects fail screening because of predictable issues:
> - Vague problem statements
> - Overcomplicated technical approaches  
> - Weak presentations
> - Missing required sections

### ✨ The Solution

FailFast AI gives you **judge-level feedback BEFORE** you present, so you can fix issues while there's still time.

---

## 🎯 Features

### 1. 📊 **Project Analysis**
Enter your project idea, tech stack, and team info → Get instant AI feedback on:
- Failure probability score
- Risk factors breakdown
- Recovery strategies

### 2. 🎤 **PPT Analyzer** (NEW!)
Upload your presentation (PPTX) → Get real AI analysis:
- **Readiness Score** (0-100)
- **Slide-by-slide feedback** with specific fixes
- **Missing section detection**
- **Judge persona reactions** (SIH Evaluator, Technical Judge, Industry Mentor)

### 3. 💬 **AI Mentor Chat**
Ask questions about your project and get instant guidance from an AI mentor who understands hackathon dynamics.

### 4. 🔮 **Advanced Extensions**
- **Pitch Coach** - Improve your presentation skills
- **Team Dynamics** - Analyze team composition
- **Timeline Estimator** - Realistic deadline predictions
- **Backup Plans** - Alternative project pivots

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Gemini API Key (get free at [Google AI Studio](https://aistudio.google.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/Jatinmahire3/Failfast-Ai.git

# Navigate to project
cd Failfast-Ai

# Install dependencies
npm install

# Create environment file
echo "GEMINI_API_KEY=your_api_key_here" > .env
echo "PORT=3000" >> .env

# Start the server
npm start
```

### 🌐 Open in Browser
```
http://localhost:3000
```

---

## 📖 Usage

### Project Analysis

1. **Go to Analyze** → Click "Analyze" in navbar
2. **Enter Details**:
   - Project Name
   - Problem Statement
   - Proposed Solution
   - Tech Stack
   - Team Size & Experience
3. **Get Results** → AI analyzes and shows:
   - Overall failure probability
   - Top risk factors
   - Recovery suggestions

### PPT Analyzer

1. **Go to PPT Analyzer** → Click "PPT Analyzer" in navbar
2. **Upload PPTX** → Drag & drop or click to select
3. **Wait 20-30 seconds** → AI reads your slides
4. **Review Feedback**:
   - Readiness score with verdict
   - Each slide analyzed individually
   - Specific fixes for weak sections
   - Judge persona reactions

### AI Chat

1. **Go to AI Chat** → Click "AI Chat" in navbar
2. **Ask Questions** → Like:
   - "How can I improve my problem statement?"
   - "Is my tech stack too complex?"
   - "What should I add to my presentation?"

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Node.js + Express.js |
| **AI Engine** | Google Gemini 2.0 Flash |
| **Frontend** | Tailwind CSS + Vanilla JS |
| **File Handling** | Multer + AdmZip |
| **Template** | EJS |

---

## 📁 Project Structure

```
failfast-ai/
├── 📂 agents/           # AI agent modules
│   ├── pptAnalyzer.js   # PPT analysis with Gemini
│   ├── pipeline.js      # Main analysis pipeline
│   ├── chatMentor.js    # AI chat functionality
│   └── extensions.js    # Advanced AI features
├── 📂 config/
│   └── gemini.js        # Gemini API configuration
├── 📂 public/           # Frontend files
│   ├── index.html       # Landing page
│   ├── analyze.html     # Project analysis form
│   ├── results.html     # Analysis results
│   ├── chat.html        # AI chat interface
│   └── ppt-analyzer.html # PPT upload & results
├── 📂 store/
│   └── dataStore.js     # In-memory data store
├── 📂 utils/
│   └── pptxExtractor.js # PPTX text extraction
├── 📂 uploads/          # Temporary file storage
├── server.js            # Express server
├── package.json
└── .env                 # Environment variables
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

### Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with Google account
3. Click "Get API Key"
4. Create new API key
5. Copy and paste into `.env`

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Landing page |
| `GET` | `/analyze` | Analysis form |
| `GET` | `/results` | View results |
| `GET` | `/chat` | AI chat interface |
| `GET` | `/ppt-analyzer` | PPT upload page |
| `POST` | `/api/analyze` | Submit project for analysis |
| `POST` | `/api/analyze-ppt` | Upload & analyze PPT |
| `POST` | `/api/chat` | Send chat message |
| `GET` | `/api/results` | Get analysis results |
| `GET` | `/api/ppt-results` | Get PPT analysis |

---

## 🎨 Screenshots

### Landing Page
Modern dark theme with neon accents

### Project Analysis
Form with real-time AI feedback

### PPT Analyzer
Upload → AI Analysis → Detailed Results

### AI Chat
Interactive mentor with contextual suggestions

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Jatin Mahire**

- GitHub: [@Jatinmahire3](https://github.com/Jatinmahire3)

---

## ⭐ Show Your Support

Give a ⭐ if this project helped you!

---

<div align="center">

**Built with ❤️ for hackathon warriors**

*Stop failing. Start winning.* 🏆

</div>
