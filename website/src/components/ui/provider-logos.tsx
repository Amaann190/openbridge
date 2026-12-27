import * as React from "react"
import {
  Anthropic,
  Antigravity,
  ClaudeCode,
  Codex,
  Gemini,
  GeminiCLI,
  GithubCopilot,
  Grok,
  Groq,
  LmStudio,
  Mistral,
  Nvidia,
  Ollama,
  OpenAI,
  OpenCode,
  OpenRouter,
  Qwen,
  Together,
  XAI,
} from "@lobehub/icons"
import openbridgeIconUrl from "../../../assets/icon.svg"

export type FlowLogoId =
  | "openbridge"
  | "opencode-free"
  | "opencode"
  | "openrouter"
  | "gemini"
  | "gemini-cli"
  | "openai"
  | "anthropic"
  | "groq"
  | "mistral"
  | "xai"
  | "together"
  | "lmstudio"
  | "ollama"
  | "nvidia"
  | "claude-cli"
  | "claude-code"
  | "antigravity"
  | "agy"
  | "codex"
  | "aider"
  | "serve"
  | "copilot"
  | "qwen"
  | "grok-build"
  | "custom-local"
  | "api-keys"
  | "safety"

type LogoProps = {
  size?: number
  className?: string
  label?: string
}

function Tile({ children, size = 28, className = "", label }: LogoProps & { children: React.ReactNode }) {
  return (
    <span
      className={"ob-flow-logo" + (className ? " " + className : "")}
      style={{ width: size, height: size }}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </span>
  )
}

function AiderMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 5.5 9 12l-5 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 5.5 16 12l-5 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
      <circle cx="19.2" cy="6.4" r="1.7" fill="currentColor" />
    </svg>
  )
}

function SafetyMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 3.8 19 6.4v5.2c0 4.3-2.9 7.7-7 9.1-4.1-1.4-7-4.8-7-9.1V6.4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m8.8 11.8 2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ApiKeysMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="8.2" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M11.4 12h8.1M16.8 12v3M19.5 12v2.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="8.2" cy="12" r="1" fill="currentColor" />
    </svg>
  )
}

function ServeMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 9.5h7v5H4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M13 9.5h7v5h-7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M11 12h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7.5 7v-1.5M16.5 7V5.5M7.5 18.5V17M16.5 18.5V17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function FlowLogo({ id, size = 28, className = "", label }: LogoProps & { id: FlowLogoId }) {
  if (id === "openbridge") {
    return (
      <Tile size={size} className={className} label={label}>
        <img src={openbridgeIconUrl} alt="" width={size - 8} height={size - 8} decoding="async" />
      </Tile>
    )
  }
  if (id === "opencode-free" || id === "opencode") {
    return (
      <Tile size={size} className={className} label={label}>
        <OpenCode size={size - 10} />
      </Tile>
    )
  }
  if (id === "openrouter") {
    return (
      <Tile size={size} className={className} label={label}>
        <OpenRouter size={size - 10} />
      </Tile>
    )
  }
  if (id === "gemini") {
    return (
      <Tile size={size} className={className} label={label}>
        <Gemini size={size - 10} />
      </Tile>
    )
  }
  if (id === "gemini-cli") {
    return (
      <Tile size={size} className={className} label={label}>
        <GeminiCLI size={size - 10} />
      </Tile>
    )
  }
  if (id === "openai") {
    return (
      <Tile size={size} className={className} label={label}>
        <OpenAI size={size - 10} />
      </Tile>
    )
  }
  if (id === "anthropic") {
    return (
      <Tile size={size} className={className} label={label}>
        <Anthropic size={size - 10} />
      </Tile>
    )
  }
  if (id === "groq") {
    return (
      <Tile size={size} className={className} label={label}>
        <Groq size={size - 10} />
      </Tile>
    )
  }
  if (id === "mistral") {
    return (
      <Tile size={size} className={className} label={label}>
        <Mistral size={size - 10} />
      </Tile>
    )
  }
  if (id === "xai") {
    return (
      <Tile size={size} className={className} label={label}>
        <XAI size={size - 10} />
      </Tile>
    )
  }
  if (id === "together") {
    return (
      <Tile size={size} className={className} label={label}>
        <Together size={size - 10} />
      </Tile>
    )
  }
  if (id === "lmstudio") {
    return (
      <Tile size={size} className={className} label={label}>
        <LmStudio size={size - 10} />
      </Tile>
    )
  }
  if (id === "ollama") {
    return (
      <Tile size={size} className={className} label={label}>
        <Ollama size={size - 10} />
      </Tile>
    )
  }
  if (id === "nvidia") {
    return (
      <Tile size={size} className={className} label={label}>
        <Nvidia size={size - 10} />
      </Tile>
    )
  }
  if (id === "claude-cli") {
    return (
      <Tile size={size} className={className} label={label}>
        <Anthropic size={size - 10} />
      </Tile>
    )
  }
  if (id === "claude-code") {
    return (
      <Tile size={size} className={className} label={label}>
        <ClaudeCode size={size - 10} />
      </Tile>
    )
  }
  if (id === "antigravity" || id === "agy") {
    return (
      <Tile size={size} className={className} label={label}>
        <Antigravity size={size - 10} />
      </Tile>
    )
  }
  if (id === "codex") {
    return (
      <Tile size={size} className={className} label={label}>
        <Codex size={size - 10} />
      </Tile>
    )
  }
  if (id === "copilot") {
    return (
      <Tile size={size} className={className} label={label}>
        <GithubCopilot size={size - 10} />
      </Tile>
    )
  }
  if (id === "qwen") {
    return (
      <Tile size={size} className={className} label={label}>
        <Qwen size={size - 10} />
      </Tile>
    )
  }
  if (id === "grok-build") {
    return (
      <Tile size={size} className={className} label={label}>
        <Grok size={size - 10} />
      </Tile>
    )
  }
  if (id === "api-keys") {
    return (
      <Tile size={size} className={className} label={label}>
        <ApiKeysMark size={size - 10} />
      </Tile>
    )
  }
  if (id === "safety") {
    return (
      <Tile size={size} className={className} label={label}>
        <SafetyMark size={size - 10} />
      </Tile>
    )
  }
  if (id === "custom-local") {
    return (
      <Tile size={size} className={className} label={label}>
        <Ollama size={size - 10} />
      </Tile>
    )
  }
  if (id === "aider") {
    return (
      <Tile size={size} className={className} label={label}>
        <AiderMark size={size - 10} />
      </Tile>
    )
  }
  return (
    <Tile size={size} className={className} label={label}>
      <ServeMark size={size - 10} />
    </Tile>
  )
}
