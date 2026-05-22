import { Resend } from "resend";
import { render } from "@react-email/render";
import BookingConfirmation, {
  type BookingConfirmationProps,
} from "./templates/BookingConfirmation";
import BookingNotification, {
  type BookingNotificationProps,
} from "./templates/BookingNotification";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export async function sendBookingConfirmation(
  to: string,
  props: BookingConfirmationProps
) {
  const html = await render(BookingConfirmation(props));
  return getResend().emails.send({
    from: process.env.EMAIL_FROM ?? "prenotazioni@praticamente.it",
    to,
    subject: "Appuntamento confermato — PraticaMente",
    html,
  });
}

export async function sendBookingNotification(
  props: BookingNotificationProps
) {
  const html = await render(BookingNotification(props));
  return getResend().emails.send({
    from: process.env.EMAIL_FROM ?? "prenotazioni@praticamente.it",
    to: process.env.EMAIL_NOTIFY ?? "genny@praticamente.it",
    subject: `Nuovo appuntamento: ${props.serviceName} — ${new Date(props.startsAt).toLocaleDateString("it-IT")}`,
    html,
  });
}
