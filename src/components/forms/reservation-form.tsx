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
  name: z.string().min(2, "Inserisci il tuo nome"),
  phone: z.string().min(8, "Numero non valido"),
  email: z.string().email("Email non valida").optional().or(z.literal("")),
  date: z.string().min(1, "Seleziona una data"),
  time: z.string().min(1, "Seleziona un orario"),
  guests: z.number().min(1).max(20),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function ReservationForm({
  onSuccess,
  compact = false,
}: {
  onSuccess?: () => void;
  compact?: boolean;
}) {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 2 },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("Reservation:", data);
    setDone(true);
    reset();
    setTimeout(() => { setDone(false); onSuccess?.(); }, 2500);
  };

  if (done) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/20">
          <Check className="h-6 w-6 text-olive" />
        </div>
        <p className="font-display text-xl">Richiesta inviata</p>
        <p className="text-sm text-muted-fg">Ti contatteremo a breve.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={compact ? "space-y-4" : "space-y-5"}>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="space-y-2">
          <Label htmlFor="r-name">Nome</Label>
          <Input id="r-name" {...register("name")} />
          {errors.name && <p className="text-xs text-terracotta">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="r-phone">Telefono</Label>
          <Input id="r-phone" type="tel" inputMode="tel" {...register("phone")} />
          {errors.phone && <p className="text-xs text-terracotta">{errors.phone.message}</p>}
        </div>
      </div>
      {!compact && (
        <div className="space-y-2">
          <Label htmlFor="r-email">Email</Label>
          <Input id="r-email" type="email" {...register("email")} />
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="r-date">Data</Label>
          <Input id="r-date" type="date" {...register("date")} />
          {errors.date && <p className="text-xs text-terracotta">{errors.date.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="r-time">Orario</Label>
          <Input id="r-time" type="time" min="18:30" max="22:00" {...register("time")} />
          {errors.time && <p className="text-xs text-terracotta">{errors.time.message}</p>}
        </div>
        <div className="col-span-2 space-y-2 lg:col-span-1">
          <Label htmlFor="r-guests">Ospiti</Label>
          <Input id="r-guests" type="number" min={1} max={20} inputMode="numeric" {...register("guests", { valueAsNumber: true })} />
        </div>
      </div>
      {!compact && (
        <div className="space-y-2">
          <Label htmlFor="r-notes">Note</Label>
          <Textarea id="r-notes" placeholder="Allergie, occasioni speciali..." {...register("notes")} />
        </div>
      )}
      <Button type="submit" variant="copper" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Invio..." : "Conferma richiesta"}
      </Button>
    </form>
  );
}