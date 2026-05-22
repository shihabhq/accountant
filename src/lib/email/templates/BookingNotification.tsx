import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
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

export type BookingNotificationProps = {
  appointmentId: string;
  serviceName: string;
  startsAt: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  meetingType: string;
  notes?: string;
  siteUrl: string;
};

export default function BookingNotification({
  appointmentId,
  serviceName,
  startsAt,
  clientName,
  clientEmail,
  clientPhone,
  meetingType,
  notes,
  siteUrl,
}: BookingNotificationProps) {
  const romeStart = toZonedTime(new Date(startsAt), TZ);
  const dateLabel = format(romeStart, "EEEE d MMMM yyyy", { locale: it });
  const timeLabel = format(romeStart, "HH:mm");

  const adminUrl = `${siteUrl}/admin/appuntamenti/${appointmentId}`;

  return (
    <Html lang="it">
      <Head />
      <Preview>
        Nuovo appuntamento: {serviceName} — {dateLabel} {timeLabel}
      </Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Heading style={headingStyle}>Nuovo appuntamento ricevuto</Heading>
          <Hr style={hrStyle} />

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
                  <td style={valueCell}>{timeLabel}</td>
                </tr>
                <tr>
                  <td style={labelCell}>Modalità</td>
                  <td style={valueCell}>
                    {meetingTypeLabels[meetingType] ?? meetingType}
                  </td>
                </tr>
                <tr>
                  <td style={labelCell}>Cliente</td>
                  <td style={valueCell}>{clientName}</td>
                </tr>
                <tr>
                  <td style={labelCell}>Email</td>
                  <td style={valueCell}>{clientEmail}</td>
                </tr>
                {clientPhone && (
                  <tr>
                    <td style={labelCell}>Telefono</td>
                    <td style={valueCell}>{clientPhone}</td>
                  </tr>
                )}
                {notes && (
                  <tr>
                    <td style={labelCell}>Note</td>
                    <td style={valueCell}>{notes}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </Section>

          <Link href={adminUrl} style={buttonStyle}>
            Vedi nel pannello →
          </Link>

          <Hr style={hrStyle} />
          <Text style={footerStyle}>PraticaMente · Notifica automatica</Text>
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
  fontSize: "20px",
  fontWeight: "500",
  color: "#1F3D3A",
  margin: "0 0 8px",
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
  fontWeight: "600" as const,
  width: "120px",
  backgroundColor: "#F7F2E8",
};

const valueCell = {
  color: "#1B201E",
  fontSize: "14px",
};

const buttonStyle = {
  display: "inline-block",
  backgroundColor: "#1F3D3A",
  color: "#F5EFE4",
  padding: "12px 24px",
  borderRadius: "10px",
  fontSize: "14px",
  fontWeight: "500" as const,
  textDecoration: "none",
};

const hrStyle = {
  borderColor: "#E2DACB",
  margin: "24px 0",
};

const footerStyle = {
  color: "#8A8F8C",
  fontSize: "12px",
};
