/**
 * Chat Mentor Agent
 * Generates DYNAMIC responses based on project data and analysis results
 */

const { generateContent } = require('../config/gemini');

/**
 * Generate a dynamic chat response based on the actual project context
 */
async function generateChatResponse(userMessage, projectData, analysisResults, chatHistory = []) {
    const contextSummary = buildContextSummary(projectData, analysisResults);

    const prompt = `You are an AI Project Mentor for hackathon teams. Answer based on this context:

${contextSummary}

User question: ${userMessage}

Give a helpful, concise answer (2-3 sentences). Be encouraging but honest. Reference specific details from this project.`;

    try {
        const response = await generateContent(prompt);
        return response.trim();
    } catch (error) {
        console.error('Chat API Error:', error.message);
        console.log('📦 Generating dynamic response based on context...');

        // Generate contextual response based on the actual data
        return generateDynamicResponse(userMessage, projectData, analysisResults);
    }
}

/**
 * Generate a dynamic response based on actual project data
 */
function generateDynamicResponse(userMessage, projectData, analysisResults) {
    const msg = userMessage.toLowerCase();
    const title = projectData?.title || 'your project';
    const score = analysisResults?.overallScore || 50;
    const riskLevel = analysisResults?.riskLevel || 'Medium';
    const techStack = projectData?.techStack || [];
    const timeLimit = projectData?.timeLimit || 48;
    const topRisks = analysisResults?.riskAnalysis?.risks || [];
    const skillGaps = analysisResults?.skillCheck?.skillGaps || [];
    const survivalTasks = analysisResults?.survivalPlan?.survivalTasks || [];
    const thingsToRemove = analysisResults?.recoverySolutions?.thingsToRemove || [];
    const killQuestion = analysisResults?.judgePerspective?.killQuestion || '';

    // Risk-related questions
    if (msg.includes('risk') || msg.includes('why') || msg.includes('problem')) {
        if (topRisks.length > 0) {
            const risk = topRisks[0];
            return `Your main risk for "${title}" is: **${risk.title}** (${risk.severity} severity). ${risk.description}. To fix this: ${risk.mitigation}. ${riskLevel === 'High' || riskLevel === 'Critical'
                    ? 'I recommend addressing this immediately before adding new features.'
                    : 'This is manageable if you stay focused.'
                }`;
        }
        return `With ${timeLimit} hours and ${techStack.length} technologies, your main risk is time management. Focus on your core feature for "${title}" and avoid scope creep.`;
    }

    // Remove/cut questions
    if (msg.includes('remove') || msg.includes('cut') || msg.includes('skip') || msg.includes('drop')) {
        if (thingsToRemove.length > 0) {
            return `For "${title}", I recommend removing these features to save time: **${thingsToRemove.slice(0, 3).join(', ')}**. These are nice-to-haves that won't impact your demo. Focus instead on your core value proposition and make that work flawlessly.`;
        }
        return `Consider removing user authentication, admin panels, and complex settings from "${title}". Use mock data where possible, and focus on the ONE feature that demonstrates your idea works.`;
    }

    // Explain/simple questions
    if (msg.includes('simple') || msg.includes('explain') || msg.includes('summary') || msg.includes('what')) {
        return `**"${title}" Summary:** Your survival score is ${score}% with ${riskLevel} risk. ${score >= 70 ? 'You\'re in good shape!' :
                score >= 50 ? 'Focus on your priorities and you can make it.' :
                    'You need to simplify scope significantly.'
            } You have ${timeLimit} hours using ${techStack.slice(0, 3).join(', ')}${techStack.length > 3 ? ' and more' : ''}. Your top priority should be: ${survivalTasks[0]?.task || 'building the core feature'}.`;
    }

    // Improve/score questions
    if (msg.includes('improve') || msg.includes('score') || msg.includes('better') || msg.includes('increase')) {
        const improvements = [];
        if (score < 70) improvements.push('simplify your tech stack');
        if (skillGaps.length > 0) improvements.push(`address the ${skillGaps[0].skill} gap`);
        if (timeLimit <= 24) improvements.push('cut scope to absolute minimum');
        improvements.push('practice your demo 3+ times');

        return `To improve your ${score}% score for "${title}": ${improvements.slice(0, 3).join(', ')}. ${score >= 70 ? 'You\'re already in good shape - focus on polish and demo practice.' :
                'The biggest impact will come from ruthless prioritization.'
            }`;
    }

    // Judge/presentation questions
    if (msg.includes('judge') || msg.includes('present') || msg.includes('pitch') || msg.includes('demo')) {
        return `For your "${title}" demo: Judges will likely ask: "${killQuestion}". Prepare a confident answer! Your ${analysisResults?.judgePerspective?.winningPotential || 'Medium'
            } winning potential means you should focus on: 1) A working live demo, 2) Clear problem statement, 3) Why your solution is unique.`;
    }

    // Skills/team questions
    if (msg.includes('skill') || msg.includes('team') || msg.includes('ready') || msg.includes('we')) {
        const readiness = analysisResults?.skillCheck?.teamReadiness || 'Unknown';
        if (skillGaps.length > 0) {
            const gap = skillGaps[0];
            return `Your team is "${readiness}" for "${title}". Main gap: **${gap.skill}** (${gap.importance}). Workaround: ${gap.workaround}. Don't let this block you - use the suggested workaround and keep moving.`;
        }
        return `Your team looks ready for "${title}"! You have the skills covered. Focus on execution and time management rather than learning new technologies.`;
    }

    // Time questions
    if (msg.includes('time') || msg.includes('hour') || msg.includes('schedule') || msg.includes('plan')) {
        return `With ${timeLimit} hours for "${title}": Spend 60% on core feature, 20% on polish, 20% on demo prep. ${timeLimit <= 24 ? 'This is very tight - cut everything non-essential immediately!' :
                timeLimit <= 48 ? 'Challenging but doable - avoid distractions and scope creep.' :
                    'You have decent time - use it wisely and don\'t overengineer.'
            }`;
    }

    // Default contextual response
    return `I'm analyzing "${title}" - a ${riskLevel.toLowerCase()} risk project with ${score}% survival score. You're using ${techStack.slice(0, 2).join(' and ')} with ${timeLimit} hours. Ask me about: risks, what to remove, how to improve your score, or demo tips!`;
}

function buildContextSummary(projectData, analysisResults) {
    const sections = [];

    sections.push(`PROJECT: "${projectData?.title || 'Untitled'}"`);
    sections.push(`DESCRIPTION: ${projectData?.description || 'Not specified'}`);
    sections.push(`TECH STACK: ${projectData?.techStack?.join(', ') || 'Not specified'}`);
    sections.push(`TIME LIMIT: ${projectData?.timeLimit || 48} hours`);
    sections.push(`OVERALL SCORE: ${analysisResults?.overallScore || 50}%`);
    sections.push(`RISK LEVEL: ${analysisResults?.riskLevel || 'Medium'}`);

    if (analysisResults?.riskAnalysis?.topConcern) {
        sections.push(`TOP CONCERN: ${analysisResults.riskAnalysis.topConcern}`);
    }

    if (analysisResults?.riskAnalysis?.risks?.length > 0) {
        sections.push(`RISKS: ${analysisResults.riskAnalysis.risks.map(r => r.title).join(', ')}`);
    }

    if (analysisResults?.skillCheck?.skillGaps?.length > 0) {
        sections.push(`SKILL GAPS: ${analysisResults.skillCheck.skillGaps.map(g => g.skill).join(', ')}`);
    }

    if (analysisResults?.survivalPlan?.coreFeaturesOnly) {
        sections.push(`CORE FEATURES: ${analysisResults.survivalPlan.coreFeaturesOnly.join(', ')}`);
    }

    if (analysisResults?.judgePerspective?.killQuestion) {
        sections.push(`JUDGE WILL ASK: ${analysisResults.judgePerspective.killQuestion}`);
    }

    return sections.join('\n');
}

module.exports = { generateChatResponse };
