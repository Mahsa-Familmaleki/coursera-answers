/**
 * Minimal interactive behaviors for the Coursera Answers page.
 * This script keeps logic simple and accessible without external dependencies.
 */
(function () {
  "use strict";

  const formElement = document.getElementById("search-form");
  const queryInputElement = document.getElementById("query");
  const errorElement = document.getElementById("form-error");
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  function isLikelyUrl(value) {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    if (trimmed.length === 0) return false;
    try {
      // Accepts http(s) and protocol-less URLs
      const normalized = trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
      const url = new URL(normalized);
      return Boolean(url.hostname);
    } catch (_) {
      return false;
    }
  }

  function validateQuery(value) {
    const trimmed = String(value || "").trim();
    if (trimmed.length < 3) {
      return "Please enter at least 3 characters.";
    }
    if (trimmed.length > 300) {
      return "Your query is too long. Keep it under 300 characters.";
    }
    return "";
  }

  function showError(message) {
    if (!errorElement) return;
    errorElement.textContent = message;
  }

  function clearError() {
    showError("");
  }

  function handleSubmit(event) {
    if (!formElement || !queryInputElement) return;
    event.preventDefault();

    const value = queryInputElement.value;
    const message = validateQuery(value);
    if (message) {
      showError(message);
      queryInputElement.focus();
      return;
    }

    clearError();

    const isUrl = isLikelyUrl(value);
    const encoded = encodeURIComponent(value.trim());

    // Placeholder for integration: replace with your routing or fetch call
    // For now, we simulate navigation to a results page with query params
    const destination = isUrl ? `/results.html?url=${encoded}` : `/results.html?q=${encoded}`;

    // Visually indicate action
    const submitButton = document.getElementById("search-button");
    if (submitButton) {
      submitButton.setAttribute("aria-busy", "true");
      submitButton.setAttribute("aria-disabled", "true");
      submitButton.toggleAttribute("disabled", true);
    }

    window.setTimeout(() => {
      if (submitButton) {
        submitButton.removeAttribute("aria-busy");
        submitButton.removeAttribute("aria-disabled");
        submitButton.toggleAttribute("disabled", false);
      }
      // Until there is a real results page, keep user on the same page and show a toast
      toast(`Would navigate to: ${destination}`);
    }, 700);
  }

  function toast(message) {
    const notification = document.createElement("div");
    notification.setAttribute("role", "status");
    notification.setAttribute("aria-live", "polite");
    notification.style.position = "fixed";
    notification.style.left = "50%";
    notification.style.bottom = "24px";
    notification.style.transform = "translateX(-50%)";
    notification.style.background = "#111827";
    notification.style.color = "white";
    notification.style.borderRadius = "12px";
    notification.style.padding = "12px 14px";
    notification.style.boxShadow = "0 10px 30px -12px rgba(0,0,0,0.5)";
    notification.style.zIndex = "9999";
    notification.textContent = message;

    document.body.appendChild(notification);
    window.setTimeout(() => {
      notification.style.transition = "opacity 180ms ease";
      notification.style.opacity = "0";
      window.setTimeout(() => notification.remove(), 220);
    }, 1400);
  }

  if (formElement) {
    formElement.addEventListener("submit", handleSubmit);
  }

  // Progressive enhancement for <details> if needed
  document.querySelectorAll("[data-accordion] details summary").forEach((summary) => {
    summary.addEventListener("click", () => {
      const details = summary.parentElement;
      if (!details) return;
      document.querySelectorAll("[data-accordion] details").forEach((el) => {
        if (el !== details) el.removeAttribute("open");
      });
    });
  });
})();