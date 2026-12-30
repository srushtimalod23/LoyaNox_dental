const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_RE = /^[+\d()\-\s]{7,24}$/;

export const APPOINTMENT_STATUSES = new Set([
  "pending",
  "confirmed",
  "completed",
  "cancelled",
]);

export const MESSAGE_STATUSES = new Set([
  "new",
  "in_progress",
  "resolved",
]);

export const ALLOWED_TREATMENTS = new Set([
  "General Dentistry",
  "Dental Hygiene",
  "Composite Fillings",
  "Dental Crowns",
  "Dental Bridges",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Braces",
  "Teeth Whitening",
  "Root Canal",
]);

export const ALLOWED_SUBJECTS = new Set([
  "General Inquiry",
  "Booking Problem",
  "Feedback",
]);

function cleanString(value, maxLen = 200) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export function validateAppointment(body) {
  const fullName = cleanString(body?.fullName, 120);
  const phone = cleanString(body?.phone, 24);
  const email = cleanString(body?.email, 160);
  const date = cleanString(body?.date, 10);
  const treatment = cleanString(body?.treatment, 80);
  const notes = cleanString(body?.notes, 1000);

  if (!fullName || fullName.length < 2) {
    return { error: "Please enter your full name." };
  }
  if (!phone || !PHONE_RE.test(phone)) {
    return { error: "Please enter a valid phone number." };
  }
  if (email && !EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (!date || !DATE_RE.test(date)) {
    return { error: "Please select a valid preferred date." };
  }
  const today = new Date().toISOString().split("T")[0];
  if (date < today) {
    return { error: "Preferred date cannot be in the past." };
  }
  if (!treatment || !ALLOWED_TREATMENTS.has(treatment)) {
    return { error: "Please select a valid treatment option." };
  }

  return {
    data: {
      fullName,
      phone,
      email: email || null,
      date,
      treatment,
      notes: notes || null,
    },
  };
}

export function validateMessage(body) {
  const firstName = cleanString(body?.firstName, 80);
  const lastName = cleanString(body?.lastName, 80);
  const email = cleanString(body?.email, 160).toLowerCase();
  const subjectRaw = cleanString(body?.subject, 80);
  const subject = ALLOWED_SUBJECTS.has(subjectRaw) ? subjectRaw : "General Inquiry";
  const message = cleanString(body?.message, 2000);

  if (!firstName) {
    return { error: "Please enter your first name." };
  }
  if (!email || !EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (!message || message.length < 5) {
    return { error: "Please enter a message (at least 5 characters)." };
  }

  return {
    data: { firstName, lastName, email, subject, message },
  };
}

export function validateEmail(body) {
  const email = cleanString(body?.email, 160).toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  return { data: { email } };
}
