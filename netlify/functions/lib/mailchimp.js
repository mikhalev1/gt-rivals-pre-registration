const crypto = require("crypto");

const DEFAULT_TAG = "GT Rivals Pre-registration";

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function normalizeLocale(value) {
  return String(value || "en").trim().toLowerCase().slice(0, 8) || "en";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function getServerPrefix() {
  if (process.env.MAILCHIMP_SERVER_PREFIX) {
    return process.env.MAILCHIMP_SERVER_PREFIX;
  }

  const match = String(process.env.MAILCHIMP_API_KEY || "").match(/-([a-z]+\d+)$/i);
  if (!match) {
    throw new Error("MAILCHIMP_SERVER_PREFIX is required when API key has no data-center suffix");
  }

  return match[1];
}

function getTags() {
  return String(process.env.MAILCHIMP_TAGS || DEFAULT_TAG)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function assertMailchimpEnv() {
  if (!process.env.MAILCHIMP_API_KEY || !process.env.MAILCHIMP_AUDIENCE_ID) {
    throw new Error("MAILCHIMP_API_KEY and MAILCHIMP_AUDIENCE_ID are required");
  }
}

async function upsertMailchimpMember(email, locale, statusIfNew) {
  assertMailchimpEnv();

  const subscriberHash = crypto.createHash("md5").update(email).digest("hex");
  const serverPrefix = getServerPrefix();
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const endpoint = `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${encodeURIComponent(audienceId)}/members/${subscriberHash}`;
  const tags = getTags();

  const payload = {
    email_address: email,
    status_if_new: statusIfNew,
    tags
  };

  const response = await fetch(endpoint, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${Buffer.from(`gt-rivals:${process.env.MAILCHIMP_API_KEY}`).toString("base64")}`
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.detail || data.title || "Mailchimp request failed";
    const error = new Error(message);
    error.statusCode = response.status;
    error.mailchimp = data;
    throw error;
  }

  return data;
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify(body)
  };
}

function methodNotAllowed() {
  return json(405, { error: "method_not_allowed" });
}

function serverError(error) {
  return json(error.statusCode || 500, {
    error: "server_error",
    message: error.message || "Unexpected error"
  });
}

async function readBody(event) {
  try {
    return JSON.parse(event.body || "{}");
  } catch (error) {
    return {};
  }
}

module.exports = {
  isValidEmail,
  json,
  methodNotAllowed,
  normalizeEmail,
  normalizeLocale,
  readBody,
  serverError,
  upsertMailchimpMember
};
