/**
 * PPTX Text Extractor
 * Extracts text content from PPTX files for AI analysis
 */

const PptxGenJs = require('pptxgenjs');
const fs = require('fs');

/**
 * Extract text from PPTX file
 * @param {string} filePath - Path to PPTX file
 * @returns {Promise<Array>} - Array of slide objects with text content
 */
async function extractTextFromPPTX(filePath) {
    try {
        console.log('📖 Extracting text from PPTX:', filePath);

        // Read PPTX file
        const pptx = new PptxGenJs();

        // Note: pptxgenjs is primarily for creating presentations
        // For reading, we'll use a simpler approach with JSZip and XML parsing
        const AdmZip = require('adm-zip');
        const xml2js = require('xml2js');

        const zip = new AdmZip(filePath);
        const slides = [];

        // Get all slide XML files
        const zipEntries = zip.getEntries();
        const slideEntries = zipEntries.filter(entry =>
            entry.entryName.match(/ppt\/slides\/slide\d+\.xml$/)
        ).sort((a, b) => {
            const aNum = parseInt(a.entryName.match(/slide(\d+)\.xml/)[1]);
            const bNum = parseInt(b.entryName.match(/slide(\d+)\.xml/)[1]);
            return aNum - bNum;
        });

        console.log(`Found ${slideEntries.length} slides`);

        // Extract text from each slide
        for (const entry of slideEntries) {
            const xmlContent = entry.getData().toString('utf8');
            const slideNumber = parseInt(entry.entryName.match(/slide(\d+)\.xml/)[1]);

            // Parse XML to extract text
            const textContent = await extractTextFromSlideXML(xmlContent);

            slides.push({
                slideNumber,
                content: textContent.trim()
            });

            console.log(`  Slide ${slideNumber}: ${textContent.substring(0, 50)}...`);
        }

        console.log(`✅ Extracted text from ${slides.length} slides`);
        return slides;

    } catch (error) {
        console.error('❌ Error extracting PPTX text:', error);
        throw error;
    }
}

/**
 * Extract text from slide XML content
 */
async function extractTextFromSlideXML(xmlContent) {
    // Extract all text nodes from XML
    // PPTX text is in <a:t> tags
    const textMatches = xmlContent.match(/<a:t>([^<]*)<\/a:t>/g) || [];

    const textFragments = textMatches.map(match => {
        const text = match.replace(/<a:t>|<\/a:t>/g, '');
        return text;
    });

    return textFragments.join(' ');
}

module.exports = {
    extractTextFromPPTX
};
