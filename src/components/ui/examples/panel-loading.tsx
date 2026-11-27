import { Panel } from "@/components/ui/panel";

/** Change loading to false to remove the accent wash and electric current. */
export function PanelLoadingExample({ loading = true }: { loading?: boolean }) {
  return (
    <Panel
      loading={loading}
      className="max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground"
    >
      <p className="text-sm font-medium">Connected account</p>
      <p className="mt-1 text-xs text-muted-foreground">
        {loading ? "Creating account…" : "Account ready"}
      </p>
    </Panel>
  );
}
