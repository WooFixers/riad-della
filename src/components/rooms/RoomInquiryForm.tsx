"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { HelpCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { sendReservationEmail } from "@/app/actions/contact";

const RoomInquiryForm = () => {
  const t = useTranslations("RoomBookingForm");
  const [submitted, setSubmitted] = useState(false);

  const formSchema = z.object({
    fullName: z.string().trim().min(1, t("fullNameRequired")).max(100),
    phone: z.string().trim().min(1, t("phoneRequired")).max(30),
    email: z.string().trim().email(t("invalidEmail")).max(255),
    room: z.string().optional(),
    extras: z.string().trim().min(1, t("questionRequired")).max(2000),
  });

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      room: "not-sure",
      extras: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitted(true);
    try {
      const res = await sendReservationEmail({
        ...data,
        source: "rooms-booking-form",
      });

      if (res.success) {
        toast({ title: t("inquiryToastTitle"), description: t("inquiryToastDescription") });
        form.reset();
        setSubmitted(false);
      } else {
        toast({ title: "Error", description: "Could not send request. Please try again.", variant: "destructive" });
        setSubmitted(false);
      }
    } catch {
      toast({ title: "Error", description: "An unexpected error occurred.", variant: "destructive" });
      setSubmitted(false);
    }
  };

  return (
    <section id="ask-question" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-2xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2
            className="font-lora font-medium text-foreground leading-[1.2] tracking-tight"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
          >
            {t("inquiryHeading")}
          </h2>
          <p className="font-sourcesans text-muted-foreground mt-3 leading-[1.7]">
            {t("inquirySubheading")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] as const }}
          className="bg-card border border-border rounded-2xl p-8 lg:p-10 shadow-sm"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Full name */}
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("fullName")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("fullNamePlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("email")}</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder={t("emailPlaceholder")} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("phone")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("phonePlaceholder")} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Room interest (optional) */}
              <FormField
                control={form.control}
                name="room"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("roomInterested")}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("notSureOption")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="not-sure">{t("notSureOption")}</SelectItem>
                        <SelectItem value="lina">{t("roomLina")}</SelectItem>
                        <SelectItem value="maya">{t("roomMaya")}</SelectItem>
                        <SelectItem value="amel">{t("roomAmel")}</SelectItem>
                        <SelectItem value="asma">{t("roomAsma")}</SelectItem>
                        <SelectItem value="della">{t("roomDella")}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Questions / Message */}
              <FormField
                control={form.control}
                name="extras"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("questionLabel")}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t("questionPlaceholder")}
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" size="lg" className="w-full flex items-center justify-center gap-2" disabled={submitted}>
                <Send className="w-4 h-4" />
                {submitted ? t("submitted") : t("sendInquiry")}
              </Button>

              <p className="font-sourcesans text-sm text-muted-foreground text-center">
                {t("inquiryFooter")}
              </p>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
};

export default RoomInquiryForm;
