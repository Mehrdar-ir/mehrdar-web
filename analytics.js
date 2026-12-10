(function () {
  "use strict";

  const measurementId = "G-Y2ESZ9ZYN4";
  const consentKey = "mehrdar_analytics_consent";
  let started = false;

  function getConsent() {
    try {
      return localStorage.getItem(consentKey);
    } catch {
      return null;
    }
  }

  function startAnalytics() {
    if (started) return;
    started = true;

    window["ga-disable-" + measurementId] = false;
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });

    gtag("js", new Date());

    gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const script = document.createElement("script");
    script.async = true;
    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      measurementId;

    document.head.appendChild(script);
  }

  function setConsent(accepted) {
    try {
      localStorage.setItem(
        consentKey,
        accepted ? "accepted" : "declined"
      );
    } catch {}

    if (accepted) {
      startAnalytics();
    } else {
      window["ga-disable-" + measurementId] = true;

      if (typeof window.gtag === "function") {
        gtag("consent", "update", {
          analytics_storage: "denied"
        });
      }

      document.cookie.split(";").forEach(function (cookie) {
        const name = cookie.split("=")[0].trim();

        if (name === "_ga" || name.startsWith("_ga_")) {
          ["", "; domain=mehrdariran.com"].forEach(
            function (domain) {
              document.cookie =
                name + "=; Max-Age=0; path=/" + domain;
            }
          );
        }
      });

      if (started) location.reload();
    }
  }

  function initialize() {
    const panel = document.createElement("div");

    panel.dir = "rtl";
    panel.lang = "fa";

    panel.style.cssText = `
      position: fixed;
      bottom: 16px;
      left: 16px;
      right: 16px;
      max-width: 540px;
      margin: auto;
      padding: 18px;
      background: #181818;
      color: #f5e6a8;
      border: 1px solid #b9a36b;
      border-radius: 10px;
      font: 14px/1.9 Tahoma, sans-serif;
      z-index: 99999;
      text-align: right;
      box-sizing: border-box;
    `;

    panel.innerHTML = `
      <strong>پاسداری از حریم خصوصی</strong>
      <p>
        تارنمای مهردار با پذیرش شما، از ابزار
        آمارگیری گوگل برای شناخت میزان بازدید
        و بهبود تارنما بهره می‌برد.
        نپذیرفتن آمارگیری هیچ محدودیتی
        در بهره‌گیری از تارنما ایجاد نمی‌کند.
      </p>
    `;

    function makeButton(label, action) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;

      button.style.cssText = `
        background: #292929;
        color: #f5e6a8;
        border: 1px solid #b9a36b;
        border-radius: 5px;
        padding: 7px 14px;
        margin: 4px;
        cursor: pointer;
        font-family: Tahoma, sans-serif;
      `;

      button.addEventListener("click", action);
      return button;
    }

    panel.appendChild(makeButton("می‌پذیرم", function () {
      setConsent(true);
      panel.hidden = true;
    }));

    panel.appendChild(makeButton("نمی‌پذیرم", function () {
      setConsent(false);
      panel.hidden = true;
    }));

    const settings = makeButton(
      "تنظیمات حریم خصوصی",
      function () {
        panel.hidden = !panel.hidden;
      }
    );

    settings.style.position = "fixed";
    settings.style.bottom = "5px";
    settings.style.left = "5px";
    settings.style.fontSize = "11px";
    settings.style.zIndex = "99998";

    document.body.appendChild(settings);
    document.body.appendChild(panel);

    const consent = getConsent();

    panel.hidden = consent !== null;

    if (consent === "accepted") {
      startAnalytics();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
