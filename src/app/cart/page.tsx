import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <main id="main-content" className="bg-[var(--color-paper)] pb-20 pt-28 md:pt-32">
      <section className="py-10 md:py-16">
        <Container>
          <h1 className="text-5xl font-light leading-[1.08] tracking-[-0.03em] md:text-6xl">Your cart.</h1>
          <div className="mt-10"><CartView /></div>
        </Container>
      </section>
    </main>
  );
}
