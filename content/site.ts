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
  /** hero sits under the title block. body sits under "What it does". */
  placement: "hero" | "body";
};

export type Project = {
  slug: string;
  name: string;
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
  images: ProjectImage[];
  whatItDoes: string[];
  howItsBuilt: string;
  howItsTested: string;
};

export function filled(value: string): boolean {
  return value.trim().length > 0;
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
  // Place the file at public/headshot.jpg, then set this to "/headshot.jpg".
  headshot: "",
  education:
    "B.Eng Electrical and Electronics, Federal University of Agriculture, Makurdi, 2025.",
};

/** Hidden until a real URL is set. */
export const extraProfiles: { label: string; href: string }[] = [
  // X/Twitter URL
  { label: "X", href: "" },
  // LeetCode, a second site, or similar
  { label: "Other", href: "" },
];

export const skills: { label: string; items: string }[] = [
  { label: "Languages", items: "Go, Python" },
  {
    label: "Backend",
    items: "REST, webhooks, PostgreSQL, Docker, GitHub Actions",
  },
  { label: "AI", items: "LLM APIs, structured tool use, RAG" },
];

export const experience: Experience[] = [
  {
    role: "Trainee AI Engineer",
    org: "Learn2earn NG",
    place: "Lagos",
    dates: "Feb 2026 – present",
    bullets: [
      "LLM API integration and RAG backends.",
      // Name the system and what it did.
      // One number you can defend: reviews run, latency, or a bug class removed.
    ],
    // Stack actually used on this job.
    tech: [],
    companyUrl: "",
    logo: "",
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
    outcome:
      "Risk score, merge call (safe / caution / block), and line-level findings posted back to the pull request.",
    stack: ["Go", "FastAPI", "Claude structured tool-use", "PostgreSQL", "React"],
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
    outcome:
      "1–8 week sales forecast from a daily CSV. TabPFN with a 10–90% band, unusual-day flags, a 28-day backtest against a same-as-last-week baseline, and a Gemma agent for plain-English questions and what-ifs.",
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
        placement: "hero",
      },
      {
        src: "/images/shopcast-unusual-days.png",
        alt: "shopCast table of unusual sales days marked as spikes or drops",
        caption:
          "Unusual days on the same sample: each row is a spike or a drop against the model’s expectation.",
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
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
