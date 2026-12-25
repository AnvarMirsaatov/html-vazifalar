import { createElement, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { siteUrl } from "@/lib/site-url";
import { tags, attributes, type DemoLayout, type DemoNode } from "./format";

const propNames: Record<string, string> = {
  for: "htmlFor",
  minlength: "minLength",
  maxlength: "maxLength",
  colspan: "colSpan",
  rowspan: "rowSpan",
  checked: "defaultChecked",
};

function createNode(node: DemoNode, key = 0, page = false): ReactNode {
  if (typeof node === "string") return node;
  const [index, attrs, styles, children] = node;
  const tag = tags[index];
  const props: Record<string, unknown> = {
    key,
    className: (page ? "page " : "") + styles.map((i) => "k" + i).join(" "),
  };
  if (tag === "img") {
    props.loading = "lazy";
    props.onError = ({
      currentTarget,
    }: {
      currentTarget: HTMLImageElement;
    }) => {
      const fallback = siteUrl("/media/placeholder.svg");
      if (currentTarget.getAttribute("src") !== fallback)
        currentTarget.src = fallback;
    };
  }
  if (tag === "iframe")
    Object.assign(props, {
      loading: "lazy",
      allowFullScreen: true,
      referrerPolicy: "strict-origin-when-cross-origin",
      title: attrs.src?.includes("map") ? "Xarita" : "Video",
    });
  if (tag === "video")
    Object.assign(props, {
      controls: true,
      playsInline: true,
      preload: "metadata",
    });
  for (const [name, value] of Object.entries(attrs)) {
    if (!attributes.includes(name)) continue;
    if (name === "src") {
      if (value.startsWith("/media/")) props.src = siteUrl(value);
      else if (value.startsWith("https://")) props.src = value;
      continue;
    }
    if (name === "href" && !/^(https:\/\/|#)/.test(value)) continue;
    const prop =
      name === "value" && ["input", "textarea", "select"].includes(tag)
        ? "defaultValue"
        : (propNames[name] ?? name);
    props[prop] =
      [
        "required",
        "disabled",
        "checked",
        "multiple",
        "controls",
        "muted",
        "loop",
        "selected",
      ].includes(name) || value;
  }
  if (tag === "a" && attrs.href?.startsWith("https:")) {
    Object.assign(props, { target: "_blank", rel: "noopener noreferrer" });
  }
  if (tag === "textarea")
    return createElement(tag, {
      ...props,
      defaultValue: props.defaultValue ?? children.join(""),
    });
  return createElement(
    tag,
    props,
    ...children.map((child, i) => createNode(child, i)),
  );
}

function enableControls(root: ShadowRoot) {
  root.addEventListener("copy", (event) => {
    // Text and input values can be copied without exporting formatted markup.
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    )
      return;
    const text = window.getSelection()?.toString();
    if (text && event instanceof ClipboardEvent && event.clipboardData) {
      event.clipboardData.setData("text/plain", text);
      event.preventDefault();
    }
  });
  for (const form of root.querySelectorAll("form")) {
    form.autocomplete = "off";
    const feedback = document.createElement("output");
    feedback.setAttribute("role", "status");
    form.append(feedback);
    // Leave required, min/max, email validation, radio groups and reset to the browser.
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      feedback.textContent =
        "Forma tekshirildi. Mashqdagi ma’lumotlar hech qayerga yuborilmadi.";
    });
    form.addEventListener("input", () => {
      feedback.textContent = "";
    });
    form.addEventListener("reset", () => {
      feedback.textContent = "";
    });
  }
  for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      root
        .getElementById(link.hash.slice(1))
        ?.scrollIntoView({ block: "start" });
    });
  }
  for (const button of root.querySelectorAll<HTMLButtonElement>(
    "button[data-jump]",
  )) {
    const destination =
      button.dataset.jump === "contact" ? "form" : "h1:nth-of-type(2)";
    button.addEventListener("click", () =>
      root.querySelector(destination)?.scrollIntoView({ block: "center" }),
    );
  }
  const choices = [...root.querySelectorAll("button")].filter(
    (button) => !button.form && !button.dataset.jump,
  );
  const labels = choices.map((button) => button.textContent);
  for (const button of choices) {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      for (const [index, other] of choices.entries()) {
        other.textContent = other === button ? "✓ Tanlandi" : labels[index];
        other.setAttribute("aria-pressed", String(other === button));
      }
    });
  }
}

export function renderDemo(
  layout: DemoLayout,
  container: HTMLElement,
  ready: () => void,
) {
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "closed" });
  const sheet = new CSSStyleSheet();
  // One calculated property per class. Styles stay outside the copied DOM.
  const rules = layout.rules
    .map(([key, value, state], i) => `.k${i}${state}{${key}:${value}}`)
    .join("\n");
  sheet.replaceSync(`
    :host{all:initial;display:flow-root;overflow-x:auto;overflow-wrap:break-word;color:#000;background:white}
    .page{display:flow-root;margin:8px}
    :where(button,select,input[type=checkbox],input[type=radio],label[for]){cursor:pointer}
    :where(img,iframe,video,input,textarea,select,form,button){max-width:100%;box-sizing:border-box}
    ${rules}
    :focus-visible{outline:3px solid #8b69ff;outline-offset:3px}
    .page [data-jump]{border:0;font-family:inherit}
    button:active{filter:brightness(.85)}
    button[aria-pressed=true]{background:#12634a;color:white}
    output:not(:empty){display:block;padding:10px;margin:10px 0;background:#e7f9ef;color:#11613e;border-radius:6px;font:600 14px/1.5 Arial,sans-serif}
    div:has(>form),form{max-width:100%;box-sizing:border-box}
    [data-flow=row]{flex-wrap:wrap;row-gap:10px}
    [data-flow=row]>a{white-space:nowrap}
    @media(max-width:760px){
      .page [data-flow=row]{justify-content:center;gap:8px;height:auto}
      .page [data-flow=row]>div:not([data-flow]){flex:1 0 90px;min-height:40px;height:auto;padding:10px;font-size:16px}
      .page [data-flow=stack]{flex-direction:column;align-items:stretch}
      .page [data-flow=stack]>*{width:100%}
      .page [data-flow=tile]{padding:20px;min-width:0}
      .page [data-flow=tile] p{font-size:24px}
      .page ul{flex-wrap:wrap;gap:8px}
      .page.page{margin:0;padding:12px;overflow-wrap:anywhere}
      .page div,.page section,.page p,.page h1,.page h2,.page form{max-width:100%;box-sizing:border-box}
      .page div:has(form){margin-left:0;margin-right:0;width:100%;padding-inline:10px}
      .page input,.page select,.page textarea{font-size:16px}
      .page form{padding-inline:8px}
      .page table{display:block;max-width:100%;overflow-x:auto}
      .page :is(video,iframe){max-height:64vw}
      .page img{max-width:100%;height:auto}
      .page h1{font-size:26px}
      .page h2{font-size:22px}
    }
  `);
  root.adoptedStyleSheets = [sheet];
  container.replaceChildren(host);
  const reactRoot = createRoot(root);
  reactRoot.render(
    createElement(
      "div",
      {
        style: { display: "contents" },
        ref: (element: HTMLDivElement | null) => {
          if (element) {
            enableControls(root);
            ready();
          }
        },
      },
      createNode(layout.body, 0, true),
    ),
  );
  return () => {
    host.remove();
    queueMicrotask(() => reactRoot.unmount());
  };
}
