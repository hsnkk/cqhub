export const siteConfig = {
  name: "CQ HUB",
  tagline: "사업자 : 104-11-69781\n대표 : 최찬규\n주소 : 인천광역시 부평구 부평대로 132, 1317호\nE-mail : info.cqhub@gmail.com",
  description:
    "현장을 이해하는 한일 통역 에이전시. 비즈니스, 방송·촬영, 의료 분야 대응.",
  /** 공개 연락처 — 배포 시 .env 에서 덮어쓰기 */
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phoneDisplay:
    process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY ?? "",
  /** tel: 링크용 (하이픈 없이) */
  phoneTel: process.env.NEXT_PUBLIC_CONTACT_PHONE_TEL ?? "01000000000",
  kakaoUrl:
    process.env.NEXT_PUBLIC_KAKAO_URL ?? "https://open.kakao.com/o/placeholder",
  /** 사업장 주소 — 배포 시 .env(NEXT_PUBLIC_OFFICE_ADDRESS)로 교체 */
  address:
    process.env.NEXT_PUBLIC_OFFICE_ADDRESS ??
    "",
};

export const getSiteUrl = () =>
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:28188";
