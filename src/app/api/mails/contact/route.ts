import logger from '@/lib/core/logger';
import { contactRequestSchema } from '@/lib/contact/schema';
import { sendConfirmationToCustomer, sendInquiryToSupport } from '@/lib/contact/mail';
import {
  CONTACT_RATE_LIMIT_WINDOW_SECONDS,
  getClientIp,
  isContactRateLimited,
} from '@/lib/contact/rate-limit';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const result = contactRequestSchema.safeParse(body);

  if (!result.success) {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  const inquiry = result.data;

  if (inquiry.website) {
    logger.warn('Contact request dropped: honeypot field was filled');
    return Response.json({});
  }

  if (isContactRateLimited(getClientIp(req.headers))) {
    logger.warn('Contact request rejected: rate limit exceeded');
    return Response.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(CONTACT_RATE_LIMIT_WINDOW_SECONDS) } },
    );
  }

  try {
    await sendInquiryToSupport(inquiry);
  } catch (error) {
    logger.error('Error while sending contact inquiry', error);
    return Response.json({ error: 'Internal Server Error' }, { status: 500 });
  }

  try {
    await sendConfirmationToCustomer(inquiry);
  } catch (error) {
    logger.error('Error while sending contact confirmation', error);
  }

  return Response.json({});
}
