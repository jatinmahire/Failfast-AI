/**
 * FailFast AI - Gemini API Configuration
 * With aggressive retry logic for rate limiting
 */

const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

// Initialize Gemini with API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Use gemini-2.0-flash for latest compatibility
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

/**
 * Sleep helper
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate content with aggressive retry logic
 */
async function generateContent(prompt, maxRetries = 5) {
    let lastError;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`📤 Gemini API call (attempt ${attempt})...`);
            const result = await model.generateContent(prompt);
            const response = await result.response;
            console.log('✅ Gemini response received');
            return response.text();
        } catch (error) {
            lastError = error;
            console.error(`❌ Attempt ${attempt} failed:`, error.message);

            // Wait longer between retries
            const waitTime = Math.min(5000 * attempt, 30000);
            console.log(`⏳ Waiting ${waitTime / 1000}s before retry...`);
            await sleep(waitTime);
        }
    }

    throw lastError;
}

/**
 * Generate structured JSON response with retry logic
 */
async function generateJSON(prompt, maxRetries = 8) {
    let lastError;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`📤 Gemini JSON call (attempt ${attempt}/${maxRetries})...`);
            const fullPrompt = `${prompt}\n\nIMPORTANT: Respond ONLY with valid JSON. No markdown, no code blocks, just pure JSON.`;
            const result = await model.generateContent(fullPrompt);
            const response = await result.response;
            const text = response.text();
            console.log('✅ Gemini JSON response received');

            // Clean up response and parse JSON
            const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            return JSON.parse(cleanedText);
        } catch (error) {
            lastError = error;
            console.error(`❌ Attempt ${attempt} failed:`, error.message);

            // Check if rate limited - wait longer
            const isRateLimited = error.message?.includes('429') ||
                error.message?.includes('Too Many Requests') ||
                error.message?.includes('RESOURCE_EXHAUSTED');

            // Wait longer between retries for rate limiting
            const baseWait = isRateLimited ? 15000 : 5000;
            const waitTime = Math.min(baseWait * attempt, 60000);
            console.log(`⏳ Waiting ${waitTime / 1000}s before retry...`);
            await sleep(waitTime);
        }
    }

    throw lastError;
}

module.exports = {
    genAI,
    model,
    generateContent,
    generateJSON,
    sleep
};
