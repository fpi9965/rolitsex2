function allowed() {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return false;
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return true;
}

function pulse(pattern: number | number[]) {
  if (!allowed()) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // بعض المتصفحات ترفض الاهتزاز خارج إيماءة المستخدم.
  }
}

export function vibrateReveal() {
  pulse([14, 46, 18]);
}

export function vibrateLastSeconds(second: number) {
  if (second <= 2) pulse([16, 36, 16]);
  else if (second <= 5) pulse(10);
}
