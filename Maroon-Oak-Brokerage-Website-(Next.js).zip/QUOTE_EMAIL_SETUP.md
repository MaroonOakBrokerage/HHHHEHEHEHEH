# Quote request email delivery

Quote requests are sent by the server through Resend to `info@maroonoakbrokerage.com`.
The recipient cannot be changed by a form visitor. Reply-To is the requester's validated email.

## Activate

1. Create a Resend account at https://resend.com.
2. Add and verify `notifications.maroonoakbrokerage.com` in Resend Domains. Add only the sending DNS records Resend supplies. Keep the existing Microsoft 365 mail records intact; receiving mail stays with Microsoft 365.
3. Create a Resend API key with sending permission for that domain.
4. In Vercel → hhhheheheheh → Settings → Environment Variables, add the key as `RESEND_API_KEY` for Production. Add Preview only if email delivery is wanted for preview deployments.
5. The default sender is `Maroon Oak Brokerage <quotes@notifications.maroonoakbrokerage.com>`. To use another verified sender, set `QUOTE_FROM_EMAIL`.
6. Redeploy, submit a clearly labeled test request, and confirm it arrives in the info mailbox. Check the Resend delivery event and Microsoft 365 junk/quarantine if it does not arrive. API acceptance alone does not prove inbox delivery.

Never put the API key in GitHub, client code, a public environment variable, or chat. Enter it directly in Vercel or use the Resend Vercel integration.

## Behavior

- Missing configuration returns an honest error with phone and email alternatives.
- Success is shown only after the email provider returns an accepted message ID.
- Retries of the same unchanged request reuse a Resend idempotency key.
- Field types, coverage choices, consent and actual request size are checked server side.
- Honeypot submissions are discarded. Form details and credentials are not written to application logs.
- The form is an inquiry and does not bind insurance coverage.

References: https://resend.com/docs/api-reference/emails/send-email and https://resend.com/docs/dashboard/domains/introduction
