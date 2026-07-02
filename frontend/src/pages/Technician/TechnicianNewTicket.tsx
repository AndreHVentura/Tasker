import { OpenTicketForm } from "@/components/ticket/OpenTicketForm";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";

export default function TechnicianNewTicket() {
  return (
    <TechnicianLayout>
      <OpenTicketForm />
    </TechnicianLayout>
  );
}
