export type ContactResult =
  | { ok: true; mode: "sent"; message: string }
  | { ok: true; mode: "mailto"; message: string; mailto: string }
  | { ok: false; message: string };

export type ContactFields = {
  company: string;
  position: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  hours: string;
  location: string;
  field: string;
  details: string;
};

export function readContactFields(formData: FormData): ContactFields {
  const company = String(formData.get("company") ?? "").trim();
  const position = String(formData.get("position") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const hoursRaw = String(formData.get("hours") ?? "").trim();
  const hours =
    hoursRaw === "" || Number.isNaN(Number(hoursRaw)) ? "" : String(Number(hoursRaw));
  const location = String(formData.get("location") ?? "").trim();
  const field = String(formData.get("field") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();

  return {
    company,
    position,
    name,
    phone,
    email,
    date,
    hours,
    location,
    field,
    details,
  };
}

export function buildContactMessageBody(fields: ContactFields): string {
  const company = fields.company || "(없음)";
  const position = fields.position || "(없음)";
  const phone = fields.phone || "(없음)";
  const date = fields.date || "(미정)";
  const hours = fields.hours === "" ? "0" : fields.hours;
  const location = fields.location || "(없음)";
  const field = fields.field || "(없음)";

  return [
    `회사명: ${company}`,
    `직책: ${position}`,
    `이름: ${fields.name}`,
    `연락처: ${phone}`,
    `이메일: ${fields.email}`,
    `통역 날짜: ${date}`,
    `통역 시간: ${hours}시간`,
    `장소: ${location}`,
    `분야: ${field}`,
    "",
    "내용:",
    fields.details,
  ].join("\n");
}

export function buildMailtoHref(
  toEmail: string,
  name: string,
  messageBody: string,
): string {
  return `mailto:${toEmail}?subject=${encodeURIComponent(`[CQ HUB] ${name}`)}&body=${encodeURIComponent(messageBody)}`;
}
