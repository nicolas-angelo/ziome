"use client";

import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "@zonos/ui/lib/utils";
import { AnimatedCopyButton } from "./animated-copy-button";
import { ShellCommand } from "./shell-command";

const snippetTheme =
  "[--background:var(--command-background)] [--card:var(--command-background)] [--border:var(--command-border)] [--secondary:var(--command-tab)] [--foreground:var(--command-foreground)] [--muted-foreground:var(--command-muted)] [color-scheme:dark]";

const commandClassName =
  "min-w-0 flex-1 overflow-x-auto py-[3px] font-mono text-[13px] leading-normal font-semibold whitespace-nowrap text-[var(--foreground)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:text-sm";

type HighlightedCommand = ReadonlyArray<ReadonlyArray<{ content: string; color?: string }>>;

export type InlineSnippetProps = ComponentProps<"div"> & {
  command: string;
  prompt?: ReactNode;
  copy?: boolean;
  highlight?: boolean;
  tokens?: HighlightedCommand;
};

export function InlineSnippet({
  command,
  prompt = "$",
  copy = true,
  highlight = false,
  tokens,
  className,
  ...props
}: InlineSnippetProps) {
  return (
    <div
      data-slot="inline-snippet"
      className={cn(
        snippetTheme,
        "flex min-h-[52px] min-w-0 items-center gap-2.5 rounded-[var(--command-radius)] border-[length:var(--command-ring-width)] border-[var(--border)] bg-[var(--command-background)] py-[3px] pr-1.5 pl-3.5 text-left sm:min-h-14 sm:gap-3 sm:pl-[18px]",
        className,
      )}
      {...props}
    >
      {prompt !== null && (
        <span
          aria-hidden="true"
          className="shrink-0 select-none font-mono text-base leading-normal font-medium text-primary"
        >
          {prompt}
        </span>
      )}
      {tokens ? (
        <code className={commandClassName}>
          {tokens.map((line, row) => (
            <span key={row}>
              {row > 0 && "\n"}
              {line.map(({ content, color }, column) => (
                <span key={column} style={{ color }}>{content}</span>
              ))}
            </span>
          ))}
        </code>
      ) : highlight ? (
        <ShellCommand command={command} className={commandClassName} />
      ) : (
        <code className={commandClassName}>{command}</code>
      )}
      {copy && <AnimatedCopyButton key={command} text={command} />}
    </div>
  );
}

export const packageManagers = [
  { id: "npm", label: "npm", runner: "npx" },
  { id: "pnpm", label: "pnpm", runner: "pnpm dlx" },
  { id: "yarn", label: "yarn", runner: "yarn dlx" },
  { id: "bun", label: "bun", runner: "bunx" },
] as const;

export type SnippetOption = { id: string; label: ReactNode; command: string };
export type SnippetConfiguration =
  | { type: "package-managers"; command: string }
  | { type: "custom"; options: readonly SnippetOption[] };

export type TabbedSnippetProps = Omit<
  ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  configuration: SnippetConfiguration;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  highlightedCommands?: Readonly<Record<string, HighlightedCommand>>;
};

export function TabbedSnippet({
  configuration,
  defaultValue,
  value,
  onValueChange,
  label,
  highlightedCommands,
  className,
  ...props
}: TabbedSnippetProps) {
  const options: readonly SnippetOption[] =
    configuration.type === "package-managers"
      ? packageManagers.map(({ id, label, runner }) => ({
          id,
          label,
          command: `${runner} ${configuration.command}`,
        }))
      : configuration.options;
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? options[0]?.id,
  );
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active =
    options.find((option) => option.id === (value ?? internalValue)) ??
    options[0];
  if (!active) return null;

  function select(next: string) {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % options.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    select(options[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <div
      data-slot="tabbed-snippet"
      className={cn(snippetTheme, "w-full min-w-0 max-w-[480px]", className)}
      {...props}
    >
      <div
        role="tablist"
        aria-label={
          label ??
          (configuration.type === "package-managers"
            ? "Package manager"
            : "Commands")
        }
        className="mb-3 flex justify-center gap-1"
      >
        {options.map((option, index) => (
          <button
            key={option.id}
            id={`${id}-${option.id}`}
            type="button"
            role="tab"
            aria-controls={`${id}-panel`}
            aria-selected={active.id === option.id}
            tabIndex={active.id === option.id ? 0 : -1}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            onClick={() => select(option.id)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-${active.id}`}
      >
        <InlineSnippet command={active.command} highlight tokens={highlightedCommands?.[active.command]} />
      </div>
    </div>
  );
}
