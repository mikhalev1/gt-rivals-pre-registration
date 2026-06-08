const {
  isValidEmail,
  json,
  methodNotAllowed,
  normalizeEmail,
  normalizeLocale,
  readBody,
  serverError,
  upsertMailchimpMember,
  verifyVerificationToken
} = require("./lib/mailchimp");

exports.handler = async function handler(event) {
  if (event.httpMethod !== "POST") {
    return methodNotAllowed();
  }

  try {
    const body = await readBody(event);
    const email = normalizeEmail(body.email);
    const locale = normalizeLocale(body.locale);
    const code = String(body.code || "").replace(/\D/g, "");
    const challengeToken = String(body.challengeToken || "");

    if (!isValidEmail(email) || code.length !== 6 || !challengeToken) {
      return json(400, { verified: false, error: "invalid_verification_request" });
    }

    if (!verifyVerificationToken(email, code, challengeToken)) {
      return json(400, { verified: false, error: "code_mismatch_or_expired" });
    }

    const member = await upsertMailchimpMember(email, locale, "subscribed");

    return json(200, {
      verified: true,
      mailchimpStatus: member.status || "subscribed"
    });
  } catch (error) {
    return serverError(error);
  }
};
