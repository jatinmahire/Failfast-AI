/**
 * PPT Analyzer Agent - Real AI Analysis
 * Uses Gemini AI to analyze actual presentation content
 */

const { generateJSON } = require('../config/gemini');
const { extractTextFromPPTX } = require('../utils/pptxExtractor');

/**
 * Analyze PPT using real Gemini AI
 * @param {string} filePath - Path to uploaded PPTX file
 * @param {number} actualSlideCount - Number of slides in presentation
 */
async function analyzePPT(filePath, actualSlideCount) {
    try {
        console.log(`🤖 Starting AI analysis of: ${filePath}`);

        // Extract text from PPTX
        const slides = await extractTextFromPPTX(filePath);

        // Prepare slide content for AI
        const slideContent = slides.map(s =>
            `[Slide ${s.slideNumber}]: ${s.content}`
        ).join('\n\n');

        console.log(`📝 Extracted ${slides.length} slides, sending to Gemini AI...`);

        //Create comprehensive AI prompt
        const prompt = `You are an expert hackathon judge evaluating a presentation for first-round screening (like Smart India Hackathon).

PRESENTATION CONTENT:
${slideContent}

EVALUATION TASK:
Analyze this ${slides.length}-slide presentation and provide a brutally honest, judge-level evaluation.

REQUIRED OUTPUT (return as valid JSON):
{
  "readinessScore": <number 0-100>,
  "verdict": {
    "label": "<Likely to Clear | Borderline | High Rejection Risk>",
    "color": "<green | yellow | red>"
  },
  "summary": "<brief overall assessment>",
  "slides": [
    {
      "slideNumber": <number>,
      "purpose": "<what this slide is supposed to do>",
      "status": "<Strong | Weak | Critical>",
      "judgeReaction": "<simulated first impression from judge>",
      "fixes": ["<specific improvement 1>", "<specific improvement 2>"]
    }
  ],
  "compliance": [
    {
      "section": "<section name>",
      "required": <true|false>,
      "status": "<Strong | Weak | Missing>",
      "suggestedTitle": "<title if missing, else null>"
    }
  ],
  "visualDiagnostics": {
    "textDensity": {
      "score": <number 0-100>,
      "warning": <true|false>,
      "message": "<assessment>"
    },
    "diagramCount": {
      "hasEnough": <true|false>,
      "message": "<assessment>"
    },
    "slideFatigue": {
      "risk": <true|false>,
      "message": "<assessment>"
    },
    "improvements": ["<suggestion 1>", "<suggestion 2>", "<suggestion 3>"]
  },
  "actionPlan": [
    {
      "priority": "<High | Medium | Low>",
      "action": "<what to do>",
      "impact": "<High | Medium | Low>"
    }
  ],
  "judgePersonas": [
    {
      "persona": "SIH Evaluator",
      "reaction": "<their assessment>",
      "focus": "Innovation & Feasibility"
    },
    {
      "persona": "Technical Judge",
      "reaction": "<their assessment>",
      "focus": "Technical Soundness"
    },
    {
      "persona": "Industry Mentor",
      "reaction": "<their assessment>",
      "focus": "Market Viability"
    }
  ]
}

EVALUATION CRITERIA:
1. Required sections: Problem Statement, Solution Overview, Technical Architecture, Team Credentials
2. Readiness Score: 75+ = Likely to Clear, 50-74 = Borderline, <50 = High Rejection Risk
3. Slide Status: Strong (meets expectations), Weak (needs improvement), Critical (major issues)
4. Be specific - reference actual content from the slides
5. Provide actionable fixes, not generic advice

Return ONLY valid JSON, no explanations.`;

        // Get AI analysis
        const analysis = await generateJSON(prompt);

        console.log(`✅ AI analysis complete! Score: ${analysis.readinessScore}`);

        // Add metadata
        analysis.filename = filePath.split('\\').pop();
        analysis.analyzedAt = new Date().toISOString();

        return analysis;

    } catch (error) {
        console.error('❌ AI analysis failed:', error);

        // Fallback to basic mock if AI fails
        console.log('⚠️ Falling back to mock analysis...');
        return generateMockAnalysis(filePath, actualSlideCount);
    }
}

/**
 * Fallback mock analysis if AI fails
 */
function generateMockAnalysis(filename, slideCount) {
    const count = slideCount || 8;

    return {
        filename: filename.split('\\').pop(),
        readinessScore: 65,
        verdict: { label: 'Borderline', color: 'yellow' },
        summary: 'AI analysis unavailable. Basic evaluation provided.',
        slides: Array.from({ length: count }, (_, i) => ({
            slideNumber: i + 1,
            purpose: `Slide ${i + 1}`,
            status: 'Weak',
            judgeReaction: 'Unable to analyze content',
            fixes: ['Enable AI analysis for detailed feedback']
        })),
        compliance: [],
        visualDiagnostics: {
            textDensity: { score: 50, warning: false, message: 'N/A' },
            diagramCount: { hasEnough: false, message: 'N/A' },
            slideFatigue: { risk: false, message: 'N/A' },
            improvements: ['Enable AI for specific suggestions']
        },
        actionPlan: [{
            priority: 'High',
            action: 'Fix AI connection to get detailed analysis',
            impact: 'High'
        }],
        judgePersonas: [{
            persona: 'System',
            reaction: 'AI analysis currently unavailable',
            focus: 'Technical Issue'
        }],
        analyzedAt: new Date().toISOString()
    };
}

module.exports = { analyzePPT };
