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
    let res: Response;
    try {
      res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[CQ HUB 문의] ${name}`,
          from_name: name,
          email,
          replyto: email,
          message: body,
        }),
      });
    } catch {
      return {
        ok: false,
        message:
          "메일 서버에 연결하지 못했습니다. 잠시 후 다시 시도하거나 이메일로 직접 문의해 주세요.",
      };
    }

    const raw = await res.text();
    let data: { success?: boolean; message?: string };
    try {
      data = JSON.parse(raw) as { success?: boolean; message?: string };
    } catch {
      const hint =
        raw.length > 0 && raw.length < 180
          ? raw.replace(/\s+/g, " ").trim()
          : `HTTP ${res.status}`;
      return {
        ok: false,
        message: `전송 응답을 처리하지 못했습니다. (${hint}) Web3Forms 키·도메인 설정을 확인해 주세요.`,
      };
    }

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
