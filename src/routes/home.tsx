import { createFileRoute } from "@tanstack/react-router";
import { WorkerDashboardPage } from "@/routes/worker-dashboard";

export const Route = createFileRoute("/home")({
  component: WorkerDashboardPage,
  head: () => ({
    meta: [
      { title: "Worker Dashboard — R2R Medical" },
      {
        name: "description",
        content: "Real-time worker operations dashboard with nearby leads, map radar and live job feed.",
      },
    ],
  }),
});
