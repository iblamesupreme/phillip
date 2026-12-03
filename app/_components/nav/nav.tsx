import { Link } from "@heroui/react/link";
import { Surface } from "@heroui/react/surface";
import Image from "next/image";
import Aside from "./aside";
import styles from "./nav.module.css";

export default function Nav() {
  return (
    <nav className="flex flex-row items-center fixed top-0 left-0 right-0 justify-center font-sans z-100">
      <Surface
        className={
          styles.nav +
          " w-full flex flex-row items-center justify-center rounded-none py-4 px-8"
        }
      >
        <div className="flex flex-row items-center w-full max-w-7xl">
          <Image
            src="https://placehold.co/64"
            alt="Logo"
            width={64}
            height={64}
            unoptimized
            loading="eager"
            className="me-4"
          />
          <span className={styles.navItem + " font-bold text-sm sm:text-lg"}>
            lohnabrechnung24.at
          </span>
          <span className="flex-1" />
          <div className="hidden md:flex gap-4">
            <Link className={styles.navItem} href="/#">
              Start
            </Link>
            <Link className={styles.navItem} href="/#company">
              Unternehmen
            </Link>
            <Link className={styles.navItem} href="/#services">
              Services
            </Link>
            <Link className={styles.navItem} href="#faq">
              FAQ
            </Link>
            <Link className={styles.navItem} href="/">
              Blog
            </Link>
            <Link className={styles.navItem} href="/#contact">
              Kontakt
            </Link>
          </div>
          <Aside />
        </div>
      </Surface>
    </nav>
  );
}
