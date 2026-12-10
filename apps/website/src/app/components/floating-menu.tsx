"use client";

import { siteBrand } from "@zonos/site-content/brand";
import * as Popover from "@radix-ui/react-popover";
import { Sheet } from "@silk-hq/components";
import Link from "next/link";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { ZonosIcon } from "@/components/icons/zonos";
import { Brand } from "./brand";
import { useSectionNavigation } from "./use-section-navigation";

export function FloatingMenu() {
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"main" | "projects">("main");
  const [height, setHeight] = useState<number>();
  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const [sheetKey, setSheetKey] = useState(0);
  const travelStatus = useRef("");
  const { onSectionClick, onSectionClosed } = useSectionNavigation(
    open && mobile,
    () => setOpen(false),
  );

  useEffect(() => {
    const media = matchMedia("(max-width: 767px)");
    const update = () => {
      setMobile(media.matches);
      setOpen(false);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!content) return;
    const observer = new ResizeObserver(([entry]) =>
      setHeight(
        entry.borderBoxSize[0]?.blockSize ??
          entry.target.getBoundingClientRect().height,
      ),
    );
    observer.observe(content);
    return () => observer.disconnect();
  }, [content]);

  const changeOpen = (value: boolean) => {
    setOpen(value);
  };
  const close = (event?: MouseEvent<HTMLElement>) => {
    if (event) onSectionClick(event);
    setOpen(false);
  };
  const trigger = (
    <button
      type="button"
      className={`fixed right-5 bottom-[max(20px,env(safe-area-inset-bottom))] z-[250] grid size-[54px] cursor-pointer place-items-center rounded-full border border-solid border-black p-0 text-primary shadow-[0_5px_18px_#0006,0_12px_32px_#0005,inset_0_1px_0_#ffffff08] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none md:right-[26px] md:bottom-[max(24px,env(safe-area-inset-bottom))] md:size-[58px] bg-linear-to-br from-zinc-700 to-zinc-900 ring-1 ring-black`}
      aria-label={open ? `Close ${siteBrand.name} menu` : `Open ${siteBrand.name} menu`}
    >
      <ZonosIcon className="h-7 w-[14px]" />
    </button>
  );
  const title = view === "main" ? `Explore ${siteBrand.name}` : "From the lab";
  const description =
    view === "main"
      ? "Find your next discovery."
      : "Independent tools. A shared world.";
  const menu = (
    <div
      className="overflow-hidden transition-[height] duration-350 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none max-md:max-h-[calc(85dvh-24px-env(safe-area-inset-bottom))] max-md:overflow-y-auto max-md:overscroll-y-contain"
      style={{ height }}
    >
      <div
        ref={setContent}
        className="box-border p-6 max-md:pt-[22px] max-md:pb-7"
      >
        <div className="flex items-center justify-between text-[10px] tracking-[1.5px]">
          <Brand className="text-[23px]" onClick={() => setOpen(false)} />
          <button
            className="-mt-1.5 -mr-1.5 grid size-8 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-2xl text-muted-foreground hover:bg-secondary"
            type="button"
            onClick={close}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>
        {view === "projects" && (
          <button
            type="button"
            className="cursor-pointer border-0 bg-transparent px-0 pt-3 pb-0 text-xs text-brand"
            onClick={() => setView("main")}
          >
            ← Back
          </button>
        )}
        <h2 className="mt-[22px] mb-2 text-[25px] font-medium tracking-[-0.7px]">
          {title}
        </h2>
        <p className="mt-0 mb-5 text-sm/[1.6] text-muted-foreground">
          {description}
        </p>
        <nav
          aria-label={`Explore ${siteBrand.name}`}
          className="grid animate-menu-enter gap-1 motion-reduce:animate-none [&_a]:flex [&_a]:w-full [&_a]:cursor-pointer [&_a]:items-center [&_a]:justify-between [&_a]:gap-[15px] [&_a]:rounded-xl [&_a]:border-0 [&_a]:bg-transparent [&_a]:px-3 [&_a]:py-[14px] [&_a]:text-left [&_a]:text-[15px] [&_a]:text-foreground [&_a:hover]:bg-secondary [&_button]:flex [&_button]:w-full [&_button]:cursor-pointer [&_button]:items-center [&_button]:justify-between [&_button]:gap-[15px] [&_button]:rounded-xl [&_button]:border-0 [&_button]:bg-transparent [&_button]:px-3 [&_button]:py-[14px] [&_button]:text-left [&_button]:text-[15px] [&_button]:text-foreground [&_button:hover]:bg-secondary [&_small]:mt-[5px] [&_small]:block [&_small]:text-xs [&_small]:text-muted-foreground [&>*>span:last-child]:text-brand"
          key={view}
        >
          {view === "main" ? (
            <>
              <Link href="/story#discovery" onClick={close}>
                <span>
                  Our story<small>The radical idea</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/story#awakening" onClick={close}>
                <span>
                  Meet {siteBrand.name}<small>Intelligence with initiative</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
              <button type="button" onClick={() => setView("projects")}>
                <span>
                  The projects<small>The emerging system</small>
                </span>
                <span aria-hidden="true">→</span>
              </button>
              <Link href="/story#connections" onClick={close}>
                <span>
                  The connections<small>See the pieces work together</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/story#world" onClick={close}>
                <span>
                  The sectors<small>Charted along the way</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
            </>
          ) : (
            <>
              <Link href="/story#projects" onClick={close}>
                <span>
                  Featured projects<small>Explore the product family</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/story#project-harness" onClick={close}>
                <span>
                  {siteBrand.name}<small>The Agent</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/story#project-browser" onClick={close}>
                <span>
                  Roam<small>The Browser</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/story#project-cloud" onClick={close}>
                <span>
                  Cloud<small>The Cloud</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </div>
  );

  if (mobile)
    return (
      <Sheet.Root
        key={sheetKey}
        license="commercial"
        presented={open}
        onPresentedChange={changeOpen}
      >
        <Sheet.Trigger asChild>{trigger}</Sheet.Trigger>
        <Sheet.Portal>
          <Sheet.View
            className="z-[310] h-(--silk-100-lvh-dvh-pct)"
            onTravelStatusChange={(status) => {
              if (
                status === "idleOutside" &&
                travelStatus.current === "exiting"
              )
                setSheetKey((value) => value + 1);
              if (status === "idleOutside") onSectionClosed();
              travelStatus.current = status;
            }}
            contentPlacement="bottom"
            nativeEdgeSwipePrevention
          >
            <Sheet.Backdrop className="fixed inset-0 bg-black/50" />
            <Sheet.Content className="box-border h-auto max-h-[85dvh] w-full max-w-[560px] pb-[env(safe-area-inset-bottom)] text-popover-foreground">
              <Sheet.BleedingBackground className="rounded-t-[28px] border border-solid border-foreground/16 bg-popover shadow-[0_-12px_50px_#0005]" />
              <div
                className="mx-auto mt-[14px] h-1 w-[34px] rounded-full bg-muted-foreground opacity-55"
                aria-hidden="true"
              />
              <Sheet.Title className="sr-only">{title}</Sheet.Title>
              <Sheet.Description className="sr-only">
                {description}
              </Sheet.Description>
              {menu}
            </Sheet.Content>
          </Sheet.View>
        </Sheet.Portal>
      </Sheet.Root>
    );

  return (
    <Popover.Root open={open} onOpenChange={changeOpen}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side="top"
          align="end"
          sideOffset={16}
          collisionPadding={20}
          className="z-[310] max-h-(--radix-popover-content-available-height) w-[350px] origin-(--radix-popover-content-transform-origin) animate-menu-enter overflow-y-auto rounded-[1.5rem] border border-solid border-border bg-popover text-popover-foreground shadow-[0_20px_60px_#0008] data-[state=closed]:animate-menu-leave motion-reduce:animate-none"
          aria-label={`${siteBrand.name} menu`}
        >
          {menu}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
