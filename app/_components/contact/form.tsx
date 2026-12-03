import { Envelope, PencilToSquare, Person } from "@gravity-ui/icons";
import { Button } from "@heroui/react";
import { Form } from "@heroui/react/form";
import { InputGroup } from "@heroui/react/input-group";
import { Label } from "@heroui/react/label";
import { Surface } from "@heroui/react/surface";
import { TextField } from "@heroui/react/textfield";
import Turnstile, { useTurnstile } from "react-turnstile";

export default function FormComponent() {
  const turnstile = useTurnstile();

  return (
    <Surface className="rounded-2xl p-6">
      <Form className="w-full">
        <TextField>
          <Label />
          <InputGroup variant="secondary">
            <InputGroup.Prefix>
              <Person />
            </InputGroup.Prefix>
            <InputGroup.Input placeholder="Name" />
          </InputGroup>
        </TextField>
        <TextField className="w-full">
          <Label />
          <InputGroup variant="secondary">
            <InputGroup.Prefix>
              <Envelope />
            </InputGroup.Prefix>
            <InputGroup.Input placeholder="E-Mail" />
          </InputGroup>
        </TextField>
        <TextField className="w-full">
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
            onVerify={(token) => {}}
          />
          <Button type="submit">Senden</Button>
        </div>
      </Form>
    </Surface>
  );
}
