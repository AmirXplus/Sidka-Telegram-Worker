export default {
  async fetch(request, env) {
    const ALLOWED = "https://sidkashop.us.ci";
    const LIMIT_SECONDS = 60;

    const cors = {
      "Access-Control-Allow-Origin": ALLOWED,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "*"
    };

    // فقط سایت خودمون
    if (request.headers.get("Origin") !== ALLOWED) {
      return Response.json({
        ok: false,
        error: "Forbidden"
      }, {
        status: 403
      });
    }

    // Preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: cors
      });
    }

    if (request.method !== "POST") {
      return Response.json({
        ok: false,
        error: "Only POST allowed"
      }, {
        status: 405,
        headers: cors
      });
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const rateKey = "rl:" + ip;
    let limited = false;

    try {
      const form = await request.formData();
      const photo = form.get("photo");
      const caption = form.get("caption") || "";

      // اگه نه عکس باشه نه کپشن
      if (!photo && !caption) {
        return Response.json({
          ok: false,
          error: "No data received"
        }, {
          status: 400,
          headers: cors
        });
      }

      // بررسی حجم عکس اگه وجود داشت
      if (photo && photo.size > 10 * 1024 * 1024) {
        return Response.json({
          ok: false,
          error: "File too large"
        }, {
          status: 400,
          headers: cors
        });
      }

      // لیمیت ۶۰ ثانیه‌ای برای هر IP
      const last = await env.RATE_LIMIT.get(rateKey);
      if (last) {
        const wait = Math.max(
          1,
          LIMIT_SECONDS - Math.floor((Date.now() - Number(last)) / 1000)
        );
        return Response.json({
          ok: false,
          error: "Too many requests",
          retry_after: wait
        }, {
          status: 429,
          headers: { ...cors, "Retry-After": String(wait) }
        });
      }
      await env.RATE_LIMIT.put(rateKey, String(Date.now()), {
        expirationTtl: LIMIT_SECONDS
      });
      limited = true;

      const controller = new AbortController();
      const timer = setTimeout(() => {
        controller.abort();
      }, 30000);

      let telegramResponse;
      let endpoint;
      let tgData = new FormData();

      tgData.append("chat_id", env.CHAT_ID);

      if (photo) {
        // ارسال رسید با عکس
        endpoint = `https://api.telegram.org/bot${env.BOT_TOKEN}/sendPhoto`;
        tgData.append("photo", photo, photo.name || "photo.jpg");
        tgData.append("caption", caption);
      } else {
        // ارسال تیکت فقط متن
        endpoint = `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`;
        tgData.append("text", caption);
      }

      try {
        telegramResponse = await fetch(endpoint, {
          method: "POST",
          body: tgData,
          signal: controller.signal
        });
      } finally {
        clearTimeout(timer);
      }

      const telegramText = await telegramResponse.text();
      console.log("Telegram:", telegramText);

      let json;
      try {
        json = JSON.parse(telegramText);
      } catch {
        json = {
          ok: false,
          error: "Invalid telegram response",
          raw: telegramText
        };
      }

      // اگه ارسال به تلگرام شکست خورد، کاربر محدود نشه
      if (!json.ok) {
        await env.RATE_LIMIT.delete(rateKey);
      }

      return Response.json(json, {
        status: telegramResponse.status,
        headers: cors
      });

    } catch (err) {
      console.log("Worker Error:", err.message);
      if (limited) {
        try { await env.RATE_LIMIT.delete(rateKey); } catch {}
      }
      return Response.json({
        ok: false,
        error: err.message
      }, {
        status: 500,
        headers: cors
      });
    }
  }
};
