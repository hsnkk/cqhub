"use server";

import { siteConfig } from "@/lib/site";

export type ContactResult =
  | { ok: true; mode: "sent"; message: string }
  | { ok: true; mode: "mailto"; message: string; mailto: string }
  | { ok: false; message: string };

function buildBody(fields: Record<string, string>) {
  return [
    `회사명: ${fields.company}`,
    `직책: ${fields.position}`,
    `이름: ${fields.name}`,
    `연락처: ${fields.phone}`,
    `이메일: ${fields.email}`,
    `통역 날짜: ${fields.date}`,
    `통역 시간: ${fields.hours}시간`,
    `장소: ${fields.location}`,
    `분야: ${fields.field}`,
    "",
    "내용:",
    fields.details,
  ].join("\n");
}

export async function submitContact(
  _prev: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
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

  if (!name || !email || !details) {
    return { ok: false, message: "이름, 이메일, 내용은 필수입니다." };
  }

  const body = buildBody({
    company: company || "(없음)",
    position: position || "(없음)",
    name,
    phone: phone || "(없음)",
    email,
    date: date || "(미정)",
    hours: hours === "" ? "0" : hours,
    location: location || "(없음)",
    field: field || "(없음)",
    details,
  });
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (accessKey) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[CQ HUB 문의] ${name}`,
          from_name: name,
          email,
          replyto: email,
          message: body,
        }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (data.success) {
        return {
          ok: true,
          mode: "sent",
          message: "문의가 접수되었습니다. 빠르게 연락드리겠습니다.",
        };
      }
      return {
        ok: false,
        message: data.message ?? "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      };
    } catch {
      return { ok: false, message: "네트워크 오류가 발생했습니다. 이메일로 직접 문의해 주세요." };
    }
  }

  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`[CQ HUB] ${name}`)}&body=${encodeURIComponent(body)}`;

  return {
    ok: true,
    mode: "mailto",
    message:
      "서버 전송이 설정되지 않았습니다. 아래 버튼을 눌러 메일 앱에서 발송을 완료해 주세요.",
    mailto,
  };
}
