"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/context";

interface InquiryValues {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactForm() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryValues>({
    defaultValues: { name: "", phone: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: InquiryValues) {
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || t.common.error);
        return;
      }
      setSent(true);
      reset();
      toast.success(t.contact.sentTitle);
    } catch {
      toast.error(t.common.error);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-line bg-white p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-ink mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-ink">{t.contact.sentTitle}</h3>
        <p className="mt-2 text-sm text-body">{t.contact.sentMessage}</p>
        <Button variant="outline" className="mt-5" onClick={() => setSent(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-line bg-white p-5 sm:p-8 space-y-5"
    >
      <h2 className="text-xl font-semibold text-ink">{t.contact.formTitle}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="c-name">{t.contact.name} *</Label>
          <Input id="c-name" autoComplete="name" {...register("name", { required: "Name is required." })} />
          {errors.name && <p className="text-xs text-red-700">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-phone">{t.quote.phone} *</Label>
          <Input
            id="c-phone"
            type="tel"
            autoComplete="tel"
            {...register("phone", { required: "Phone number is required.", minLength: 7 })}
          />
          {errors.phone && <p className="text-xs text-red-700">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="c-email">
            {t.quote.email} ({t.common.optional})
          </Label>
          <Input id="c-email" type="email" autoComplete="email" {...register("email")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-subject">{t.contact.subject} *</Label>
          <Input id="c-subject" {...register("subject", { required: "Subject is required." })} />
          {errors.subject && <p className="text-xs text-red-700">{errors.subject.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="c-message">{t.contact.message} *</Label>
        <Textarea
          id="c-message"
          {...register("message", { required: "Message is required.", minLength: 5 })}
        />
        {errors.message && <p className="text-xs text-red-700">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? t.contact.sending : t.contact.send}
      </Button>
    </form>
  );
}
