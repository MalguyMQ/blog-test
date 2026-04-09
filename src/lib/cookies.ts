export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp("(?:^|; )" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)")
  );
  return match ? decodeURIComponent(match[1]) : null;
}

export function setCookie(name: string, value: string, days: number): void {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${expires};path=/;SameSite=Lax`;
}

export function setSessionCookie(name: string, value: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)};path=/;SameSite=Lax`;
}

export function recordShortcatClick(articleSlug: string, ctaType: string): void {
  const now = Date.now();
  const touchValue = `${articleSlug}|${ctaType}|${now}`;

  if (!getCookie("sortiemanga_first_touch")) {
    setCookie("sortiemanga_first_touch", touchValue, 90);
  }
  setCookie("sortiemanga_last_touch", touchValue, 90);
  setCookie("shortcat_clicked", "1", 30);
}

export function getSmartBannerDismissCount(): number {
  return parseInt(getCookie("smart_banner_dismissed") || "0", 10);
}

export function dismissSmartBanner(): number {
  const current = getSmartBannerDismissCount();
  const next = current + 1;
  const days = next === 1 ? 1 : next === 2 ? 7 : 365;
  setCookie("smart_banner_dismissed", String(next), days);
  setSessionCookie("smart_banner_session_dismissed", "1");
  return next;
}

export function shouldShowSmartBanner(): boolean {
  if (getCookie("shortcat_clicked")) return false;
  if (getSmartBannerDismissCount() >= 3) return false;
  if (getCookie("smart_banner_session_dismissed")) return false;
  return true;
}
