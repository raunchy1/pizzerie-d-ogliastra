import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-charcoal px-6 text-center text-cream">
      <p className="font-display text-[12rem] font-light leading-none text-cream/10">404</p>
      <h1 className="font-display -mt-16 text-4xl font-light">Pagina non trovata</h1>
      <p className="mt-4 max-w-sm text-cream/45">Forse questa pagina è finita nel forno.</p>
      <Link href="/" className="mt-10">
        <Button variant="copper" size="lg">Torna alla Home</Button>
      </Link>
    </section>
  );
}