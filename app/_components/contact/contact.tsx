"use client";
import { Form } from "@heroui/react/form";
import { InputGroup } from "@heroui/react/input-group";
import { Label } from "@heroui/react/label";
import { TextField } from "@heroui/react/textfield";
import { Person, Envelope, PencilToSquare } from "@gravity-ui/icons";
import { Surface } from "@heroui/react/surface";
import { Button } from "@heroui/react/button";
import Turnstile, { useTurnstile } from "react-turnstile";
import FormComponent from "./form";

export default function Contact() {
  return (
    <section className="flex justify-center px-8 py-16 font-sans" id="contact">
      <div className="max-w-7xl w-full">
        <h1 className="text-4xl font-bold mb-6">Kontakt aufnehmen</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4">
          <FormComponent />
          <div className="maps-generator-widget w-full flex flex-col">
            <div className="w-full overflow-hidden rounded-xl mb-4 h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2658.776364548772!2d16.364346376912565!3d48.21092334605098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476d07980997b117%3A0x94a33977d160d65!2sAm%20Hof%205%2FTop%2010%2C%201010%20Wien!5e0!3m2!1sde!2sat!4v1796216972460!5m2!1sde!2sat"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
            <div className="text-lg font-semibold flex flex-col">
              <div className="flex flex-row w-full justify-between mb-4">
                <div className="flex flex-col">
                  <span>Am Hof 5/10</span>
                  <span>1010 Wien</span>
                </div>{" "}
                <div className="flex flex-col text-end">
                  <span>+43 123 45678910</span>
                  <span>office@lohnabrechnung24.at</span>
                </div>
              </div>
              <span>Mo bis Fr: 9:00 - 17:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
