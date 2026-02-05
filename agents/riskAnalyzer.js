/**
 * Risk Analyzer Agent
 * Analyzes project for technical and strategic risks
 */

const { generateJSON } = require('../config/gemini');

async function analyzeRisks(projectData) {
    const prompt = `You are a senior tech lead and project risk analyst. Analyze this hackathon project for potential risks.

PROJECT DETAILS:
- Title: ${projectData.title}
- Description: ${projectData.description}
- Tech Stack: ${projectData.techStack.join(', ') || 'Not specified'}
- Team Skills: ${projectData.teamSkills.join(', ') || 'Not specified'}
- Time Limit: ${projectData.timeLimit} hours
- Survival Mode: ${projectData.survivalMode ? 'YES - Need MVP in 8 hours' : 'No'}

Analyze and identify:
1. Technical risks (complexity, dependencies, integration challenges)
2. Time risks (scope vs available time)
3. Skill gaps (team capabilities vs requirements)
4. External risks (API dependencies, third-party services)

Return JSON with this exact structure:
{
    "summary": "One sentence overall risk assessment",
    "overallRiskLevel": "Low|Medium|High|Critical",
    "riskScore": 0-100 (100 = no risk, 0 = certain failure),
    "risks": [
        {
            "category": "Technical|Time|Skills|External",
            "title": "Risk title",
            "description": "Brief description",
            "severity": "Low|Medium|High|Critical",
            "mitigation": "How to mitigate this risk"
        }
    ],
    "topConcern": "The single biggest risk to address first"
}`;

    try {
        const result = await generateJSON(prompt);
        return {
            success: true,
            data: result
        };
    } catch (error) {
        console.error('Risk Analyzer Error:', error.message);
        return {
            success: false,
            error: error.message,
            data: {
                summary: "Unable to analyze risks due to an error",
                overallRiskLevel: "Unknown",
                riskScore: 50,
                risks: [],
                topConcern: "Analysis failed - please try again"
            }
        };
    }
}

module.exports = { analyzeRisks };
