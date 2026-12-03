
<div align="center">

# 🚀 Sidka Telegram Worker

### Serverless Telegram Integration with Cloudflare Workers

A lightweight and secure bridge between your website and Telegram.

یک سرویس سبک و سریع برای اتصال وب‌سایت به ربات تلگرام.

<br>

<img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<img src="https://img.shields.io/badge/Telegram-Bot_API-26A5E4?style=for-the-badge&logo=telegram&logoColor=white">
<img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge">

</div>

---

# 📑 Table of Contents

### [🇬🇧 English](#-english-documentation)
- [Overview](#-overview)
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Requirements](#-requirements)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Deployment](#-deployment)
- [Website Integration](#-website-integration)
- [Security](#-security)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

### [🇮🇷 فارسی](#-%D9%85%D8%B3%D8%AA%D9%86%D8%AF%D8%A7%D8%AA-%D9%81%D8%A7%D8%B1%D8%B3%DB%8C)
- [معرفی پروژه](#-معرفی-پروژه)
- [قابلیت‌ها](#-قابلیت‌ها)
- [نحوه عملکرد](#-نحوه-عملکرد)
- [پیش‌نیازها](#-پیش‌نیازها)
- [نصب و راه‌اندازی](#-نصب-و-راه‌اندازی)
- [تنظیمات](#-تنظیمات)
- [انتشار پروژه](#-انتشار-پروژه)
- [اتصال به وب‌سایت](#-اتصال-به-وب‌سایت)
- [امنیت](#-امنیت)
- [رفع مشکلات](#-رفع-مشکلات)
- [مجوز](#-مجوز)

---

# 🇬🇧 English Documentation

## Overview

**Sidka Telegram Worker** is a lightweight serverless application powered by Cloudflare Workers, designed to connect websites with the Telegram Bot API.

It provides an endpoint for receiving website requests and forwarding messages and optional photos to a configured Telegram chat.

The project focuses on simplicity, security, and efficient serverless execution without requiring a dedicated backend server.

## Features

- ⚡ **Serverless Architecture** — Runs on Cloudflare Workers.
- 🤖 **Telegram Integration** — Communicates with the Telegram Bot API.
- 📨 **Message Forwarding** — Sends website messages to Telegram.
- 🖼️ **Photo Support** — Supports optional image attachments.
- 🛡️ **Origin Validation** — Restricts requests to an authorized origin.
- ⏱️ **Rate Limiting** — Helps prevent excessive requests.
- 🌐 **CORS Support** — Handles cross-origin browser requests.
- 🔐 **Secret Management** — Keeps sensitive credentials outside source code.

## How It Works

The general request flow:

1. A website sends an HTTP request to the Worker.
2. The Worker validates the request.
3. Rate limiting and origin checks are applied.
4. The Worker communicates with the Telegram Bot API.
5. The message or photo is forwarded to the configured Telegram chat.

## Requirements

Before getting started, make sure you have:

- A Cloudflare account.
- A Telegram bot created through [@BotFather](https://t.me/BotFather).
- A destination Telegram Chat ID.
- [Node.js](https://nodejs.org/).
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/).

## Installation

### 1. Install Wrangler

```bash
npm install -g wrangler
```

### 2. Authenticate with Cloudflare

```bash
wrangler login
```

### 3. Configure Telegram Credentials

Set your bot token:

```bash
npx wrangler secret put BOT_TOKEN
```

Set your destination chat ID:

```bash
npx wrangler secret put CHAT_ID
```

Enter the corresponding values when prompted.

## Configuration

Configure the required environment variables and bindings in your Cloudflare Worker settings.

| Name | Description |
|---|---|
| `BOT_TOKEN` | Telegram Bot API token |
| `CHAT_ID` | Destination Telegram chat ID |
| `RATE_LIMIT` | Cloudflare KV namespace binding |

If the Worker uses Cloudflare KV for rate limiting, create a KV namespace and configure its binding with the expected name.

**Important:** Binding names must match the names used by the application.

## Deployment

After completing the configuration, deploy the Worker:

```bash
npx wrangler deploy
```

Once deployment is successful, Cloudflare will provide a URL for your Worker.

## Website Integration

Your website can communicate with the Worker using an HTTP request.

Example using JavaScript:

```javascript
const formData = new FormData();

formData.append("caption", "Hello from Sidka Shop!");

const response = await fetch("YOUR_WORKER_URL", {
    method: "POST",
    body: formData
});

const result = await response.text();

console.log(result);
```

Replace `YOUR_WORKER_URL` with your deployed Worker endpoint.

For photo uploads, append the image using the exact field name expected by the Worker.

## Security

Security is an important part of this project.

- Store sensitive credentials using Cloudflare Secrets.
- Never expose your Telegram bot token.
- Validate incoming requests.
- Restrict requests to trusted origins.
- Use rate limiting to reduce abuse.
- Never commit private credentials to GitHub.

## Troubleshooting

| Problem | Possible Solution |
|---|---|
| 401 Unauthorized | Check your Telegram bot token. |
| 403 Forbidden | Check the allowed origin and permissions. |
| 404 Not Found | Verify your Worker endpoint URL. |
| 429 Too Many Requests | Check the rate-limit configuration. |
| Telegram API Error | Verify your bot and destination chat configuration. |
| Deployment Failure | Check Wrangler authentication and configuration. |

## License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for more information.

---

# 🇮🇷 مستندات فارسی

## معرفی پروژه

**Sidka Telegram Worker** یک سرویس سبک و بدون نیاز به سرور اختصاصی است که با استفاده از **Cloudflare Workers** توسعه داده شده است.

این پروژه ارتباط بین وب‌سایت و Telegram Bot API را برقرار می‌کند و امکان ارسال پیام‌ها و تصاویر دریافتی از وب‌سایت به یک چت تلگرام مشخص را فراهم می‌کند.

هدف اصلی پروژه ارائه راهکاری ساده، سریع و امن برای ارتباط وب‌سایت با تلگرام است.

## قابلیت‌ها

- ⚡ **معماری Serverless** — بدون نیاز به سرور اختصاصی.
- 🤖 **اتصال به تلگرام** — ارتباط با Telegram Bot API.
- 📨 **ارسال پیام** — انتقال پیام‌های وب‌سایت به تلگرام.
- 🖼️ **پشتیبانی از تصویر** — امکان ارسال تصاویر.
- 🛡️ **اعتبارسنجی مبدأ** — محدودسازی درخواست‌ها به دامنه مجاز.
- ⏱️ **محدودیت درخواست** — جلوگیری از ارسال درخواست‌های بیش از حد.
- 🌐 **پشتیبانی از CORS** — مدیریت درخواست‌های مرورگر.
- 🔐 **مدیریت اطلاعات محرمانه** — نگهداری امن اطلاعات حساس.

## نحوه عملکرد

فرآیند کلی عملکرد پروژه به شکل زیر است:

1. وب‌سایت یک درخواست HTTP به Worker ارسال می‌کند.
2. درخواست دریافتی اعتبارسنجی می‌شود.
3. محدودیت درخواست و مبدأ بررسی می‌شود.
4. Worker با Telegram Bot API ارتباط برقرار می‌کند.
5. پیام یا تصویر به چت مقصد در تلگرام ارسال می‌شود.

## پیش‌نیازها

برای راه‌اندازی پروژه به موارد زیر نیاز دارید:

- حساب کاربری [Cloudflare](https://dash.cloudflare.com/).
- ربات تلگرام ساخته‌شده با [BotFather](https://t.me/BotFather).
- شناسه چت مقصد (Chat ID).
- نصب [Node.js](https://nodejs.org/).
- ابزار [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/).

## نصب و راه‌اندازی

### ۱. نصب Wrangler

ابتدا ابزار Wrangler را نصب کنید:

```bash
npm install -g wrangler
```

### ۲. اتصال به Cloudflare

با اجرای دستور زیر حساب Cloudflare خود را متصل کنید:

```bash
wrangler login
```

سپس مراحل احراز هویت را در مرورگر تکمیل کنید.

### ۳. تنظیم توکن ربات

برای ثبت توکن ربات تلگرام دستور زیر را اجرا کنید:

```bash
npx wrangler secret put BOT_TOKEN
```

### ۴. تنظیم شناسه چت

برای ثبت شناسه چت مقصد دستور زیر را اجرا کنید:

```bash
npx wrangler secret put CHAT_ID
```

پس از اجرای هر دستور، مقدار مربوطه از شما دریافت می‌شود.

## تنظیمات

مقادیر موردنیاز را در تنظیمات Cloudflare Worker پیکربندی کنید.

| نام | توضیحات |
|---|---|
| `BOT_TOKEN` | توکن ربات تلگرام |
| `CHAT_ID` | شناسه چت مقصد |
| `RATE_LIMIT` | اتصال فضای ذخیره‌سازی Cloudflare KV |

اگر پروژه برای مدیریت محدودیت درخواست‌ها از Cloudflare KV استفاده می‌کند، ابتدا یک KV Namespace بسازید و Binding آن را با نام مورد انتظار برنامه تنظیم کنید.

**نکته:** نام Binding باید دقیقاً با نام استفاده‌شده در کد مطابقت داشته باشد.

## انتشار پروژه

پس از تکمیل تنظیمات، دستور زیر را اجرا کنید:

```bash
npx wrangler deploy
```

در صورت موفقیت‌آمیز بودن انتشار، آدرس Worker توسط Cloudflare ارائه می‌شود.

## اتصال به وب‌سایت

برای ارتباط وب‌سایت با Worker می‌توانید از درخواست HTTP استفاده کنید.

نمونه کد JavaScript:

```javascript
const formData = new FormData();

formData.append("caption", "سلام از طرف سیدکا شاپ!");

const response = await fetch("YOUR_WORKER_URL", {
    method: "POST",
    body: formData
});

const result = await response.text();

console.log(result);
```

عبارت `YOUR_WORKER_URL` را با آدرس Worker منتشرشده خود جایگزین کنید.

برای ارسال تصویر نیز باید فایل را با نام فیلدی که Worker انتظار دارد به درخواست اضافه کنید.

## امنیت

امنیت اطلاعات و درخواست‌ها بخش مهمی از این پروژه است.

- توکن ربات را با Cloudflare Secrets نگهداری کنید.
- اطلاعات محرمانه را در کد عمومی قرار ندهید.
- درخواست‌های ورودی را اعتبارسنجی کنید.
- دسترسی را به مبدأهای مورداعتماد محدود کنید.
- از Rate Limiting برای کاهش درخواست‌های غیرمجاز استفاده کنید.
- اطلاعات حساس را در GitHub منتشر نکنید.

## رفع مشکلات

| مشکل | راهکار پیشنهادی |
|---|---|
| 401 Unauthorized | توکن ربات تلگرام را بررسی کنید. |
| 403 Forbidden | مبدأ مجاز و سطح دسترسی را بررسی کنید. |
| 404 Not Found | آدرس Worker را بررسی کنید. |
| 429 Too Many Requests | تنظیمات محدودیت درخواست را بررسی کنید. |
| خطای Telegram API | توکن ربات و شناسه چت مقصد را بررسی کنید. |
| خطای Deployment | اتصال Wrangler و تنظیمات Cloudflare را بررسی کنید. |

## مجوز

این پروژه تحت مجوز **MIT License** منتشر شده است.

برای مشاهده جزئیات و شرایط استفاده، فایل [LICENSE](LICENSE) را مطالعه کنید.

---

<div align="center">

**Made with ❤️ by AmirXplus**

Part of the **Sidka Ecosystem**

[GitHub](https://github.com/AmirXplus)

</div>
