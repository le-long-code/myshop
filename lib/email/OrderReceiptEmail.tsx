import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import type { LicenseType, Locale } from '@/lib/domain/types';

export interface ReceiptDownloadItem {
  title: string;
  license: LicenseType;
  formats: string[];
  downloadUrl: string;
  priceFormatted: string;
}

export interface OrderReceiptEmailProps {
  locale: Locale;
  orderId: string;
  buyerEmail: string;
  totalFormatted: string;
  items: ReceiptDownloadItem[];
  siteUrl: string;
}

export function OrderReceiptEmail({
  locale,
  orderId,
  buyerEmail,
  totalFormatted,
  items,
  siteUrl,
}: OrderReceiptEmailProps) {
  const isFr = locale === 'fr';
  const previewText = isFr
    ? `Vos téléchargements Dailycious Studio sont prêts (${orderId})`
    : `Your Dailycious Studio downloads are ready (${orderId})`;

  return (
    <Html lang={locale}>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={headerBandStyle}>
            <Text style={brandStyle}>Dailycious Studio</Text>
          </Section>

          <Section style={contentStyle}>
            <Heading style={headingStyle}>
              {isFr
                ? 'Merci pour votre commande !'
                : 'Thank you for your order!'}
            </Heading>

            <Text style={textStyle}>
              {isFr
                ? `Bonjour, vos kits multimédias inclusifs sont prêts. Cliquez sur chaque bouton ci-dessous pour télécharger vos fichiers (liens signés valides 7 jours).`
                : `Hi there — your inclusive multimedia kits are ready. Use the signed buttons below to download your files immediately (links remain valid for 7 days).`}
            </Text>

            <Section style={metaBoxStyle}>
              <Text style={metaTextStyle}>
                <strong>{isFr ? 'Référence :' : 'Order ID:'}</strong> {orderId}
              </Text>
              <Text style={metaTextStyle}>
                <strong>{isFr ? 'Destinataire :' : 'Delivered to:'}</strong> {buyerEmail}
              </Text>
              <Text style={metaTextStyle}>
                <strong>{isFr ? 'Total payé :' : 'Total paid:'}</strong> {totalFormatted}
              </Text>
            </Section>

            {items.map((item) => (
              <Section key={item.downloadUrl} style={itemCardStyle}>
                <Text style={itemTitleStyle}>{item.title}</Text>
                <Text style={itemMetaStyle}>
                  {(item.license === 'commercial'
                    ? isFr
                      ? 'Événement commercial'
                      : 'Commercial Event'
                    : isFr
                    ? 'Personnelle'
                    : 'Personal')}{' '}
                  · {item.formats.join(', ')} · {item.priceFormatted}
                </Text>
                <Button href={item.downloadUrl} style={buttonStyle}>
                  {isFr ? 'Télécharger le kit' : 'Download Kit'}
                </Button>
              </Section>
            ))}

            <Hr style={hrStyle} />

            <Text style={footerStyle}>
              {isFr
                ? 'Retrouvez également vos achats à tout moment depuis '
                : 'You can also revisit your purchases anytime from '}
              <a href={`${siteUrl}/library`} style={linkStyle}>
                {isFr ? 'Ma Bibliothèque' : 'My Library'}
              </a>
              .
            </Text>
            <Text style={footerStyle}>
              Dailycious Studio · {siteUrl}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const bodyStyle = {
  backgroundColor: '#faf9fc',
  fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  margin: 0,
  padding: '24px 0',
};

const containerStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  border: '1px solid #e6e4ef',
  margin: '0 auto',
  maxWidth: '580px',
  overflow: 'hidden' as const,
};

const headerBandStyle = {
  background: 'linear-gradient(115deg, #ff5e62 0%, #ff8a5b 35%, #7c3aed 78%, #0891b2 100%)',
  padding: '24px 32px',
};

const brandStyle = {
  color: '#ffffff',
  fontSize: '20px',
  fontWeight: '700',
  margin: 0,
};

const contentStyle = {
  padding: '32px',
};

const headingStyle = {
  color: '#181826',
  fontSize: '24px',
  fontWeight: '700',
  margin: '0 0 12px',
};

const textStyle = {
  color: '#555468',
  fontSize: '15px',
  lineHeight: '1.6',
  margin: '0 0 20px',
};

const metaBoxStyle = {
  backgroundColor: '#f2f0f7',
  borderRadius: '12px',
  padding: '16px',
  marginBottom: '24px',
};

const metaTextStyle = {
  color: '#181826',
  fontSize: '13px',
  margin: '4px 0',
};

const itemCardStyle = {
  border: '1px solid #e6e4ef',
  borderRadius: '12px',
  padding: '16px 20px',
  marginBottom: '12px',
};

const itemTitleStyle = {
  color: '#181826',
  fontSize: '16px',
  fontWeight: '600',
  margin: '0 0 4px',
};

const itemMetaStyle = {
  color: '#555468',
  fontSize: '13px',
  margin: '0 0 12px',
};

const buttonStyle = {
  backgroundColor: '#181826',
  borderRadius: '8px',
  color: '#ffffff',
  fontSize: '13px',
  fontWeight: '600',
  padding: '10px 18px',
  textDecoration: 'none',
};

const hrStyle = {
  borderColor: '#e6e4ef',
  margin: '24px 0 16px',
};

const footerStyle = {
  color: '#6b6a80',
  fontSize: '12px',
  lineHeight: '1.5',
  margin: '4px 0',
};

const linkStyle = {
  color: '#7c3aed',
  textDecoration: 'underline',
};
