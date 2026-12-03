
<div align="center">

# Sidka Telegram Worker

**A lightweight serverless solution for connecting websites to Telegram.**

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Telegram](https://img.shields.io/badge/Telegram-Bot%20API-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

[🇺🇸 English](#-english) | [🇮🇷 فارسی](#-persian)

</div>

---

<a id="english"></a>

## 🇺🇸 English

### 📌 Overview

**Sidka Telegram Worker** is a lightweight serverless project built with Cloudflare Workers.

It acts as a bridge between a website and Telegram, allowing website forms to send text messages and image attachments directly to a configured Telegram chat.

Designed for simple integrations such as contact forms, support tickets and payment receipt submissions.

### ✨ Features

- **Telegram Integration** — Forward website submissions directly to Telegram.
- **Image Uploads** — Send images using Telegram Bot API.
- **Text Messages** — Handle text-only form submissions.
- **CORS Handling** — Restrict browser requests to an allowed website origin.
- **IP-based Rate Limiting** — Limit requests using Cloudflare KV.
- **File Size Validation** — Reject images larger than 10 MB.
- **Request Timeout** — Abort Telegram requests after 30 seconds.
- **Automatic Rate Limit Recovery** — Release rate-limit entries when message delivery fails.
- **Serverless Architecture** — Runs on Cloudflare's global network without a traditional backend server.

### 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Core application logic |
| Cloudflare Workers | Serverless runtime |
| Cloudflare KV | Rate-limit storage |
| Telegram Bot API | Message and image delivery |

### 📁 Project Structure

```text
Sidka-Telegram-Worker/
│
├── src/
│   └── index.js
│
├── wrangler.toml
├── .gitignore
├── LICENSE
└── README.md
```

### 🚀 Getting Started

#### 1. Clone the repository

```bash
git clone https://github.com/AmirXplus/Sidka-Telegram-Worker.git
cd Sidka-Telegram-Worker
```

You can also download the repository as a ZIP file from GitHub.

#### 2. Install dependencies

Make sure Node.js and npm are installed.

```bash
npm install -D wrangler
```

#### 3. Configure environment variables

The Worker requires the following configuration:

| Name | Type | Description |
|---|---|---|
| `BOT_TOKEN` | Secret | Telegram bot token |
| `CHAT_ID` | Variable | Destination Telegram chat ID |
| `RATE_LIMIT` | KV Namespace | Request rate-limit storage |

Set your Telegram bot token:

```bash
npx wrangler secret put BOT_TOKEN
```

Set the destination chat ID:

```bash
npx wrangler secret put CHAT_ID
```

Create a KV namespace:

```bash
npx wrangler kv namespace create RATE_LIMIT
```

Add the returned namespace ID to your Wrangler configuration.

#### 4. Configure Wrangler

Create a `wrangler.toml` file:

```toml
name = "sidka-telegram-worker"
main = "src/index.js"
compatibility_date = "2026-12-04"

[[kv_namespaces]]
binding = "RATE_LIMIT"
id = "YOUR_KV_NAMESPACE_ID"
```

Replace the placeholder with your actual KV namespace ID.

#### 5. Run locally

```bash
npx wrangler dev
```

Wrangler starts a local development server for testing your Worker.

### ⚙️ Configuration

The allowed website origin is configured inside the Worker:

```javascript
const ALLOWED = "https://sidkashop.us.ci";
```

Update this value if you want to authorize a different website origin.

The current request restrictions are:

| Setting | Value |
|---|---|
| Allowed origin | `https://sidkashop.us.ci` |
| HTTP methods | `POST`, `OPTIONS` |
| Maximum image size | 10 MB |
| Rate limit | 1 request per IP / 60 seconds |
| Telegram timeout | 30 seconds |
| Request format | `multipart/form-data` |

### 📡 API

The Worker accepts `POST` requests with `multipart/form-data`.

| Parameter | Description |
|---|---|
| `caption` | Message text |
| `photo` | Optional image attachment |

The Worker uses Telegram's `sendMessage` method for text submissions and `sendPhoto` when an image is provided.

### 🌐 Deployment

Deploy your Worker using Wrangler:

```bash
npx wrangler deploy
```

After deployment, use the generated Worker URL in your website's form submission requests.

### 🔒 Security

- Store bot credentials using Cloudflare Secrets.
- Never expose your Telegram bot token in client-side code.
- Keep your KV namespace properly configured.
- Validate uploaded file types and request sizes.
- CORS restrictions alone do not provide authentication.
- Consider additional abuse protection for publicly accessible endpoints.

### 🤝 Contributing

Contributions, suggestions and improvements are welcome.

1. Fork the repository.
2. Create a new branch.
3. Commit your changes.
4. Open a Pull Request.

### 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<a id="persian"></a>

## 🇮🇷 فارسی

### 📌 درباره پروژه

**Sidka Telegram Worker** یک پروژه سبک و Serverless است که با استفاده از Cloudflare Workers توسعه داده شده است.

این پروژه به‌عنوان یک پل ارتباطی بین سایت و تلگرام عمل می‌کند و امکان ارسال پیام‌های متنی و تصاویر دریافتی از فرم‌های سایت را مستقیماً به یک چت مشخص در تلگرام فراهم می‌کند.

این Worker برای کاربردهایی مانند فرم تماس، تیکت پشتیبانی و ارسال تصاویر رسید پرداخت طراحی شده است.

### ✨ امکانات

- **اتصال به تلگرام** — انتقال مستقیم اطلاعات فرم‌های سایت به تلگرام.
- **آپلود تصویر** — ارسال تصاویر از طریق Telegram Bot API.
- **ارسال پیام متنی** — پشتیبانی از درخواست‌های متنی بدون فایل.
- **مدیریت CORS** — محدودسازی درخواست‌های مرورگر به دامنه مجاز.
- **محدودیت بر اساس IP** — کنترل تعداد درخواست‌ها با استفاده از Cloudflare KV.
- **اعتبارسنجی حجم فایل** — جلوگیری از ارسال تصاویر بزرگ‌تر از ۱۰ مگابایت.
- **مدیریت Timeout** — توقف درخواست‌های تلگرام پس از ۳۰ ثانیه.
- **بازیابی محدودیت درخواست** — آزادسازی محدودیت در صورت شکست ارسال پیام.
- **معماری Serverless** — اجرا روی زیرساخت Cloudflare بدون نیاز به سرور اختصاصی.

### 🛠️ تکنولوژی‌ها

| تکنولوژی | کاربرد |
|---|---|
| JavaScript | منطق اصلی پروژه |
| Cloudflare Workers | اجرای Serverless |
| Cloudflare KV | ذخیره اطلاعات محدودیت درخواست |
| Telegram Bot API | ارسال پیام و تصویر |

### 📁 ساختار پروژه

```text
Sidka-Telegram-Worker/
│
├── src/
│   └── index.js
│
├── wrangler.toml
├── .gitignore
├── LICENSE
└── README.md
```

### 🚀 راه‌اندازی

#### ۱. دریافت پروژه

```bash
git clone https://github.com/AmirXplus/Sidka-Telegram-Worker.git
cd Sidka-Telegram-Worker
```

همچنین می‌توانید پروژه را به‌صورت ZIP از GitHub دریافت کنید.

#### ۲. نصب پیش‌نیازها

ابتدا مطمئن شوید Node.js و npm روی سیستم نصب هستند.

```bash
npm install -D wrangler
```

#### ۳. تنظیم متغیرهای محیطی

پروژه به تنظیمات زیر نیاز دارد:

| نام | نوع | توضیحات |
|---|---|---|
| `BOT_TOKEN` | Secret | توکن ربات تلگرام |
| `CHAT_ID` | Variable | شناسه چت مقصد |
| `RATE_LIMIT` | KV Namespace | فضای ذخیره محدودیت درخواست |

ثبت توکن ربات:

```bash
npx wrangler secret put BOT_TOKEN
```

ثبت شناسه چت مقصد:

```bash
npx wrangler secret put CHAT_ID
```

ساخت KV Namespace:

```bash
npx wrangler kv namespace create RATE_LIMIT
```

شناسه دریافتی را در تنظیمات Wrangler قرار دهید.

#### ۴. تنظیم Wrangler

فایل `wrangler.toml` را ایجاد کنید:

```toml
name = "sidka-telegram-worker"
main = "src/index.js"
compatibility_date = "2026-12-04"

[[kv_namespaces]]
binding = "RATE_LIMIT"
id = "YOUR_KV_NAMESPACE_ID"
```

مقدار نمونه را با شناسه واقعی KV Namespace جایگزین کنید.

#### ۵. اجرای محلی

```bash
npx wrangler dev
```

با اجرای این دستور، محیط محلی برای تست Worker در دسترس قرار می‌گیرد.

### ⚙️ تنظیمات

دامنه مجاز در داخل کد Worker مشخص شده است:

```javascript
const ALLOWED = "https://sidkashop.us.ci";
```

در صورت تغییر دامنه سایت، این مقدار را نیز به‌روزرسانی کنید.

محدودیت‌های فعلی درخواست:

| تنظیم | مقدار |
|---|---|
| دامنه مجاز | `https://sidkashop.us.ci` |
| متدهای HTTP | `POST` و `OPTIONS` |
| حداکثر حجم تصویر | ۱۰ مگابایت |
| محدودیت درخواست | یک درخواست به ازای هر IP در ۶۰ ثانیه |
| Timeout تلگرام | ۳۰ ثانیه |
| فرمت درخواست | `multipart/form-data` |

### 📡 API

Worker درخواست‌ها را با متد `POST` و فرمت `multipart/form-data` دریافت می‌کند.

| پارامتر | توضیحات |
|---|---|
| `caption` | متن پیام |
| `photo` | تصویر اختیاری |

در صورت ارسال متن، از متد `sendMessage` و در صورت وجود تصویر، از متد `sendPhoto` تلگرام استفاده می‌شود.

### 🌐 استقرار

برای انتشار Worker از دستور زیر استفاده کنید:

```bash
npx wrangler deploy
```

پس از استقرار، آدرس Worker را در درخواست‌های فرم سایت خود قرار دهید.

### 🔒 امنیت

- اطلاعات ورود ربات را با Cloudflare Secrets نگهداری کنید.
- توکن ربات را در کد سمت کاربر قرار ندهید.
- KV Namespace را به‌درستی پیکربندی کنید.
- نوع و حجم فایل‌های ارسالی را اعتبارسنجی کنید.
- محدودیت CORS به‌تنهایی جایگزین احراز هویت نیست.
- برای Endpointهای عمومی، محافظت بیشتری در برابر سوءاستفاده در نظر بگیرید.

### 🤝 مشارکت

از پیشنهادها، گزارش مشکلات و مشارکت در توسعه پروژه استقبال می‌شود.

1. ریپازیتوری را Fork کنید.
2. یک Branch جدید بسازید.
3. تغییرات خود را Commit کنید.
4. یک Pull Request ارسال کنید.

### 📄 مجوز

این پروژه تحت مجوز [MIT License](LICENSE) منتشر شده است.

---

<div align="center">

**Developed with care by [AmirXplus](https://github.com/AmirXplus)**

[GitHub](https://github.com/AmirXplus) · [Sidka Shop](https://sidkashop.us.ci)

</div>
