const crypto = require("crypto");

const DEFAULT_TAG = "GT Rivals Pre-registration";
const CODE_TTL_MS = 10 * 60 * 1000;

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

function getVerificationSecret() {
  return process.env.VERIFY_TOKEN_SECRET || process.env.MAILCHIMP_API_KEY;
}

function assertTransactionalEnv() {
  if (!process.env.MAILCHIMP_TRANSACTIONAL_API_KEY && !process.env.MANDRILL_API_KEY) {
    throw new Error("MAILCHIMP_TRANSACTIONAL_API_KEY is required to send verification codes");
  }

  if (!process.env.MAILCHIMP_FROM_EMAIL) {
    throw new Error("MAILCHIMP_FROM_EMAIL is required to send verification codes");
  }
}

function base64UrlEncode(value) {
  return Buffer.from(value).toString("base64url");
}

function base64UrlDecode(value) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function sign(value) {
  const secret = getVerificationSecret();
  if (!secret) {
    throw new Error("VERIFY_TOKEN_SECRET or MAILCHIMP_API_KEY is required");
  }

  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

function hashCode(email, code, expiresAt) {
  return sign(`${email}:${code}:${expiresAt}`);
}

function generateVerificationCode() {
  return String(crypto.randomInt(0, 1000000)).padStart(6, "0");
}

function createVerificationToken(email, code, locale) {
  const expiresAt = Date.now() + CODE_TTL_MS;
  const payload = base64UrlEncode(JSON.stringify({
    email,
    locale,
    expiresAt,
    codeHash: hashCode(email, code, expiresAt)
  }));

  return `${payload}.${sign(payload)}`;
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(String(left || ""));
  const rightBuffer = Buffer.from(String(right || ""));

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function verifyVerificationToken(email, code, token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2 || !safeEqual(sign(parts[0]), parts[1])) {
    return false;
  }

  const payload = JSON.parse(base64UrlDecode(parts[0]));
  if (payload.email !== email || Date.now() > payload.expiresAt) {
    return false;
  }

  return safeEqual(payload.codeHash, hashCode(email, code, payload.expiresAt));
}

async function sendTransactionalEmail(email, locale, code) {
  assertTransactionalEnv();

  const fromName = process.env.MAILCHIMP_FROM_NAME || "GT Rivals";
  const subject = locale === "ru"
    ? "Ваш код подтверждения GT Rivals"
    : "Your GT Rivals verification code";
  const intro = locale === "ru"
    ? "Введите этот код на странице предрегистрации GT Rivals:"
    : "Enter this code on the GT Rivals pre-registration page:";
  const footer = locale === "ru"
    ? "Код действует 10 минут."
    : "The code is valid for 10 minutes.";

  const response = await fetch("https://mandrillapp.com/api/1.0/messages/send.json", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      key: process.env.MAILCHIMP_TRANSACTIONAL_API_KEY || process.env.MANDRILL_API_KEY,
      message: {
        from_email: process.env.MAILCHIMP_FROM_EMAIL,
        from_name: fromName,
        to: [{ email, type: "to" }],
        subject,
        text: `${intro}\n\n${code}\n\n${footer}`,
        html: `<p>${intro}</p><p style="font-size:28px;letter-spacing:6px;font-weight:700">${code}</p><p>${footer}</p>`,
        tags: ["gt-rivals-pre-registration"]
      }
    })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || (Array.isArray(data) && data[0] && data[0].status === "rejected")) {
    const message = data.message || (Array.isArray(data) && data[0] && data[0].reject_reason) || "Mailchimp Transactional request failed";
    const error = new Error(message);
    error.statusCode = response.status || 502;
    error.mailchimp = data;
    throw error;
  }

  return data;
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

  if (statusIfNew === "subscribed") {
    payload.status = "subscribed";
  }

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
  upsertMailchimpMember,
  verifyVerificationToken
};
