"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { LeaderProfile } from "@/lib/leaders";

type TextKey = Exclude<keyof LeaderProfile, "expertise" | "image" | "businessContact">;

const TEXT_FIELDS: Array<{ key: TextKey; label: string; long?: boolean; placeholder?: string }> = [
  { key: "name", label: "Name (EN)" },
  { key: "nameNe", label: "Name (Nepali)" },
  { key: "role", label: "Designation (EN)" },
  { key: "roleNe", label: "Designation (Nepali)" },
  { key: "bio", label: "Description (EN)", long: true },
  { key: "bioNe", label: "Description (Nepali)", long: true },
  { key: "phone", label: "Phone (with country code)", placeholder: "+977-98XXXXXXXX" },
  { key: "whatsapp", label: "WhatsApp (with country code)", placeholder: "+977-98XXXXXXXX" },
];

const EMPTY_LEADER: LeaderProfile = {
  name: "",
  nameNe: "",
  role: "",
  roleNe: "",
  bio: "",
  bioNe: "",
  expertise: [],
  phone: "",
  whatsapp: "",
  image: "",
  businessContact: false,
};

export function LeadersEditor({
  leaders,
  onChange,
}: {
  leaders: LeaderProfile[];
  /** Takes an updater so a photo that finishes uploading late can't undo newer edits. */
  onChange: (update: (current: LeaderProfile[]) => LeaderProfile[]) => void;
}) {
  const patch = (idx: number, change: (leader: LeaderProfile) => Partial<LeaderProfile>) =>
    onChange((current) =>
      current.map((leader, i) => (i === idx ? { ...leader, ...change(leader) } : leader))
    );

  const move = (idx: number, dir: -1 | 1) =>
    onChange((current) => {
      const next = [...current];
      [next[idx], next[idx + dir]] = [next[idx + dir], next[idx]];
      return next;
    });

  return (
    <div className="rounded-2xl border border-line bg-white p-6 space-y-5">
      <div className="flex items-center justify-between gap-4 border-b border-line-soft pb-3">
        <div>
          <h2 className="text-base font-semibold text-ink">Team Profiles</h2>
          <p className="text-xs text-body">
            Shown under “Meet Our Team” on the homepage and About page. Two or three profiles appear
            side by side in one frame. Remove them all to hide the section.
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="shrink-0"
          onClick={() => onChange((current) => [...current, EMPTY_LEADER])}
        >
          <Plus className="h-3.5 w-3.5" /> Add Profile
        </Button>
      </div>

      {leaders.length === 0 && (
        <p className="text-xs text-body bg-tint rounded-lg px-4 py-4 text-center">
          No profiles yet, so this section is hidden on the website.
        </p>
      )}

      {leaders.map((leader, idx) => (
        <div key={idx} className="rounded-xl border border-line bg-tint/60 p-4 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-ink">
              {leader.name || `Profile ${idx + 1}`}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                className="p-2 text-body hover:text-ink disabled:opacity-30 cursor-pointer"
                title="Show earlier"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={idx === leaders.length - 1}
                onClick={() => move(idx, 1)}
                className="p-2 text-body hover:text-ink disabled:opacity-30 cursor-pointer"
                title="Show later"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onChange((current) => current.filter((_, i) => i !== idx))}
                className="ml-1 text-xs text-red-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEXT_FIELDS.map(({ key, label, long, placeholder }) => {
              const id = `leader-${idx}-${key}`;
              const Control = long ? Textarea : Input;
              return (
                <div key={key} className="space-y-1.5">
                  <Label htmlFor={id}>{label}</Label>
                  <Control
                    id={id}
                    value={leader[key]}
                    placeholder={placeholder}
                    onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                      const { value } = e.target;
                      patch(idx, () => ({ [key]: value }));
                    }}
                  />
                </div>
              );
            })}
          </div>

          <label className="flex items-start gap-2.5 text-sm text-ink cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 accent-primary"
              checked={leader.businessContact !== false}
              onChange={(e) => {
                const { checked } = e.target;
                patch(idx, () => ({ businessContact: checked }));
              }}
            />
            <span>
              Business contact: also show this number in the header, footer, contact page and
              quotation PDFs
            </span>
          </label>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Areas of Work</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  patch(idx, (current) => ({
                    expertise: [...current.expertise, { title: "", titleNe: "" }],
                  }))
                }
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </Button>
            </div>
            {leader.expertise.map((item, itemIdx) => (
              <div
                key={itemIdx}
                className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 items-center"
              >
                {(["title", "titleNe"] as const).map((lang) => (
                  <Input
                    key={lang}
                    aria-label={`Area of work ${itemIdx + 1} (${lang === "title" ? "EN" : "Nepali"})`}
                    placeholder={lang === "title" ? "Label (EN)" : "Label (Nepali)"}
                    value={item[lang]}
                    onChange={(e) => {
                      const { value } = e.target;
                      patch(idx, (current) => ({
                        expertise: current.expertise.map((entry, i) =>
                          i === itemIdx ? { ...entry, [lang]: value } : entry
                        ),
                      }));
                    }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() =>
                    patch(idx, (current) => ({
                      expertise: current.expertise.filter((_, i) => i !== itemIdx),
                    }))
                  }
                  className="p-2 text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                  title="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <ImageUploader
            images={leader.image ? [{ url: leader.image, publicId: "", alt: leader.name }] : []}
            onChange={(imgs) => patch(idx, () => ({ image: imgs[0]?.url || "" }))}
            folder="site"
            multiple={false}
            label="Portrait (a square photo works best)"
          />
        </div>
      ))}
    </div>
  );
}
