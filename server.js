/**
 * FailFast AI - Main Express Server
 * Hackathon project failure prediction tool
 */

const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const fs = require("fs");
require("dotenv").config();

// Import data store
const dataStore = require("./store/dataStore");

// Import AI pipeline
const { runAnalysisPipeline } = require("./agents/pipeline");

const app = express();
const PORT = process.env.PORT || 3000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/vnd.openxmlformats-officedocument.presentationml.presentation' ||
            file.mimetype === 'application/pdf' ||
            file.originalname.endsWith('.pptx')) {
            cb(null, true);
        } else {
            cb(new Error('Only PPTX files are allowed'));
        }
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "public")));

// ============================================
// PAGE ROUTES
// ============================================

// Landing Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Analyze Page (Input Form)
app.get("/analyze", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "analyze.html"));
});

// Results Page (Dashboard)
app.get("/results", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "results.html"));
});

// Chat Page (AI Mentor)
app.get("/chat", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "chat.html"));
});

// PPT Analyzer Page
app.get("/ppt-analyzer", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "ppt-analyzer.html"));
});

// ============================================
// API ROUTES
// ============================================

// Get current store data (for debugging)
app.get("/api/store", (req, res) => {
    res.json(dataStore.getStore());
});

// Reset store
app.post("/api/reset", (req, res) => {
    dataStore.resetStore();
    res.json({ success: true, message: "Store reset successfully" });
});

// Submit project for analysis - NOW WITH REAL AI!
app.post("/api/analyze", async (req, res) => {
    const { title, description, techStack, teamSkills, timeLimit, survivalMode } = req.body;

    // Store project data
    const projectData = {
        title,
        description,
        techStack: techStack || [],
        teamSkills: teamSkills || [],
        timeLimit: timeLimit || 48,
        survivalMode: survivalMode || false
    };

    dataStore.setProjectData(projectData);

    try {
        // Run the AI analysis pipeline
        console.log('\n🔮 Starting AI Analysis for:', title);
        const analysisResults = await runAnalysisPipeline(projectData);

        // Store the results
        dataStore.setAnalysisResults(analysisResults);

        res.json({
            success: true,
            message: "AI Analysis complete!",
            redirectUrl: "/results"
        });
    } catch (error) {
        console.error("Analysis Error:", error);

        // Store fallback results
        dataStore.setAnalysisResults({
            overallScore: 50,
            riskLevel: "Unknown",
            error: error.message,
            riskAnalysis: {
                summary: "Analysis encountered an error. Please try again.",
                risks: []
            }
        });

        res.json({
            success: true, // Still redirect to results to show error
            message: "Analysis completed with errors",
            redirectUrl: "/results"
        });
    }
});

// Chat with AI mentor - NOW WITH REAL AI!
app.post("/api/chat", async (req, res) => {
    const { message } = req.body;

    // Store user message
    dataStore.addChatMessage({
        role: "user",
        content: message
    });

    try {
        // Get context for the chat
        const projectData = dataStore.getProjectData();
        const analysisResults = dataStore.getAnalysisResults();
        const chatHistory = dataStore.getChatHistory();

        // Import chat mentor
        const { generateChatResponse } = require("./agents/chatMentor");

        // Generate AI response
        console.log(`💬 Chat: "${message.substring(0, 50)}..."`);
        const aiContent = await generateChatResponse(message, projectData, analysisResults, chatHistory);

        const aiResponse = {
            role: "assistant",
            content: aiContent
        };

        dataStore.addChatMessage(aiResponse);

        res.json({
            success: true,
            response: aiResponse
        });
    } catch (error) {
        console.error("Chat Error:", error);
        const errorResponse = {
            role: "assistant",
            content: "I'm having trouble processing your message. Please try again."
        };
        dataStore.addChatMessage(errorResponse);
        res.json({
            success: true,
            response: errorResponse
        });
    }
});

// Get analysis results
app.get("/api/results", (req, res) => {
    res.json({
        projectData: dataStore.getProjectData(),
        analysisResults: dataStore.getAnalysisResults()
    });
});

// Get chat history
app.get("/api/chat/history", (req, res) => {
    res.json({
        history: dataStore.getChatHistory()
    });
});

// Get extension features (lazy loaded after core results)
app.get("/api/extensions", async (req, res) => {
    try {
        const projectData = dataStore.getProjectData();
        const analysisResults = dataStore.getAnalysisResults();

        // Check if we have valid project data
        if (!projectData.title) {
            return res.json({
                error: true,
                message: "No project data available. Please run analysis first.",
                extensions: null
            });
        }

        // Import and run extensions
        const extensions = require("./agents/extensions");
        const results = await extensions.generateAllExtensions(projectData, analysisResults);

        res.json({
            success: true,
            extensions: results
        });
    } catch (error) {
        console.error("Extensions Error:", error);
        res.json({
            error: true,
            message: "Failed to generate extensions",
            extensions: null
        });
    }
});

// PPT Analyzer - Upload and analyze presentation file with REAL AI
app.post("/api/analyze-ppt", upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                error: "No file uploaded"
            });
        }

        console.log(`📊 File uploaded: ${req.file.filename}`);
        console.log(`🤖 Starting AI analysis...`);

        // Import PPT analyzer
        const { analyzePPT } = require("./agents/pptAnalyzer");

        // Analyze with AI (this is now async)
        const analysis = await analyzePPT(req.file.path, req.body.slideCount);

        // Delete uploaded file after analysis
        fs.unlinkSync(req.file.path);
        console.log(`🗑️ Cleaned up temp file`);

        // Store results
        dataStore.setPPTAnalysis(analysis);

        res.json({
            success: true,
            analysis
        });
    } catch (error) {
        console.error("PPT Analysis Error:", error);

        // Clean up file if it exists
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        res.status(500).json({
            success: false,
            error: error.message || "Analysis failed"
        });
    }
});

// Get PPT analysis results
app.get("/api/ppt-results", (req, res) => {
    const results = dataStore.getPPTAnalysis();
    res.json({
        success: true,
        results: results || null
    });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🚀 FailFast AI Server Running!                          ║
║                                                           ║
║   📍 Local:    http://localhost:${PORT}                     ║
║                                                           ║
║   📄 Routes:                                              ║
║      • GET  /           → Landing Page                    ║
║      • GET  /analyze       → Input Form                   ║
║      • GET  /results       → Dashboard                    ║
║      • GET  /chat          → AI Mentor Chat               ║
║      • GET  /ppt-analyzer  → PPT Analyzer                 ║
║                                                           ║
║   🔌 API:                                                 ║
║      • POST /api/analyze  → AI Analysis Pipeline          ║
║      • POST /api/chat     → Chat with AI                  ║
║      • GET  /api/results  → Get Results                   ║
║      • GET  /api/store    → Get Store (Debug)             ║
║                                                           ║
║   🤖 AI Agents: 6 agents powered by Gemini API            ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;
