"use client";

import {
  TabbedSnippet,
  type TabbedSnippetProps,
  packageManagers,
} from "@zonos/ui/components/code-snippet";
import { useEffect, useState } from "react";

const storageKey = "zonos:docs:package-manager";
const syncEvent = "blume-tabs-change";
const syncKey = "package-manager";
const knownManagers = new Set([
  ...packageManagers.map(({ id }) => id),
  "nub",
  "aube",
]);

let sessionPreference: string | undefined;

function managerId(value: unknown) {
  if (typeof value !== "string") return;
  const id = value.trim().toLowerCase();
  return knownManagers.has(id) ? id : undefined;
}

function readPreference() {
  try {
    return managerId(window.localStorage.getItem(storageKey));
  } catch {
    return sessionPreference;
  }
}

function savePreference(manager: string) {
  sessionPreference = manager;
  try {
    if (window.localStorage.getItem(storageKey) !== manager) {
      window.localStorage.setItem(storageKey, manager);
    }
  } catch {
    // Same-page snippets still sync through the document event.
  }
}

export default function DocsTabbedSnippet({
  configuration,
  defaultValue = "bun",
  value,
  onValueChange,
  ...props
}: TabbedSnippetProps) {
  const [selection, setSelection] = useState<string>();

  useEffect(() => {
    setSelection(readPreference());

    function syncSelection(event: Event) {
      const detail = (event as CustomEvent<{ key?: string; title?: string }>).detail;
      // Blume's generated package-install tabs use the default, keyless group.
      if ((detail?.key ?? "") !== "" && detail?.key !== syncKey) return;
      const manager = managerId(detail?.title);
      if (!manager) return;
      savePreference(manager);
      setSelection(manager);
    }

    function syncStorage(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) {
        setSelection(readPreference());
      }
    }

    document.addEventListener(syncEvent, syncSelection);
    window.addEventListener("storage", syncStorage);
    return () => {
      document.removeEventListener(syncEvent, syncSelection);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  const options =
    configuration.type === "package-managers" ? packageManagers : configuration.options;
  const active = options.some(({ id }) => id === selection) ? selection : defaultValue;

  function select(next: string) {
    setSelection(next);
    const manager = managerId(next);
    if (manager) {
      savePreference(manager);
      document.dispatchEvent(
        new CustomEvent(syncEvent, { detail: { key: syncKey, title: manager } }),
      );
    }
    onValueChange?.(next);
  }

  return (
    <TabbedSnippet
      {...props}
      configuration={configuration}
      defaultValue={defaultValue}
      value={value ?? active}
      onValueChange={select}
    />
  );
}
