import { z } from 'zod';
import {
  CONTACT_EMAIL_MAX_LENGTH,
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_MIN_FILL_TIME_MS,
  CONTACT_NAME_MAX_LENGTH,
  CONTACT_REASONS,
} from '@/lib/contact/constants';

const singleLine = /^[^\p{Cc}]*$/u;

export const contactRequestSchema = z.object({
  name: z.string().trim().min(2).max(CONTACT_NAME_MAX_LENGTH).regex(singleLine),
  email: z.string().trim().max(CONTACT_EMAIL_MAX_LENGTH).pipe(z.email()),
  message: z.string().trim().min(10).max(CONTACT_MESSAGE_MAX_LENGTH),
  reason: z.union([z.enum(CONTACT_REASONS), z.literal('')]),
  website: z.string(),
  fillTimeMs: z.number().min(CONTACT_MIN_FILL_TIME_MS),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;
