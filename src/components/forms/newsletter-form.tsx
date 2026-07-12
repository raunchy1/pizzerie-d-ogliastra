"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({ email: z.string().email() });

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { isSubmitting }, reset } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    await new Promise((r) => setTimeout(r, 600));
    console.log("Newsletter:", data);
    setDone(true);
    reset();
    setTimeout(() => setDone(false), 3000);
  };

  if (done) {
    return (
      <p className={cn("flex items-center gap-2 text-sm", dark ? "text-gold" : "text-olive")}>
        <Check className="h-4 w-4" /> Iscrizione completata
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
      <Input
        type="email"
        placeholder="La tua email"
        className={cn(dark && "border-cream/20 text-cream placeholder:text-cream/30")}
        {...register("email")}
      />
      <Button type="submit" variant={dark ? "copper" : "default"} size="sm" disabled={isSubmitting}>
        {isSubmitting ? "..." : "→"}
      </Button>
    </form>
  );
}