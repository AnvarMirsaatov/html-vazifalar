"use client";

import { useEffect, useRef, useState } from "react";
import { gunzipSync, strFromU8 } from "fflate";
import type { DemoLayout } from "./format";
import { renderDemo } from "./render";
import styles from "../task.module.css";

export default function LiveDemo({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const target = container.current!;
    const controller = new AbortController();
    setStatus("loading");
    let dispose: (() => void) | undefined;
    async function load() {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error("Missing preview");
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (controller.signal.aborted) return;
      const layout: DemoLayout = JSON.parse(strFromU8(gunzipSync(bytes)));
      dispose = renderDemo(layout, target, () => setStatus("ready"));
    }
    load().catch(() => {
      if (!controller.signal.aborted) setStatus("error");
    });
    return () => {
      controller.abort();
      dispose?.();
    };
  }, [url, attempt]);

  return (
    <div
      role="region"
      aria-label={title + " • interaktiv namuna"}
      className={styles.preview}
      aria-busy={status === "loading"}
      data-demo={status}
    >
      {status === "loading" && (
        <p className={styles.message}>Namuna yuklanmoqda…</p>
      )}
      {status === "error" && (
        <p className={styles.message} role="alert">
          Namuna yuklanmadi.{" "}
          <button onClick={() => retry((n) => n + 1)}>Qayta urinish</button>
        </p>
      )}
      <div ref={container} />
    </div>
  );
}
