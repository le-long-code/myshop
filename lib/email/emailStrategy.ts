import { Resend } from 'resend';
import { render } from '@react-email/render';
import {
  OrderReceiptEmail,
  type OrderReceiptEmailProps,
} from './OrderReceiptEmail';

export interface EmailSendResult {
  sent: boolean;
  provider: 'resend' | 'unconfigured';
  messageId?: string;
  reason?: string;
}

/**
 * Strategy Pattern: abstracts transactional email delivery so teams can swap
 * Resend for Postmark/SendGrid or run tests without network calls.
 */
export interface IEmailStrategy {
  sendOrderReceipt(props: OrderReceiptEmailProps): Promise<EmailSendResult>;
}

export class ResendEmailAdapter implements IEmailStrategy {
  private client: Resend;
  private fromAddress: string;

  constructor(apiKey: string, fromAddress: string) {
    this.client = new Resend(apiKey);
    this.fromAddress = fromAddress;
  }

  async sendOrderReceipt(props: OrderReceiptEmailProps): Promise<EmailSendResult> {
    const html = await render(OrderReceiptEmail(props));
    const subject =
      props.locale === 'fr'
        ? `Vos liens de téléchargement Dailycious Studio (${props.orderId})`
        : `Your Dailycious Studio downloads (${props.orderId})`;

    const { data, error } = await this.client.emails.send({
      from: this.fromAddress,
      to: [props.buyerEmail],
      subject,
      html,
    });

    if (error) {
      return {
        sent: false,
        provider: 'resend',
        reason: error.message,
      };
    }

    return {
      sent: true,
      provider: 'resend',
      messageId: data?.id,
    };
  }
}

export class UnconfiguredEmailAdapter implements IEmailStrategy {
  async sendOrderReceipt(): Promise<EmailSendResult> {
    return {
      sent: false,
      provider: 'unconfigured',
      reason: 'RESEND_API_KEY is not configured in server environment variables.',
    };
  }
}

export function createEmailStrategy(): IEmailStrategy {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Dailycious Studio <orders@myshop.ai.studio>';

  if (!apiKey) {
    return new UnconfiguredEmailAdapter();
  }

  return new ResendEmailAdapter(apiKey, from);
}
