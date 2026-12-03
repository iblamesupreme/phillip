import { Button } from "@heroui/react";
import Background from "./background";

export default function CTA() {
  return (
    <section className="bg-blue-500 px-8 py-12 relative overflow-hidden font-sans">
      <Background />
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-4 max-w-2xl mx-auto font-mono text-white">
          Optimieren Sie Ihre Buchhaltung und Steuern mit unserer
          professionellen Unterstützung
        </h2>
        <p className="text-lg text-white mb-4 max-w-2xl mx-auto text-white">
          Kontaktieren Sie uns noch heute, um Ihre Buchhaltungs- und
          Steuerprozesse zu optimieren und Ihre Finanzen auf die nächste Stufe
          zu heben.
        </p>
        <Button variant="secondary">Jetzt kontaktieren</Button>
      </div>
    </section>
  );
}
