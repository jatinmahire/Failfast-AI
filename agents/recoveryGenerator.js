/**
 * Recovery Solution Generator Agent
 * Generates actionable recovery solutions for identified risks
 */

const { generateJSON } = require('../config/gemini');

async function generateRecoverySolutions(projectData, riskAnalysis, failureSimulation) {
    const prompt = `You are a hackathon coach and technical architect. Based on the project risks and failure simulations, provide concrete, actionable recovery solutions.

PROJECT:
- Title: ${projectData.title}
- Tech Stack: ${projectData.techStack.join(', ') || 'Not specified'}
- Team Skills: ${projectData.teamSkills.join(', ') || 'Not specified'}
- Time Left: ${projectData.timeLimit} hours

TOP RISKS:
${JSON.stringify(riskAnalysis?.risks?.slice(0, 3) || [], null, 2)}

FAILURE SCENARIOS:
${JSON.stringify(failureSimulation?.scenarios?.slice(0, 2) || [], null, 2)}

Generate practical recovery strategies. Be specific - give exact steps, not vague advice.

Return JSON with this exact structure:
{
    "strategies": [
        {
            "name": "Strategy name",
            "icon": "monetization_on|speed|groups|code|cloud_off|trending_up",
            "priority": "Critical|High|Medium",
            "description": "What this strategy does",
            "steps": ["Step 1", "Step 2", "Step 3"],
            "timeRequired": "X hours",
            "impact": "Expected improvement"
        }
    ],
    "quickWins": [
        {
            "action": "Something that can be done in < 30 mins",
            "benefit": "What it fixes"
        }
    ],
    "thingsToRemove": ["Feature or scope to cut", "Another thing to simplify"],
    "pivotOption": {
        "description": "Alternative direction if current approach fails",
        "effort": "Hours to pivot"
    }
}`;

    try {
        const result = await generateJSON(prompt);
        return {
            success: true,
            data: result
        };
    } catch (error) {
        console.error('Recovery Generator Error:', error.message);
        return {
            success: false,
            error: error.message,
            data: {
                strategies: [],
                quickWins: [],
                thingsToRemove: [],
                pivotOption: { description: "Not available", effort: "Unknown" }
            }
        };
    }
}

module.exports = { generateRecoverySolutions };
