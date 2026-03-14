export interface Task {
  taskName: string;
  status: "Pending" | "Completed";
  dueDate: string;
}
