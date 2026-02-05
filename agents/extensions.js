/**
 * FailFast AI - Extension Features
 * 6 Optional modular features that enhance the core analysis
 */

const { generateJSON } = require('../config/gemini');

// ============================================
// FEATURE 1: DEMO DAY SURVIVAL MODE
// ============================================

/**
 * Generate last-minute actionable commands when time is low
 * Triggers when timeRemaining <= 24 hours OR survival mode enabled
 */
function generateDemoSurvivalPlan(projectData, analysisResults) {
    const title = projectData.title || 'Project';
    const timeLimit = projectData.timeLimit || 48;
    const survivalMode = projectData.survivalMode || false;
    const riskScore = analysisResults.overallScore || 50;
    const techStack = projectData.techStack || [];

    // Determine if survival mode should activate
    const shouldActivate = survivalMode || timeLimit <= 24;

    if (!shouldActivate) {
        return { activated: false, reason: 'Not in survival mode' };
    }

    // Generate features to remove (complex ones)
    const featuresToRemove = [];
    if (techStack.includes('Machine Learning') || techStack.includes('AI')) {
        featuresToRemove.push('Custom ML model training - use pre-trained API instead');
    }
    if (techStack.includes('MongoDB') || techStack.includes('PostgreSQL')) {
        featuresToRemove.push('Database migrations - use simple JSON storage');
    }
    featuresToRemove.push('User authentication - hardcode demo user');
    featuresToRemove.push('Settings/preferences page');
    featuresToRemove.push('Admin dashboard');

    // Features to fake
    const featuresToFake = [
        'Real-time notifications - use setTimeout popups',
        'Payment processing - show success modal',
        'Email sending - log to console',
        'Third-party API integrations - use mock data',
        'Analytics dashboard - static charts'
    ];

    // Features to polish (demo-visible)
    const featuresToPolish = [
        `Core ${title} functionality - this is your demo star`,
        'Landing/hero section - judges see this first',
        'Primary user flow - practice this 10 times',
        'Loading states and transitions - makes app feel premium',
        'Error states - show graceful fallbacks'
    ];

    // One-line demo narrative
    const narratives = [
        `"${title} solves [problem] by [solution] - watch as I show you the magic in 60 seconds."`,
        `"Imagine you're a [user type] facing [problem]. ${title} changes everything - let me show you."`,
        `"We built ${title} because [problem] affects millions. Here's how we fix it."`,
        `"${title}: From problem to solution in one click. Watch this.""`
    ];
    const narrative = narratives[Math.floor(Math.random() * narratives.length)];

    // Emergency fallback plan
    const emergencyFallback = {
        title: 'If Demo Crashes',
        steps: [
            '1. Stay calm - judges have seen crashes before',
            '2. Switch to backup: recorded video or screenshots',
            '3. Explain what SHOULD happen with confidence',
            '4. Emphasize the problem you solve, not the bug',
            '5. Ask: "Would you like me to explain the architecture instead?"'
        ],
        backupAssets: [
            'Pre-record a 2-minute demo video',
            'Take 5-10 key screenshots of working features',
            'Prepare a simple architecture diagram',
            'Have your pitch ready without the demo'
        ]
    };

    return {
        activated: true,
        timeRemaining: timeLimit,
        survivalScore: Math.max(20, riskScore - 10),
        featuresToRemove: featuresToRemove.slice(0, 5),
        featuresToFake: featuresToFake.slice(0, 4),
        featuresToPolish: featuresToPolish.slice(0, 4),
        demoNarrative: narrative,
        emergencyFallback: emergencyFallback,
        criticalTip: timeLimit <= 12 
            ? '🚨 CRITICAL: You have less than 12 hours. Pick ONE feature and make it perfect.'
            : '⚠️ Focus mode: Eliminate all distractions. Every hour counts.'
    };
}

// ============================================
// FEATURE 2: JUDGE ATTACK SIMULATOR
// ============================================

/**
 * Simulate aggressive judge questioning with 4 personas
 */
function simulateJudgeAttack(projectData, analysisResults) {
    const title = projectData.title || 'Project';
    const techStack = projectData.techStack || [];
    const description = projectData.description || '';
    const riskLevel = analysisResults.riskLevel || 'Medium';
    const timeLimit = projectData.timeLimit || 48;

    const judges = [
        {
            id: 'technical',
            name: 'Dr. Alex Chen',
            role: 'Technical Judge (Ex-Google Staff Engineer)',
            avatar: 'AC',
            color: 'blue',
            icon: 'code',
            questions: [
                {
                    question: `How does ${title} handle 10,000 concurrent users? What's your scaling strategy?`,
                    idealAnswer: `We've designed ${title} with horizontal scaling in mind. For the hackathon, we're using [tech], but our architecture supports load balancing and can spin up additional instances. We've tested with simulated load and identified the bottlenecks.`,
                    redFlag: 'Saying "we haven\'t thought about scaling yet" - shows lack of production thinking'
                },
                {
                    question: `What happens when ${techStack[0] || 'your main dependency'} has an outage? Do you have fallbacks?`,
                    idealAnswer: 'We have graceful degradation built in. If the API fails, we show cached data and queue requests for retry. Users see a friendly message, not a crash.',
                    redFlag: 'No error handling strategy - single point of failure concern'
                },
                {
                    question: 'Walk me through your most complex technical decision and why you made it.',
                    idealAnswer: 'The biggest decision was [specific choice]. We chose this because [reasoning]. The tradeoff was [downside], but given our timeline and goals, this was optimal.',
                    redFlag: 'Not being able to explain WHY you chose a technology'
                }
            ]
        },
        {
            id: 'business',
            name: 'Sarah Williams',
            role: 'Business Judge (VC Partner)',
            avatar: 'SW',
            color: 'green',
            icon: 'trending_up',
            questions: [
                {
                    question: `Who exactly is paying for ${title}? What's the revenue model?`,
                    idealAnswer: 'Our primary customers are [specific segment]. We plan to monetize through [model]. Similar products charge $X-Y, and our initial research shows willingness to pay.',
                    redFlag: 'Saying "anyone can use it" - too broad, shows lack of market focus'
                },
                {
                    question: 'Why hasn\'t anyone built this before? What do you know that others don\'t?',
                    idealAnswer: 'Actually, [competitor] tried, but failed because [reason]. Our insight is [unique angle]. Our team has [unfair advantage].',
                    redFlag: 'Not knowing your competition exists - kills credibility'
                },
                {
                    question: `If I gave you $100K today for ${title}, how would you spend it?`,
                    idealAnswer: '40% on engineering to build [specific features], 30% on customer acquisition through [channels], 20% on user research, 10% buffer. We\'d hit [milestone] in 6 months.',
                    redFlag: 'No clear priorities or unrealistic spending plans'
                }
            ]
        },
        {
            id: 'scalability',
            name: 'Marcus Johnson',
            role: 'Scalability Judge (Ex-AWS Architect)',
            avatar: 'MJ',
            color: 'orange',
            icon: 'speed',
            questions: [
                {
                    question: 'What\'s your database schema? How will it perform with 1 million records?',
                    idealAnswer: 'We use [database] with indexes on [key fields]. We\'ve designed for [data pattern]. At scale, we\'d add read replicas and consider sharding. Current schema handles our MVP needs.',
                    redFlag: 'NoSQL for relational data or vice versa without good reasoning'
                },
                {
                    question: `${title} needs to work globally. How do you handle latency for users in Asia?`,
                    idealAnswer: 'We\'d deploy edge workers/CDN for static content. For dynamic data, we\'d add regional read replicas. Currently scoped to [region] for MVP, but architecture supports multi-region.',
                    redFlag: 'Never considering international users - limited vision'
                },
                {
                    question: 'How long does your slowest API call take? What have you done to optimize it?',
                    idealAnswer: 'Our slowest call is [endpoint] at ~Xms. We\'ve optimized by adding caching, reducing payload size, and lazy loading. We measure response times in development.',
                    redFlag: 'No performance awareness or testing'
                }
            ]
        },
        {
            id: 'ethics',
            name: 'Dr. Maya Patel',
            role: 'Ethics/Privacy Judge (Data Rights Advocate)',
            avatar: 'MP',
            color: 'purple',
            icon: 'security',
            questions: [
                {
                    question: `What data does ${title} collect and how do you protect it?`,
                    idealAnswer: 'We collect only [minimal data list]. Data is encrypted at rest and in transit. We\'re GDPR-aware with delete functionality. No selling data to third parties.',
                    redFlag: 'Collecting everything "just in case" - privacy nightmare'
                },
                {
                    question: 'What happens if your AI makes a wrong prediction that harms a user?',
                    idealAnswer: 'We include confidence scores and disclaimers. Critical decisions require human confirmation. We have feedback loops to improve accuracy. Users can appeal/override.',
                    redFlag: 'Full automation without safety nets in high-stakes scenarios'
                },
                {
                    question: `Could ${title} be misused? What safeguards do you have?`,
                    idealAnswer: 'We\'ve identified [misuse scenarios]. Safeguards include rate limiting, content moderation, and terms of service enforcement. We log suspicious activity.',
                    redFlag: 'Never considering misuse - naive about bad actors'
                }
            ]
        }
    ];

    return {
        judges: judges,
        overallTip: 'Answer confidently but honestly. "Great question, here\'s what we know..." is better than making things up.',
        prepTime: `Spend ${Math.min(30, timeLimit * 0.1)} minutes practicing answers out loud`
    };
}

// ============================================
// FEATURE 3: PROJECT PIVOT GENERATOR
// ============================================

/**
 * Generate pivot suggestions for weak projects
 * Triggers when riskScore < 45
 */
function generatePivots(projectData, analysisResults) {
    const title = projectData.title || 'Project';
    const description = projectData.description || '';
    const techStack = projectData.techStack || [];
    const riskScore = analysisResults.overallScore || 50;

    // Only activate for struggling projects
    if (riskScore >= 45) {
        return { activated: false, reason: 'Project score is healthy, no pivot needed' };
    }

    // Generate context-aware pivots
    const pivots = [
        {
            name: 'The Simplifier',
            icon: 'filter_alt',
            color: 'blue',
            whatStays: [
                `Core idea of ${title}`,
                `Your ${techStack[0] || 'main technology'} implementation`,
                'Team expertise and skills',
                'Problem understanding'
            ],
            whatChanges: [
                'Reduce scope by 70% - ONE feature only',
                'Remove all "nice to have" features',
                'Focus on single user type',
                'Cut integrations to essentials'
            ],
            newProblemStatement: `Instead of solving everything, ${title} now solves [specific pain point] for [specific user] in [specific moment].`,
            whySafer: 'Smaller scope = higher quality = better demo. Judges prefer polished simple over broken complex.',
            effort: 'Low - mostly removing code'
        },
        {
            name: 'The Audience Flip',
            icon: 'swap_horiz',
            color: 'green',
            whatStays: [
                'Core technology built',
                'UI/UX components',
                'Data models',
                'Team skills'
            ],
            whatChanges: [
                'Target different user segment',
                'Reframe the value proposition',
                'Adjust pricing/business model',
                'Change marketing messaging'
            ],
            newProblemStatement: `Same technology, new audience: ${title} for [B2B instead of B2C] OR [professionals instead of consumers].`,
            whySafer: 'Enterprise/B2B problems often have clearer value and judges love business potential.',
            effort: 'Medium - messaging and flow changes'
        },
        {
            name: 'The Tool Pivot',
            icon: 'build',
            color: 'orange',
            whatStays: [
                'Technical implementation',
                'API/backend work',
                'Data processing logic',
                'Architecture'
            ],
            whatChanges: [
                'From end-user app to developer tool',
                'From product to API/SDK',
                'From B2C to B2D (developers)',
                'Documentation becomes the demo'
            ],
            newProblemStatement: `${title} becomes an API/tool that lets OTHER developers build [category] apps faster.`,
            whySafer: 'Developer tools are easier to demo (just show docs + code examples) and highly valued by tech judges.',
            effort: 'Medium-High - requires documentation focus'
        }
    ];

    return {
        activated: true,
        currentScore: riskScore,
        urgencyLevel: riskScore < 30 ? 'CRITICAL' : 'HIGH',
        pivots: pivots,
        recommendation: riskScore < 30 
            ? 'Your project is at high risk. Strongly consider The Simplifier pivot immediately.'
            : 'Your project needs help. Review these pivots and pick one that resonates.',
        timeToDecide: '30 minutes max - then commit fully'
    };
}

// ============================================
// FEATURE 4: HACKATHON SCORE PREDICTOR
// ============================================

/**
 * Predict judge scoring impact across 5 categories
 */
function predictHackathonScore(projectData, analysisResults) {
    const title = projectData.title || 'Project';
    const description = projectData.description || '';
    const techStack = projectData.techStack || [];
    const teamSkills = projectData.teamSkills || [];
    const riskScore = analysisResults.overallScore || 50;
    const timeLimit = projectData.timeLimit || 48;

    // Calculate category scores
    const categories = {
        innovation: {
            name: 'Innovation',
            icon: 'lightbulb',
            current: Math.min(100, riskScore + (description.length > 200 ? 10 : 0)),
            explanation: 'How novel is your approach? Are you solving a problem in a new way?',
            improvements: [
                'Highlight what makes your solution unique',
                'Research competitors and differentiate clearly',
                'Add one "wow factor" feature'
            ]
        },
        technical: {
            name: 'Technical Depth',
            icon: 'code',
            current: Math.min(100, riskScore + (techStack.length * 5)),
            explanation: 'How sophisticated is your implementation? Quality over complexity.',
            improvements: [
                'Clean, well-structured code',
                'Proper error handling throughout',
                'Add meaningful technical challenges you solved'
            ]
        },
        feasibility: {
            name: 'Feasibility',
            icon: 'check_circle',
            current: Math.min(100, riskScore + (timeLimit > 48 ? 10 : -5) + (teamSkills.length * 5)),
            explanation: 'Can this actually be built and maintained? Is the scope realistic?',
            improvements: [
                'Reduce scope to core functionality',
                'Show working prototype, not slides',
                'Demonstrate team capability match'
            ]
        },
        impact: {
            name: 'Impact',
            icon: 'public',
            current: Math.min(100, riskScore + (description.length > 300 ? 15 : 5)),
            explanation: 'How many people does this help? How significant is the problem?',
            improvements: [
                'Quantify the problem (X million affected)',
                'Show clear before/after user journey',
                'Connect to broader social/economic impact'
            ]
        },
        presentation: {
            name: 'Presentation',
            icon: 'slideshow',
            current: Math.min(100, 60 + Math.floor(Math.random() * 20)),
            explanation: 'How well did you communicate your vision? Demo quality matters.',
            improvements: [
                'Practice demo 5+ times',
                'Prepare for technical failures',
                'Keep it under 3 minutes, make every second count'
            ]
        }
    };

    // Calculate optimized scores
    Object.keys(categories).forEach(key => {
        categories[key].optimized = Math.min(100, categories[key].current + 15);
    });

    const currentAverage = Math.round(
        Object.values(categories).reduce((sum, cat) => sum + cat.current, 0) / 5
    );
    const optimizedAverage = Math.round(
        Object.values(categories).reduce((sum, cat) => sum + cat.optimized, 0) / 5
    );

    return {
        categories: categories,
        currentTotal: currentAverage,
        optimizedTotal: optimizedAverage,
        potentialGain: optimizedAverage - currentAverage,
        verdict: currentAverage >= 70 ? 'Strong Contender' : 
                 currentAverage >= 50 ? 'Needs Polish' : 'At Risk',
        topPriority: Object.entries(categories)
            .sort((a, b) => a[1].current - b[1].current)[0][1].name
    };
}

// ============================================
// FEATURE 5: DEMO STORY BUILDER
// ============================================

/**
 * Auto-generate demo narration scripts
 */
function buildDemoStory(projectData) {
    const title = projectData.title || 'Your Project';
    const description = projectData.description || 'solves an important problem';
    const techStack = projectData.techStack || ['modern technology'];
    const timeLimit = projectData.timeLimit || 48;

    // Extract key phrases from description
    const descWords = description.split(' ').slice(0, 15).join(' ');

    const demoStory = {
        thirtySecondPitch: {
            title: '30-Second Elevator Pitch',
            icon: 'timer',
            script: `"Every day, [target users] struggle with [problem]. Existing solutions are [inadequate because]. That's why we built ${title}. In just ${timeLimit} hours, we created a [solution type] that [key benefit]. Let me show you how it works in 30 seconds."`,
            tips: [
                'Speak slowly and clearly',
                'Make eye contact with judges',
                'End with confidence, not questions'
            ]
        },
        twoMinuteDemo: {
            title: '2-Minute Demo Flow',
            icon: 'play_circle',
            sections: [
                {
                    time: '0:00-0:20',
                    action: 'Hook & Problem',
                    script: `"Imagine you're a [user]. You need to [do something], but [pain point]. Frustrating, right? ${title} fixes this."`
                },
                {
                    time: '0:20-0:45',
                    action: 'Show Solution',
                    script: `"Watch this. I'll [action 1], then [action 2]. Notice how ${title} automatically [key feature]. That's the magic."`
                },
                {
                    time: '0:45-1:15',
                    action: 'Core Feature Demo',
                    script: `"The heart of ${title} is [core feature]. Built with ${techStack[0] || 'smart technology'}, it [does something impressive]. Let me show you..."`
                },
                {
                    time: '1:15-1:40',
                    action: 'Results & Impact',
                    script: `"And here's the result. What used to take [old time/effort] now takes [new time/effort]. We've [quantified impact]."`
                },
                {
                    time: '1:40-2:00',
                    action: 'Close Strong',
                    script: `"${title}: from problem to solution in [X]. We're [team description], and we're excited to [future vision]. Questions?"`
                }
            ]
        },
        oneLiners: {
            problem: `"[Target users] waste [time/money/effort] on [painful task] because [root cause]."`,
            solution: `"${title} is a [product type] that [key action] so users can [benefit] without [old pain]."`,
            tagline: `"${title}: [Verb] your [noun], not your [negative noun]."`
        },
        practiceChecklist: [
            'Run through full demo 5 times minimum',
            'Time yourself - stay under 2 minutes',
            'Practice recovering from crashes gracefully',
            'Prepare answers to obvious questions',
            'Test on the actual demo machine/network'
        ]
    };

    return demoStory;
}

// ============================================
// FEATURE 6: POST-HACKATHON GROWTH MODE
// ============================================

/**
 * Show future potential beyond the hackathon demo
 */
function generateGrowthPlan(projectData, analysisResults) {
    const title = projectData.title || 'Project';
    const description = projectData.description || '';
    const techStack = projectData.techStack || [];
    const riskScore = analysisResults.overallScore || 50;

    const growthPlan = {
        nextThreeFeatures: [
            {
                name: 'User Authentication & Profiles',
                icon: 'person',
                description: 'Proper login, OAuth, user preferences, and data persistence',
                effort: '1-2 weeks',
                impact: 'Essential for real users'
            },
            {
                name: 'Analytics & Insights Dashboard',
                icon: 'analytics',
                description: 'Track usage patterns, generate reports, show value metrics',
                effort: '2-3 weeks',
                impact: 'Proves ROI to stakeholders'
            },
            {
                name: 'API & Integrations',
                icon: 'api',
                description: 'Connect with popular tools, enable third-party developers',
                effort: '2-4 weeks',
                impact: 'Expands reach exponentially'
            }
        ],
        targetUsers: {
            primary: {
                segment: '[Specific user type] who [specific action] regularly',
                painLevel: 'High',
                willingness: 'Medium-High',
                reachStrategy: 'Online communities, content marketing'
            },
            secondary: {
                segment: '[Adjacent user type] in related field',
                painLevel: 'Medium',
                willingness: 'Medium',
                reachStrategy: 'Referrals from primary users, partnerships'
            },
            enterprise: {
                segment: '[Company type] with [specific need]',
                painLevel: 'High',
                willingness: 'High (larger budgets)',
                reachStrategy: 'Direct sales, case studies, pilots'
            }
        },
        monetizationIdeas: [
            {
                model: 'Freemium',
                description: 'Free tier with limits, paid for power features',
                pricing: 'Free / $9/mo / $29/mo',
                pros: 'Easy adoption, word of mouth',
                cons: 'Need volume, free users cost money'
            },
            {
                model: 'SaaS Subscription',
                description: 'Monthly/annual subscription per user or team',
                pricing: '$15-50/user/month',
                pros: 'Predictable revenue, high LTV',
                cons: 'Need strong retention, onboarding'
            },
            {
                model: 'Usage-Based',
                description: 'Pay per API call, transaction, or resource used',
                pricing: '$0.01-0.10 per [unit]',
                pros: 'Fair pricing, scales with value',
                cons: 'Revenue volatility, billing complexity'
            },
            {
                model: 'Marketplace',
                description: 'Take percentage of transactions enabled',
                pricing: '5-20% of transactions',
                pros: 'Aligned incentives, high margins',
                cons: 'Need two-sided network effects'
            }
        ],
        roadmap: {
            month1: {
                title: 'Foundation',
                goals: [
                    'Launch MVP to 10 beta users',
                    'Collect feedback and iterate',
                    'Set up basic analytics'
                ]
            },
            month3: {
                title: 'Growth',
                goals: [
                    'Reach 100 active users',
                    'Implement top 3 requested features',
                    'Start content marketing'
                ]
            },
            month6: {
                title: 'Scale',
                goals: [
                    'Reach 1,000 active users',
                    'Launch paid tier',
                    'Hire first team member or co-founder'
                ]
            },
            year1: {
                title: 'Establish',
                goals: [
                    'Reach $10K MRR',
                    'Expand to enterprise clients',
                    'Consider funding or profitability'
                ]
            }
        },
        exitPossibilities: [
            'Acqui-hire by larger company in space',
            'Strategic acquisition by competitor',
            'Continue as indie/lifestyle business',
            'Raise seed funding and scale'
        ]
    };

    return growthPlan;
}

// ============================================
// COMBINED GENERATOR
// ============================================

/**
 * Generate all extension features at once
 */
async function generateAllExtensions(projectData, analysisResults) {
    console.log('🚀 Generating extension features...');

    try {
        const extensions = {
            timestamp: new Date().toISOString(),
            demoSurvival: generateDemoSurvivalPlan(projectData, analysisResults),
            judgeAttack: simulateJudgeAttack(projectData, analysisResults),
            pivotGenerator: generatePivots(projectData, analysisResults),
            scorePredictor: predictHackathonScore(projectData, analysisResults),
            demoStory: buildDemoStory(projectData),
            growthPlan: generateGrowthPlan(projectData, analysisResults),
            mode: 'heuristic'
        };

        // Try to enhance with AI if available
        try {
            const prompt = `Enhance this hackathon project analysis with creative insights:
Project: "${projectData.title}"
Description: ${projectData.description}
Tech: ${projectData.techStack?.join(', ')}
Current Score: ${analysisResults.overallScore}

Provide ONE unique insight or recommendation not covered in standard analysis.
Keep response under 100 words. Return JSON: { "insight": "...", "actionItem": "..." }`;

            const aiEnhancement = await generateJSON(prompt);
            if (aiEnhancement) {
                extensions.aiInsight = aiEnhancement;
                extensions.mode = 'ai-enhanced';
            }
        } catch (aiError) {
            console.log('📦 AI enhancement unavailable, using heuristic mode');
            extensions.aiInsight = {
                insight: 'Focus on demonstrating ONE killer feature flawlessly rather than many half-baked ideas.',
                actionItem: 'Identify your most impressive feature and polish it until it shines.'
            };
        }

        console.log('✅ Extensions generated successfully');
        return extensions;

    } catch (error) {
        console.error('❌ Extension generation error:', error);
        return {
            error: 'Failed to generate extensions',
            message: error.message,
            mode: 'fallback'
        };
    }
}

module.exports = {
    generateDemoSurvivalPlan,
    simulateJudgeAttack,
    generatePivots,
    predictHackathonScore,
    buildDemoStory,
    generateGrowthPlan,
    generateAllExtensions
};
