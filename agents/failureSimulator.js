/**
 * Failure Simulator Agent
 * Simulates what-if failure scenarios for the project
 */

const { generateJSON } = require('../config/gemini');

async function simulateFailures(projectData, riskAnalysis) {
    const prompt = `You are an experienced hackathon mentor who has seen hundreds of projects fail. Based on the project and risk analysis, simulate realistic failure scenarios.

PROJECT:
- Title: ${projectData.title}
- Description: ${projectData.description}
- Tech Stack: ${projectData.techStack.join(', ') || 'Not specified'}
- Time Limit: ${projectData.timeLimit} hours

RISK ANALYSIS:
${JSON.stringify(riskAnalysis, null, 2)}

Simulate 3-4 realistic "what-if" failure scenarios that could happen during this hackathon. Be specific and practical.

Return JSON with this exact structure:
{
    "scenarios": [
        {
            "title": "Scenario name",
            "probability": "Low|Medium|High",
            "trigger": "What causes this failure",
            "timeline": "When during the hackathon this typically happens",
            "impact": "What happens to the project",
            "prevention": "How to prevent this"
        }
    ],
    "worstCaseScenario": {
        "description": "The worst possible outcome",
        "recoveryTime": "Hours needed to recover if this happens"
    },
    "criticalMoments": ["Hour X: potential issue", "Hour Y: another critical point"]
}`;

    try {
        const result = await generateJSON(prompt);
        return {
            success: true,
            data: result
        };
    } catch (error) {
        console.error('Failure Simulator Error:', error.message);
        return {
            success: false,
            error: error.message,
            data: {
                scenarios: [],
                worstCaseScenario: { description: "Analysis unavailable", recoveryTime: "Unknown" },
                criticalMoments: []
            }
        };
    }
}

module.exports = { simulateFailures };
