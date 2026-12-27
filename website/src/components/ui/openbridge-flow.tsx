"use client"

import * as React from "react"
import { FlowLogo, type FlowLogoId } from "./provider-logos"
import "./openbridge-flow.css"

type Route = {
  source: { name: string; logos: FlowLogoId[] }
  dest: { name: string; logo: FlowLogoId }
  badge: "DEFAULT" | "LIVE"
  desc: string
  command: string
}

const ROUTES: Route[] = [
  {
    source: { name: "OpenCode", logos: ["opencode"] },
    dest: { name: "Claude Code", logo: "claude-code" },
    badge: "DEFAULT",
    desc: "Claude Code on OpenCode models. The direct path without --source.",
    command: "openbridge claude",
  },
  {
    source: { name: "Claude CLI", logos: ["claude-cli"] },
    dest: { name: "Codex", logo: "codex" },
    badge: "LIVE",
    desc: "Claude inside Codex.",
    command: "openbridge --source claude-cli -m claude-cli/sonnet codex",
  },
  {
    source: { name: "Claude CLI", logos: ["claude-cli"] },
    dest: { name: "Antigravity", logo: "antigravity" },
    badge: "LIVE",
    desc: "Claude inside Antigravity.",
    command: "openbridge --source claude-cli -m claude-cli/sonnet agy",
  },
  {
    source: { name: "Antigravity", logos: ["antigravity"] },
    dest: { name: "Claude Code", logo: "claude-code" },
    badge: "LIVE",
    desc: "Gemini inside Claude Code.",
    command: "openbridge --source agy -m agy/default claude",
  },
  {
    source: { name: "Codex", logos: ["codex"] },
    dest: { name: "OpenCode", logo: "opencode" },
    badge: "LIVE",
    desc: "Codex inside OpenCode.",
    command: "openbridge --source codex -m codex/default opencode",
  },
  {
    source: { name: "API keys / local", logos: ["api-keys"] },
    dest: { name: "Serve", logo: "serve" },
    badge: "LIVE",
    desc: "Gateway for editors, SDKs, and custom clients.",
    command: "openbridge --source env serve --port 4141",
  },
]

function CommandTokens({ command }: { command: string }) {
  const tokens = command.split(" ")
  return (
    <code className="ob-route-cmd-code">
      {tokens.map((token, i) => {
        const kind =
          i === 0
            ? "is-bin"
            : token.startsWith("--") || token.startsWith("-")
              ? "is-flag"
              : token.includes("/")
                ? "is-model"
                : "is-arg"
        return (
          <span key={i} className={`ob-route-tok ${kind}`}>
            {token}
            {i < tokens.length - 1 ? " " : ""}
          </span>
        )
      })}
    </code>
  )
}

function RouteCopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef(0)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const done = (ok: boolean) => {
    if (!ok) return
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1500)
  }
  const onCopy = () => {
    const legacyCopy = () => {
      const area = document.createElement("textarea")
      area.value = text
      area.setAttribute("readonly", "")
      area.style.position = "fixed"
      area.style.opacity = "0"
      document.body.appendChild(area)
      area.select()
      let ok = false
      try {
        ok = document.execCommand("copy")
      } catch {
        ok = false
      }
      document.body.removeChild(area)
      return ok
    }
    if (legacyCopy()) {
      done(true)
    } else if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done(true), () => done(false))
    } else {
      done(false)
    }
  }
  return (
    <button type="button" className="ob-route-copy" onClick={onCopy} aria-label={`Copy ${text}`}>
      {copied ? "Copied!" : "Copy"}
    </button>
  )
}

export default function OpenBridgeFlow() {
  return (
    <section className="ob-route-section" id="how-it-works" aria-labelledby="ob-route-h">
      <div className="ob-route-head">
        <h2 className="ob-h2" id="ob-route-h">One command per route.</h2>
        <p className="ob-body ob-route-sub">
          Run Claude Code directly on OpenCode models, or pair any signed-in CLI or API source with any supported client using <code>--source</code>.
        </p>
      </div>

      <div className="ob-route-grid">
        {ROUTES.map((route, i) => (
          <div
            key={route.command}
            className="ob-spec ob-spec-card ob-route-shell"
            style={{ "--i": i } as React.CSSProperties}
          >
            <article className="ob-card ob-route-card">
              <div className="ob-route-top">
                <span className="ob-route-endpoint">
                  <span className="ob-route-logos">
                    {route.source.logos.map((logo) => (
                      <FlowLogo key={logo} id={logo} size={34} label={route.source.name} />
                    ))}
                  </span>
                  <span className="ob-route-name">{route.source.name}</span>
                </span>
                <span className="ob-route-arrow" aria-hidden="true">⟶</span>
                <span className="ob-route-endpoint">
                  <FlowLogo id={route.dest.logo} size={34} label={route.dest.name} />
                  <span className="ob-route-name">{route.dest.name}</span>
                </span>
                <span className={"ob-route-badge " + (route.badge === "DEFAULT" ? "is-default" : "is-live")}>
                  {route.badge}
                </span>
              </div>
              <p className="ob-route-desc">{route.desc}</p>
              <div className="ob-route-cmd">
                <CommandTokens command={route.command} />
                <RouteCopyButton text={route.command} />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
