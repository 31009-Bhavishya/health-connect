import { Badge } from "@/components/ui/badge";

const STATUS_MAP: Record<string, string> = {
  active: "bg-success/15 text-success border-success/30",
  completed: "bg-success/15 text-success border-success/30",
  confirmed: "bg-success/15 text-success border-success/30",
  dispensed: "bg-success/15 text-success border-success/30",
  pending: "bg-warning/15 text-warning border-warning/30",
  processing: "bg-info/15 text-info border-info/30",
  cancelled: "bg-destructive/15 text-destructive border-destructive/30",
  inactive: "bg-muted text-muted-foreground border-border",
};

export default function StatusBadge({ status }: { status: string }) {
  const style = STATUS_MAP[status.toLowerCase()] || STATUS_MAP.pending;
  return (
    <Badge variant="outline" className={`capitalize ${style}`}>
      {status}
    </Badge>
  );
}
