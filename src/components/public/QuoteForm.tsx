"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { CheckCircle2, Upload, X, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { CategoryDTO, ProductDTO, PublicSettings } from "@/lib/queries";

interface QuoteFormValues {
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  serviceCategory: string;
  productName: string;
  width: string;
  height: string;
  quantity: number;
  unit: "ft" | "in" | "m" | "cm" | "mm";
  description: string;
  preferredContact: "Phone" | "WhatsApp" | "Email";
}

const DEFAULT_CATEGORY_OPTIONS = [
  "Aluminium Windows",
  "Aluminium Doors",
  "Sliding Windows",
  "Sliding Doors",
  "Glass Work",
  "Glass Partitions",
  "Shower Glass",
  "Office Partitions",
  "UPVC Windows and Doors",
  "Steel Fabrication",
  "Aluminium Railings",
  "Handrails",
  "ACP Cladding",
  "Aluminium Kitchen Cabinets",
  "Custom Aluminium Fabrication",
  "Interior and Exterior Solutions",
];

export function QuoteForm({
  categories,
  products,
  settings,
  initialCategory = "",
  initialProduct = "",
  initialProductId = "",
}: {
  categories: CategoryDTO[];
  products: ProductDTO[];
  settings: PublicSettings;
  initialCategory?: string;
  initialProduct?: string;
  initialProductId?: string;
}) {
  const { t } = useLanguage();
  const [uploading, setUploading] = useState(false);
  const [refImage, setRefImage] = useState<{ url: string; publicId: string } | null>(null);
  const [submitted, setSubmitted] = useState<{
    reference: string;
    serviceCategory: string;
  } | null>(null);

  const categoryOptions =
    categories.length > 0 ? categories.map((c) => c.name) : DEFAULT_CATEGORY_OPTIONS;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      projectLocation: "",
      serviceCategory: initialCategory || categoryOptions[0] || "",
      productName: initialProduct,
      width: "",
      height: "",
      quantity: 1,
      unit: "ft",
      description: "",
      preferredContact: "WhatsApp",
    },
  });

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "quotations");
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Image upload failed.");
        return;
      }
      setRefImage({ url: data.url, publicId: data.publicId });
      toast.success("Reference image uploaded.");
    } catch {
      toast.error("Failed to upload image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function onSubmit(values: QuoteFormValues) {
    try {
      const res = await fetch("/api/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          productId: initialProductId,
          width: values.width ? Number(values.width) : undefined,
          height: values.height ? Number(values.height) : undefined,
          quantity: Number(values.quantity) || 1,
          referenceImageUrl: refImage?.url || "",
          referenceImagePublicId: refImage?.publicId || "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || t.common.error);
        return;
      }
      setSubmitted({
        reference: data.quotation.reference,
        serviceCategory: data.quotation.serviceCategory,
      });
      toast.success("Quotation request submitted!");
    } catch {
      toast.error(t.common.error);
    }
  }

  if (submitted) {
    const waUrl = buildWhatsAppUrl(
      settings.whatsappNumber,
      `Hello ${settings.businessName}, I submitted a quotation request (Ref: ${submitted.reference}) for ${submitted.serviceCategory}. Please share the next steps.`
    );
    return (
      <div className="rounded-2xl border border-line bg-white p-10 text-center max-w-xl mx-auto">
        <CheckCircle2 className="h-12 w-12 text-ink mx-auto mb-5" />
        <h2 className="text-2xl font-semibold text-ink">{t.quote.successTitle}</h2>
        <p className="mt-3 text-sm text-body">{t.quote.successSubtitle}</p>
        <div className="mt-6 rounded-lg border border-line bg-tint p-4">
          <p className="text-[11px] uppercase tracking-widest text-body">
            {t.quote.referenceLabel}
          </p>
          <p className="mt-1 text-xl font-semibold tracking-wider text-ink tabular-nums">
            {submitted.reference}
          </p>
        </div>
        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover"
            >
              <MessageCircle className="h-4 w-4" />
              {t.quote.whatsappAction}
            </a>
          )}
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(null);
              setRefImage(null);
              reset();
            }}
          >
            {t.quote.newRequest}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-line bg-white p-5 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">{t.quote.fullName} *</Label>
          <Input
            id="fullName"
            autoComplete="name"
            {...register("fullName", { required: "Full name is required." })}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="text-xs text-red-700">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">{t.quote.phone} *</Label>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            {...register("phone", {
              required: "Phone number is required.",
              minLength: { value: 7, message: "Enter a valid phone number." },
            })}
            placeholder="+977 ..."
          />
          {errors.phone && (
            <p className="text-xs text-red-700">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            {t.quote.email} ({t.common.optional})
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectLocation">{t.quote.location} *</Label>
          <Input
            id="projectLocation"
            {...register("projectLocation", { required: "Project location is required." })}
            placeholder="e.g., Janakpur"
          />
          {errors.projectLocation && (
            <p className="text-xs text-red-700">{errors.projectLocation.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="serviceCategory">{t.quote.serviceCategory} *</Label>
          <Select id="serviceCategory" {...register("serviceCategory", { required: true })}>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="productName">
            {t.quote.productSelection} ({t.common.optional})
          </Label>
          {products.length > 0 ? (
            <Select id="productName" {...register("productName")}>
              <option value="">{t.quote.selectProduct}</option>
              {products.map((p) => (
                <option key={p._id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </Select>
          ) : (
            <Input
              id="productName"
              {...register("productName")}
              placeholder="e.g., 3-Track Sliding Window"
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-end">
        <div className="space-y-2">
          <Label htmlFor="width">{t.quote.width}</Label>
          <Input id="width" type="number" inputMode="decimal" step="0.01" min="0" {...register("width")} placeholder="0.00" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="height">{t.quote.height}</Label>
          <Input id="height" type="number" inputMode="decimal" step="0.01" min="0" {...register("height")} placeholder="0.00" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="quantity">{t.quote.quantity} *</Label>
          <Input id="quantity" type="number" inputMode="numeric" min="1" {...register("quantity", { required: true, min: 1 })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="unit">{t.quote.unit}</Label>
          <Select id="unit" {...register("unit")}>
            <option value="ft">ft (Feet)</option>
            <option value="in">in (Inches)</option>
            <option value="m">m (Meters)</option>
            <option value="cm">cm</option>
            <option value="mm">mm</option>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">{t.quote.description}</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Describe frame finish, glass type, number of rooms, or special requirements..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-2">
          <Label>{t.quote.referenceImage} ({t.common.optional})</Label>
          {refImage ? (
            <div className="relative h-28 w-44 rounded-2xl border border-line overflow-hidden bg-tint">
              <Image src={refImage.url} alt="Reference upload" fill className="object-cover" />
              <button
                type="button"
                onClick={() => setRefImage(null)}
                className="absolute top-1.5 right-1.5 rounded-lg bg-charcoal/70 p-2.5 text-white cursor-pointer"
                aria-label="Remove image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-line bg-tint px-4 py-3 text-sm text-body hover:border-primary transition-colors">
              <Upload className="h-4 w-4 text-ink" />
              <span>{uploading ? "Uploading..." : t.quote.uploadHint}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/avif"
                className="sr-only"
                onChange={handleFileChange}
                disabled={uploading}
              />
            </label>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredContact">{t.quote.preferredContact}</Label>
          <Select id="preferredContact" {...register("preferredContact")}>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Phone">Phone</option>
            <option value="Email">Email</option>
          </Select>
        </div>
      </div>

      <div className="pt-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting || uploading}>
          {isSubmitting ? t.quote.submitting : t.quote.submit}
        </Button>
      </div>
    </form>
  );
}
