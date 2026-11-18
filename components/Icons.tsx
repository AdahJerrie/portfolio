import type { ReactNode } from "react";
import type { SkillIconName, SocialIconName } from "@/content/site";

function Svg({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {children}
    </svg>
  );
}

export function ArrowUpRight() {
  return (
    <Svg className="arrow">
      <path
        d="M7 17 17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ArrowUp() {
  return (
    <Svg>
      <path
        d="M12 19V5M6 11l6-6 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SocialIcon({ name }: { name: SocialIconName }) {
  switch (name) {
    case "github":
      return (
        <Svg>
          <path
            fill="currentColor"
            d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10.2 10.2 0 0 0 22 12.2C22 6.6 17.5 2 12 2Z"
          />
        </Svg>
      );
    case "linkedin":
      return (
        <Svg>
          <path
            fill="currentColor"
            d="M4.7 3.2a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.1 9h3.2v12H3.1V9Zm5.8 0h3.1v1.6h.1c.4-.8 1.5-1.7 3.1-1.7 3.4 0 4 2.2 4 5.1V21h-3.2v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21H8.9V9Z"
          />
        </Svg>
      );
    case "youtube":
      return (
        <Svg>
          <path
            fill="currentColor"
            d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6ZM10.2 15.4V9l5.2 3.2-5.2 3.2Z"
          />
        </Svg>
      );
    case "x":
      return (
        <Svg>
          <path
            fill="currentColor"
            d="M14.7 10.4 21.4 3h-1.6l-5.8 6.4L9.2 3H3.5l7 10.1L3.5 21h1.6l6.1-6.8L14.8 21h5.7l-7.3-10.6Zm-2.2 2.4-.7-1L5.7 4.2h2.4l4.5 6.4.7 1 5.9 8.4h-2.4l-4.8-6.8Z"
          />
        </Svg>
      );
    case "medium":
      return (
        <Svg>
          <path
            fill="currentColor"
            d="M4.2 7.2c0-.3-.1-.6-.4-.8L2.2 4.6V4.2h5.5l4.3 9.4 3.7-9.4H21v.4l-1.4 1.3c-.1.1-.2.3-.2.5v11.1c0 .2.1.4.2.5l1.3 1.3v.4h-6.7v-.4l1.4-1.3c.1-.1.1-.3.1-.5V8.8l-3.9 9.9h-.5L6.6 8.8v6.6c0 .4.1.8.4 1.1l1.7 2.1v.4H2v-.4l1.7-2.1c.3-.3.4-.7.4-1.1V7.2Z"
          />
        </Svg>
      );
    case "leetcode":
      return (
        <Svg>
          <path
            fill="currentColor"
            d="M14.2 4.2 8.6 9.8a3.2 3.2 0 0 0 0 4.4l5.6 5.6 1.3-1.3-5.6-5.6a1.4 1.4 0 0 1 0-1.8l5.6-5.6-1.3-1.3Zm-8 6.5H3.2v2.6h3V10.7Zm14.6 0h-3v2.6h3v-2.6Z"
          />
        </Svg>
      );
    default:
      return null;
  }
}

export function SkillIcon({ name }: { name: SkillIconName }) {
  switch (name) {
    case "go":
      return (
        <Svg>
          <text
            x="12"
            y="16.5"
            textAnchor="middle"
            fontSize="11"
            fontFamily="Poppins, sans-serif"
            fontWeight="600"
            fill="currentColor"
          >
            Go
          </text>
        </Svg>
      );
    case "python":
      return (
        <Svg>
          <path
            fill="currentColor"
            d="M12.2 3c-2.4 0-3.5 1.1-3.5 2.8V7.5h3.6v.6H7.2C5.4 8.1 4.4 9.3 4.4 11.4s1 3.3 2.8 3.3H8.6v-1.9c0-1.4 1.2-2.5 2.7-2.5h3.8c1.2 0 2.1-1 2.1-2.2V5.8C17.2 4.1 15.6 3 13.4 3h-1.2Zm-1.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
          />
          <path
            fill="currentColor"
            d="M11.8 21c2.4 0 3.5-1.1 3.5-2.8v-1.7h-3.6v-.6h4.9c1.8 0 2.8-1.2 2.8-3.3s-1-3.3-2.8-3.3h-1.4v1.9c0 1.4-1.2 2.5-2.7 2.5H8.7c-1.2 0-2.1 1-2.1 2.2v2.3c0 1.7 1.6 2.8 3.8 2.8h1.4Zm1.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
          />
        </Svg>
      );
    case "rest":
      return (
        <Svg>
          <path
            d="M8 6 3.5 12 8 18M16 6l4.5 6L16 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "webhooks":
      return (
        <Svg>
          <path
            d="M12 4.5a4 4 0 0 0-4 4c0 2.4 1.2 3.4 1.8 4.8h4.4c.6-1.4 1.8-2.4 1.8-4.8a4 4 0 0 0-4-4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M10 15.2h4M10.6 17.2h2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </Svg>
      );
    case "postgres":
      return (
        <Svg>
          <ellipse cx="12" cy="6.5" rx="6" ry="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M6 6.5v8.2c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6V6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M6 10.6c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </Svg>
      );
    case "docker":
      return (
        <Svg>
          <path
            d="M4.5 14.5h15.2c-.2 2.6-2.4 4.2-5.8 4.2-3.8 0-6.4-1.6-8.2-4.2h-1.2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7 14.5V12h2.3v2.5M10 14.5V12h2.3v2.5M13 14.5V12h2.3v2.5M10 11.4V9h2.3v2.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </Svg>
      );
    case "actions":
      return (
        <Svg>
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.2 8.8 16 12l-5.8 3.2V8.8Z" fill="currentColor" />
        </Svg>
      );
    case "llm":
      return (
        <Svg>
          <path
            d="M12 3.5 13.4 8 18 9.2 13.4 10.6 12 15.2 10.6 10.6 6 9.2 10.6 8 12 3.5Z"
            fill="currentColor"
          />
          <path
            d="M17.5 14.2 18.2 16.4 20.4 17.1 18.2 17.8 17.5 20 16.8 17.8 14.6 17.1 16.8 16.4 17.5 14.2Z"
            fill="currentColor"
          />
        </Svg>
      );
    case "tool":
      return (
        <Svg>
          <path
            d="M14.2 5.2a3.2 3.2 0 0 0-4.3 4.2L4.2 15.1 6.9 17.8l5.7-5.7a3.2 3.2 0 0 0 4.2-4.3l-2.2 2.2-1.7-1.7 1.3-1.1Z"
            fill="currentColor"
          />
        </Svg>
      );
    case "rag":
      return (
        <Svg>
          <path
            d="M6 5.5h8.5V19H6a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8.5 5.5H16a2 2 0 0 1 2 2V17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="15.2" cy="15.2" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="m16.8 16.8 2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </Svg>
      );
    default:
      return null;
  }
}
