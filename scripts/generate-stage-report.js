const fs = require('fs');
const path = require('path');

const MILESTONES_PATH = path.join(__dirname, '../docs/planning/milestones.md');
const REPORTS_DIR = path.join(__dirname, '../docs/reports/stage_reports');

// Ensure reports directory exists
if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

const milestoneId = process.argv[2];

if (!milestoneId) {
    console.error('Please provide a milestone ID (e.g., M1)');
    process.exit(1);
}

try {
    let content = fs.readFileSync(MILESTONES_PATH, 'utf8');
    const lines = content.split('\n');
    let updatedLines = [...lines];

    let currentMilestone = null;
    let milestoneFound = false;
    let successCriteria = [];
    let nextMilestone = null;
    let milestoneTitle = '';

    // Pass 1: Find the target milestone and gather data
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        // Detect Milestone Header
        // Matches "## M1: Title" or "## M1: Title "
        const match = line.match(/^##\s+(M\d+):\s+(.+)$/);

        if (match) {
            const id = match[1];
            const title = match[2];

            if (id === milestoneId) {
                currentMilestone = id;
                milestoneFound = true;
                milestoneTitle = title;
            } else if (currentMilestone === milestoneId) {
                // We found the NEXT milestone
                nextMilestone = { id, title };
                break;
            }
        }

        // If we are inside the target milestone
        if (currentMilestone === milestoneId) {
            // Update Status
            if (line.startsWith('**Status:**')) {
                updatedLines[i] = `**Status:** Completed`;
            }

            // Update Checkboxes and collect criteria
            if (line.startsWith('- [ ]')) {
                updatedLines[i] = line.replace('- [ ]', '- [x]');
                successCriteria.push(line.replace('- [ ]', '').trim());
            }
        }
    }

    if (!milestoneFound) {
        console.error(`Milestone ${milestoneId} not found.`);
        process.exit(1);
    }

    // Write back to milestones.md
    fs.writeFileSync(MILESTONES_PATH, updatedLines.join('\n'));
    console.log(`Updated ${MILESTONES_PATH}`);

    // Generate Report
    const date = new Date().toISOString().split('T')[0];
    const reportFilename = `report_${milestoneId}_${date}.md`;
    const reportPath = path.join(REPORTS_DIR, reportFilename);

    let reportContent = `# Stage Report: ${milestoneId} - ${milestoneTitle}\n\n`;
    reportContent += `**Date:** ${date}\n`;
    reportContent += `**Status:** Completed\n\n`;

    reportContent += `## Executive Summary\n`;
    reportContent += `The milestone **${milestoneId}: ${milestoneTitle}** has been successfully completed. All success criteria have been met, and the deliverables are ready for review.\n\n`;

    reportContent += `## Completed Objectives\n`;
    successCriteria.forEach(criteria => {
        reportContent += `- [x] ${criteria}\n`;
    });
    reportContent += `\n`;

    if (nextMilestone) {
        reportContent += `## Next Steps\n`;
        reportContent += `The team is now proceeding to **${nextMilestone.id}: ${nextMilestone.title}**.\n`;
    } else {
        reportContent += `## Next Steps\n`;
        reportContent += `This was the final milestone. Proceed to project closure.\n`;
    }

    fs.writeFileSync(reportPath, reportContent);
    console.log(`Generated Report: ${reportPath}`);

} catch (err) {
    console.error('Error:', err);
    process.exit(1);
}
