const { json, methodNotAllowed } = require("./lib/mailchimp");

exports.handler = async function handler(event) {
  if (event.httpMethod !== "POST") {
    return methodNotAllowed();
  }

  return json(400, {
    verified: false,
    mode: "double_opt_in",
    error: "verification_code_not_enabled"
  });
};
