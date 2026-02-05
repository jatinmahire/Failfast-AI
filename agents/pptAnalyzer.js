/**
 * PPT Analyzer Agent - Fast Heuristic Mode
 * Provides instant analysis based on slide structure
 * No API calls - works offline and instantly
 */

const { extractTextFromPPTX } = require('../utils/pptxExtractor');

/**
 * Analyze PPT using fast heuristic analysis
 * @param {string} filePath - Path to uploaded PPTX file
 * @param {number} actualSlideCount - Number of slides in presentation
 */
async function analyzePPT(filePath, actualSlideCount) {
  try {
    console.log(`🤖 Starting FAST analysis of: ${filePath}`);

    // Extract text from PPTX
    let slides = [];
    let slideContent = '';

    try {
      slides = await extractTextFromPPTX(filePath);
      slideContent = slides.map(s => s.content).join(' ').toLowerCase();
      console.log(`📝 Extracted ${slides.length} slides`);
    } catch (err) {
      console.log('⚠️ Could not extract text, using structure analysis');
      slides = Array.from({ length: actualSlideCount || 8 }, (_, i) => ({
        slideNumber: i + 1,
        content: ''
      }));
    }

    const slideCount = slides.length || actualSlideCount || 8;

    // Analyze content for key sections
    const hasProbleStatement = slideContent.includes('problem') || slideContent.includes('challenge') || slideContent.includes('issue');
    const hasSolution = slideContent.includes('solution') || slideContent.includes('approach') || slideContent.includes('how we');
    const hasTechStack = slideContent.includes('technology') || slideContent.includes('stack') || slideContent.includes('architecture') || slideContent.includes('built with');
    const hasTeam = slideContent.includes('team') || slideContent.includes('members') || slideContent.includes('founder');
    const hasDemo = slideContent.includes('demo') || slideContent.includes('prototype') || slideContent.includes('working');
    const hasTimeline = slideContent.includes('timeline') || slideContent.includes('roadmap') || slideContent.includes('next steps');

    // Calculate readiness score
    let readinessScore = 40; // Base score
    if (hasProbleStatement) readinessScore += 15;
    if (hasSolution) readinessScore += 15;
    if (hasTechStack) readinessScore += 10;
    if (hasTeam) readinessScore += 5;
    if (hasDemo) readinessScore += 10;
    if (hasTimeline) readinessScore += 5;

    // Penalize for too few or too many slides
    if (slideCount < 5) readinessScore -= 10;
    if (slideCount > 15) readinessScore -= 5;

    readinessScore = Math.min(95, Math.max(25, readinessScore));

    // Determine verdict
    let verdict;
    if (readinessScore >= 75) {
      verdict = { label: 'Likely to Clear', color: 'green' };
    } else if (readinessScore >= 50) {
      verdict = { label: 'Borderline', color: 'yellow' };
    } else {
      verdict = { label: 'High Rejection Risk', color: 'red' };
    }

    // Generate slide analysis
    const slideAnalysis = slides.map((slide, index) => {
      const content = slide.content.toLowerCase();
      let purpose = 'Content Slide';
      let status = 'Weak';
      let judgeReaction = 'Standard slide content';
      let fixes = ['Add more specific details', 'Include visual elements'];

      // Detect slide purpose
      if (index === 0) {
        purpose = 'Title/Cover Slide';
        status = content.length > 10 ? 'Strong' : 'Weak';
        judgeReaction = 'First impression of your project';
        fixes = ['Make title compelling', 'Add tagline or value proposition'];
      } else if (content.includes('problem') || content.includes('challenge')) {
        purpose = 'Problem Statement';
        status = content.length > 50 ? 'Strong' : 'Weak';
        judgeReaction = 'Looking for clear pain point definition';
        fixes = ['Quantify the problem', 'Show who is affected'];
      } else if (content.includes('solution') || content.includes('approach')) {
        purpose = 'Solution Overview';
        status = content.length > 50 ? 'Strong' : 'Weak';
        judgeReaction = 'Evaluating your approach';
        fixes = ['Show how it solves the problem', 'Add demo screenshot'];
      } else if (content.includes('technology') || content.includes('architecture')) {
        purpose = 'Technical Architecture';
        status = 'Strong';
        judgeReaction = 'Checking technical feasibility';
        fixes = ['Include architecture diagram', 'Mention key technologies'];
      } else if (content.includes('team')) {
        purpose = 'Team Introduction';
        status = 'Strong';
        judgeReaction = 'Assessing team capability';
        fixes = ['Highlight relevant experience', 'Show roles clearly'];
      } else if (content.includes('demo') || content.includes('prototype')) {
        purpose = 'Demo/Prototype';
        status = 'Strong';
        judgeReaction = 'Most important - show it works!';
        fixes = ['Include screenshots', 'Prepare live demo'];
      } else if (index === slides.length - 1) {
        purpose = 'Conclusion/Call to Action';
        status = content.length > 20 ? 'Strong' : 'Weak';
        judgeReaction = 'Final impression';
        fixes = ['End with clear next steps', 'Add contact information'];
      }

      return {
        slideNumber: slide.slideNumber,
        purpose,
        status,
        judgeReaction,
        fixes
      };
    });

    // Compliance check
    const compliance = [
      { section: 'Problem Statement', required: true, status: hasProbleStatement ? 'Strong' : 'Missing', suggestedTitle: hasProbleStatement ? null : 'The Problem' },
      { section: 'Solution Overview', required: true, status: hasSolution ? 'Strong' : 'Missing', suggestedTitle: hasSolution ? null : 'Our Solution' },
      { section: 'Technical Architecture', required: true, status: hasTechStack ? 'Strong' : 'Weak', suggestedTitle: hasTechStack ? null : 'How We Built It' },
      { section: 'Team Info', required: false, status: hasTeam ? 'Strong' : 'Missing', suggestedTitle: hasTeam ? null : 'Meet Our Team' },
      { section: 'Demo/Prototype', required: true, status: hasDemo ? 'Strong' : 'Missing', suggestedTitle: hasDemo ? null : 'Live Demo' }
    ];

    // Visual diagnostics
    const avgContentLength = slides.reduce((sum, s) => sum + s.content.length, 0) / (slides.length || 1);
    const textDensity = Math.min(100, Math.round(avgContentLength / 5));

    const visualDiagnostics = {
      textDensity: {
        score: textDensity,
        warning: textDensity > 70,
        message: textDensity > 70 ? 'Too much text - use visuals' : textDensity < 30 ? 'Could add more detail' : 'Good balance'
      },
      diagramCount: {
        hasEnough: slideCount >= 6,
        message: slideCount >= 6 ? 'Adequate slide count' : 'Consider adding more slides'
      },
      slideFatigue: {
        risk: slideCount > 12,
        message: slideCount > 12 ? 'Too many slides may lose attention' : 'Slide count is appropriate'
      },
      improvements: [
        'Add architecture diagram',
        'Include demo screenshots',
        'Use bullet points instead of paragraphs'
      ]
    };

    // Action plan
    const actionPlan = [];
    if (!hasProbleStatement) actionPlan.push({ priority: 'High', action: 'Add clear problem statement slide', impact: 'High' });
    if (!hasSolution) actionPlan.push({ priority: 'High', action: 'Add solution overview slide', impact: 'High' });
    if (!hasTechStack) actionPlan.push({ priority: 'Medium', action: 'Add technical architecture slide', impact: 'Medium' });
    if (!hasDemo) actionPlan.push({ priority: 'High', action: 'Add demo/prototype screenshots', impact: 'High' });
    if (slideCount < 6) actionPlan.push({ priority: 'Medium', action: 'Expand presentation to 6-10 slides', impact: 'Medium' });

    if (actionPlan.length === 0) {
      actionPlan.push({ priority: 'Low', action: 'Polish visual design', impact: 'Medium' });
    }

    // Judge personas
    const judgePersonas = [
      {
        persona: 'SIH Evaluator',
        reaction: readinessScore >= 70 ? 'This looks well-structured and clear.' : readinessScore >= 50 ? 'Decent but needs more polish.' : 'Missing key sections - needs work.',
        focus: 'Innovation & Feasibility'
      },
      {
        persona: 'Technical Judge',
        reaction: hasTechStack ? 'Good technical foundation shown.' : 'Would like to see more technical details.',
        focus: 'Technical Soundness'
      },
      {
        persona: 'Industry Mentor',
        reaction: hasSolution && hasProbleStatement ? 'Clear problem-solution fit.' : 'Need clearer value proposition.',
        focus: 'Market Viability'
      }
    ];

    const analysis = {
      filename: filePath.split('\\').pop() || filePath.split('/').pop(),
      readinessScore,
      verdict,
      summary: `${slideCount}-slide presentation analyzed. ${verdict.label}. ${actionPlan.length > 0 ? `Top priority: ${actionPlan[0].action}` : 'Ready for submission!'}`,
      slides: slideAnalysis,
      compliance,
      visualDiagnostics,
      actionPlan,
      judgePersonas,
      analyzedAt: new Date().toISOString(),
      mode: 'heuristic'
    };

    console.log(`✅ Analysis complete! Score: ${readinessScore}`);
    return analysis;

  } catch (error) {
    console.error('❌ Analysis failed:', error);
    return generateFallbackAnalysis(filePath, actualSlideCount);
  }
}

/**
 * Fallback analysis if everything fails
 */
function generateFallbackAnalysis(filename, slideCount) {
  const count = slideCount || 8;

  return {
    filename: typeof filename === 'string' ? filename.split('\\').pop() : 'presentation.pptx',
    readinessScore: 55,
    verdict: { label: 'Borderline', color: 'yellow' },
    summary: `${count}-slide presentation. Add problem statement and solution slides for better score.`,
    slides: Array.from({ length: count }, (_, i) => ({
      slideNumber: i + 1,
      purpose: i === 0 ? 'Title Slide' : `Slide ${i + 1}`,
      status: 'Weak',
      judgeReaction: 'Could not analyze content',
      fixes: ['Add clear content', 'Include visuals']
    })),
    compliance: [
      { section: 'Problem Statement', required: true, status: 'Unknown', suggestedTitle: 'The Problem' },
      { section: 'Solution Overview', required: true, status: 'Unknown', suggestedTitle: 'Our Solution' }
    ],
    visualDiagnostics: {
      textDensity: { score: 50, warning: false, message: 'Analysis unavailable' },
      diagramCount: { hasEnough: true, message: 'Check manually' },
      slideFatigue: { risk: false, message: 'Check manually' },
      improvements: ['Add problem statement', 'Add solution overview', 'Include demo']
    },
    actionPlan: [
      { priority: 'High', action: 'Add clear problem statement', impact: 'High' },
      { priority: 'High', action: 'Add solution overview', impact: 'High' }
    ],
    judgePersonas: [
      { persona: 'SIH Evaluator', reaction: 'Needs more clarity', focus: 'Innovation & Feasibility' }
    ],
    analyzedAt: new Date().toISOString(),
    mode: 'fallback'
  };
}

module.exports = { analyzePPT };
