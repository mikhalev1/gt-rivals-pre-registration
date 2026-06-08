const {
  createVerificationToken,
  generateVerificationCode,
  isValidEmail,
  json,
  methodNotAllowed,
  normalizeEmail,
  normalizeLocale,
  readBody,
  sendTransactionalEmail,
  serverError,
} = require("./lib/mailchimp");

exports.handler = async function handler(event) {
  if (event.httpMethod !== "POST") {
    return methodNotAllowed();
  }

  try {
    const body = await readBody(event);
    const email = normalizeEmail(body.email);
    const locale = normalizeLocale(body.locale);

    if (!isValidEmail(email)) {
      return json(400, { error: "invalid_email" });
    }

    const code = generateVerificationCode();
    const challengeToken = createVerificationToken(email, code, locale);

    await sendTransactionalEmail(email, locale, code);

    return json(200, {
      mode: "code",
      challengeToken,
      expiresIn: 600,
      sent: true
    });
  } catch (error) {
    return serverError(error);
  }
};
