/**
 * Hackathon Survival Mode Agent
 * Creates an urgent 8-hour MVP plan
 */

const { generateJSON } = require('../config/gemini');

async function createSurvivalPlan(projectData, riskAnalysis) {
    const prompt = `You are a hackathon survival expert. A team needs to create a working MVP in a very short time. Create a laser-focused survival plan.

PROJECT:
- Title: ${projectData.title}
- Description: ${projectData.description}
- Tech Stack: ${projectData.techStack.join(', ') || 'Not specified'}
- Time Available: ${projectData.survivalMode ? '8 hours (SURVIVAL MODE!)' : projectData.timeLimit + ' hours'}

TOP RISK: ${riskAnalysis?.topConcern || 'Unknown'}

Create an aggressive, practical survival plan. Focus on:
1. What to build (only essential features)
2. What to skip/fake (demos, not production)
3. Hour-by-hour timeline
4. What to prepare for judges

Return JSON with this exact structure:
{
    "survivalScore": 0-100,
    "coreFeaturesOnly": ["Feature 1", "Feature 2", "Feature 3"],
    "skipEntirely": ["Thing to skip", "Another to skip"],
    "fakeForDemo": ["Thing that can be hardcoded", "Mock data ok here"],
    "hourByHourPlan": [
        {
            "hour": "1-2",
            "focus": "What to do",
            "deliverable": "What should be done"
        }
    ],
    "survivalTasks": [
        {
            "task": "Critical task",
            "description": "Why this matters",
            "timeEstimate": "X hours"
        }
    ],
    "demoScript": {
        "duration": "2 minutes",
        "keyPoints": ["Point 1", "Point 2", "Point 3"],
        "avoidMentioning": ["Technical debt", "Things not working"]
    },
    "panicButton": {
        "ifBehindBy2Hours": "What to do",
        "ifMajorBugAt50Percent": "Emergency action",
        "ifNothingWorks": "Nuclear option"
    }
}`;

    try {
        const result = await generateJSON(prompt);
        return {
            success: true,
            data: result
        };
    } catch (error) {
        console.error('Survival Mode Error:', error.message);
        return {
            success: false,
            error: error.message,
            data: {
                survivalScore: 50,
                coreFeaturesOnly: [],
                skipEntirely: [],
                fakeForDemo: [],
                hourByHourPlan: [],
                survivalTasks: [],
                demoScript: { duration: "2 minutes", keyPoints: [], avoidMentioning: [] },
                panicButton: {}
            }
        };
    }
}

module.exports = { createSurvivalPlan };
