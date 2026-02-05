/**
 * Combined AI Analysis Agent
 * Generates DYNAMIC analysis based on user input
 */

const { generateJSON } = require('../config/gemini');

/**
 * Generate dynamic analysis based on project data
 * This creates realistic, varied results based on the actual project input
 */
function generateDynamicAnalysis(projectData) {
    const title = projectData.title || 'Untitled Project';
    const description = projectData.description || '';
    const techStack = projectData.techStack || [];
    const teamSkills = projectData.teamSkills || [];
    const timeLimit = projectData.timeLimit || 48;
    const survivalMode = projectData.survivalMode || false;
    const teamSize = projectData.teamSize || 2;
    const collegeMode = projectData.collegeMode || false;
    const projectDays = projectData.projectDays || null;

    // Calculate dynamic scores based on input
    const techComplexity = techStack.length * 8;
    const skillCoverage = teamSkills.length * 12;
    const timeRisk = timeLimit <= 24 ? 20 : (timeLimit <= 48 ? 10 : 0);
    const descriptionQuality = description.length > 100 ? 15 : (description.length > 50 ? 8 : 0);
    const teamBonus = Math.min(teamSize * 5, 20); // More team members = better, up to +20
    const collegePenalty = collegeMode ? 5 : 0; // Students may have less experience

    // Base score with variations based on input
    let baseScore = 50 + skillCoverage - techComplexity + descriptionQuality - timeRisk + teamBonus - collegePenalty;
    baseScore = Math.max(25, Math.min(90, baseScore)); // Clamp between 25-90

    // Determine risk level based on score
    const riskLevel = baseScore >= 70 ? 'Low' : (baseScore >= 50 ? 'Medium' : (baseScore >= 35 ? 'High' : 'Critical'));

    // Generate tech-specific risks
    const techRisks = [];
    if (techStack.includes('React') || techStack.includes('Vue') || techStack.includes('Angular')) {
        techRisks.push({
            category: 'Technical',
            title: 'Frontend Framework Complexity',
            description: `Using ${techStack.filter(t => ['React', 'Vue', 'Angular'].includes(t)).join('/')} requires careful state management`,
            severity: 'Medium',
            mitigation: 'Use simple state patterns, avoid over-engineering'
        });
    }
    if (techStack.includes('Node.js') || techStack.includes('Express')) {
        techRisks.push({
            category: 'Backend',
            title: 'API Development Time',
            description: 'Building a complete backend API takes significant time',
            severity: timeLimit <= 24 ? 'High' : 'Medium',
            mitigation: 'Start with mock data, implement real endpoints later'
        });
    }
    if (techStack.includes('MongoDB') || techStack.includes('PostgreSQL') || techStack.includes('MySQL')) {
        techRisks.push({
            category: 'Database',
            title: 'Database Schema Design',
            description: 'Database setup and schema design can delay development',
            severity: 'Medium',
            mitigation: 'Use simple schemas, add complexity only if time permits'
        });
    }
    if (techStack.includes('Machine Learning') || techStack.includes('AI') || techStack.includes('TensorFlow')) {
        techRisks.push({
            category: 'AI/ML',
            title: 'ML Model Complexity',
            description: 'Machine learning models require significant tuning time',
            severity: 'High',
            mitigation: 'Use pre-trained models or APIs instead of training from scratch'
        });
    }

    // Add default risks if none generated
    if (techRisks.length === 0) {
        techRisks.push({
            category: 'Technical',
            title: 'Integration Complexity',
            description: 'Connecting different technologies requires careful planning',
            severity: 'Medium',
            mitigation: 'Start with core integration first, add features later'
        });
    }

    // Time-based risks
    if (timeLimit <= 24) {
        techRisks.push({
            category: 'Time',
            title: 'Extremely Tight Deadline',
            description: `Only ${timeLimit} hours to complete - very aggressive timeline`,
            severity: 'Critical',
            mitigation: 'Cut scope drastically, focus on ONE core feature only'
        });
    } else if (timeLimit <= 48) {
        techRisks.push({
            category: 'Time',
            title: 'Tight Schedule',
            description: `${timeLimit} hours is challenging - prioritization is key`,
            severity: 'High',
            mitigation: 'Create strict MVP checklist, avoid feature creep'
        });
    }

    // Team size risks
    if (teamSize === 1) {
        techRisks.push({
            category: 'Team',
            title: 'Solo Developer',
            description: 'Working alone means no backup if you get stuck',
            severity: 'High',
            mitigation: 'Focus on your strengths, use no-code tools for weak areas'
        });
    } else if (teamSize >= 5) {
        techRisks.push({
            category: 'Team',
            title: 'Large Team Coordination',
            description: `Managing ${teamSize} people requires clear task division`,
            severity: 'Medium',
            mitigation: 'Define clear roles day 1, use a shared task board'
        });
    }

    // College mode specific risks
    if (collegeMode && projectDays) {
        techRisks.push({
            category: 'Schedule',
            title: 'College Project Timeline',
            description: `${projectDays}-day project alongside classes requires discipline`,
            severity: projectDays <= 3 ? 'High' : 'Medium',
            mitigation: 'Block 2-4 hours daily, communicate with teammates early'
        });
    }

    // Skill gap analysis
    const skillGaps = [];
    const frontendSkills = ['Frontend Dev', 'UI/UX', 'React', 'CSS'];
    const backendSkills = ['Backend Dev', 'Node.js', 'Database', 'API'];
    const hasFrontend = teamSkills.some(s => frontendSkills.some(fs => s.includes(fs)));
    const hasBackend = teamSkills.some(s => backendSkills.some(bs => s.includes(bs)));

    if (!hasFrontend && techStack.some(t => ['React', 'Vue', 'Angular', 'HTML', 'CSS'].includes(t))) {
        skillGaps.push({
            skill: 'Frontend Development',
            importance: 'Critical',
            workaround: 'Use UI component libraries like Tailwind UI or DaisyUI'
        });
    }
    if (!hasBackend && techStack.some(t => ['Node.js', 'Express', 'MongoDB', 'PostgreSQL'].includes(t))) {
        skillGaps.push({
            skill: 'Backend Development',
            importance: 'Important',
            workaround: 'Use BaaS like Firebase or Supabase to simplify backend'
        });
    }

    // Generate survival tasks based on project
    const survivalTasks = [
        {
            task: `Build core ${title} functionality`,
            description: 'The one feature that proves your concept works',
            timeEstimate: `${Math.floor(timeLimit * 0.4)} hours`
        },
        {
            task: 'Create demo flow script',
            description: 'Plan exactly what you\'ll show to judges',
            timeEstimate: '1 hour'
        },
        {
            task: 'Polish visible UI elements',
            description: 'Make the demo path look professional',
            timeEstimate: `${Math.floor(timeLimit * 0.15)} hours`
        }
    ];

    if (survivalMode) {
        survivalTasks.unshift({
            task: 'Define absolute MVP scope',
            description: 'Cut everything except the core value proposition',
            timeEstimate: '30 mins'
        });
    }

    // Generate judge perspective based on project
    const judgeVerdict = baseScore >= 70 ? 'Promising' : (baseScore >= 50 ? 'Needs Work' : 'High Risk');
    const winPotential = baseScore >= 75 ? 'High' : (baseScore >= 55 ? 'Medium' : 'Low');

    return {
        timestamp: new Date().toISOString(),
        projectData: projectData,
        overallScore: baseScore,
        riskLevel: riskLevel,
        riskAnalysis: {
            summary: `Your project "${title}" has ${riskLevel.toLowerCase()} risk. ${description.substring(0, 50)}...`,
            overallRiskLevel: riskLevel,
            riskScore: 100 - baseScore,
            topConcern: techRisks.length > 0 ? techRisks[0].title : 'Time management',
            risks: techRisks.slice(0, 4)
        },
        failureSimulation: {
            scenarios: [
                {
                    title: 'Demo Day Crash',
                    probability: timeLimit <= 24 ? 'High' : 'Medium',
                    trigger: 'Untested edge case during live demo',
                    prevention: 'Run full demo rehearsal 2 hours before'
                },
                {
                    title: 'Feature Incomplete',
                    probability: techStack.length > 3 ? 'High' : 'Medium',
                    trigger: 'Underestimated development time',
                    prevention: 'Have working fallback for each feature'
                }
            ]
        },
        recoverySolutions: {
            strategies: [
                {
                    name: 'MVP First Approach',
                    icon: 'rocket',
                    priority: 'High',
                    description: `Focus on core ${title} functionality before anything else`,
                    timeRequired: '2 hours',
                    steps: ['Identify the ONE core feature', 'Build minimum version', 'Test thoroughly']
                },
                {
                    name: 'Smart Faking',
                    icon: 'magic_button',
                    priority: 'Medium',
                    description: 'Use mock data for complex features that aren\'t ready',
                    timeRequired: '1 hour',
                    steps: ['Identify complex features', 'Create realistic mock data', 'Add polish to visible parts']
                }
            ],
            quickWins: [
                { action: 'Add loading spinners', benefit: 'Makes app feel responsive' },
                { action: 'Use pre-built UI components', benefit: 'Saves hours of styling work' },
                { action: 'Prepare offline backup demo', benefit: 'Safety net if live demo fails' }
            ],
            thingsToRemove: survivalMode ?
                ['User authentication', 'Admin panel', 'Settings page', 'Complex animations'] :
                ['Admin dashboard', 'Advanced settings']
        },
        skillCheck: {
            teamReadiness: skillGaps.length === 0 ? 'Ready' : (skillGaps.length === 1 ? 'Mostly Ready' : 'Needs Help'),
            readinessScore: Math.max(40, 90 - (skillGaps.length * 20)),
            skillGaps: skillGaps
        },
        survivalPlan: {
            survivalScore: baseScore - 5,
            coreFeaturesOnly: [
                `Core ${title} feature`,
                'Basic user interface',
                'Demo-ready flow'
            ],
            skipEntirely: ['User accounts', 'Settings page', 'Complex filters', 'Analytics'],
            fakeForDemo: ['Background calculations', 'Third-party integrations', 'Real-time updates'],
            survivalTasks: survivalTasks
        },
        judgePerspective: {
            overallVerdict: judgeVerdict,
            winningPotential: winPotential,
            judgeScores: {
                business: Math.max(30, baseScore + Math.floor(Math.random() * 15) - 7),
                technical: Math.max(30, baseScore + Math.floor(Math.random() * 15) - 7),
                product: Math.max(30, baseScore + Math.floor(Math.random() * 15) - 7),
                average: baseScore
            },
            vcJudge: {
                name: 'Sarah Chen',
                role: 'VC Partner',
                feedback: `"${title}" shows ${judgeVerdict === 'Promising' ? 'good potential' : 'some promise'}. ${baseScore >= 70 ? 'The concept is solid - focus on execution.' :
                    baseScore >= 50 ? 'Would want to see clearer differentiation and faster MVP.' :
                        'Needs significant focus - prioritize ruthlessly.'
                    }`
            },
            killQuestion: techStack.length > 3 ?
                'How will you complete all these features in the given time?' :
                `What makes "${title}" different from existing solutions?`,
            whatWouldMakeThisWin: [
                'Live working demo (not mockups)',
                'Clear problem-solution fit',
                baseScore < 60 ? 'Simplified, focused scope' : 'Polished user experience'
            ]
        },
        pipelineStatus: {
            riskAnalysis: 'complete',
            mode: 'dynamic'
        }
    };
}

/**
 * Run complete analysis - tries API first, falls back to dynamic demo
 */
async function runAnalysisPipeline(projectData) {
    console.log('🚀 Starting AI Analysis...');
    console.log(`📊 Project: ${projectData.title}`);
    console.log(`📦 Tech Stack: ${projectData.techStack?.join(', ')}`);
    console.log(`👥 Team Skills: ${projectData.teamSkills?.join(', ')}`);
    console.log(`⏱️  Time Limit: ${projectData.timeLimit} hours`);

    const prompt = `Analyze this hackathon project and return JSON:

PROJECT: "${projectData.title}"
DESCRIPTION: ${projectData.description}
TECH: ${projectData.techStack?.join(', ') || 'Not specified'}
SKILLS: ${projectData.teamSkills?.join(', ') || 'Not specified'}
TIME: ${projectData.timeLimit} hours

Return JSON with: overallScore (0-100), riskLevel, riskAnalysis (with risks array), skillCheck, survivalPlan, judgePerspective`;

    try {
        console.log('📤 Calling AI API...');
        // Use only 2 retries for faster fallback if rate limited
        const analysisData = await generateJSON(prompt, 2);
        console.log('✅ AI Analysis complete!');

        return {
            timestamp: new Date().toISOString(),
            projectData: projectData,
            ...analysisData,
            pipelineStatus: { riskAnalysis: 'complete', mode: 'ai' }
        };
    } catch (error) {
        console.error('❌ API Error:', error.message);
        console.log('📦 Generating dynamic analysis based on input...');

        // Generate dynamic analysis based on the actual project data
        return generateDynamicAnalysis(projectData);
    }
}

module.exports = { runAnalysisPipeline };
