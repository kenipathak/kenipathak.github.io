import { CircleAlert, CircleCheck, Copy, Info, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { toast } from "../lib/ui";

const empty = { name: "", email: "", subject: "", message: "" };
type Values = typeof empty;
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed" | "unconnected";

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = "Enter an email address like name@company.com.";
  if (v.subject.trim().length < 3) errors.subject = "Add a short subject.";
  if (v.message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
    `${values.message}\n\n${values.name}\n${values.email}`,
  )}`;

  const change = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setStatus("idle");
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] });
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("idle");
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (!profile.formEndpoint) {
      if (profile.email) window.location.href = mailto;
      return setStatus("unconnected");
    }

    setStatus("sending");
    try {
      const response = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(
        `Subject: ${values.subject}\nFrom: ${values.name} <${values.email}>\n\n${values.message}`,
      );
      toast("Message copied.");
    } catch {
      toast("Copying was blocked. Select the text and copy it.");
    }
  };

  const field = (name: Field, label: string, type = "text") => {
    const error = errors[name];
    const props = {
      id: `f-${name}`,
      name,
      value: values[name],
      className: `field ${error ? "!border-red-600" : ""}`,
      "aria-invalid": !!error,
      "aria-describedby": error ? `e-${name}` : undefined,
      disabled: status === "sending",
      onChange: (e: { target: { value: string } }) => change(name, e.target.value),
    };
    return (
      <div>
        <label htmlFor={`f-${name}`} className="mb-2 block text-sm font-semibold">
          {label}
        </label>
        {name === "message" ? (
          <textarea rows={5} {...props} />
        ) : (
          <input type={type} autoComplete={name === "subject" ? "off" : name} {...props} />
        )}
        {error && (
          <p id={`e-${name}`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
            <CircleAlert size={14} aria-hidden />
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate className="card space-y-5 p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name")}
        {field("email", "Email", "email")}
      </div>
      {field("subject", "Subject")}
      {field("message", "Message")}
      <button className="btn-primary w-full" disabled={status === "sending"}>
        <Send size={16} aria-hidden />
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <div role="status" aria-live="polite">
        {Object.values(errors).some(Boolean) && (
          <p className="text-sm text-red-700">Fix the highlighted fields to continue.</p>
        )}
        {status === "sent" && (
          <p className="flex gap-2 rounded-xl border border-emerald-600/40 bg-emerald-50 p-4 text-sm">
            <CircleCheck size={18} className="shrink-0 text-emerald-700" />
            Your message was sent. Thank you.
          </p>
        )}
        {status === "failed" && (
          <p className="flex gap-2 rounded-xl border border-red-600/40 bg-red-50 p-4 text-sm">
            <CircleAlert size={18} className="shrink-0 text-red-700" />
            Your message wasn’t sent. Try again, or reach me on LinkedIn.
          </p>
        )}
        {status === "unconnected" && (
          <div className="rounded-xl border border-amber-500/50 bg-amber-50 p-4 text-sm">
            <p className="flex gap-2">
              <Info size={18} className="shrink-0 text-amber-700" />
              {profile.email
                ? `Your email app should open with this message ready. Press send there to reach me. If nothing opened, copy the message and email it to ${profile.email}.`
                : "Your message has not been sent. This form isn’t connected to a mail service yet. Copy it and send it to me directly."}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn-ghost" onClick={copyMessage}>
                <Copy size={15} />
                Copy message
              </button>
              {profile.email && (
                <a className="btn-ghost" href={mailto}>
                  Open email app
                </a>
              )}
              <a className="btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                Open LinkedIn
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
