import { OpenTicketForm } from "@/components/ticket/OpenTicketForm";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";

export default function NewTicket() {
  return (
    <WorkspaceLayout>
      <OpenTicketForm />
    </WorkspaceLayout>
  );
}
