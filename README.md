
<div align="center">

# Sidka Telegram Worker

**A lightweight serverless bridge between your website and Telegram.**

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Telegram](https://img.shields.io/badge/Telegram-Bot%20API-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[🇺🇸 English](#english) · [🇮🇷 فارسی](#فارسی)

</div>

---

## 🇺🇸 English

### About

Sidka Telegram Worker is a lightweight Cloudflare Worker designed to connect website forms with Telegram.

It provides a simple endpoint for forwarding text messages and image uploads to a configured Telegram chat, without requiring a traditional backend server.

### Features

- **Telegram Integration** — Forward website submissions directly to Telegram.
- **Image Support** — Upload and forward images through Telegram Bot API.
- **Text Support** — Handle text-only messages and support requests.
- **CORS Handling** — Restrict browser requests to an allowed origin.
- **Rate Limiting** — IP-based request limiting using Cloudflare KV.
- **File Validation** — Enforce a maximum image size.
- **Request Timeout** — Prevent Telegram requests from running indefinitely.
- **Serverless** — Runs on Cloudflare Workers.

### Tech Stack

- JavaScript
- Cloudflare Workers
- Cloudflare KV
- Telegram Bot API

### Configuration

The Worker uses the following environment bindings:

```env
BOT_TOKEN=your_telegram_bot_token
CHAT_ID=your_telegram_chat_id
```

`RATE_LIMIT` must be configured as a Cloudflare KV namespace binding.

### Deployment

1. Create a Cloudflare Worker.
2. Add the required environment variables and secrets.
3. Create and bind a KV namespace named `RATE_LIMIT`.
4. Add your website origin to the allowed-origin configuration.
5. Deploy the Worker.

### Usage

Send a `POST` request using `multipart/form-data`.

| Field | Description |
|---|---|
| `caption` | Message text |
| `photo` | Optional image attachment |

The Worker automatically forwards the submission using the appropriate Telegram Bot API method.

### Security

- Keep bot credentials private.
- Configure secrets through Cloudflare.
- Validate uploaded files and request sizes.
- Do not rely on CORS as an authentication mechanism.
- Apply additional protection to publicly accessible endpoints.

### License

This project is licensed under the MIT License.

---

## 🇮🇷 فارسی

### درباره پروژه

**Sidka Telegram Worker** یک واسط سبک و بدون نیاز به سرور اختصاصی است که با استفاده از Cloudflare Workers ساخته شده است.

این پروژه امکان اتصال فرم‌های سایت به تلگرام را فراهم می‌کند و اطلاعات متنی و تصاویر ارسالی را مستقیماً به چت مشخص‌شده در تلگرام انتقال می‌دهد.

### امکانات

- **اتصال به تلگرام** — انتقال مستقیم اطلاعات فرم‌های سایت به تلگرام.
- **پشتیبانی از تصویر** — ارسال تصاویر از طریق Telegram Bot API.
- **پشتیبانی از متن** — دریافت و ارسال پیام‌های متنی و درخواست‌های پشتیبانی.
- **مدیریت CORS** — محدودسازی درخواست‌های مرورگر به دامنه مجاز.
- **Rate Limiting** — محدودیت درخواست بر اساس IP با استفاده از Cloudflare KV.
- **اعتبارسنجی فایل** — کنترل حداکثر حجم تصویر.
- **مدیریت Timeout** — جلوگیری از انتظار نامحدود برای پاسخ تلگرام.
- **Serverless** — اجرا روی زیرساخت Cloudflare Workers.

### تکنولوژی‌ها

- JavaScript
- Cloudflare Workers
- Cloudflare KV
- Telegram Bot API

### تنظیمات

پروژه از متغیرهای محیطی زیر استفاده می‌کند:

```env
BOT_TOKEN=your_telegram_bot_token
CHAT_ID=your_telegram_chat_id
```

همچنین باید یک KV Namespace با نام `RATE_LIMIT` در Cloudflare ایجاد و به Worker متصل شود.

### راه‌اندازی

1. یک Worker در Cloudflare ایجاد کنید.
2. متغیرهای محیطی و Secretهای موردنیاز را تنظیم کنید.
3. یک KV Namespace با نام `RATE_LIMIT` بسازید و به پروژه متصل کنید.
4. دامنه مجاز سایت را در تنظیمات CORS قرار دهید.
5. Worker را Deploy کنید.

### نحوه استفاده

درخواست‌ها باید با متد `POST` و فرمت `multipart/form-data` ارسال شوند.

| فیلد | توضیحات |
|---|---|
| `caption` | متن پیام |
| `photo` | تصویر اختیاری |

Worker با توجه به اطلاعات دریافتی، از متد مناسب Telegram Bot API برای ارسال پیام استفاده می‌کند.

### امنیت

- اطلاعات ورود ربات را محرمانه نگه دارید.
- از Cloudflare Secrets برای ذخیره توکن استفاده کنید.
- فایل‌های ارسالی و حجم درخواست را اعتبارسنجی کنید.
- CORS را جایگزین احراز هویت در نظر نگیرید.
- برای Endpointهای عمومی، لایه‌های محافظتی بیشتری در نظر بگیرید.

### لایسنس

این پروژه تحت مجوز MIT منتشر شده است.

---

<div align="center">

**Developed by [AmirXplus](https://github.com/AmirXplus)**

</div>
