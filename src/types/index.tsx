export interface Tasks {
  id: number;
  title: string | null;
  priority: "low" | "medium" | "high";
  status: boolean;
}
