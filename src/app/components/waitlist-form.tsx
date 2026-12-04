"use client";

import { useClerk, useWaitlist } from "@clerk/nextjs";
import { type FormEvent, useState } from "react";
import styles from "./get-started-cta.module.css";

export function WaitlistForm() {
  const clerk = useClerk();
  const { waitlist, errors, fetchStatus } = useWaitlist();
  const [requestError, setRequestError] = useState("");
  const busy = fetchStatus === "fetching";
  const error = errors.fields.emailAddress?.longMessage || requestError;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!clerk.loaded || busy) return;

    const emailAddress = String(
      new FormData(event.currentTarget).get("email") ?? "",
    ).trim();
    setRequestError("");
    try {
      const { error } = await waitlist.join({ emailAddress });
      if (error)
        setRequestError("We couldn’t register your email. Please try again.");
    } catch {
      setRequestError("We couldn’t register your email. Please try again.");
    }
  }

  if (waitlist.id) {
    return (
      <p role="status">
        You’re on the waitlist. We’ll email you when your invite is ready.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label className="sr-only" htmlFor="cloud-access-email">
        Email address
      </label>
      <input
        id="cloud-access-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Email address"
        required
        aria-invalid={Boolean(errors.fields.emailAddress)}
        aria-describedby={error ? "cloud-access-error" : undefined}
        className={styles.email}
      />
      <button
        type="submit"
        disabled={!clerk.loaded || busy}
        className={styles.submit}
      >
        {busy ? "Requesting…" : "Request invite"}
      </button>
      {error && (
        <p id="cloud-access-error" role="alert" className="mt-2 text-sm">
          {error}
        </p>
      )}
    </form>
  );
}
