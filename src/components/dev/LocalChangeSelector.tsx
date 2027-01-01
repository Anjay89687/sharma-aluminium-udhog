"use client";

import { useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { Crosshair, Copy, Check, Trash2, X, Plus, ListChecks } from "lucide-react";
import { toast } from "sonner";

interface SelectedTarget {
  pagePath: string;
  pageUrl: string;
  tag: string;
  selector: string;
  componentPath: string[];
  textSnippet: string;
  classes: string;
  extra: string;
  rect: { top: number; left: number; width: number; height: number };
}

interface ChangeNote {
  id: string;
  createdAt: string;
  target: SelectedTarget;
  instruction: string;
}

const STORAGE_KEY = "sau_local_change_notes_v1";

function isLocalUIElement(el: Element | null): boolean {
  if (!el) return false;
  return Boolean(el.closest("[data-local-selector-ui='true']"));
}

function getReactComponentPath(el: Element): string[] {
  const names: string[] = [];
  const key = Object.keys(el).find(
    (k) => k.startsWith("__reactFiber$") || k.startsWith("__reactInternalInstance$")
  );
  if (!key) return names;

  interface FiberNode {
    type?: string | { displayName?: string; name?: string } | null;
    return?: FiberNode | null;
  }

  let fiber = (el as unknown as Record<string, FiberNode | undefined>)[key] ?? null;
  let hops = 0;

  while (fiber && hops < 40 && names.length < 4) {
    hops++;
    const t = fiber.type;
    if (typeof t === "function" || (typeof t === "object" && t !== null)) {
      const name = t.displayName || t.name;
      if (
        name &&
        /^[A-Z]/.test(name) &&
        !name.startsWith("Inner") &&
        name !== "LocalChangeSelector" &&
        name !== "OuterLayoutRouter" &&
        name !== "InnerLayoutRouter" &&
        name !== "RenderFromTemplateContext" &&
        name !== "ScrollAndFocusHandler" &&
        name !== "SegmentViewNode" &&
        name !== "ErrorBoundary" &&
        name !== "LoadingBoundary" &&
        name !== "NotFoundBoundary" &&
        name !== "HTTPAccessFallbackBoundary" &&
        name !== "RedirectBoundary" &&
        name !== "HotReload" &&
        name !== "Router" &&
        name !== "AppRouter" &&
        !names.includes(name)
      ) {
        names.push(name);
      }
    }
    fiber = fiber.return ?? null;
  }

  return names;
}

function buildCssSelector(el: Element): string {
  if (el.id) {
    return `#${CSS.escape(el.id)}`;
  }

  const parts: string[] = [];
  let current: Element | null = el;
  let depth = 0;

  while (current && current.tagName.toLowerCase() !== "body" && depth < 5) {
    let part = current.tagName.toLowerCase();
    if (current.id) {
      part = `#${CSS.escape(current.id)}`;
      parts.unshift(part);
      break;
    }

    const parent: Element | null = current.parentElement;
    if (parent) {
      const currentTag = current.tagName;
      const siblings = Array.from(parent.children).filter(
        (child) => child.tagName === currentTag
      );
      if (siblings.length > 1) {
        const index = siblings.indexOf(current) + 1;
        part += `:nth-of-type(${index})`;
      }
    }

    parts.unshift(part);
    current = parent;
    depth++;
  }

  return parts.join(" > ") || el.tagName.toLowerCase();
}

function describeElement(el: Element): SelectedTarget {
  const rect = el.getBoundingClientRect();
  const tag = el.tagName.toLowerCase();
  const rawText = (el.textContent || "").replace(/\s+/g, " ").trim();
  const textSnippet =
    rawText.length > 160 ? `${rawText.slice(0, 157)}...` : rawText;

  const classAttr = el.getAttribute("class") || "";
  const classes =
    classAttr.length > 180 ? `${classAttr.slice(0, 177)}...` : classAttr;

  const extras: string[] = [];
  if (tag === "a") {
    const href = el.getAttribute("href");
    if (href) extras.push(`href="${href}"`);
  }
  if (tag === "img") {
    const alt = el.getAttribute("alt");
    const src = el.getAttribute("src");
    if (alt) extras.push(`alt="${alt}"`);
    if (src) extras.push(`src="${src.slice(0, 120)}"`);
  }
  if (tag === "input" || tag === "textarea" || tag === "select") {
    const placeholder = el.getAttribute("placeholder");
    const name = el.getAttribute("name");
    if (name) extras.push(`name="${name}"`);
    if (placeholder) extras.push(`placeholder="${placeholder}"`);
  }

  return {
    pagePath: `${window.location.pathname}${window.location.search}`,
    pageUrl: window.location.href,
    tag,
    selector: buildCssSelector(el),
    componentPath: getReactComponentPath(el),
    textSnippet,
    classes,
    extra: extras.join(" | "),
    rect: {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    },
  };
}

function formatSingleNote(note: ChangeNote, index?: number): string {
  const heading =
    typeof index === "number"
      ? `### Change ${index + 1}: \`<${note.target.tag}>\` on \`${note.target.pagePath}\``
      : `### Requested Change: \`<${note.target.tag}>\` on \`${note.target.pagePath}\``;

  const lines = [heading];
  lines.push(`- **What to change:** ${note.instruction.trim()}`);
  lines.push(`- **Page:** ${note.target.pagePath} (${note.target.pageUrl})`);
  if (note.target.componentPath.length > 0) {
    lines.push(`- **React component:** ${note.target.componentPath.join(" → ")}`);
  }
  lines.push(`- **Selector:** \`${note.target.selector}\``);
  if (note.target.textSnippet) {
    lines.push(`- **Visible text:** "${note.target.textSnippet}"`);
  }
  if (note.target.extra) {
    lines.push(`- **Attributes:** ${note.target.extra}`);
  }
  if (note.target.classes) {
    lines.push(`- **Classes:** \`${note.target.classes}\``);
  }
  lines.push(
    `- **Size:** ${Math.round(note.target.rect.width)}×${Math.round(note.target.rect.height)}px`
  );
  return lines.join("\n");
}

function formatPrompt(notes: ChangeNote[]): string {
  const header = [
    "Please make the following UI/code changes in the **Sharma Aluminium Udhyog** Next.js project (`D:\\Website\\Sharma Aluminium`):",
    "",
  ];
  const body = notes.map((n, i) => formatSingleNote(n, notes.length > 1 ? i : undefined));
  const footer = [
    "",
    "After applying the changes, keep existing design conventions and verify with `npm run typecheck` and `npm run build`.",
  ];
  return [...header, body.join("\n\n"), ...footer].join("\n");
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  }
}

const noopSubscribe = () => () => {};
const getIsLocalhost = () =>
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";
const getServerSnapshot = () => false;

function readStoredNotes(): ChangeNote[] {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as ChangeNote[]) : [];
  } catch {
    return [];
  }
}

export function LocalChangeSelector() {
  const isLocal = useSyncExternalStore(
    noopSubscribe,
    getIsLocalhost,
    getServerSnapshot
  );

  if (!isLocal) return null;
  return <LocalChangeSelectorInner />;
}

function LocalChangeSelectorInner() {
  const [selecting, setSelecting] = useState(false);
  const [hovered, setHovered] = useState<{
    rect: { top: number; left: number; width: number; height: number };
    label: string;
  } | null>(null);
  const [selected, setSelected] = useState<SelectedTarget | null>(null);
  const [instruction, setInstruction] = useState("");
  const [notes, setNotes] = useState<ChangeNote[]>(readStoredNotes);
  const [listOpen, setListOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage write errors
    }
  }, [notes]);

  const stopSelecting = useCallback(() => {
    setSelecting(false);
    setHovered(null);
  }, []);

  useEffect(() => {
    if (!selecting) return;

    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = "crosshair";

    const handleMove = (e: MouseEvent) => {
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (!target || isLocalUIElement(target)) {
        setHovered(null);
        return;
      }
      const rect = target.getBoundingClientRect();
      const components = getReactComponentPath(target);
      const label = components[0]
        ? `<${target.tagName.toLowerCase()}> · ${components[0]}`
        : `<${target.tagName.toLowerCase()}>`;
      setHovered({
        rect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        label,
      });
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target || isLocalUIElement(target)) return;
      e.preventDefault();
      e.stopPropagation();
      const info = describeElement(target);
      setSelected(info);
      setInstruction("");
      setListOpen(false);
      stopSelecting();
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopSelecting();
      }
    };

    document.addEventListener("mousemove", handleMove, true);
    document.addEventListener("click", handleClick, true);
    document.addEventListener("keydown", handleKey, true);

    return () => {
      document.body.style.cursor = prevCursor;
      document.removeEventListener("mousemove", handleMove, true);
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("keydown", handleKey, true);
    };
  }, [selecting, stopSelecting]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !selecting) {
        setSelected(null);
        setListOpen(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [selecting]);

  const markCopied = (id: string) => {
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const handleAddNote = (): ChangeNote | null => {
    if (!selected) return null;
    if (!instruction.trim()) {
      toast.error("Please type what you want to change.");
      return null;
    }
    const note: ChangeNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      target: selected,
      instruction: instruction.trim(),
    };
    setNotes((prev) => [...prev, note]);
    setSelected(null);
    setInstruction("");
    toast.success("Change added to list.");
    return note;
  };

  const handleCopyCurrent = async () => {
    if (!selected) return;
    if (!instruction.trim()) {
      toast.error("Please type what you want to change.");
      return;
    }
    const draft: ChangeNote = {
      id: "draft",
      createdAt: new Date().toISOString(),
      target: selected,
      instruction: instruction.trim(),
    };
    const allToCopy = [...notes, draft];
    const ok = await copyText(formatPrompt(allToCopy));
    if (ok) {
      markCopied("current");
      toast.success(
        allToCopy.length > 1
          ? `Copied prompt with ${allToCopy.length} changes — paste it in Claude!`
          : "Copied prompt — paste it in Claude!"
      );
      setNotes(allToCopy);
      setSelected(null);
      setInstruction("");
    } else {
      toast.error("Failed to copy to clipboard.");
    }
  };

  const handleCopyAll = async () => {
    if (notes.length === 0) return;
    const ok = await copyText(formatPrompt(notes));
    if (ok) {
      markCopied("all");
      toast.success(`Copied ${notes.length} change(s) — paste it in Claude!`);
    } else {
      toast.error("Failed to copy to clipboard.");
    }
  };

  return (
    <div data-local-selector-ui="true">
      {/* Hover highlight overlay */}
      {selecting && hovered && (
        <div
          data-local-selector-ui="true"
          className="pointer-events-none fixed z-[9985] border-2 border-[#2563EB] bg-[#2563EB]/10 transition-all duration-75"
          style={{
            top: hovered.rect.top,
            left: hovered.rect.left,
            width: hovered.rect.width,
            height: hovered.rect.height,
          }}
        >
          <span className="absolute -top-6 left-0 max-w-[320px] truncate rounded-sm bg-[#111111] px-2 py-0.5 font-mono text-[11px] font-medium text-white shadow">
            {hovered.label}
          </span>
        </div>
      )}

      {/* Selected element outline */}
      {selected && (
        <div
          data-local-selector-ui="true"
          className="pointer-events-none fixed z-[9984] border-2 border-dashed border-[#2563EB] bg-[#2563EB]/8"
          style={{
            top: selected.rect.top,
            left: selected.rect.left,
            width: selected.rect.width,
            height: selected.rect.height,
          }}
        />
      )}

      {/* Top banner while in select mode */}
      {selecting && (
        <div
          data-local-selector-ui="true"
          className="fixed top-4 left-1/2 z-[9995] flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#111111] px-4 py-2 text-xs font-medium text-white shadow-xl"
        >
          <Crosshair className="h-3.5 w-3.5 text-[#60A5FA]" />
          <span>Click any element to select it · Press Esc to cancel</span>
          <button
            type="button"
            onClick={stopSelecting}
            className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] hover:bg-white/20 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Change instruction composer */}
      {selected && (
        <div
          data-local-selector-ui="true"
          className="fixed bottom-18 left-5 z-[9992] w-[min(400px,calc(100vw-2.5rem))] rounded-md border border-[#DADDE1] bg-white p-4 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111111] text-[10px] font-bold text-white">
                  N
                </span>
                <span className="font-mono text-xs font-semibold text-[#111111]">
                  &lt;{selected.tag}&gt;
                </span>
                {selected.componentPath[0] && (
                  <span className="truncate rounded bg-[#EFF6FF] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#1D4ED8]">
                    {selected.componentPath[0]}
                  </span>
                )}
              </div>
              <p className="mt-1 truncate font-mono text-[11px] text-[#52555A]">
                {selected.pagePath} · {selected.selector}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded p-1 text-[#52555A] hover:bg-[#F3F4F6] hover:text-[#111111] cursor-pointer"
              title="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {selected.textSnippet && (
            <p className="mt-2 line-clamp-2 rounded bg-[#F7F7F7] px-2.5 py-1.5 text-[11px] text-[#374151]">
              &ldquo;{selected.textSnippet}&rdquo;
            </p>
          )}

          <label className="mt-3 block text-xs font-semibold text-[#111111]">
            What do you want to change?
          </label>
          <textarea
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="e.g. Make this heading larger, change button color to blue, update text to..."
            rows={3}
            autoFocus
            className="mt-1.5 w-full resize-none rounded border border-[#C8CCD1] px-2.5 py-2 text-xs text-[#111111] placeholder:text-[#8A8F98] focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          />

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleAddNote}
              className="inline-flex items-center gap-1.5 rounded border border-[#C8CCD1] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add &amp; pick more
            </button>
            <button
              type="button"
              onClick={handleCopyCurrent}
              className="inline-flex items-center gap-1.5 rounded bg-[#111111] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#262626] cursor-pointer"
            >
              {copiedId === "current" ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Save &amp; Copy for Claude
            </button>
          </div>
        </div>
      )}

      {/* Queued changes drawer */}
      {listOpen && !selected && (
        <div
          data-local-selector-ui="true"
          className="fixed bottom-18 left-5 z-[9992] w-[min(400px,calc(100vw-2.5rem))] rounded-md border border-[#DADDE1] bg-white p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#111111]">
              Saved Changes ({notes.length})
            </h3>
            <div className="flex items-center gap-1">
              {notes.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setNotes([]);
                    toast.success("Cleared saved changes.");
                  }}
                  className="rounded px-2 py-1 text-[11px] font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={() => setListOpen(false)}
                className="rounded p-1 text-[#52555A] hover:bg-[#F3F4F6] cursor-pointer"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {notes.length === 0 ? (
            <p className="mt-3 rounded bg-[#F7F7F7] px-3 py-4 text-center text-xs text-[#52555A]">
              No changes yet. Click <strong>Select</strong> and pick an element on the page.
            </p>
          ) : (
            <div className="mt-2.5 max-h-60 space-y-2 overflow-y-auto pr-1">
              {notes.map((n, i) => (
                <div
                  key={n.id}
                  className="flex items-start justify-between gap-2 rounded border border-[#E5E7EB] bg-[#FAFAFA] p-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#52555A]">
                      <span className="font-semibold text-[#111111]">#{i + 1}</span>
                      <span>&lt;{n.target.tag}&gt;</span>
                      {n.target.componentPath[0] && (
                        <span className="truncate text-[#1D4ED8]">
                          {n.target.componentPath[0]}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#111111]">{n.instruction}</p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-[#6B7280]">
                      {n.target.pagePath}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotes((prev) => prev.filter((item) => item.id !== n.id))}
                    className="rounded p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {notes.length > 0 && (
            <button
              type="button"
              onClick={handleCopyAll}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded bg-[#111111] px-3 py-2 text-xs font-medium text-white hover:bg-[#262626] cursor-pointer"
            >
              {copiedId === "all" ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Copy All ({notes.length}) for Claude
            </button>
          )}
        </div>
      )}

      {/* Floating Next.js-style localhost pill button */}
      <div
        data-local-selector-ui="true"
        className="fixed bottom-5 left-5 z-[9990] flex items-center gap-1 rounded-full border border-white/15 bg-[#111111] p-1 text-white shadow-xl"
      >
        <button
          type="button"
          onClick={() => {
            if (selecting) {
              stopSelecting();
            } else {
              setSelected(null);
              setListOpen(false);
              setSelecting(true);
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
            selecting
              ? "bg-[#2563EB] text-white"
              : "hover:bg-white/10 text-white"
          }`}
          title="Select an element to describe a change for Claude (localhost only)"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-black text-[11px] font-bold">
            N
          </span>
          <Crosshair className="h-3.5 w-3.5" />
          <span>{selecting ? "Selecting..." : "Select"}</span>
        </button>

        {notes.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => {
                stopSelecting();
                setSelected(null);
                setListOpen((prev) => !prev);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1.5 text-xs font-medium hover:bg-white/20 cursor-pointer"
              title="View saved changes"
            >
              <ListChecks className="h-3.5 w-3.5" />
              <span>{notes.length}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-500 cursor-pointer"
              title="Copy all changes to paste into Claude"
            >
              {copiedId === "all" ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>Copy</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
