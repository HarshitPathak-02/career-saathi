import { TaskResource } from "./daily-task.types.js";
import { TaskResourceType } from "./daily-task.enums.js";
import { DailyTaskOutput } from "./daily-task.types.js";
import { RoadmapItemDocument } from "../roadmap/roadmap-item.model.js";

interface CuratedResourceItem {
    keywords: string[];
    video: {
        title: string;
        url: string;
        provider: string;
        estimatedMinutes: number;
    };
    documentation: {
        title: string;
        url: string;
        provider: string;
    };
}

const CURATED_KNOWLEDGE_BASE: CuratedResourceItem[] = [
    {
        keywords: ["html", "semantic", "tag", "markup", "web fundamentals"],
        video: {
            title: "HTML5 Crash Course for Beginners",
            url: "https://www.youtube.com/watch?v=UB1O30fR-EE",
            provider: "Traversy Media",
            estimatedMinutes: 30,
        },
        documentation: {
            title: "MDN Web Docs: HTML Elements & Structure",
            url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML",
            provider: "MDN Web Docs",
        },
    },
    {
        keywords: ["css", "style", "flexbox", "grid", "responsive", "box model", "tailwind"],
        video: {
            title: "CSS & Flexbox/Grid Modern Complete Guide",
            url: "https://www.youtube.com/watch?v=1PnVor36_40",
            provider: "FreeCodeCamp",
            estimatedMinutes: 45,
        },
        documentation: {
            title: "MDN Web Docs: CSS Fundamentals & Layouts",
            url: "https://developer.mozilla.org/en-US/docs/Learn/CSS",
            provider: "MDN Web Docs",
        },
    },
    {
        keywords: [
            "javascript",
            "js",
            "async",
            "promise",
            "es6",
            "dom",
            "closure",
            "event loop",
            "variables",
            "data types",
            "operators",
            "conditional",
            "loops",
            "functions",
            "expressions",
        ],
        video: {
            title: "JavaScript Full Crash Course & Modern ES6+",
            url: "https://www.youtube.com/watch?v=hdI2bqOjy3c",
            provider: "Traversy Media (YouTube)",
            estimatedMinutes: 45,
        },
        documentation: {
            title: "MDN JavaScript Guide & Modern Syntax",
            url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
            provider: "MDN Web Docs",
        },
    },
    {
        keywords: ["react", "component", "hook", "useeffect", "usestate", "props", "jsx", "state"],
        video: {
            title: "React.js Complete Beginner to Advanced Tutorial",
            url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
            provider: "FreeCodeCamp",
            estimatedMinutes: 50,
        },
        documentation: {
            title: "Official React Documentation: Core Concepts & Hooks",
            url: "https://react.dev/learn",
            provider: "React Docs",
        },
    },
    {
        keywords: ["node", "express", "backend", "api", "rest", "routing", "middleware", "server"],
        video: {
            title: "Node.js & Express REST API Architecture",
            url: "https://www.youtube.com/watch?v=Oe421EPjeBE",
            provider: "FreeCodeCamp",
            estimatedMinutes: 45,
        },
        documentation: {
            title: "Express.js Official Documentation & Routing Guide",
            url: "https://expressjs.com/en/guide/routing.html",
            provider: "Expressjs.com",
        },
    },
    {
        keywords: ["mongodb", "database", "mongoose", "nosql", "schema", "query", "aggregation"],
        video: {
            title: "MongoDB & Mongoose Schema Design Tutorial",
            url: "https://www.youtube.com/watch?v=DZBGEExL2LU",
            provider: "Web Dev Simplified",
            estimatedMinutes: 35,
        },
        documentation: {
            title: "MongoDB Official Manual: CRUD Operations & Indexes",
            url: "https://www.mongodb.com/docs/manual/core/databases-and-collections/",
            provider: "MongoDB Docs",
        },
    },
    {
        keywords: ["sql", "postgresql", "mysql", "join", "rdbms", "table", "relation"],
        video: {
            title: "SQL & Relational Databases Complete Guide",
            url: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
            provider: "FreeCodeCamp",
            estimatedMinutes: 40,
        },
        documentation: {
            title: "PostgreSQL Tutorial & SQL Queries Reference",
            url: "https://www.postgresqltutorial.com/",
            provider: "PostgreSQL Tutorial",
        },
    },
    {
        keywords: ["git", "github", "version control", "commit", "branch", "pull request"],
        video: {
            title: "Git and GitHub for Beginners - Full Course",
            url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
            provider: "FreeCodeCamp",
            estimatedMinutes: 30,
        },
        documentation: {
            title: "Git Official Documentation & Pro Git Guide",
            url: "https://git-scm.com/doc",
            provider: "Git SCM",
        },
    },
    {
        keywords: ["typescript", "ts", "interface", "generic", "types"],
        video: {
            title: "TypeScript Full Course for Beginners",
            url: "https://www.youtube.com/watch?v=gieEQFIfgYc",
            provider: "FreeCodeCamp",
            estimatedMinutes: 40,
        },
        documentation: {
            title: "TypeScript Handbook: The Basics & Interfaces",
            url: "https://www.typescriptlang.org/docs/handbook/intro.html",
            provider: "TypeScript Lang",
        },
    },
    {
        keywords: ["docker", "container", "devops", "ci/cd", "deployment"],
        video: {
            title: "Docker Tutorial for Beginners - Full Course",
            url: "https://www.youtube.com/watch?v=fqMOX6JJhGo",
            provider: "TechWorld with Nana",
            estimatedMinutes: 45,
        },
        documentation: {
            title: "Docker Get Started Guide & Best Practices",
            url: "https://docs.docker.com/get-started/",
            provider: "Docker Docs",
        },
    },
    {
        keywords: ["algorithm", "dsa", "data structure", "array", "tree", "graph", "binary search"],
        video: {
            title: "Data Structures and Algorithms for Beginners",
            url: "https://www.youtube.com/watch?v=8hly31xKli0",
            provider: "FreeCodeCamp",
            estimatedMinutes: 60,
        },
        documentation: {
            title: "GeeksforGeeks Data Structures & Algorithms Roadmap",
            url: "https://www.geeksforgeeks.org/learn-data-structures-and-algorithms-dsa-tutorial/",
            provider: "GeeksforGeeks",
        },
    },
    {
        keywords: ["polity", "constitution", "parliament", "fundamental rights", "governance", "upsc"],
        video: {
            title: "Indian Polity & Constitution Complete Marathon",
            url: "https://www.youtube.com/watch?v=3K8gU7vG6cM",
            provider: "UPSC Learning (YouTube)",
            estimatedMinutes: 45,
        },
        documentation: {
            title: "Official NCERT Textbooks & Constitution Reference",
            url: "https://ncert.nic.in/textbook.php",
            provider: "NCERT Official",
        },
    },
    {
        keywords: ["history", "national movement", "1857", "reforms", "freedom struggle"],
        video: {
            title: "Modern Indian History Revision Lecture",
            url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
            provider: "YouTube Learning",
            estimatedMinutes: 40,
        },
        documentation: {
            title: "NCERT History Official E-Books",
            url: "https://ncert.nic.in/textbook.php",
            provider: "NCERT Official",
        },
    },
    {
        keywords: ["geography", "monsoon", "rivers", "economy", "fiscal", "monetary", "pib", "current affairs", "environment"],
        video: {
            title: "Geography, Economy & Current Affairs Foundation",
            url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
            provider: "YouTube Learning",
            estimatedMinutes: 40,
        },
        documentation: {
            title: "Press Information Bureau (PIB) & NCERT Portal",
            url: "https://pib.gov.in/",
            provider: "Government of India (PIB)",
        },
    },
    {
        keywords: ["quantitative", "aptitude", "reasoning", "syllogism", "ssc", "csat", "arithmetic", "trigonometry"],
        video: {
            title: "Quantitative Aptitude & Reasoning Concepts",
            url: "https://www.youtube.com/watch?v=8hly31xKli0",
            provider: "YouTube Learning",
            estimatedMinutes: 40,
        },
        documentation: {
            title: "GeeksforGeeks Aptitude & Reasoning Practice",
            url: "https://www.geeksforgeeks.org/aptitude-questions-and-answers/",
            provider: "GeeksforGeeks",
        },
    },
    {
        keywords: ["cds", "ssb", "defence", "armed forces", "olq", "ppdt", "oir"],
        video: {
            title: "CDS & SSB Interview Preparation Overview",
            url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
            provider: "YouTube Learning",
            estimatedMinutes: 35,
        },
        documentation: {
            title: "UPSC Official Examination Notifications & Syllabus",
            url: "https://upsc.gov.in/",
            provider: "UPSC Official",
        },
    },
];

class TaskResourceService {

    /**
     * Resolves high quality learning resources for a given daily task.
     * Combines YouTube video, Documentation, CareerSaathi self-made PDF/notes,
     * and a partner tutor resource slot (for monetization).
     */
    resolveResourcesForTask(
        task: DailyTaskOutput,
        roadmapItems?: RoadmapItemDocument[]
    ): TaskResource[] {

        if (task.dayNumber === 7) {
            return this.getWeeklyReviewResources();
        }

        const taskText = `${task.title} ${(task.topics || []).join(" ")} ${task.description || ""}`.toLowerCase();

        // 1. Check curated knowledge base for best keyword match
        const match = CURATED_KNOWLEDGE_BASE.find(item =>
            item.keywords.some(kw => taskText.includes(kw))
        );

        const resources: TaskResource[] = [];

        // 1. YouTube Video Resource (always a direct playable YouTube video)
        if (match) {
            resources.push({
                title: match.video.title,
                url: match.video.url,
                type: TaskResourceType.VIDEO,
                provider: match.video.provider,
                description: `Watch this focused video tutorial covering the core concepts of ${task.title}.`,
                estimatedMinutes: match.video.estimatedMinutes,
            });
        } else {
            resources.push({
                title: `${task.title} - Video Walkthrough`,
                url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
                type: TaskResourceType.VIDEO,
                provider: "FreeCodeCamp (YouTube)",
                description: `Playable YouTube walkthrough covering core concepts for ${task.title}.`,
                estimatedMinutes: 30,
            });
        }

        // 2. Official Documentation / Reference
        if (match) {
            resources.push({
                title: match.documentation.title,
                url: match.documentation.url,
                type: TaskResourceType.DOCUMENTATION,
                provider: match.documentation.provider,
                description: "Authoritative reference and interactive documentation.",
                estimatedMinutes: 20,
            });
        } else {
            resources.push({
                title: `${task.title} - Documentation & Syntax Reference`,
                url: `https://devdocs.io/#q=${encodeURIComponent(task.title)}`,
                type: TaskResourceType.DOCUMENTATION,
                provider: "DevDocs Reference",
                description: "Comprehensive documentation and syntax guide.",
                estimatedMinutes: 20,
            });
        }

        // 3. Demo 1-Page Downloadable PDF Notes
        const slug = task.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "study-notes";
        resources.push({
            title: `Demo Study Notes PDF: ${task.title}`,
            url: `/daily-tasks/resources/demo.pdf?topic=${encodeURIComponent(slug)}`,
            type: TaskResourceType.PDF,
            provider: "CareerSaathi Academic Team",
            isCareerSaathiOfficial: true,
            description: "1-page downloadable demo PDF notes for testing download and offline reading.",
            estimatedMinutes: 15,
        });

        // 4. GeeksforGeeks / Practice Guide
        const gfgQuery = encodeURIComponent(task.title);
        resources.push({
            title: `GeeksforGeeks Reference: ${task.title}`,
            url: `https://www.geeksforgeeks.org/search/?gq=${gfgQuery}`,
            type: TaskResourceType.ARTICLE,
            provider: "GeeksforGeeks",
            description: "Extra examples, articles, and practice problems to reinforce today's topics.",
            estimatedMinutes: 25,
        });

        return resources;
    }

    /**
     * Specialized resources for Day 7 (Weekly Review & Assessment day)
     */
    getWeeklyReviewResources(): TaskResource[] {
        return [
            {
                title: "CareerSaathi Weekly Synthesis & Revision Guide (Demo PDF)",
                url: "/daily-tasks/resources/demo.pdf?topic=weekly-review-guide",
                type: TaskResourceType.PDF,
                provider: "CareerSaathi Academic Team",
                isCareerSaathiOfficial: true,
                description: "1-page downloadable demo PDF for weekly review synthesis.",
                estimatedMinutes: 30,
            },
            {
                title: "Weekly Review Study & Interview Prep Video",
                url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
                type: TaskResourceType.VIDEO,
                provider: "YouTube Learning",
                description: "Curated review video before beginning your weekly review assessment.",
                estimatedMinutes: 30,
            },
            {
                title: "GeeksforGeeks Weekly Revision Articles",
                url: "https://www.geeksforgeeks.org/",
                type: TaskResourceType.ARTICLE,
                provider: "GeeksforGeeks",
                description: "Reference tutorials covering core patterns and edge cases.",
                estimatedMinutes: 30,
            },
        ];
    }

    /**
     * Resolves existing persisted task resources (upgrading legacy placeholder URLs)
     * or falls back to generating curated resources when none exist.
     */
    resolveTaskResources(task: {
        dayNumber: number;
        title: string;
        description?: string | null;
        topics?: string[];
        resources?: Array<{
            title: string;
            url: string;
            type: TaskResourceType;
            provider: string;
            description?: string | null;
            isCareerSaathiOfficial?: boolean | null;
            isPartner?: boolean | null;
            partnerName?: string | null;
            estimatedMinutes?: number | null;
        }>;
    }): TaskResource[] {
        const existingResources = task.resources || [];
        if (existingResources.length === 0) {
            return this.resolveResourcesForTask({
                dayNumber: task.dayNumber,
                title: task.title,
                description: task.description ?? "",
                topics: task.topics ?? [],
                estimatedMinutes: 60,
                roadmapItemIds: [],
                revisionSkillIds: [],
            } as DailyTaskOutput);
        }

        const slug =
            task.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "") || "study-notes";

        return existingResources.map((resource) => {
            const normalized: TaskResource = {
                title: resource.title,
                url: resource.url,
                type: resource.type,
                provider: resource.provider,
                description: resource.description ?? undefined,
                isCareerSaathiOfficial: resource.isCareerSaathiOfficial ?? undefined,
                isPartner: resource.isPartner ?? undefined,
                partnerName: resource.partnerName ?? undefined,
                estimatedMinutes: resource.estimatedMinutes ?? undefined,
            };

            if (normalized.url?.includes("careersaathi.in/resources/")) {
                return {
                    ...normalized,
                    url: `/daily-tasks/resources/demo.pdf?topic=${encodeURIComponent(slug)}`,
                };
            }
            if (normalized.url?.includes("careersaathi.in/partner-coaching")) {
                return {
                    title: `GeeksforGeeks Reference: ${task.title}`,
                    url: `https://www.geeksforgeeks.org/search/?gq=${encodeURIComponent(task.title)}`,
                    type: TaskResourceType.ARTICLE,
                    provider: "GeeksforGeeks",
                    description: "Reference tutorials and practice examples.",
                    estimatedMinutes: normalized.estimatedMinutes ?? 25,
                };
            }
            if (normalized.url?.includes("careersaathi.in/assessment/mock-prep")) {
                return {
                    title: "Weekly Review Study & Prep Reference",
                    url: "https://www.geeksforgeeks.org/",
                    type: TaskResourceType.ARTICLE,
                    provider: "GeeksforGeeks",
                    description: "Reference articles and practice drills before weekly review.",
                    estimatedMinutes: normalized.estimatedMinutes ?? 30,
                };
            }
            return normalized;
        });
    }

    /**
     * Enriches an array of generated daily tasks with resources
     */
    enrichTasksWithResources(
        tasks: DailyTaskOutput[],
        roadmapItems?: RoadmapItemDocument[]
    ): DailyTaskOutput[] {
        return tasks.map(task => {
            const existingResources = task.resources || [];
            if (existingResources.length > 0) {
                return task;
            }

            const generatedResources = this.resolveResourcesForTask(task, roadmapItems);
            return {
                ...task,
                resources: generatedResources,
            };
        });
    }
}

export const taskResourceService = new TaskResourceService();
