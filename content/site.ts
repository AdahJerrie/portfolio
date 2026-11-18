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
  linkedin: "https://www.linkedin.com/in/jeremiah-adah-74a03a24a",
  resumeHref: "/jeremiah-adah.pdf",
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
    { text: " who builds and analyzes AI systems, with a focus on " },
    { text: "architecture and performance", strong: true },
    {
      text: ". Orchestrating the development, integration, and implementation of ",
    },
    { text: "AI-powered systems", strong: true },
    { text: "." },
  ] satisfies TextRun[],
  resumeLabel: "Resume",
  hireLabel: "Hire me",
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
  preloader: "Hello",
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
  { label: "X", href: "", icon: "x" },
  // [Medium or Hashnode URL]
  { label: "Medium", href: "", icon: "medium" },
  // [LeetCode or HackerRank URL]
  { label: "LeetCode", href: "", icon: "leetcode" },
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
      "Risk score, merge call (safe / caution / block), and line-level findings posted back to the pull request. Team of 3. I built the Go backend and the FastAPI analysis service witht he LLM API integration. Go orchestrates, FastAPI analyzes, Postgres stores history, React reads the rate-limited API, Docker Compose runs the set.",
    outcome:
      "Risk score, merge call (safe / caution / block), and line-level findings posted back to the pull request.",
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
    slug: "touch-grass-fc",
    name: "Touch Grass FC",
    subheading: "Fair teams from a messy football group chat",
    summary:
      "Paste the group chat. Gemma, running locally through Ollama, sorts who is in, out, or maybe, including guests. Python then builds balanced sides from ratings of 1 to 5. Solo.",
    outcome:
      "Paste the group chat. A local model sorts who is in, out, or maybe, and Python deals balanced teams.",
    storyTitle: "What I built",
    story: [
      "Someone has to scroll the group chat, decide whether \"maybe\" means yes, and split the strong players. Touch Grass FC reads the chat as it is and sorts everyone into in, out, or maybe, including guests.",
      "You pick 2 to 6 teams. The model does not pick the sides. Python deals players from strongest to weakest onto the team that is currently the weakest, using ratings from 1 to 5.",
    ],
    stack: ["Python", "Gemma", "Ollama", "Streamlit"],
    cardStack: ["Python", "Gemma", "Streamlit"],
    stackNote:
      "Gemma 4 E2B runs on the laptop through Ollama. After the model download, the app needs no internet.",
    ownership: "Solo.",
    repo: "https://github.com/AdahJerrie/touch-grass-fc",
    demo: "",
    impact: "",
    next: "",
    images: [
      {
        src: "/images/touch-grass-home.png",
        alt: "Touch Grass FC home screen: paste a group chat, add ratings, and choose how many teams",
        caption:
          "Paste the chat as it is. Ratings are optional, from 1 to 5. Nothing is uploaded.",
        width: 1400,
        height: 958,
        placement: "hero",
      },
      {
        src: "/images/touch-grass-teams.png",
        alt: "Four balanced Touch Grass FC teams with matching strength totals",
        caption:
          "Four sides from one chat. Strength lands at 13, 13, 11, and 11. Maybes stay in reserve.",
        width: 1455,
        height: 953,
        placement: "body",
      },
    ],
    whatItDoes: [
      "Paste the group chat, messy lines included.",
      "Gemma on Ollama sorts each person into in, out, or maybe, and lists guests as their own players.",
      "Choose 2 to 6 teams.",
      "Python builds the sides. The strongest remaining player goes to the weakest team.",
      "Ratings run from 1 to 5. Players without a rating still get a place.",
    ],
    howItsBuilt:
      "rsvp.py asks the local model to read the chat. teams.py does the balancing. Streamlit is the page: a chat box, a ratings box, a team-count slider, and a coloured kit card for each side.",
    howItsTested:
      "Checked on a 20-person chat written with traps: two guests, people who change their mind, and lines that are not RSVPs.",
  },
  {
    slug: "safebite",
    name: "SafeBite AI",
    subheading: "An allergy-aware planner that checks the pantry first",
    summary:
      "Pick the allergens and what is in the kitchen. A Mastra agent screens every ingredient with a tool call, then Gemini writes a recipe inside those limits. Solo.",
    outcome:
      "The agent checks the pantry against the allergies before it writes the recipe.",
    storyTitle: "What I built",
    story: [
      "A friend plans meals around allergies, and a normal recipe box will still suggest something unsafe. SafeBite does not trust one prompt. The agent checks the pantry against the restrictions before it writes the recipe.",
      "You set the allergens, list what you have, and cap the prep time. The page shows a step-by-step recipe, the ingredients that passed, and a disclaimer.",
    ],
    stack: ["Mastra", "Gemini", "Next.js"],
    cardStack: ["Mastra", "Gemini"],
    stackNote:
      "Mastra binds allergenCheckerTool to the agent. Gemini writes the recipe only after that check.",
    ownership: "Solo.",
    repo: "https://github.com/AdahJerrie/safebite-agent",
    demo: "https://safebite-agent.onrender.com/",
    impact: "",
    next: "",
    images: [
      {
        src: "/images/safebite-dashboard.png",
        alt: "SafeBite dashboard with allergen toggles, pantry items, and a prep-time limit",
        caption:
          "Restrictions, pantry, and a prep-time cap. The agent is marked active before it writes anything.",
        width: 1836,
        height: 961,
        placement: "hero",
      },
      {
        src: "/images/safebite-recipe.png",
        alt: "SafeBite recipe that lists screened ingredients and timed steps",
        caption:
          "The recipe names the allergens it screened for, then the ingredients and the steps.",
        width: 1836,
        height: 961,
        placement: "body",
      },
    ],
    whatItDoes: [
      "Toggle allergens: peanuts, tree nuts, dairy, eggs, soy, gluten, shellfish, and fish.",
      "Enter the pantry and a maximum prep time.",
      "allergenCheckerTool inspects every ingredient before the recipe is written.",
      "The page shows the agent status while the check runs.",
      "The result is a step-by-step recipe, a safe ingredient list, and a disclaimer.",
    ],
    howItsBuilt:
      "Mastra runs the agent and the tool. Gemini writes the recipe. Next.js and Tailwind are the page. Render hosts it.",
    howItsTested: "",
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
