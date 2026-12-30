import nodemailer from 'nodemailer';
import type { ContactRequest } from '@/lib/contact/schema';

const createTransport = () =>
  nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: 587,
    secure: false,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

const getSender = () => `"Pattern Paradise" <${process.env.MAIL_REPLY}>`;

export const sendInquiryToSupport = ({ name, email, message, reason }: ContactRequest) =>
  createTransport().sendMail({
    from: getSender(),
    to: process.env.MAIL_CC,
    replyTo: { name, address: email },
    subject: 'New inquiry | Pattern Paradise',
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Selected reason: ${reason || 'Nothing selected'}`,
      '',
      message,
    ].join('\n'),
  });

export const sendConfirmationToCustomer = ({ email }: Pick<ContactRequest, 'email'>) =>
  createTransport().sendMail({
    from: getSender(),
    to: { name: '', address: email },
    subject: 'Your inquiry | Pattern Paradise',
    text: [
      'Hi,',
      '',
      "we've received your inquiry and will get back to you as soon as possible!",
      '',
      "If you didn't contact us, you can ignore this email.",
      '',
      'Pattern Paradise',
    ].join('\n'),
  });
