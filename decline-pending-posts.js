/**
 * Facebook Group — bulk Decline pending posts (admin)
 *
 * Usage:
 * 1. Open your group's Pending posts moderation page in Chrome.
 * 2. Pause ad blockers for facebook.com (avoid ERR_BLOCKED_BY_CLIENT).
 * 3. DevTools → Console → paste this whole file's contents → Enter.
 *
 * Re-run from the top of the queue if virtualized lists leave posts unloaded.
 */
void (async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const label = (el) => (el.innerText || el.textContent || "").trim().toLowerCase();

  const isDisabled = (el) =>
    el.getAttribute("aria-disabled") === "true" || el.hasAttribute("disabled");

  /** Dark “Decline” under each card — not the modal */
  function isCardDeclineButton(el) {
    if (el.closest('[role="dialog"]')) return false;
    if (isDisabled(el)) return false;
    return label(el) === "decline";
  }

  function firstCardDecline() {
    for (const el of document.querySelectorAll('[role="button"], button')) {
      if (isCardDeclineButton(el)) return el;
    }
    return null;
  }

  async function clickConfirmInDialog() {
    const dlg = document.querySelector('[role="dialog"]');
    if (!dlg) return false;
    for (const el of dlg.querySelectorAll('[role="button"], button')) {
      if (isDisabled(el)) continue;
      if (label(el) === "decline") {
        el.click();
        await sleep(600);
        return true;
      }
    }
    return false;
  }

  let clicks = 0;
  let idle = 0;
  const maxIdle = 20;

  console.log("[fb] scroll + click each post’s Decline…");

  while (idle < maxIdle) {
    if (await clickConfirmInDialog()) {
      clicks++;
      idle = 0;
      continue;
    }

    const btn = firstCardDecline();
    if (btn) {
      btn.scrollIntoView({ block: "center", inline: "nearest" });
      await sleep(250);
      btn.click();
      clicks++;
      idle = 0;
      await sleep(1100);
      continue;
    }

    window.scrollBy(0, Math.floor(window.innerHeight * 0.88));
    idle++;
    await sleep(700);
  }

  console.log(
    "[fb] done. Decline actions ≈ " +
      clicks +
      ". If anything is left, scroll to the top of the queue and run again."
  );
})();
