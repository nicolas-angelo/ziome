"use client";

import { useClerk, useWaitlist } from "@clerk/nextjs";
import { type FormEvent, useState } from "react";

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
    <form onSubmit={handleSubmit} className="mx-auto mt-5 grid w-[min(360px,100%)] grid-cols-1 items-center [--submit-width:min(116px,48%)] [--submit-inset:7px] [@media(max-width:640px)]:gap-2">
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
        className="[grid-area:1/1] min-h-[42px] w-full min-w-0 appearance-none rounded-full border border-solid border-[#d4d7db] bg-[linear-gradient(180deg,#eaebed,#f5f6f7)] py-0 pr-[calc(var(--submit-width)+var(--submit-inset)+9px)] pl-4 font-medium text-[14px] leading-[1.4] text-[#202124] shadow-[inset_0_1px_3px_#00000014] placeholder:text-[#656871] placeholder:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary [@media(max-width:640px)]:[grid-area:auto] [@media(max-width:640px)]:min-h-11 [@media(max-width:640px)]:px-4"
      />
      <button
        type="submit"
        disabled={!clerk.loaded || busy}
        className="[grid-area:1/1] mr-(--submit-inset) h-[30px] w-(--submit-width) justify-self-end rounded-full border border-solid border-[#28292c] bg-[linear-gradient(180deg,#33353a,#202124)] px-1.5 py-0 text-[13px] leading-[1.4] font-semibold text-white shadow-[inset_0_1px_#ffffff29,0_1px_2px_#0002] enabled:hover:cursor-pointer enabled:hover:bg-[linear-gradient(180deg,#424449,#292a2d)] disabled:text-[#d4d5d7] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary [@media(max-width:640px)]:[grid-area:auto] [@media(max-width:640px)]:mr-0 [@media(max-width:640px)]:h-11 [@media(max-width:640px)]:w-full"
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
