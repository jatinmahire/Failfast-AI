/**
 * Skill Reality Check Agent
 * Analyzes team skills vs project requirements
 */

const { generateJSON } = require('../config/gemini');

async function checkSkillReality(projectData) {
    const prompt = `You are a technical hiring manager and team composition expert. Analyze if this team can realistically build this project in the given time.

PROJECT:
- Title: ${projectData.title}
- Description: ${projectData.description}
- Tech Stack: ${projectData.techStack.join(', ') || 'Not specified'}
- Time Limit: ${projectData.timeLimit} hours

TEAM SKILLS AVAILABLE:
${projectData.teamSkills.length > 0 ? projectData.teamSkills.join(', ') : 'Not specified'}

Analyze:
1. What skills are required for this tech stack?
2. What skills does the team have?
3. Where are the gaps?
4. What can be done about the gaps?

Return JSON with this exact structure:
{
    "requiredSkills": ["Skill 1", "Skill 2"],
    "availableSkills": ["Skill 1", "Skill 2"],
    "skillGaps": [
        {
            "skill": "Missing skill",
            "importance": "Critical|Important|Nice-to-have",
            "workaround": "How to work around this gap"
        }
    ],
    "teamReadiness": "Ready|Mostly Ready|Needs Help|Not Ready",
    "readinessScore": 0-100,
    "recommendations": [
        "Specific recommendation for the team"
    ],
    "learningResources": [
        {
            "skill": "Skill to learn",
            "resource": "Quick tutorial or documentation link concept",
            "timeToLearn": "X hours"
        }
    ]
}`;

    try {
        const result = await generateJSON(prompt);
        return {
            success: true,
            data: result
        };
    } catch (error) {
        console.error('Skill Checker Error:', error.message);
        return {
            success: false,
            error: error.message,
            data: {
                requiredSkills: [],
                availableSkills: projectData.teamSkills || [],
                skillGaps: [],
                teamReadiness: "Unknown",
                readinessScore: 50,
                recommendations: [],
                learningResources: []
            }
        };
    }
}

module.exports = { checkSkillReality };
