
import { useState, type ChangeEvent, type FormEvent } from "react";
import { site } from "../data/site";

const empty = {
  name: "",
  email: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(empty);

  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const on = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("sending");

    try {
      // TODO: Connect your contact form API here.
      // Example:
      // await fetch("/api/contact", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(form),
      // });

      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="container section">
      <span className="eyebrow">Say Hello</span>

      <h1 className="serif">
        A conversation is a good place to start.
      </h1>

      <div className="contact">
        <div>
          <h3>Visit Us in Abuja</h3>
          <p className="muted">{site.address}</p>
          <p className="muted">{site.phone}</p>
          <p className="muted">{site.email}</p>
          <p className="muted">{site.hours}</p>
        </div>

        <form onSubmit={submit}>
          <label>
            Your Name
            <input
              name="name"
              required
              value={form.name}
              onChange={on}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={on}
              placeholder="Enter your email address"
            />
          </label>

          <label>
            How can we help you?
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={on}
              placeholder="Enter your message"
            />
          </label>

          <button
            className="btn wide"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "sent" && (
            <p role="status">
              Message sent. We'll reply within one working day.
            </p>
          )}

          {status === "error" && (
            <p role="alert">
              Message not sent. Check your connection and try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
