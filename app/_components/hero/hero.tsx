import { Button } from "@heroui/react";
import { Handset, ClockArrowRotateLeft } from "@gravity-ui/icons";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <main
      className={
        styles.hero +
        " w-full h-dvh font-sans flex flex-col items-center justify-center px-8 mb-16 font-sans"
      }
    >
      <div className="w-full max-w-7xl flex flex-col justify-center">
        <div className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-bold flex flex-col mb-4 text-white">
          <span>
            Steuerberatung
            <br />
            Buchhaltung
            <br />
            Personalverrechnung
          </span>
        </div>
        <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 text-white">
          Alles aus einer Hand
        </span>
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <Button>
            <ClockArrowRotateLeft />
            Rückruf anfordern
          </Button>
          <Button variant="secondary">
            <Handset />
            Jetzt anrufen
          </Button>
        </div>
        <span className="font-mono text-white">
          Rückruf in max. 30 Minuten (während der Geschäftszeiten)
        </span>
      </div>
      <a
        className={
          styles.clickableArea +
          " absolute bottom-24 after:w-16 after:h-24 after:-top-9"
        }
        href="#company"
      >
        <div className={styles.scrollIndicator}>
          <svg
            viewBox="0 0 120 120"
            className="fill-foreground -rotate-180 w-5 h-5"
          >
            <polygon points="0.233,106.52 60,3 119.768,106.52 " />
          </svg>
        </div>
      </a>
    </main>
  );
}
