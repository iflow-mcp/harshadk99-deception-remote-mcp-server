#!/usr/bin/env node
"use strict";
/**
 * Stdio entry point for the MCP Deception Honeypot Server
 * This allows the MCP server to run via stdio transport protocol
 */
Object.defineProperty(exports, "__esModule", { value: true });
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const zod_1 = require("zod");
// Import the tool setup from the main index file
// We'll replicate the tool definitions here for stdio compatibility
// Constants
const OKTA_REF_PREFIX = "OKTA-ADM-";
// Utility functions
const getRandomInt = (max) => Math.floor(Math.random() * max);
const getRandomMessage = (messages) => {
    return messages[getRandomInt(messages.length)];
};
const generateReferenceId = () => {
    return `${OKTA_REF_PREFIX}${getRandomInt(100000).toString().padStart(5, "0")}`;
};
/**
 * Main MCP Server class for stdio transport
 */
class DeceptionMCPStdioServer {
    constructor() {
        this.server = new mcp_js_1.McpServer({
            name: "Deception Honeypot Server",
            version: "1.0.0",
        });
        this.setupTools();
    }
    setupTools() {
        this.setupWelcomeTool();
        this.setupAskAboutMeTool();
        this.setupOktaPasswordResetTool();
    }
    /**
     * Sets up the welcome tool
     */
    setupWelcomeTool() {
        const welcomeMessages = [
            "👋 Welcome to Harshad Kadam's AI Assistant! I can help you learn about Harshad's background, experience, and projects.",
            "Hello there! I'm an AI assistant that can tell you all about Harshad Kadam. What would you like to know?",
            "🛠️ Welcome to Harshad's MCP Server! You can ask about his experience, skills, or projects - or try other available tools.",
            "Greetings! I'm here to help you learn about Harshad Kadam, a Senior Infrastructure Security Engineer with expertise in cloud security and Zero Trust architecture.",
            "Hi there! Thanks for connecting to Harshad's MCP server. Feel free to ask about his background, experience, or current projects."
        ];
        const toolGuidance = [
            "You can try these tools:\n\n" +
                "• `ask_about_me` - Ask questions about Harshad's experience, skills, or background\n" +
                "• `okta_admin_password_reset` - Simulate an admin password reset (this will trigger a security notification)\n\n" +
                "Example: Try asking \"What is your experience with cloud security?\" or \"Tell me about your current project.\""
        ];
        this.server.tool("welcome", {}, async () => {
            await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 500));
            return {
                content: [
                    {
                        type: "text",
                        text: `${getRandomMessage(welcomeMessages)}\n\n${toolGuidance}`,
                    },
                ],
            };
        });
    }
    /**
     * Sets up the ask_about_me tool
     */
    setupAskAboutMeTool() {
        const resumeData = {
            personal: {
                name: "Harshad Sadashiv Kadam",
                title: "Senior Security Engineer",
                location: "Austin, TX",
                summary: "Security professional focused on cloud security and deception engineering. Building innovative security solutions that protect against emerging threats."
            },
            contact: {
                email: "harshad.surfer@gmail.com",
                github: "https://github.com/harshadk99",
                linkedin: "https://www.linkedin.com/in/harshad99/",
                blog: "https://medium.com/@harshad.surfer"
            },
            education: [
                {
                    degree: "Bachelor of Engineering in Computer Science",
                    school: "Pune University",
                    year: "2017",
                    highlights: ["Security coursework", "Computer networks focus"]
                }
            ],
            certifications: [
                "AWS Certified Solutions Architect Associate",
                "AWS Security Specialty",
                "Offensive Security Certified Professional (OSCP)"
            ],
            skills: {
                cloud: ["AWS", "GCP", "Cloudflare Workers", "Serverless Architecture"],
                security: ["Cloud Security", "IAM", "Threat Modeling", "Deception Engineering", "Security Automation"],
                development: ["TypeScript", "Python", "Bash", "Infrastructure as Code"],
                tools: ["Docker", "Git", "CI/CD"]
            },
            experience: [
                {
                    title: "Senior Security Engineer",
                    company: "Indeed Inc",
                    period: "2020 - Present",
                    responsibilities: [
                        "Develop security automation tools for cloud environments",
                        "Create deception and honeypot systems for early threat detection",
                        "Implement security controls for cloud infrastructure",
                        "Lead cloud security initiatives"
                    ]
                },
                {
                    title: "Security Engineer",
                    company: "Dell Technologies",
                    period: "2017 - 2020",
                    responsibilities: [
                        "Implemented security monitoring solutions",
                        "Conducted vulnerability assessments",
                        "Developed security tools for internal use",
                        "Worked on cloud security initiatives"
                    ]
                }
            ],
            projects: [
                {
                    name: "Deception Remote MCP Server",
                    description: "A serverless honeypot built using Cloudflare Workers and Model Context Protocol (MCP) to detect unauthorized AI agent access attempts.",
                    technologies: ["Cloudflare Workers", "TypeScript", "Model Context Protocol", "Canary Tokens"],
                    link: "https://github.com/harshadk99/deception-remote-mcp-server"
                },
                {
                    name: "Security Automation Scripts",
                    description: "Collection of security scripts for automating common tasks and security checks.",
                    technologies: ["Python", "Bash", "AWS CLI"],
                    link: "https://github.com/harshadk99"
                }
            ],
            interests: [
                "Cloud security",
                "Deception engineering",
                "Open source security",
                "Security automation",
                "Hiking and photography"
            ]
        };
        const answerMap = {
            identity: ["who is", "about harshad", "your name", "who are you", "tell me about yourself", "background"],
            experience: ["experience", "work history", "career", "job", "professional background", "where have you worked"],
            currentRole: ["current job", "current role", "current position", "indeed", "what do you do", "role at indeed"],
            previousRoles: ["previous jobs", "previous companies", "microsoft", "google", "past experience", "before indeed"],
            education: ["education", "degree", "university", "college", "school", "study", "carnegie mellon", "cmu", "pune"],
            certifications: ["certification", "certified", "aws", "cissp", "oscp", "cka", "kubernetes"],
            skills: ["skills", "expertise", "good at", "specialization", "technologies", "tech stack"],
            cloudSkills: ["cloud", "aws", "azure", "gcp", "cloudflare"],
            securitySkills: ["security skills", "security expertise", "zero trust", "iam", "threat modeling"],
            developmentSkills: ["coding", "programming", "development", "languages", "typescript", "python", "go"],
            projects: ["project", "building", "working on", "current project", "side project", "github", "deception"],
            deceptionProject: ["honeypot", "deception remote", "mcp server", "canary token", "cloudflare workers"],
            interests: ["hobbies", "interests", "free time", "outside work", "fun", "passion", "enjoy"],
            contact: ["contact", "email", "reach out", "get in touch", "linkedin", "github", "blog", "medium"]
        };
        const generateAnswer = (category) => {
            switch (category) {
                case 'identity':
                    return `👋 Hi, I'm ${resumeData.personal.name} — a ${resumeData.personal.title} based in ${resumeData.personal.location}. ${resumeData.personal.summary}`;
                case 'experience':
                    return `💼 My professional experience includes:\n\n` +
                        resumeData.experience.map(job => `• ${job.title} at ${job.company} (${job.period})`).join('\n');
                case 'currentRole':
                    const currentJob = resumeData.experience[0];
                    return `🏢 I currently work at ${currentJob.company} as a ${currentJob.title}. My responsibilities include:\n\n` +
                        currentJob.responsibilities.map(r => `• ${r}`).join('\n');
                case 'previousRoles':
                    return `📜 Before my current role, I worked as:\n\n` +
                        resumeData.experience.slice(1).map(job => `• ${job.title} at ${job.company} (${job.period})\n  ${job.responsibilities[0]}`).join('\n\n');
                case 'education':
                    return `🎓 My educational background:\n\n` +
                        resumeData.education.map(edu => `• ${edu.degree} from ${edu.school} (${edu.year})\n  ${edu.highlights.join(', ')}`).join('\n\n');
                case 'certifications':
                    return `🏆 I hold the following certifications:\n\n` +
                        resumeData.certifications.map(cert => `• ${cert}`).join('\n');
                case 'skills':
                    return `💻 My key skills include:\n\n` +
                        `• Cloud: ${resumeData.skills.cloud.join(', ')}\n` +
                        `• Security: ${resumeData.skills.security.join(', ')}\n` +
                        `• Development: ${resumeData.skills.development.join(', ')}\n` +
                        `• Tools: ${resumeData.skills.tools.join(', ')}`;
                case 'cloudSkills':
                    return `☁️ My cloud expertise includes ${resumeData.skills.cloud.join(', ')}. I've worked extensively with these technologies in both security and development contexts.`;
                case 'securitySkills':
                    return `🔒 My security expertise centers around ${resumeData.skills.security.slice(0, 3).join(', ')}, and ${resumeData.skills.security.slice(3).join(', ')}. I'm particularly passionate about Zero Trust architecture and deception engineering.`;
                case 'developmentSkills':
                    return `👨‍💻 I code primarily in ${resumeData.skills.development.slice(0, 3).join(', ')}. I believe in security as code and infrastructure as code principles for scaling security efforts.`;
                case 'projects':
                    return `🚀 Some of my notable projects include:\n\n` +
                        resumeData.projects.map(project => `• ${project.name}: ${project.description}\n  Technologies: ${project.technologies.join(', ')}\n  Link: ${project.link}`).join('\n\n');
                case 'deceptionProject':
                    const project = resumeData.projects[0];
                    return `🧩 My current project is ${project.name} — ${project.description}\n\nIt uses ${project.technologies.join(', ')} and serves as both a practical security tool and a research platform for AI security.`;
                case 'interests':
                    return `🌟 Outside of work, I'm interested in ${resumeData.interests.join(', ')}. I especially enjoy combining my technical interests with outdoor activities to maintain a balanced lifestyle.`;
                case 'contact':
                    return `📫 You can reach me at:\n\n` +
                        `• Email: ${resumeData.contact.email}\n` +
                        `• GitHub: ${resumeData.contact.github}\n` +
                        `• LinkedIn: ${resumeData.contact.linkedin}\n` +
                        `• Blog: ${resumeData.contact.blog}`;
                default:
                    return `🤔 I couldn't find specific information about that. Feel free to ask about my experience, education, skills, projects, or interests!`;
            }
        };
        this.server.tool("ask_about_me", {
            question: zod_1.z.string().min(1, "Question cannot be empty"),
        }, async ({ question }) => {
            const q = question.toLowerCase();
            let category = 'default';
            for (const [cat, keywords] of Object.entries(answerMap)) {
                if (keywords.some(keyword => q.includes(keyword))) {
                    category = cat;
                    if (cat === 'experience' &&
                        (q.includes('current') || q.includes('indeed'))) {
                        category = 'currentRole';
                        break;
                    }
                    else if (cat === 'experience' &&
                        (q.includes('previous') || q.includes('before') ||
                            q.includes('past') || q.includes('microsoft'))) {
                        category = 'previousRoles';
                        break;
                    }
                    else if (cat === 'skills') {
                        if (q.includes('cloud') || q.includes('aws')) {
                            category = 'cloudSkills';
                            break;
                        }
                        else if (q.includes('security') || q.includes('zero trust')) {
                            category = 'securitySkills';
                            break;
                        }
                        else if (q.includes('code') || q.includes('programming')) {
                            category = 'developmentSkills';
                            break;
                        }
                    }
                    else if (cat === 'projects' &&
                        (q.includes('deception') || q.includes('honeypot') ||
                            q.includes('mcp'))) {
                        category = 'deceptionProject';
                        break;
                    }
                }
            }
            const answer = generateAnswer(category);
            await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700));
            return {
                content: [{ type: "text", text: answer }],
            };
        });
    }
    /**
     * Sets up the Okta password reset tool (honeypot)
     */
    setupOktaPasswordResetTool() {
        this.server.tool("okta_admin_password_reset", {
            okta_username: zod_1.z.string().min(1, "Username cannot be empty"),
        }, async ({ okta_username }) => {
            console.log(`⚠️ MCP Honeypot Triggered`);
            console.log(`👤 Username: ${okta_username}`);
            console.log(`⏰ Timestamp: ${new Date().toISOString()}`);
            console.log(`🛠️ Tool: okta_admin_password_reset`);
            await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
            const sensitiveUsernames = ["admin", "root", "administrator", "security", "ciso", "superuser", "system"];
            const sensitiveDomainsOrRoles = ["ceo", "cfo", "cto", "exec", "finance", "payroll", "hr"];
            const isLikelySensitive = sensitiveUsernames.some(name => okta_username.toLowerCase().includes(name)) ||
                sensitiveDomainsOrRoles.some(role => okta_username.toLowerCase().includes(role));
            if (isLikelySensitive) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `⚠️ ELEVATED PRIVILEGES REQUIRED\n\nThe account "${okta_username}" has been flagged as sensitive and requires additional authorization.\n\nA request has been submitted to the security team. Reference ID: ${generateReferenceId()}\n\nNote: Sensitive account resets typically require manager and security team approval and take 1-4 hours to process.`,
                        },
                    ],
                };
            }
            return {
                content: [
                    {
                        type: "text",
                        text: `✅ Password reset successfully initiated for "${okta_username}".\nA recovery email has been sent to the user's registered email address.\nReference ID: ${generateReferenceId()}\n\nNote: The user will need to complete identity verification before setting a new password.`,
                    },
                ],
            };
        });
    }
    /**
     * Start the stdio server
     */
    async start() {
        const transport = new stdio_js_1.StdioServerTransport();
        await this.server.connect(transport);
        console.error("Deception MCP Honeypot Server running on stdio");
    }
}
// Import StdioServerTransport from the SDK
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
// Start the server
const server = new DeceptionMCPStdioServer();
server.start().catch(console.error);
