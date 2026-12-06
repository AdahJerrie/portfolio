/**
 * All visible copy lives in this file.
 * Portrait: drop a photo at public/images/profile.jpg, then set person.headshot
 * to person.profileImagePath ("/images/profile.jpg").
 * Fonts and colors: app/styles/variables.css. Breakpoints: app/styles/responsive.css.
 */

export type Experience = {
  role: string;
  org: string;
  place: string;
  dates: string;
  bullets: string[];
  tech: string[];
  companyUrl: string;
  logo: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  /** hero sits under the title block. body sits under "What it does". */
  placement: "hero" | "body";
};

export type Project = {
  slug: string;
  name: string;
  /** One line under the project title on the home page. */
  subheading: string;
  /** Two or three sentences for the home page row. */
  summary: string;
  outcome: string;
  /** Project page. Home uses cardStack when that list is non-empty. */
  stack: string[];
  cardStack: string[];
  /** Shown under the stack on the project page only. */
  stackNote: string;
  ownership: string;
  repo: string;
  demo: string;
  /** A number from a real run, not from sample data. */
  impact: string;
  /** Specific, or leave blank. */
  next: string;
  /** Case-page heading. When set, the case page uses `story` instead of `outcome`. */
  storyTitle?: string;
  story?: string[];
  /** YouTube URL of the app in use. Empty hides the player. */
  video?: string;
  images: ProjectImage[];
  whatItDoes: string[];
  howItsBuilt: string;
  howItsTested: string;
};

export type TextRun = {
  text: string;
  strong?: boolean;
};

export type SocialIconName = "github" | "linkedin" | "youtube" | "x" | "medium" | "leetcode";

export type SkillIconName =
  | "go"
  | "python"
  | "rest"
  | "webhooks"
  | "postgres"
  | "docker"
  | "actions"
  | "llm"
  | "tool"
  | "rag";

export function filled(value: string): boolean {
  return value.trim().length > 0;
}

export function youtubeId(url: string): string {
  if (!filled(url)) return "";
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") return parsed.pathname.replace(/^\//, "");
    const watch = parsed.searchParams.get("v");
    if (watch) return watch;
    const parts = parsed.pathname.split("/").filter(Boolean);
    const embed = parts.indexOf("embed");
    if (embed >= 0 && parts[embed + 1]) return parts[embed + 1];
  } catch {
    return "";
  }
  return "";
}

export const person = {
  name: "Jeremiah Adah",
  role: "AI Software Engineer",
  seeking:
    "Looking for a role building LLM integration inside production backends.",
  proof:
    "I ship Go and Python services that sit in front of models. PRSentry verifies GitHub webhooks, fetches pull-request diffs as a GitHub App, and posts structured Claude reviews back to the pull request.",
  location: "Makurdi, Nigeria",
  email: "adahjeremiah3@gmail.com",
  whatsappDisplay: "+234 8100 690 080",
  whatsappHref: "https://wa.me/2348100690080",
  github: "https://github.com/AdahJerrie",
  x: "https://x.com/adah_jerry",
  linkedin: "https://linkedin.com/in/jeremiahadah/",
  resumeHref: "/Jeremiah Adah — CV (AI Engineering).pdf",
  dev: "https://dev.to/adahjerrie",
  
  /**
   * Portrait file path. The hero uses `headshot` only when it is non-empty,
   * so a missing file does not 404. After adding the photo:
   *   headshot: "/images/profile.jpg"
   */
  profileImagePath: "/images/profile.JPG",
  headshot: "/images/profile.JPG",
  education:
    "B.Eng Electrical and Electronics, Federal University of Agriculture, Makurdi, 2025.",
};

export const hero = {
  lines: ["Hello,", `I'm ${person.name}`],
  bio: [
    { text: "An " },
    { text: "AI software engineer", strong: true },
    { text: " focused on backend development and " },
    { text: "LLM-powered applications", strong: true },
    { text: ". I work primarily with " },
    { text: "Go and Python", strong: true },
    {
      text: ", building REST APIs, integrating LLMs, and developing maintainable backend systems. I enjoy solving problems involving ",
    },
    {
      text: "system architecture, API design, AI integration, and software reliability",
      strong: true,
    },
    { text: ". My approach emphasizes " },
    {
      text: "testing, code quality, and contract-first collaboration",
      strong: true,
    },
    {
      text: ", along with understanding the engineering decisions behind the systems I build. Currently, I'm a Trainee AI Engineer at ",
    },
    { text: "Learn2Earn NG", strong: true },
    {
      text: ", where I build AI-powered applications, integrate LLM APIs, and develop and test backend software.",
    },
  ] satisfies TextRun[],
  resumeLabel: "Resume",
  hireLabel: "Bring me on board",
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experiences", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const copy = {
  seoDescription: `${person.name} is an AI software engineer who builds and analyzes AI systems, with a focus on architecture and performance.`,
  skip: "Skip to content",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  portraitAlt: "portrait goes here",
  preloader: "Jerrie's arena",
  experienceTitle: "Work Experience",
  experienceSubtitle: "What I've done so far",
  currentRole: "Current role",
  techStackLabel: "Tech Stack:",
  projectsTitle: "Projects",
  projectsSubtitle: "My Work .",
  viewProject: "View project",
  live: "Live",
  repo: "Repository",
  imagePlaceholder: "Screenshot goes here",
  skillsTitle: "Skills",
  skillsSubtitle: "Languages, backends, and models",
  contactTitle: "Contact",
  contactSubtitle: "Email or phone",
  phoneLabel: "Phone",
  emailCta: "Email me",
  educationLabel: "Education",
  copyright: `© ${new Date().getFullYear()} ${person.name}`,
  backToTop: "Back to top",
  backToProjects: "All projects",
  previous: "Previous project",
  next: "Next project",
  minorTitle: "More work",
  whatItDoes: "What it does",
  howItsBuilt: "How it's built",
  howItsTested: "How it's tested",
};

/** Shown only when href is non-empty. Fill a href to add the icon. */
export const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "GitHub", href: person.github, icon: "github" },
  { label: "LinkedIn", href: person.linkedin, icon: "linkedin" },
  { label: "YouTube", href: "https://youtu.be/JQ3YhtBR5t4", icon: "youtube" },
  // [X / Twitter URL]
  { label: "X", href: person.x, icon: "x" },
  // [Medium or Hashnode URL]
  { label: "Medium", href: "", icon: "medium" },
  // [LeetCode or HackerRank URL]
  { label: "LeetCode", href: "", icon: "leetcode" },
  {label: "Dev.to", href: person.dev, icon: "medium"}
];

export const visibleSocials = socials.filter((item) => filled(item.href));

export const skillGroups: {
  label: string;
  items: { name: string; icon: SkillIconName }[];
}[] = [
  {
    label: "Languages",
    items: [
      { name: "Go", icon: "go" },
      { name: "Python", icon: "python" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "REST", icon: "rest" },
      { name: "Webhooks", icon: "webhooks" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "Docker", icon: "docker" },
      { name: "GitHub Actions", icon: "actions" },
      { name: "FastAPI", icon: "python" },
    ],
  },
  {
    label: "AI",
    items: [
      { name: "LLM APIs", icon: "llm" },
      { name: "Structured tool use", icon: "tool" },
      { name: "RAG", icon: "rag" },
      { name: "Prompt engineering", icon: "llm" },
      { name: "AI automation", icon: "llm" },
    ],
  },
];

export const experience: Experience[] = [
  {
    role: "Trainee AI Engineer",
    org: "Learn2earn NG",
    place: "Lagos",
    dates: "Feb 2026 – present",
    bullets: [
      "Building AI-powered solutions.",
      "Python programming, LLM integration, prompt engineering, RAG systems.",
      "Collaborative development.",
      "Agentic systems.",
    ],
    // [Tech stack actually used on this job, e.g. Go, Python]
    tech: ["Python", "LLM integration", "RAG systems", "Prompt engineering"],
    companyUrl: "https://learn2earn.ng/",
    // [Company logo path, e.g. /images/learn2earn.png]
    logo: "/images/learn2earn.png",
  },
  {
    role: "IT operations support",
    org: "CAC Robotics/Tech Lab",
    place: "Gboko",
    dates: "Aug 2025 – Jan 2026",
    bullets: [
      "Supported ICT, programming, and digital-skills training under the lead trainer.",
      "Hands-on technical support for day-to-day lab operations.",
    ],
    tech: [],
    companyUrl: "",
    logo: "",
  },
  {
    role: "Production team",
    org: "FCS Tech Group",
    place: "Benue",
    dates: "Mar 2022 – Aug 2024",
    bullets: [
      "Assembled products to customer specifications and inspected for defects.",
      "Worked with the team on process changes that cut downtime.",
    ],
    tech: [],
    companyUrl: "",
    logo: "",
  },
];

export const projects: Project[] = [
  {
    slug: "prsentry",
    name: "PRSentry",
    subheading: "AI-Powered Pull Request Review Assistant",
    summary:
      "PRSentry is an AI-powered pull request review assistant that provides a risk score, merge call (safe / caution / block), and line-level findings posted back to the pull request. It is designed to help developers make informed decisions about merging code changes.",
    outcome:
      "Risk score, merge call (safe / caution / block), and line-level findings posted back to the pull request.",
    storyTitle: "What I built",
    story: [
      "•	Receives pull request diffs from GitHub through verified webhooks (HMAC-SHA256) and GitHub App authentication, then sends each review to the React dashboard, flagging risks, security vulnerabilities and suggested fixes. I built the Go backend and the LLM-integration layer of the Python FastAPI service: Claude structured tool use returns risk scores, merge recommendations (safe, caution, block) and line-level findings over a locked JSON contract, secured with a constant-time internal token. •	Persisted review history in PostgreSQL with atomic transactions and exposed it through a rate-limited REST API for the team's React dashboard. •	Verified with Go unit and PostgreSQL integration tests, and packaged with Docker Compose and GitHub Actions CI for all three services",
    ],
    stack: ["Go", "FastAPI", "LLM integration", "PostgreSQL", "React"],
    cardStack: [],
    stackNote: "",
    ownership:
      "Team of 3. I built the Go backend and the FastAPI analysis service.",
    repo: "https://github.com/AdahJerrie/prsentry",
    demo: "",
    impact: "",
    next: "",
    images: [
      {
        src: "/images/prsentry-dashboard.png",
        alt: "PRSentry review queue with a blocked pull request, a risk score, and a line-level finding",
        caption:
          "Review queue on sample campus pull requests. Verdicts are safe, caution, or block, with the line that triggered the finding.",
        width: 1264,
        height: 673,
        placement: "body",
      },
      {
        src: "/images/prsentry-homepage.png",
        alt: "PRSentry homepage with a clean, modern design",
        caption: "The main landing page for the PRSentry application.",
        width: 1264,
        height: 673,
        placement: "hero",
      },
    ],
    whatItDoes: [
      "HMAC-SHA256 webhook verification.",
      "GitHub App auth to fetch diffs.",
      "Review history in PostgreSQL with atomic transactions.",
      "Comments posted back to the pull request.",
      "Locked JSON contract with the FastAPI service.",
      "Claude structured tool-use returns a risk score, a merge recommendation, and line-level findings.",
      "Services authenticate with a constant-time internal token.",
      "React/TypeScript dashboard on a rate-limited REST API.",
    ],
    howItsBuilt:
      "Go orchestrates, FastAPI analyzes, Postgres stores history, React reads the rate-limited API, Docker Compose runs the set.",
    howItsTested:
      "GitHub Actions across Go (including PostgreSQL integration tests), Python, and React.",
  },
  {
    slug: "shopcast",
    name: "shopCast",
    subheading: "A sales forecast a small shop can actually pay for",
    summary:
      "1–8 week sales forecast from a daily CSV. TabPFN with a 10–90% band, unusual-day flags, a 28-day backtest against a same-as-last-week baseline, and a Gemma agent for plain-English questions and what-ifs. TabPFN runs through the Prior Labs API. The agent uses gemma-4-26b-a4b-it. Solo.",
    outcome:
      "The shop owner already knows Saturday is busy. What they cannot price is how much busier, or what happens if they run a Friday promo, or whether last month's slow Wednesday was just Wednesday.",
    storyTitle: "What I built",
    story: [
      "The shop owner already knows Saturday is busy. What they cannot price is how much busier, or what happens if they run a Friday promo, or whether last month's \"slow Wednesday\" was just Wednesday.",
      "Inventory comes in as a CSV file. shopCast uses the performance metrics to make informed sales predictions for the coming weeks using the TabPFN API.",
    ],
    video: "https://youtu.be/JQ3YhtBR5t4",
    stack: ["TabPFN", "Gemma", "Streamlit"],
    cardStack: ["TabPFN", "Gemma"],
    stackNote:
      "TabPFN runs through the Prior Labs API. The agent uses gemma-4-26b-a4b-it.",
    ownership: "Solo.",
    repo: "https://github.com/AdahJerrie/shopcast",
    demo: "https://shopcast.onrender.com/",
    impact: "",
    next: "",
    images: [
      {
        src: "/images/shopcast-forecast.png",
        alt: "shopCast forecast chart for sample bakery data, actual sales against the forecast",
        caption:
          "Sample bakery data, 28-day forecast against actual sales. Backtest error versus a same-as-last-week baseline.",
        width: 757,
        height: 397,
        placement: "hero",
      },
      {
        src: "/images/shopcast-unusual-days.png",
        alt: "shopCast table of unusual sales days marked as spikes or drops",
        caption:
          "Unusual days on the same sample: each row is a spike or a drop against the model’s expectation.",
        width: 757,
        height: 397,
        placement: "body",
      },
    ],
    whatItDoes: [
      "CSV upload.",
      "TabPFN forecast for 1–8 weeks with a 10–90% band.",
      "Unusual days scored by a model that did not see that day.",
      "Backtest on the last 28 days against a same-as-last-week baseline.",
      "Gemma agent for forecast questions, unusual days, and what-ifs such as a promo every Friday.",
    ],
    howItsBuilt: "",
    howItsTested: "",
  },
  {
    slug: "llm-cli",
    name: "LLM CLI Chat",
    subheading: "Non-streaming Go CLI over an HTTP LLM client",
    summary:
      "Non-streaming Go CLI over an HTTP LLM client: config, model and base-URL selection, API-key handling, timeouts, and a mock server. The mock server stands in when no live model is available. Solo.",
    outcome:
      "Non-streaming Go CLI over an HTTP LLM client: config, model and base-URL selection, API-key handling, timeouts, and a mock server.",
    stack: ["Go"],
    cardStack: [],
    stackNote: "",
    ownership: "Solo.",
    repo: "https://github.com/AdahJerrie/cli-llm-chat",
    demo: "",
    impact: "",
    next: "",
    images: [],
    whatItDoes: [
      "HTTP client.",
      "Configuration loading.",
      "Model and base-URL selection.",
      "API-key handling and context timeouts.",
      "Mock server when no live model is available.",
    ],
    howItsBuilt: "",
    howItsTested: "",
  },
  {
    slug: "health-companion",
    name: "Health Companion",
    subheading: "Rule-based symptom consultation and wellness tracking",
    summary:
      "A full-stack consultation prototype where users enter symptoms, age, and medical history to get context-aware guidance, warnings, and relief options. Its deterministic engine currently covers headache, fever, and cough, and keeps consultation history in memory. Experimental and not for diagnosis or real patient care.",
    outcome:
      "Health Companion demonstrates a guided consultation flow: users submit symptoms and context, then receive structured advice, warnings, relief options, and a confidence score. It is an experimental, rule-based prototype, not a medical diagnostic system or substitute for professional medical advice.",
    storyTitle: "Project overview",
    story: [
      "Health Companion is a full-stack web application for symptom consultations and wellness tracking. Users enter one or more symptoms, age, and medical history; the app returns structured advice, context-aware warnings, suggested relief options, a confidence score, and a consultation ID.",
      "The backend uses a deterministic knowledge base for headache, fever, and cough, with a generic safety response for unmatched symptoms. It adds warnings for users over 65, diabetes with fever, and asthma with cough. Consultation results and history are held in memory and are lost when the server restarts.",
      "This is an experimental educational MVP, not a medical diagnostic system. It has not been presented as clinically validated or production-ready for real patient data.",
    ],
    stack: [
      "JavaScript",
      "React 19",
      "Vite 7",
      "Tailwind CSS",
      "React Router",
      "Framer Motion",
      "Node.js",
      "Express 5",
    ],
    cardStack: ["React", "Express", "Rule-based engine", "Node.js"],
    stackNote:
      "The frontend and backend are separate apps. The Express JSON REST API defaults to port 5000; consultation sessions are stored in memory rather than a database.",
    ownership: "",
    repo: "https://github.com/AdahJerrie/Health-Companion",
    demo: "https://health-companion-smoky.vercel.app/",
    impact: "",
    next: "",
    images: [
      {
        src: "/images/health-companion-dashboard.png",
        alt: "health companion dashboard before consultation",
        caption:
          "Health Companion dashboard before consultation.",
        width: 1264,
        height: 673,
        placement: "hero",
      },
      {
        src: "/images/health-companion-consultation.png",
        alt: "health companion consultation view with symptoms, age, and medical history",
        caption:
          "Health Companion consultation view with symptoms, age, and medical history.",
        width: 1264,
        height: 673,
        placement: "body",
      },
      {
        src: "/images/health-companion-result.png",
        alt: "health companion consultation result view",
        caption:
          "Health Companion consultation result view with advice, warnings, relief options, and confidence score.",
        width: 1264,
        height: 673,
        placement: "body",
      },
    ],
    whatItDoes: [
      "Accepts one or more comma-separated symptoms, age, and medical history.",
      "Matches headache, fever, and cough against a structured knowledge base; unmatched symptoms receive generic safety guidance.",
      "Applies additional warnings for age over 65, diabetes with fever, and asthma with cough.",
      "Returns advice, warnings, relief options, a confidence score, and a session ID.",
      "Provides consultation results and history endpoints, including clearing stored history; the backend also supports adding a selected relief option to a session.",
      "Stores consultation sessions and results in process memory, so they do not persist across backend restarts.",
      "Is an educational prototype only, not medical advice, diagnosis, or treatment.",
    ],
    howItsBuilt:
      "The React/Vite frontend uses React Router, Tailwind CSS, and Framer Motion. A separate Node.js/Express backend exposes JSON REST endpoints and applies deterministic rules from a small symptom knowledge base. It uses in-memory arrays rather than persistent storage; the project does not use an LLM for its current health guidance.",
    howItsTested:
      "The README documents manual curl checks for the consultation API and an npm run lint command for the frontend. The repository does not include an automated test suite.",
  },
];

/**
 * Smaller pieces that are not in the main project rows.
 * Leave this empty to skip the carousel. Do not invent entries.
 */
export const minorProjects: Project[] = [];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function heroImage(project: Project): ProjectImage | undefined {
  return (
    project.images.find((image) => image.placement === "hero") ??
    project.images[0]
  );
}
