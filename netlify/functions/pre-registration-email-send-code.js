const {
  isValidEmail,
  json,
  methodNotAllowed,
  normalizeEmail,
  normalizeLocale,
  readBody,
  serverError,
  upsertMailchimpMember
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

    const member = await upsertMailchimpMember(email, locale, "pending");

    return json(200, {
      mode: "double_opt_in",
      requiresEmailConfirmation: member.status === "pending",
      verified: member.status === "subscribed",
      mailchimpStatus: member.status
    });
  } catch (error) {
    return serverError(error);
  }
};
