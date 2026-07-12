"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ReservationForm } from "@/components/forms/reservation-form";
import { useReservation } from "@/providers/reservation-provider";

export function ReservationModal() {
  const { isOpen, close } = useReservation();

  return (
    <Dialog open={isOpen} onOpenChange={(v) => !v && close()}>
      <DialogContent>
        <DialogHeader>
          <p className="label-caps text-copper">Prenotazione</p>
          <DialogTitle>Prenota il tuo tavolo</DialogTitle>
          <p className="text-sm text-muted-fg">
            Compila il modulo — ti contatteremo per confermare.
          </p>
        </DialogHeader>
        <ReservationForm onSuccess={close} />
      </DialogContent>
    </Dialog>
  );
}