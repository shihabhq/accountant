import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { toZonedTime } from "date-fns-tz";

const TZ = "Europe/Rome";

const meetingTypeLabels: Record<string, string> = {
  in_person: "In studio",
  video: "Videochiamata",
  phone: "Telefono",
};

export type BookingConfirmationProps = {
  clientName: string;
  serviceName: string;
  startsAt: string; // ISO UTC
  endsAt: string;
  meetingType: string;
  icsContent: string;
};

export default function BookingConfirmation({
  clientName,
  serviceName,
  startsAt,
  meetingType,
}: BookingConfirmationProps) {
  const romeStart = toZonedTime(new Date(startsAt), TZ);
  const dateLabel = format(romeStart, "EEEE d MMMM yyyy", { locale: it });
  const timeLabel = format(romeStart, "HH:mm");

  return (
    <Html lang="it">
      <Head />
      <Preview>Appuntamento confermato — PraticaMente</Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Heading style={headingStyle}>PraticaMente</Heading>
          <Hr style={hrStyle} />
          <Heading as="h2" style={subheadingStyle}>
            Appuntamento confermato
          </Heading>
          <Text style={textStyle}>
            Ciao {clientName},
            <br />
            <br />
            il tuo appuntamento è stato confermato. Ecco un riepilogo:
          </Text>

          <Section style={tableStyle}>
            <table width="100%" cellPadding={8}>
              <tbody>
                <tr>
                  <td style={labelCell}>Servizio</td>
                  <td style={valueCell}>{serviceName}</td>
                </tr>
                <tr>
                  <td style={labelCell}>Data</td>
                  <td style={valueCell}>{dateLabel}</td>
                </tr>
                <tr>
                  <td style={labelCell}>Ora</td>
                  <td style={valueCell}>{timeLabel} (ora italiana)</td>
                </tr>
                <tr>
                  <td style={labelCell}>Modalità</td>
                  <td style={valueCell}>
                    {meetingTypeLabels[meetingType] ?? meetingType}
                  </td>
                </tr>
              </tbody>
            </table>
          </Section>

          <Text style={textStyle}>
            Hai bisogno di spostare o disdire l&apos;appuntamento?
            <br />
            Scrivi a{" "}
            <a href="mailto:prenotazioni@praticamente.it" style={linkStyle}>
              prenotazioni@praticamente.it
            </a>
            .
          </Text>

          <Hr style={hrStyle} />
          <Text style={footerStyle}>
            PraticaMente · Studio Commercialista
            <br />
            Questo è un messaggio automatico, generato al momento della
            prenotazione.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const bodyStyle = {
  backgroundColor: "#F7F2E8",
  fontFamily: "'Inter', Arial, sans-serif",
};

const containerStyle = {
  maxWidth: "560px",
  margin: "0 auto",
  padding: "40px 24px",
  backgroundColor: "#FFFCF6",
  borderRadius: "10px",
};

const headingStyle = {
  fontFamily: "Georgia, serif",
  fontSize: "22px",
  fontWeight: "500",
  color: "#1F3D3A",
  margin: "0 0 8px",
};

const subheadingStyle = {
  fontFamily: "Georgia, serif",
  fontSize: "20px",
  fontWeight: "500",
  color: "#1B201E",
  margin: "16px 0",
};

const textStyle = {
  color: "#1B201E",
  fontSize: "15px",
  lineHeight: "1.65",
};

const tableStyle = {
  border: "1px solid #E2DACB",
  borderRadius: "6px",
  margin: "24px 0",
  overflow: "hidden",
};

const labelCell = {
  color: "#5A615E",
  fontSize: "13px",
  fontWeight: "600",
  width: "120px",
  backgroundColor: "#F7F2E8",
};

const valueCell = {
  color: "#1B201E",
  fontSize: "14px",
};

const linkStyle = {
  color: "#C9A868",
};

const hrStyle = {
  borderColor: "#E2DACB",
  margin: "24px 0",
};

const footerStyle = {
  color: "#8A8F8C",
  fontSize: "12px",
  lineHeight: "1.5",
};
