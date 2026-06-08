# GT Rivals Pre-registration: Netlify + GitHub

This project is ready for Netlify GitHub deployment.

## Structure

- `outputs/` is the Netlify publish directory.
- `netlify/functions/` contains backend functions.
- `netlify.toml` maps clean API URLs to Netlify Functions.

## Routes

- `/pre-registration` -> `outputs/preregistration.html`
- `/preregistration` -> `outputs/preregistration.html`
- `/pre-registration/email/send-code` -> Netlify Function
- `/pre-registration/email/verify` -> Netlify Function

## Mailchimp Mode

The current production mode uses Mailchimp double opt-in:

1. User enters email.
2. Netlify Function adds or updates the contact in Mailchimp with `status_if_new: "pending"`.
3. Mailchimp sends the confirmation email.
4. The page shows “check your inbox”.

This matches a safe newsletter/pre-registration flow without exposing Mailchimp keys in the browser.

## Netlify Environment Variables

Set these in Netlify project settings:

```text
MAILCHIMP_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-us21
MAILCHIMP_AUDIENCE_ID=xxxxxxxxxx
MAILCHIMP_SERVER_PREFIX=us21
MAILCHIMP_TAGS=GT Rivals Pre-registration
MAILCHIMP_TRANSACTIONAL_API_KEY=xxxxxxxxxxxxxxxxxxxx
MAILCHIMP_FROM_EMAIL=noreply@your-verified-domain.com
MAILCHIMP_FROM_NAME=GT Rivals
VERIFY_TOKEN_SECRET=long-random-secret
```

`MAILCHIMP_TRANSACTIONAL_API_KEY` is required for the 6-digit email verification code.
The sender email/domain must be verified in Mailchimp Transactional.

`MAILCHIMP_SERVER_PREFIX` can be omitted if the API key includes the data center suffix like `-us21`.

## GitHub Deployment

1. Push this folder to a GitHub repository.
2. In Netlify, choose “Add new site” -> “Import an existing project”.
3. Select the GitHub repository.
4. Netlify will read `netlify.toml`.
5. Add the Mailchimp env vars above.
6. Deploy.

No build command is required.
