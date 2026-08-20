"use client";

import { useEffect, useState } from "react";
import type { TemplateDefinition } from "@/lib/blocks";
import type { DeepPartial, TemplateTheme } from "@/lib/theme";
import { TemplateRenderer } from "@/components/template-renderer";

/**
 * Full-page template render used both as a standalone page and inside the
 * customizer's device-frame iframe. When embedded, it listens for `postMessage`
 * theme updates so the parent can live-edit the theme while the iframe provides
 * a real, device-width viewport (true responsive reflow at 390px/834px/etc.).
 */
export function FullPreview({ template }: { template: TemplateDefinition }) {
  const [override, setOverride] = useState<DeepPartial<TemplateTheme> | undefined>(undefined);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      // Same-origin only; ignore anything that isn't our customizer payload.
      if (e.origin !== window.location.origin) return;
      const data = e.data;
      if (data && data.source === "template-customizer" && data.theme) {
        setOverride(data.theme as DeepPartial<TemplateTheme>);
      }
    }
    window.addEventListener("message", onMessage);
    // Tell the parent we're ready to receive the current theme.
    if (window.parent !== window) {
      window.parent.postMessage({ source: "template-preview", ready: true }, window.location.origin);
    }
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return <TemplateRenderer template={template} themeOverride={override} />;
}
