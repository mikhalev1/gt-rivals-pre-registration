# GT Rivals Pre-registration

Static pre-registration page with Netlify Functions backend for Mailchimp.

## Netlify

Netlify reads `netlify.toml`:

- Publish directory: `outputs`
- Functions directory: `netlify/functions`
- Page route: `/pre-registration`
- API routes:
  - `/pre-registration/email/send-code`
  - `/pre-registration/email/verify`

No build command is required.

## Required Netlify Environment Variables

```text
MAILCHIMP_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-us21
MAILCHIMP_AUDIENCE_ID=xxxxxxxxxx
MAILCHIMP_SERVER_PREFIX=us21
MAILCHIMP_TAGS=GT Rivals Pre-registration
```

`MAILCHIMP_SERVER_PREFIX` can be omitted if the API key has a data-center suffix like `-us21`.

## Local Preview

Open `outputs/preregistration.html` directly for design preview. `file://` runs in demo mode and does not call Mailchimp.

On Netlify, the same frontend calls the same-origin API routes automatically.
