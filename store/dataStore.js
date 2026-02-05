/**
 * FailFast AI - Global Data Store
 * Stores project data, analysis results, and chat history
 */

// In-memory store (can be replaced with database later)
const store = {
    // Project input data from analyze form
    projectData: {
        title: "",
        description: "",
        techStack: [],
        teamSkills: [],
        timeLimit: 48,
        survivalMode: false
    },

    // Results from AI agents pipeline
    analysisResults: {
        riskAnalysis: null,        // From Risk Analyzer Agent
        failureSimulation: null,   // From What-If Failure Simulation Agent
        recoverySolutions: null,   // From Recovery Solution Generator
        skillCheck: null,          // From Skill Reality Check Agent
        survivalPlan: null,        // From Hackathon Survival Mode Agent
        judgePerspective: null,    // From Judge Perspective Agent
        overallScore: 0,           // Overall survival score (0-100)
        riskLevel: "Unknown"       // Low, Medium, High, Critical
    },

    // Chat conversation history
    chatHistory: [],

    // PPT Analysis results
    pptAnalysis: null
};

/**
 * Get the entire store
 */
function getStore() {
    return store;
}

/**
 * Update project data
 */
function setProjectData(data) {
    store.projectData = { ...store.projectData, ...data };
    return store.projectData;
}

/**
 * Get project data
 */
function getProjectData() {
    return store.projectData;
}

/**
 * Update analysis results
 */
function setAnalysisResults(results) {
    store.analysisResults = { ...store.analysisResults, ...results };
    return store.analysisResults;
}

/**
 * Get analysis results
 */
function getAnalysisResults() {
    return store.analysisResults;
}

/**
 * Add message to chat history
 */
function addChatMessage(message) {
    store.chatHistory.push({
        ...message,
        timestamp: new Date().toISOString()
    });
    return store.chatHistory;
}

/**
 * Get chat history
 */
function getChatHistory() {
    return store.chatHistory;
}

/**
 * Clear chat history
 */
function clearChatHistory() {
    store.chatHistory = [];
    return store.chatHistory;
}

/**
 * Set PPT analysis results
 */
function setPPTAnalysis(analysis) {
    store.pptAnalysis = analysis;
    return store.pptAnalysis;
}

/**
 * Get PPT analysis results
 */
function getPPTAnalysis() {
    return store.pptAnalysis;
}

/**
 * Reset entire store to initial state
 */
function resetStore() {
    store.projectData = {
        title: "",
        description: "",
        techStack: [],
        teamSkills: [],
        timeLimit: 48,
        survivalMode: false
    };
    store.analysisResults = {
        riskAnalysis: null,
        failureSimulation: null,
        recoverySolutions: null,
        skillCheck: null,
        survivalPlan: null,
        judgePerspective: null,
        overallScore: 0,
        riskLevel: "Unknown"
    };
    store.chatHistory = [];
    store.pptAnalysis = null;
    return store;
}

module.exports = {
    getStore,
    setProjectData,
    getProjectData,
    setAnalysisResults,
    getAnalysisResults,
    addChatMessage,
    getChatHistory,
    clearChatHistory,
    setPPTAnalysis,
    getPPTAnalysis,
    resetStore
};
