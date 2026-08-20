"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { TemplateDefinition } from "@/lib/blocks";
import { themePresets, type ThemePresetName, type DeepPartial, type TemplateTheme } from "@/lib/theme";

type Device = "desktop" | "tablet" | "mobile";

const deviceLabel: Record<Device, string> = { desktop: "Máy tính", tablet: "Máy tính bảng", mobile: "Điện thoại" };

const FONT_OPTIONS = [
  { label: "Space Grotesk", value: "'Space Grotesk', system-ui, sans-serif" },
  { label: "Fraunces (serif)", value: "'Fraunces', Georgia, serif" },
  { label: "Plus Jakarta", value: "'Plus Jakarta Sans', system-ui, sans-serif" },
  { label: "Poppins", value: "'Poppins', system-ui, sans-serif" },
  { label: "System", value: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" },
];

export function Customizer({ template }: { template: TemplateDefinition }) {
  const presetNames = Object.keys(themePresets) as ThemePresetName[];
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [device, setDevice] = useState<Device>("desktop");
  const [panelOpen, setPanelOpen] = useState(true);
  const [preset, setPreset] = useState<ThemePresetName | "custom">("custom");

  const [primary, setPrimary] = useState(template.theme.colors.primary);
  const [accent, setAccent] = useState(template.theme.colors.accent);
  const [bg, setBg] = useState(template.theme.colors.bg);
  const [radius, setRadius] = useState(parseInt(template.theme.radius, 10) || 12);
  const [heading, setHeading] = useState(template.theme.fonts.heading);

  const override: DeepPartial<TemplateTheme> = useMemo(
    () => ({ colors: { primary, accent, bg }, radius: `${radius}px`, fonts: { heading } }),
    [primary, accent, bg, radius, heading],
  );

  // Push the live theme into the preview iframe (its own viewport = true responsive).
  const postTheme = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { source: "template-customizer", theme: override },
      window.location.origin,
    );
  }, [override]);

  useEffect(() => {
    postTheme();
  }, [postTheme]);

  useEffect(() => {
    function onMsg(e: MessageEvent) {
      if (e.origin !== window.location.origin) return;
      if (e.data?.source === "template-preview" && e.data.ready) postTheme();
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [postTheme]);

  function applyPreset(name: ThemePresetName) {
    const p = themePresets[name];
    setPreset(name);
    setPrimary(p.colors.primary);
    setAccent(p.colors.accent);
    setBg(p.colors.bg);
    setRadius(parseInt(p.radius, 10) || 12);
    setHeading(p.fonts.heading);
  }
  function reset() {
    setPreset("custom");
    setPrimary(template.theme.colors.primary);
    setAccent(template.theme.colors.accent);
    setBg(template.theme.colors.bg);
    setRadius(parseInt(template.theme.radius, 10) || 12);
    setHeading(template.theme.fonts.heading);
  }

  const exported = JSON.stringify({ colors: { primary, accent, bg }, radius: `${radius}px`, fonts: { heading } }, null, 2);
  const src = `/preview/${template.category}/${template.slug}/full`;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--shell-bg)]">
      {/* Toolbar */}
      <div className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-[var(--shell-border)] bg-[var(--shell-bg)] px-4 py-3">
        <div className="flex items-center gap-3">
          <a href="/" className="rounded-lg border border-[var(--shell-border)] px-3 py-1.5 text-sm text-[var(--shell-text)] hover:border-[var(--shell-accent)]">
            ← Thư viện
          </a>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-[var(--shell-text)]">{template.name}</div>
            <div className="text-xs capitalize text-[var(--shell-muted)]">Template {template.category}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-[var(--shell-border)] p-1">
            {(["desktop", "tablet", "mobile"] as Device[]).map((d) => (
              <button
                key={d}
                onClick={() => setDevice(d)}
                title={deviceLabel[d]}
                className={`rounded-md px-2.5 py-1 text-xs ${
                  device === d ? "bg-[var(--shell-accent)] text-white" : "text-[var(--shell-muted)] hover:text-[var(--shell-text)]"
                }`}
              >
                {d === "desktop" ? "🖥" : d === "tablet" ? "▭" : "▯"}
                <span className="ml-1 hidden sm:inline">{deviceLabel[d]}</span>
              </button>
            ))}
          </div>
          <a href={src} target="_blank" rel="noreferrer" className="hidden rounded-lg border border-[var(--shell-border)] px-3 py-1.5 text-sm text-[var(--shell-text)] hover:border-[var(--shell-accent)] sm:block">
            Toàn màn hình ↗
          </a>
          <button onClick={() => setPanelOpen((v) => !v)} className="rounded-lg bg-[var(--shell-accent)] px-3 py-1.5 text-sm font-semibold text-white">
            {panelOpen ? "Ẩn" : "Tuỳ biến"}
          </button>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Preview stage with device frame */}
        <div className="min-w-0 flex-1 overflow-auto bg-[var(--shell-panel)] p-4 sm:p-8">
          <DeviceFrame device={device}>
            <iframe
              ref={iframeRef}
              src={src}
              title={`${template.name} preview`}
              onLoad={postTheme}
              className="block h-full w-full border-0 bg-white"
            />
          </DeviceFrame>
        </div>

        {/* Control panel */}
        <AnimatePresence>
          {panelOpen ? (
            <motion.aside
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="hidden w-80 shrink-0 overflow-y-auto border-l border-[var(--shell-border)] bg-[var(--shell-bg)] p-5 lg:block"
            >
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--shell-text)]">Tuỳ biến giao diện</h2>

              <Label>Mẫu có sẵn</Label>
              <div className="grid grid-cols-2 gap-2">
                {presetNames.map((name) => (
                  <button
                    key={name}
                    onClick={() => applyPreset(name)}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs capitalize ${
                      preset === name ? "border-[var(--shell-accent)] text-[var(--shell-text)]" : "border-[var(--shell-border)] text-[var(--shell-muted)]"
                    }`}
                  >
                    <span className="h-3 w-3 rounded-full" style={{ background: themePresets[name].colors.primary }} />
                    {name}
                  </button>
                ))}
              </div>

              <Label>Màu sắc</Label>
              <ColorRow label="Màu chính" value={primary} onChange={(v) => { setPrimary(v); setPreset("custom"); }} />
              <ColorRow label="Màu nhấn" value={accent} onChange={(v) => { setAccent(v); setPreset("custom"); }} />
              <ColorRow label="Nền" value={bg} onChange={(v) => { setBg(v); setPreset("custom"); }} />

              <Label>Bo góc — {radius}px</Label>
              <input type="range" min={0} max={28} value={radius} onChange={(e) => { setRadius(Number(e.target.value)); setPreset("custom"); }} className="w-full accent-[var(--shell-accent)]" />

              <Label>Phông tiêu đề</Label>
              <select value={heading} onChange={(e) => { setHeading(e.target.value); setPreset("custom"); }} className="w-full rounded-lg border border-[var(--shell-border)] bg-[var(--shell-panel)] px-3 py-2 text-sm text-[var(--shell-text)]">
                {FONT_OPTIONS.map((f) => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>

              <div className="mt-6 flex gap-2">
                <button onClick={reset} className="flex-1 rounded-lg border border-[var(--shell-border)] px-3 py-2 text-sm text-[var(--shell-text)]">Đặt lại</button>
                <CopyButton text={exported} />
              </div>

              <Label>Cấu hình theme (dán vào dự án của bạn)</Label>
              <pre className="max-h-52 overflow-auto rounded-lg border border-[var(--shell-border)] bg-[var(--shell-panel)] p-3 text-[11px] leading-relaxed text-[var(--shell-muted)]">
{`<TemplateRenderer
  template={getTemplate("${template.category}", "${template.slug}")}
  themeOverride={${exported}}
/>`}
              </pre>
            </motion.aside>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Renders a realistic browser / tablet / phone bezel around the preview iframe. */
function DeviceFrame({ device, children }: { device: Device; children: React.ReactNode }) {
  if (device === "mobile") {
    return (
      <motion.div layout className="mx-auto" transition={{ type: "spring", stiffness: 220, damping: 26 }}>
        <div className="relative rounded-[3rem] border border-white/10 bg-neutral-900 p-3 shadow-2xl" style={{ width: 390 + 24 }}>
          {/* notch */}
          <div className="absolute left-1/2 top-3 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-neutral-900" />
          <div className="relative overflow-hidden rounded-[2.2rem] bg-white" style={{ width: 390, height: 780 }}>
            {children}
          </div>
          {/* home indicator */}
          <div className="absolute bottom-4 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/40" />
        </div>
      </motion.div>
    );
  }

  if (device === "tablet") {
    return (
      <motion.div layout className="mx-auto" transition={{ type: "spring", stiffness: 220, damping: 26 }}>
        <div className="relative rounded-[2rem] border border-white/10 bg-neutral-900 p-4 shadow-2xl" style={{ width: 834 + 32, maxWidth: "100%" }}>
          <div className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/30" />
          <div className="overflow-hidden rounded-[1rem] bg-white" style={{ width: 834, maxWidth: "100%", height: 1040 }}>
            {children}
          </div>
        </div>
      </motion.div>
    );
  }

  // desktop: browser chrome
  return (
    <motion.div layout className="mx-auto w-full max-w-6xl" transition={{ type: "spring", stiffness: 220, damping: 26 }}>
      <div className="overflow-hidden rounded-xl border border-black/20 bg-white shadow-2xl">
        <div className="flex items-center gap-2 border-b border-black/10 bg-neutral-100 px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <div className="mx-auto w-1/2 rounded-md bg-white py-1 text-center text-xs text-neutral-400">/ preview</div>
        </div>
        <div style={{ height: "74vh" }}>{children}</div>
      </div>
    </motion.div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="mb-2 mt-6 text-xs font-medium uppercase tracking-wide text-[var(--shell-muted)]">{children}</div>;
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <span className="text-sm text-[var(--shell-text)]">{label}</span>
      <div className="flex items-center gap-2">
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-20 rounded-md border border-[var(--shell-border)] bg-[var(--shell-panel)] px-2 py-1 text-xs text-[var(--shell-text)]" />
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-8 w-8 cursor-pointer rounded-md border border-[var(--shell-border)] bg-transparent" />
      </div>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="flex-1 rounded-lg bg-[var(--shell-accent)] px-3 py-2 text-sm font-semibold text-white"
    >
      {copied ? "Đã chép ✓" : "Sao chép"}
    </button>
  );
}
