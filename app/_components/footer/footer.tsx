import { Link } from "@heroui/react";

export default function Footer() {
  const date = new Date();
  const currentYear = date.getFullYear().toString();

  return (
    <footer
      className="flex justify-center px-8 py-16 bg-black text-white font-sans"
      id="footer"
    >
      <div className="max-w-7xl w-full">
        <div className="flex flex-col w-full text-end lg:text-start lg:flex-row lg;justify-between items-center">
          <div className="flex-col flex w-full">
            <span>Am Hof 5/10</span>
            <span className="mb-4">1010 Wien</span>
            <span>+43 123 45678910</span>
            <span className="mb-4">
              &#111;&#102;&#102;&#x69;&#x63;&#x65;&#x40;&#x6c;&#111;&#x68;&#110;&#x61;&#98;&#114;&#101;&#x63;&#x68;&#x6e;&#x75;&#110;&#103;&#50;&#52;&#x2e;&#x61;&#116;
            </span>
            <span>Mo bis Fr: 9:00 - 17:00</span>
          </div>
          <div className="font-bold lg:text-center w-full mb-4">
            <Link href="/#" className="text-white">
              &copy; {currentYear} lohnabrechnung24.at
            </Link>
          </div>
          <div className="flex flex-col items-end lg:items-end w-full">
            <Link className="text-white">AGB</Link>
            <Link className="text-white">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
