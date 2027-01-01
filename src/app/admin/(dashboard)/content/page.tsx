"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { LeadersEditor } from "@/components/admin/LeadersEditor";
import type { LeaderProfile } from "@/lib/leaders";

interface HeroSlide {
  image: string;
  eyebrow: string;
  headline: string;
  headlineNe: string;
  highlight: string;
  highlightNe: string;
  subtext: string;
  subtextNe: string;
}

interface SimpleItem {
  title: string;
  titleNe: string;
}

interface ProcessItem {
  title: string;
  titleNe: string;
  subtitle: string;
  subtitleNe: string;
}

interface ContentForm {
  heroEyebrow: string;
  heroHeadline: string;
  heroHeadlineNe: string;
  heroHeadlineHighlight: string;
  heroHeadlineHighlightNe: string;
  heroSubtext: string;
  heroSubtextNe: string;
  heroImageUrl: string;
  heroSlides: HeroSlide[];
  heroTrustItems: SimpleItem[];
  aboutTitle: string;
  aboutTitleNe: string;
  aboutBody: string;
  aboutBodyNe: string;
  aboutImageUrl: string;
  aboutBadgeValue: string;
  aboutBadgeLabel: string;
  aboutHighlights: SimpleItem[];
  leaders: LeaderProfile[];
  workingProcess: ProcessItem[];
  ctaTitle: string;
  ctaTitleNe: string;
  ctaHighlight: string;
  ctaHighlightNe: string;
  ctaSubtitle: string;
  ctaSubtitleNe: string;
  quotationTerms: string;
}

const INITIAL_FORM: ContentForm = {
  heroEyebrow: "",
  heroHeadline: "",
  heroHeadlineNe: "",
  heroHeadlineHighlight: "",
  heroHeadlineHighlightNe: "",
  heroSubtext: "",
  heroSubtextNe: "",
  heroImageUrl: "",
  heroSlides: [],
  heroTrustItems: [],
  aboutTitle: "",
  aboutTitleNe: "",
  aboutBody: "",
  aboutBodyNe: "",
  aboutImageUrl: "",
  aboutBadgeValue: "",
  aboutBadgeLabel: "",
  aboutHighlights: [],
  leaders: [],
  workingProcess: [],
  ctaTitle: "",
  ctaTitleNe: "",
  ctaHighlight: "",
  ctaHighlightNe: "",
  ctaSubtitle: "",
  ctaSubtitleNe: "",
  quotationTerms: "",
};

export default function AdminContentPage() {
  const [form, setForm] = useState<ContentForm>(INITIAL_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setForm((prev) => ({
            ...prev,
            ...d.settings,
            heroSlides: Array.isArray(d.settings.heroSlides) ? d.settings.heroSlides : [],
            heroTrustItems: Array.isArray(d.settings.heroTrustItems)
              ? d.settings.heroTrustItems
              : [],
            aboutHighlights: Array.isArray(d.settings.aboutHighlights)
              ? d.settings.aboutHighlights
              : [],
            leaders: Array.isArray(d.settings.leaders) ? d.settings.leaders : [],
            workingProcess: Array.isArray(d.settings.workingProcess)
              ? d.settings.workingProcess
              : [],
          }));
        }
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Save failed.");
        return;
      }
      toast.success("All website content updated live!");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-5xl pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Website Content</h1>
          <p className="text-sm text-body">
            Control every homepage headline, highlight, slide, badge, process step, and CTA banner.
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save All Content"}
        </Button>
      </div>

      {/* HERO SECTION */}
      <div className="rounded-2xl border border-line bg-white p-6 space-y-5">
        <h2 className="text-base font-semibold text-ink border-b border-line-soft pb-3">
          Hero Banner (Slide 1)
        </h2>
        <div className="space-y-1.5">
          <Label>Eyebrow Text</Label>
          <Input
            value={form.heroEyebrow}
            onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })}
            placeholder="ALUMINIUM | GLASS | UPVC | FABRICATION"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Headline (EN)</Label>
            <Input
              value={form.heroHeadline}
              onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Highlighted Words in Orange (EN)</Label>
            <Input
              value={form.heroHeadlineHighlight}
              onChange={(e) =>
                setForm({ ...form, heroHeadlineHighlight: e.target.value })
              }
              placeholder="Built to Last."
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Headline (Nepali)</Label>
            <Input
              value={form.heroHeadlineNe}
              onChange={(e) => setForm({ ...form, heroHeadlineNe: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Highlighted Words in Orange (Nepali)</Label>
            <Input
              value={form.heroHeadlineHighlightNe}
              onChange={(e) =>
                setForm({ ...form, heroHeadlineHighlightNe: e.target.value })
              }
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Subtext (EN)</Label>
            <Textarea
              value={form.heroSubtext}
              onChange={(e) => setForm({ ...form, heroSubtext: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Subtext (Nepali)</Label>
            <Textarea
              value={form.heroSubtextNe}
              onChange={(e) => setForm({ ...form, heroSubtextNe: e.target.value })}
            />
          </div>
        </div>
        <ImageUploader
          images={form.heroImageUrl ? [{ url: form.heroImageUrl, publicId: "", alt: "Hero" }] : []}
          onChange={(imgs) => setForm({ ...form, heroImageUrl: imgs[0]?.url || "" })}
          folder="site"
          multiple={false}
          label="Hero Background Image (Slide 1)"
        />

        {/* Hero 3 Trust Highlights */}
        <div className="pt-4 border-t border-line-soft space-y-3">
          <div className="flex items-center justify-between">
            <Label>Hero Trust Badges (3 short labels below buttons)</Label>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                setForm({
                  ...form,
                  heroTrustItems: [...form.heroTrustItems, { title: "", titleNe: "" }],
                })
              }
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Button>
          </div>
          {form.heroTrustItems.map((item, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 items-center">
              <Input
                placeholder="Label (EN)"
                value={item.title}
                onChange={(e) => {
                  const next = [...form.heroTrustItems];
                  next[idx] = { ...next[idx], title: e.target.value };
                  setForm({ ...form, heroTrustItems: next });
                }}
              />
              <Input
                placeholder="Label (Nepali)"
                value={item.titleNe}
                onChange={(e) => {
                  const next = [...form.heroTrustItems];
                  next[idx] = { ...next[idx], titleNe: e.target.value };
                  setForm({ ...form, heroTrustItems: next });
                }}
              />
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    heroTrustItems: form.heroTrustItems.filter((_, i) => i !== idx),
                  })
                }
                className="p-2 text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                title="Remove"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* EXTRA HERO CAROUSEL SLIDES */}
      <div className="rounded-2xl border border-line bg-white p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-line-soft pb-3">
          <div>
            <h2 className="text-base font-semibold text-ink">Extra Hero Carousel Slides</h2>
            <p className="text-xs text-body">
              Optional additional slides shown after Slide 1 in the hero carousel.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              setForm({
                ...form,
                heroSlides: [
                  ...form.heroSlides,
                  {
                    image: "/images/service-windows.jpg",
                    eyebrow: "ALUMINIUM  |  GLASS",
                    headline: "New Slide Headline",
                    headlineNe: "",
                    highlight: "",
                    highlightNe: "",
                    subtext: "",
                    subtextNe: "",
                  },
                ],
              })
            }
          >
            <Plus className="h-3.5 w-3.5" /> Add Slide
          </Button>
        </div>

        {form.heroSlides.length === 0 ? (
          <p className="text-xs text-body bg-tint rounded-lg px-4 py-4 text-center">
            No extra slides configured (default built-in architectural slides are used).
          </p>
        ) : (
          form.heroSlides.map((slide, idx) => (
            <div key={idx} className="rounded-xl border border-line bg-tint/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">Slide {idx + 2}</span>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      heroSlides: form.heroSlides.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs text-red-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input
                  placeholder="Eyebrow"
                  value={slide.eyebrow}
                  onChange={(e) => {
                    const next = [...form.heroSlides];
                    next[idx] = { ...next[idx], eyebrow: e.target.value };
                    setForm({ ...form, heroSlides: next });
                  }}
                />
                <Input
                  placeholder="Image URL (or upload below)"
                  value={slide.image}
                  onChange={(e) => {
                    const next = [...form.heroSlides];
                    next[idx] = { ...next[idx], image: e.target.value };
                    setForm({ ...form, heroSlides: next });
                  }}
                />
                <Input
                  placeholder="Headline (EN)"
                  value={slide.headline}
                  onChange={(e) => {
                    const next = [...form.heroSlides];
                    next[idx] = { ...next[idx], headline: e.target.value };
                    setForm({ ...form, heroSlides: next });
                  }}
                />
                <Input
                  placeholder="Orange Highlight (EN)"
                  value={slide.highlight}
                  onChange={(e) => {
                    const next = [...form.heroSlides];
                    next[idx] = { ...next[idx], highlight: e.target.value };
                    setForm({ ...form, heroSlides: next });
                  }}
                />
              </div>
              <Textarea
                placeholder="Subtext (EN)"
                value={slide.subtext}
                onChange={(e) => {
                  const next = [...form.heroSlides];
                  next[idx] = { ...next[idx], subtext: e.target.value };
                  setForm({ ...form, heroSlides: next });
                }}
              />
              <ImageUploader
                images={slide.image ? [{ url: slide.image, publicId: "", alt: `Slide ${idx + 2}` }] : []}
                onChange={(imgs) => {
                  const next = [...form.heroSlides];
                  next[idx] = { ...next[idx], image: imgs[0]?.url || "" };
                  setForm({ ...form, heroSlides: next });
                }}
                folder="site"
                multiple={false}
                label={`Upload Slide ${idx + 2} Image`}
              />
            </div>
          ))
        )}
      </div>

      {/* ABOUT SECTION */}
      <div className="rounded-2xl border border-line bg-white p-6 space-y-5">
        <h2 className="text-base font-semibold text-ink border-b border-line-soft pb-3">
          About Section
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Title (EN)</Label>
            <Input
              value={form.aboutTitle}
              onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Title (Nepali)</Label>
            <Input
              value={form.aboutTitleNe}
              onChange={(e) => setForm({ ...form, aboutTitleNe: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Body (EN)</Label>
            <Textarea
              value={form.aboutBody}
              onChange={(e) => setForm({ ...form, aboutBody: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Body (Nepali)</Label>
            <Textarea
              value={form.aboutBodyNe}
              onChange={(e) => setForm({ ...form, aboutBodyNe: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Image Badge Value (e.g. Janakpur or 10+)</Label>
            <Input
              value={form.aboutBadgeValue}
              onChange={(e) => setForm({ ...form, aboutBadgeValue: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Image Badge Label (e.g. Custom Fabrication or Years of Experience)</Label>
            <Input
              value={form.aboutBadgeLabel}
              onChange={(e) => setForm({ ...form, aboutBadgeLabel: e.target.value })}
            />
          </div>
        </div>
        <ImageUploader
          images={form.aboutImageUrl ? [{ url: form.aboutImageUrl, publicId: "", alt: "About" }] : []}
          onChange={(imgs) => setForm({ ...form, aboutImageUrl: imgs[0]?.url || "" })}
          folder="site"
          multiple={false}
          label="About Section Image"
        />

        <div className="pt-4 border-t border-line-soft space-y-3">
          <Label>About Value Highlights (3 orange icon items)</Label>
          {form.aboutHighlights.map((item, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Input
                placeholder="Label (EN)"
                value={item.title}
                onChange={(e) => {
                  const next = [...form.aboutHighlights];
                  next[idx] = { ...next[idx], title: e.target.value };
                  setForm({ ...form, aboutHighlights: next });
                }}
              />
              <Input
                placeholder="Label (Nepali)"
                value={item.titleNe}
                onChange={(e) => {
                  const next = [...form.aboutHighlights];
                  next[idx] = { ...next[idx], titleNe: e.target.value };
                  setForm({ ...form, aboutHighlights: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* LEADERSHIP PROFILES */}
      <LeadersEditor
        leaders={form.leaders}
        onChange={(update) => setForm((prev) => ({ ...prev, leaders: update(prev.leaders) }))}
      />

      {/* WORKING PROCESS */}
      <div className="rounded-2xl border border-line bg-white p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-line-soft pb-3">
          <h2 className="text-base font-semibold text-ink">Our Working Process (6 Steps)</h2>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              setForm({
                ...form,
                workingProcess: [
                  ...form.workingProcess,
                  { title: "", titleNe: "", subtitle: "", subtitleNe: "" },
                ],
              })
            }
          >
            <Plus className="h-3.5 w-3.5" /> Add Step
          </Button>
        </div>
        {form.workingProcess.map((step, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-2 items-center">
            <Input
              placeholder="Title (EN)"
              value={step.title}
              onChange={(e) => {
                const next = [...form.workingProcess];
                next[idx] = { ...next[idx], title: e.target.value };
                setForm({ ...form, workingProcess: next });
              }}
            />
            <Input
              placeholder="Subtitle (EN)"
              value={step.subtitle}
              onChange={(e) => {
                const next = [...form.workingProcess];
                next[idx] = { ...next[idx], subtitle: e.target.value };
                setForm({ ...form, workingProcess: next });
              }}
            />
            <Input
              placeholder="Title (NE)"
              value={step.titleNe}
              onChange={(e) => {
                const next = [...form.workingProcess];
                next[idx] = { ...next[idx], titleNe: e.target.value };
                setForm({ ...form, workingProcess: next });
              }}
            />
            <Input
              placeholder="Subtitle (NE)"
              value={step.subtitleNe}
              onChange={(e) => {
                const next = [...form.workingProcess];
                next[idx] = { ...next[idx], subtitleNe: e.target.value };
                setForm({ ...form, workingProcess: next });
              }}
            />
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  workingProcess: form.workingProcess.filter((_, i) => i !== idx),
                })
              }
              className="p-2 text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
              title="Remove step"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* CTA BANNER */}
      <div className="rounded-2xl border border-line bg-white p-6 space-y-4">
        <h2 className="text-base font-semibold text-ink border-b border-line-soft pb-3">
          Bottom CTA Banner
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Heading Start (EN)</Label>
            <Input
              value={form.ctaTitle}
              onChange={(e) => setForm({ ...form, ctaTitle: e.target.value })}
              placeholder="Need a"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Orange Highlight (EN)</Label>
            <Input
              value={form.ctaHighlight}
              onChange={(e) => setForm({ ...form, ctaHighlight: e.target.value })}
              placeholder="Custom Solution?"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Heading Start (Nepali)</Label>
            <Input
              value={form.ctaTitleNe}
              onChange={(e) => setForm({ ...form, ctaTitleNe: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Orange Highlight (Nepali)</Label>
            <Input
              value={form.ctaHighlightNe}
              onChange={(e) => setForm({ ...form, ctaHighlightNe: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Subtitle (EN)</Label>
            <Input
              value={form.ctaSubtitle}
              onChange={(e) => setForm({ ...form, ctaSubtitle: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Subtitle (Nepali)</Label>
            <Input
              value={form.ctaSubtitleNe}
              onChange={(e) => setForm({ ...form, ctaSubtitleNe: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* QUOTATION TERMS */}
      <div className="rounded-2xl border border-line bg-white p-6 space-y-4">
        <h2 className="text-base font-semibold text-ink border-b border-line-soft pb-3">
          Default Quotation Terms (PDF)
        </h2>
        <Textarea
          value={form.quotationTerms}
          onChange={(e) => setForm({ ...form, quotationTerms: e.target.value })}
        />
      </div>

      <Button type="submit" size="lg" disabled={saving}>
        {saving ? "Saving..." : "Save All Content"}
      </Button>
    </form>
  );
}
