"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});

export function ContactForm() {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { isSubmitting }, reset } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Contact:", data);
    setDone(true);
    reset();
    setTimeout(() => setDone(false), 3000);
  };

  if (done) {
    return (
      <div className="flex items-center gap-3 py-8">
        <Check className="h-5 w-5 text-olive" />
        <p className="text-sm">Messaggio inviato. Ti risponderemo presto.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="c-name">Nome</Label>
          <Input id="c-name" {...register("name")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-email">Email</Label>
          <Input id="c-email" type="email" {...register("email")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="c-subject">Oggetto</Label>
        <Input id="c-subject" {...register("subject")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="c-message">Messaggio</Label>
        <Textarea id="c-message" {...register("message")} />
      </div>
      <Button type="submit" variant="default" disabled={isSubmitting}>
        {isSubmitting ? "Invio..." : "Invia"}
      </Button>
    </form>
  );
}