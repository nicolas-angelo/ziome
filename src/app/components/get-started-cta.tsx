import styles from "./get-started-cta.module.css";
import { SectionHeading } from "./section-heading";

export function GetStartedCta() {
  const cloudAccessEndpoint = process.env.ZONOS_CLOUD_EARLY_ACCESS_ENDPOINT;

  return (
    <section
      aria-labelledby="get-started-title"
      className={styles.section}
      data-nav-theme="light"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          align="center"
          className="mx-auto max-w-[850px] [&_.eyebrow]:font-semibold [&>div:last-child]:max-w-[650px]"
          eyebrow="Early alpha"
          id="get-started-title"
          title="Come build with us."
          description="Zonos is early enough that what you try can shape what we build next. Show us what you made, what broke, or the workaround you wish you didn’t need."
        />

        <div className="mt-10 text-center sm:mt-14">
          <h3 className="m-0 text-[19px]/[1.3] font-semibold tracking-[-0.45px]">
            Try Zonos Cloud
          </h3>
          <p className="mx-auto mt-2 max-w-[44ch] text-sm/relaxed text-zinc-600">
            Request early access to the hosted platform.
          </p>
          <form
            action={cloudAccessEndpoint}
            method="post"
            className={styles.form}
          >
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
              className={styles.email}
            />
            <button
              type="submit"
              disabled={!cloudAccessEndpoint}
              className={styles.submit}
            >
              Request access
            </button>
          </form>
          <a
            href="#sdk-quickstart"
            className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-zinc-600 underline underline-offset-4 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
          >
            Start now with the SDK <span aria-hidden="true">&nbsp;→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
