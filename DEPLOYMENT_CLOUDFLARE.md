# বেলা হোমিও হল — Cloudflare Pages (Free Plan) Deployment নির্দেশনা

এই প্রজেক্টটি **React + TypeScript + Vite** ব্যবহার করে তৈরি এবং সম্পূর্ণ স্ট্যাটিক ও **Cloudflare Pages Free Plan**-এ সরাসরি প্রকাশের উপযোগী। কোনো API Key বা Secret Key প্রয়োজন নেই এবং কোনো ব্যাকএন্ড সার্ভারও লাগবে না।

---

## প্রস্তুতকৃত ZIP ফাইলসমূহ

1. **`bela-homeo-hall-cloudflare-direct-upload.zip`** (সরাসরি আপলোডের জন্য)
   - এর ভেতরে সরাসরি `dist/` ফোল্ডারের সব ফাইল (`index.html`, `_redirects`, `_headers`, `assets/`, `src/assets/images/`) রাখা আছে।
   - GitHub বা কম্পিউটারে Node.js ছাড়াই সরাসরি Cloudflare Pages-এ আপলোড করা যাবে।

2. **`bela-homeo-hall-cloudflare-project.zip`** (সম্পূর্ণ সোর্স কোড + বিল্ডসহ)
   - এর ভেতরে সম্পূর্ণ প্রজেক্ট (`src/`, `public/`, `package.json`, `bun.lock`, `vite.config.ts`, `tsconfig.json`, `.node-version`, `.env.example`, `.gitignore`, এবং প্রস্তুত `dist/`) রাখা আছে।
   - `node_modules/`, গোপন `.env` বা অপ্রয়োজনীয় টেম্পোরারি ফাইল এতে নেই।

---

## পদ্ধতি ১: সবচেয়ে সহজ — Direct Upload (GitHub ছাড়াই)

1. [Cloudflare Dashboard](https://dash.cloudflare.com/)-এ লগইন করুন।
2. বাম পাশের মেনু থেকে **Workers & Pages** → **Create** → **Pages** → **Upload assets** নির্বাচন করুন।
3. প্রজেক্টের নাম দিন (যেমন: `bela-homeo-hall`) → **Create project**।
4. **`bela-homeo-hall-cloudflare-direct-upload.zip`** ফাইলটি সরাসরি ড্র্যাগ-অ্যান্ড-ড্রপ অথবা সিলেক্ট করে আপলোড করুন।
5. **Deploy site** ক্লিক করুন। কয়েক সেকেন্ডের মধ্যে আপনার লাইভ URL (`https://bela-homeo-hall.pages.dev`) তৈরি হয়ে যাবে।

---

## পদ্ধতি ২: GitHub থেকে স্বয়ংক্রিয় Build ও Deploy

1. **`bela-homeo-hall-cloudflare-project.zip`** আনজিপ করে আপনার GitHub রিপোজিটরিতে পুশ করুন।
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**।
3. আপনার GitHub রিপোজিটরি নির্বাচন করুন।
4. Build Settings নিচের মতো দিন:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: *(ফাঁকা রাখুন)*
5. **Environment variables** (ঐচ্ছিক, নিরাপদ থাকার জন্য):
   - `NODE_VERSION` = `22` *(প্রজেক্টে `.node-version` ফাইলও যুক্ত করা আছে)*
   - কোনো API Key বা Secret Key যুক্ত করার **প্রয়োজন নেই**।
6. **Save and Deploy** ক্লিক করুন।

---

## অন্তর্ভুক্ত Cloudflare Pages সামঞ্জস্য ফাইলসমূহ

- **`public/_redirects`** (`dist/_redirects` হিসেবে বিল্ড হয়): SPA রাউটিং ফলব্যাক (`/* /index.html 200`)।
- **`public/_headers`** (`dist/_headers` হিসেবে বিল্ড হয়): নিরাপত্তা হেডার (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) এবং Vite-এর হ্যাশড অ্যাসেটের জন্য দ্রুত ক্যাশিং।
- **`.node-version`**: Vite 8-এর জন্য Node.js `22` নির্ধারণ।
- **Routing**: ওয়েবসাইটটি হ্যাশ রাউটিং (`#/about`, `#/appointment`, ইত্যাদি) ব্যবহার করে, তাই যেকোনো পেজ রিলোড করলেও ৪০৪ সমস্যা হবে না।

## কাস্টম ডোমেইন যুক্ত করা (ঐচ্ছিক)

Deploy সম্পন্ন হলে প্রজেক্টের **Custom domains** → **Set up a custom domain** থেকে আপনার নিজস্ব ডোমেইন যুক্ত করতে পারবেন; Cloudflare বিনামূল্যে SSL (HTTPS) চালু করে দেবে।
