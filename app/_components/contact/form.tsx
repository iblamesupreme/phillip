import { Envelope, PencilToSquare, Person } from "@gravity-ui/icons";
import { Button, Spinner } from "@heroui/react";
import { Form } from "@heroui/react/form";
import { InputGroup } from "@heroui/react/input-group";
import { Label } from "@heroui/react/label";
import { Surface } from "@heroui/react/surface";
import { TextField } from "@heroui/react/textfield";
import { useState, type FormEvent } from "react";
import Turnstile from "react-turnstile";
import { sendContactEmail } from "./actions";

type FormStatus = {
  message: string;
  outcome: "success" | "error";
};

export default function FormComponent() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setStatus(null);

    try {
      await sendContactEmail({
        name,
        email,
        phone,
        message,
      });
    } catch (error) {
      console.error("Failed to send contact email.", error);
      setStatus({
        message:
          "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
        outcome: "error",
      });
      setIsSending(false);
      return;
    }

    setStatus({
      message: "Ihre Nachricht wurde gesendet.",
      outcome: "success",
    });
    setIsSending(false);
  }

  return (
    <Surface className="rounded-2xl p-6">
      <Form className="w-full" onSubmit={handleSubmit}>
        <TextField value={name} onChange={setName}>
          <Label />
          <InputGroup variant="secondary">
            <InputGroup.Prefix>
              <Person />
            </InputGroup.Prefix>
            <InputGroup.Input placeholder="Name" />
          </InputGroup>
        </TextField>
        <TextField className="w-full" value={email} onChange={setEmail}>
          <Label />
          <InputGroup variant="secondary">
            <InputGroup.Prefix>
              <Envelope />
            </InputGroup.Prefix>
            <InputGroup.Input placeholder="E-Mail" />
          </InputGroup>
        </TextField>
        <TextField className="w-full" value={message} onChange={setMessage}>
          <Label />
          <InputGroup variant="secondary" className="mb-6">
            <InputGroup.Prefix>
              <PencilToSquare />
            </InputGroup.Prefix>
            <InputGroup.TextArea placeholder="Ihre Nachricht" rows={8} />
          </InputGroup>
        </TextField>
        <div className="w-full flex justify-between items-center">
          <Turnstile
            sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
            fixedSize={true}
            onVerify={() => {}}
          />
          <Button
            type="submit"
            isDisabled={isSending}
            isPending={isSending}
            className="ml-4"
          >
            {({ isPending }) => (
              <>
                {isPending ? <Spinner color="current" size="sm" /> : null}
                {isPending ? "Wird gesendet..." : "Senden"}
              </>
            )}
          </Button>
        </div>
        {status && (
          <p
            role="status"
            className={`text-sm text-end mt-4 ${
              status.outcome === "success" ? "text-green-500" : "text-red-500"
            }`}
          >
            {status.message}
          </p>
        )}
      </Form>
    </Surface>
  );
}
