/**
 * Judge Perspective Agent
 * Simulates how hackathon judges would evaluate the project
 */

const { generateJSON } = require('../config/gemini');

async function simulateJudgePerspective(projectData, analysisResults) {
    const prompt = `You are a panel of hackathon judges: a VC investor, a senior engineer, and a product manager. Evaluate this project from multiple perspectives.

PROJECT:
- Title: ${projectData.title}
- Description: ${projectData.description}
- Tech Stack: ${projectData.techStack.join(', ') || 'Not specified'}
- Time Limit: ${projectData.timeLimit} hours

ANALYSIS SUMMARY:
- Risk Score: ${analysisResults?.riskScore || 'Unknown'}
- Top Concern: ${analysisResults?.topConcern || 'Unknown'}
- Team Skills: ${projectData.teamSkills.join(', ') || 'Not specified'}

Provide feedback from THREE judge perspectives:
1. VC/Business judge - market potential, business model
2. Technical judge - architecture, scalability, code quality
3. Product judge - user experience, problem-solution fit

Return JSON with this exact structure:
{
    "overallVerdict": "Strong|Promising|Needs Work|Risky",
    "judgeScores": {
        "business": 0-100,
        "technical": 0-100,
        "product": 0-100,
        "average": 0-100
    },
    "vcJudge": {
        "name": "Sarah Chen",
        "role": "VC Partner",
        "feedback": "2-3 sentence feedback",
        "concerns": ["Concern 1", "Concern 2"],
        "likes": ["Something good"]
    },
    "technicalJudge": {
        "name": "Marcus Johnson",
        "role": "Senior Engineer",
        "feedback": "2-3 sentence feedback",
        "concerns": ["Concern 1"],
        "likes": ["Technical strength"]
    },
    "productJudge": {
        "name": "Elena Rodriguez",
        "role": "Product Manager",
        "feedback": "2-3 sentence feedback",
        "concerns": ["UX concern"],
        "likes": ["Product strength"]
    },
    "winningPotential": "High|Medium|Low",
    "whatWouldMakeThisWin": ["Improvement 1", "Improvement 2"],
    "killQuestion": "The tough question judges will definitely ask"
}`;

    try {
        const result = await generateJSON(prompt);
        return {
            success: true,
            data: result
        };
    } catch (error) {
        console.error('Judge Simulator Error:', error.message);
        return {
            success: false,
            error: error.message,
            data: {
                overallVerdict: "Unknown",
                judgeScores: { business: 50, technical: 50, product: 50, average: 50 },
                vcJudge: { name: "Judge", role: "VC", feedback: "Analysis unavailable", concerns: [], likes: [] },
                technicalJudge: { name: "Judge", role: "Engineer", feedback: "Analysis unavailable", concerns: [], likes: [] },
                productJudge: { name: "Judge", role: "PM", feedback: "Analysis unavailable", concerns: [], likes: [] },
                winningPotential: "Unknown",
                whatWouldMakeThisWin: [],
                killQuestion: "Analysis unavailable"
            }
        };
    }
}

module.exports = { simulateJudgePerspective };
