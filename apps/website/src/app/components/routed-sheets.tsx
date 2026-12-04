"use client";

import { Scroll, Sheet, SheetStack } from "@silk-hq/components";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { cn } from "@zonos/ui/lib/utils";

type SheetEntry = {
  href: string;
  title: string;
  description: string;
  children: ReactNode;
};
type SheetState = { entries: SheetEntry[]; active: number };
const SheetContext = createContext<((entry: SheetEntry) => void) | null>(null);
const depthAnimation = {
  translateY: ({ progress }: { progress: number }) =>
    `${-Math.min(progress, 3) * 26}px`,
  scale: ({ progress }: { progress: number }) =>
    1 - Math.min(progress, 3) * 0.04,
  filter: ({ progress }: { progress: number }) =>
    `brightness(${1 - Math.min(progress, 3) * 0.04})`,
  transformOrigin: "50% 0%",
};
const firstBackdrop = { opacity: [0, 0.38] as [number, number] };
const nextBackdrop = { opacity: [0, 0.07] as [number, number] };

/** Keep prior route presentations mounted so their scroll positions and depth survive. */
export function RoutedSheets({
  children,
  sheet,
}: {
  children: ReactNode;
  sheet: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<SheetState>({ entries: [], active: -1 });
  const register = useCallback((entry: SheetEntry) => {
    setState((current) => {
      const existing = current.entries.findIndex(
        (item) => item.href === entry.href,
      );
      if (existing !== -1) {
        const entries = [...current.entries];
        entries[existing] = entry;
        return { entries, active: existing };
      }
      return {
        entries: [...current.entries.slice(0, current.active + 1), entry],
        active: current.active + 1,
      };
    });
  }, []);

  useEffect(() => {
    setState((current) => {
      const index = current.entries.findIndex(
        (entry) => entry.href === pathname,
      );
      if (index !== -1)
        return index === current.active
          ? current
          : { ...current, active: index };
      if (pathname !== "/story" && !pathname.startsWith("/sectors/"))
        return current.active === -1 ? current : { ...current, active: -1 };
      return current;
    });
  }, [pathname]);

  return (
    <SheetContext.Provider value={register}>
      {children}
      {sheet}
      <SheetStack.Root className="contents">
        {state.entries.map((entry, index) => (
          <Sheet.Root
            key={entry.href}
            className="contents"
            license="commercial"
            forComponent="closest"
            presented={index <= state.active}
            onPresentedChange={(presented) => {
              if (!presented && index === state.active) {
                setState((current) => ({ ...current, active: index - 1 }));
                router.back();
              }
            }}
          >
            <RoutedSheetPanel entry={entry} index={index} />
          </Sheet.Root>
        ))}
      </SheetStack.Root>
    </SheetContext.Provider>
  );
}

/** An intercepted route registers server-rendered content with the persistent stack. */
export function RouteSheet({ href, title, description, children }: SheetEntry) {
  const register = useContext(SheetContext);
  if (!register)
    throw new Error("RouteSheet must be rendered inside RoutedSheets");
  useEffect(() => {
    register({ href, title, description, children });
  }, [register, href, title, description, children]);
  return null;
}

export function RoutedSheetPanel({
  entry,
  index = 0,
  onDrag,
  onRequestDismiss,
}: {
  entry: SheetEntry;
  onRequestDismiss?: () => void;
  index?: number;
  onDrag?: () => void;
}) {
  return (
    <Sheet.Portal>
      <Sheet.View
        className="z-[400] h-(--silk-100-lvh-dvh-pct)"
        contentPlacement="bottom"
        onTouchMoveCapture={onDrag}
        onPointerMoveCapture={
          onDrag &&
          ((event) => {
            if (event.buttons === 1) onDrag();
          })
        }
        onClickOutside={
          onRequestDismiss &&
          ((event) => {
            event.changeDefault({ dismiss: false });
            onRequestDismiss();
          })
        }
        onEscapeKeyDown={
          onRequestDismiss &&
          ((event) => {
            event.changeDefault({ dismiss: false });
            onRequestDismiss();
          })
        }
        nativeEdgeSwipePrevention
      >
        <Sheet.Backdrop
          className="bg-black"
          travelAnimation={index === 0 ? firstBackdrop : nextBackdrop}
        />
        <Sheet.Content
          className="box-border h-[88svh] w-full max-w-[1120px] bg-transparent p-0 sm:px-4 sm:pb-4"
          stackingAnimation={depthAnimation}
        >
          <div
            className={cn(
              "flex h-full min-h-0 flex-col overflow-clip rounded-t-[26px] border border-solid border-b-0 text-foreground sm:rounded-[28px] sm:border-b",
              entry.href === "/story"
                ? "border-foreground/15 bg-popover shadow-[0_-2px_0_#ffffff08,0_-10px_40px_#0005]"
                : "border-[color-mix(in_srgb,var(--brand)_40%,var(--border))] bg-card shadow-[0_-2px_0_color-mix(in_srgb,var(--brand)_20%,transparent),0_-10px_40px_#0005]",
            )}
          >
            <div
              className={cn(
                "relative flex min-h-[60px] shrink-0 items-center justify-center border-0 border-b border-solid px-[58px] py-2.5 text-center text-sm font-medium sm:min-h-[66px] sm:text-base",
                entry.href === "/story"
                  ? "border-foreground/10 bg-[color-mix(in_srgb,var(--popover)_94%,var(--foreground))]"
                  : "border-border bg-[color-mix(in_srgb,var(--card)_80%,var(--secondary))]",
              )}
            >
              <Sheet.Trigger
                action="dismiss"
                onPress={
                  onRequestDismiss &&
                  ((event) => {
                    event.changeDefault({ runAction: false });
                    onRequestDismiss();
                  })
                }
                className="absolute left-[14px] grid size-[42px] cursor-pointer place-items-center rounded-full border-0 bg-transparent text-brand hover:bg-secondary"
                aria-label={`Close ${entry.title}`}
              >
                <svg
                  className="size-6 stroke-current stroke-[1.8]"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Sheet.Trigger>
              <Sheet.Title className="m-0 text-sm leading-normal font-medium tracking-normal sm:text-base">
                {entry.title}
              </Sheet.Title>
              <Sheet.Description className="sr-only">
                {entry.description}
              </Sheet.Description>
            </div>
            <Scroll.Root className="flex min-h-0 flex-1">
              <Scroll.View data-sheet-scroll className="h-full min-h-0 w-full">
                <Scroll.Content className="w-full">
                  {entry.children}
                </Scroll.Content>
              </Scroll.View>
            </Scroll.Root>
          </div>
        </Sheet.Content>
      </Sheet.View>
    </Sheet.Portal>
  );
}
