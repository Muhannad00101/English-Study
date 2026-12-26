# English Study – Website

نسخة ويب من منصة English Study. تعمل في المتصفح ولا تحتاج Tauri أو بناء EXE.

## التشغيل محلياً

1. ثبّت Node.js LTS.
2. افتح PowerShell داخل مجلد المشروع.
3. نفّذ:

```powershell
npm install
npm run dev
```

4. افتح الرابط الذي يظهر في الطرفية (غالباً http://localhost:5173).

## تجهيز ملفات الموقع للنشر

```powershell
npm run build
```

سيُنشأ مجلد `dist`؛ هذا هو مجلد الموقع الجاهز للنشر.

## النشر على Netlify

- ارفع مجلد المشروع إلى GitHub ثم اربطه بـ Netlify.
- Build command: `npm run build`
- Publish directory: `dist`

أو ارفع مجلد `dist` مباشرة عبر Netlify Drop.

## ملاحظات

- تقدم الطالب والثيم محفوظان حالياً في `localStorage` داخل المتصفح والجهاز نفسه؛ لا توجد مزامنة بين الأجهزة أو حسابات مستخدمين بعد.
- تشغيل فيديوهات YouTube داخل الصفحة يعتمد على سماح صاحب الفيديو بالتضمين، وعلى اتصال الإنترنت.
- بعض الدروس لا تزال تعرض حالة أن الفيديو قيد التجهيز إلى أن يُعتمد رابط فيديو محدد وموثوق.


## استقبال اقتراحات M-Lingo على البريد

نموذج التواصل يرسل الاقتراحات إلى `/api/suggestions`، ويستخدم نقطة API على Vercel لإرسال البريد عبر Resend. لا تضع مفتاح Resend داخل ملفات الواجهة أو GitHub.

أضف متغيرات البيئة التالية في إعدادات مشروع Vercel (Production وPreview وDevelopment):

- `RESEND_API_KEY`: مفتاح API سري من حساب Resend.
- `RESEND_FROM`: عنوان مرسل تابع لنطاق موثّق في Resend، مثل `M-Lingo <no-reply@example.com>`.
- `SUGGESTION_TO`: البريد الذي يستقبل اقتراحات الطلاب.

بعد إضافة المتغيرات، أعد نشر المشروع. لا يعتبر النموذج جاهزاً لاستقبال البريد حتى يتم توثيق نطاق المرسل وإضافة مفتاح Resend الصحيح.


## M-Lingo accounts (Supabase)

The account screen supports email/password sign-up and sign-in, password reset, Google OAuth, and per-user cloud progress sync. Configure these build-time variables in your hosting provider (Production, Preview, and Development as needed):

- \`VITE_SUPABASE_URL\`: Supabase project URL.
- \`VITE_SUPABASE_ANON_KEY\`: Supabase publishable/anon key. Never use the \`service_role\` key in browser code.

Then:

1. Run \`supabase/schema.sql\` in the Supabase SQL Editor.
2. In Supabase Authentication > URL Configuration, add your deployed site URL and preview URLs to the allowed redirect URLs.
3. In Authentication > Providers, enable Email. Configure email confirmation and production SMTP for reliable verification and password-reset delivery.
4. To enable Google sign-in, configure the Google OAuth client in Google Cloud, add its client ID and secret to Supabase Authentication > Providers > Google, and use the callback URL shown by Supabase in Google Cloud.
5. Add the two environment variables to your hosting project and trigger a fresh deployment.

Progress is stored in the browser and synchronized to the authenticated user's \`user_progress\` row. Row Level Security policies in the SQL file restrict each user to their own row. The implementation uses Supabase Auth and PostgREST directly, so it does not add a client dependency.
