# نشر FREN Bakery على Vercel + ربط دومين

هذا الدليل يشرح خطوة بخطوة كيف تنشر الموقع (المتجر + لوحة الأدمن) على رابط
حي، وبعدين تربطه بدومينك لما تشتريه.

## الخطوة 1 — رفع المشروع على GitHub

1. سوّي حساب على [github.com](https://github.com) إذا ما عندك.
2. سوّي repository جديد (خاص أو عام، مثل `fren-bakery`).
3. من مجلد المشروع بجهازك:
   ```bash
   cd fren-admin
   git init
   git add .
   git commit -m "FREN Bakery — initial build"
   git branch -M main
   git remote add origin https://github.com/USERNAME/fren-bakery.git
   git push -u origin main
   ```

## الخطوة 2 — النشر على Vercel

1. سوّي حساب مجاني على [vercel.com](https://vercel.com) (تقدر تسجل دخول بحساب GitHub مباشرة).
2. من لوحة Vercel اضغط **Add New → Project**.
3. اختر الـ repository اللي رفعته (`fren-bakery`).
4. Vercel بيكتشف تلقائيًا إنه مشروع Vite (بفضل ملف `vercel.json` المرفق) — خله على الإعدادات الافتراضية.
5. **مهم:** قبل الضغط على Deploy، أضف متغيرات البيئة (Environment Variables) — انسخها من `.env.example`:
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (لما يصير عندك مشروع Supabase)
   - `VITE_INTEGRATIONS_MODE` = `mock` (خله mock لين تربط Supabase وبيانات هنقرستيشن/كيتا الحقيقية)
6. اضغط **Deploy**. خلال دقيقة تقريبًا يعطيك رابط شغال زي:
   `https://fren-bakery.vercel.app`

الموقع بيكون شغال فورًا بوضع mock — تقدر تتصفح المتجر وتشوف الطلبات تطلع بلوحة الأدمن.

## الخطوة 3 — شراء الدومين

لما تقرر، تقدر تشتري الدومين من أي مزود، أشهرها بالسعودية:

- [SaudiNIC](https://nic.sa) — دومينات `.sa` الرسمية (يحتاج سجل تجاري غالبًا)
- Namecheap, GoDaddy, Google Domains, Cloudflare Registrar — دومينات `.com`, `.store`, إلخ

## الخطوة 4 — ربط الدومين بـ Vercel

1. من مشروعك على Vercel، افتح **Settings → Domains**.
2. اكتب الدومين اللي اشتريته (مثلاً `frenbakery.com`) واضغط **Add**.
3. Vercel بيعطيك سجلات DNS تحتاج تضيفها عند مزود الدومين — عادة نوعين:
   - سجل **A** يشير لـ IP معيّن (لو الدومين الرئيسي `frenbakery.com`)
   - سجل **CNAME** يشير لـ `cname.vercel-dns.com` (لو subdomain مثل `www.frenbakery.com`)
4. تروح لوحة تحكم الدومين عند المزود (DNS settings) وتضيف السجلات هذي بالضبط.
5. الانتشار (DNS propagation) ياخذ من دقائق لين 24 ساعة. لما يخلص، الدومين
   بيفتح موقعك مباشرة مع شهادة HTTPS مجانية تلقائية من Vercel.

## ملاحظات مهمة

- لوحة الأدمن (`/admin/orders`) بترفع مع نفس الدومين تلقائيًا — لأنها جزء من نفس المشروع. لاحقًا لما تضيف تسجيل دخول حقيقي، لازم تحمي هذا المسار بمصادقة (Supabase Auth + دور admin/staff) قبل ما يصير عام للجميع.
- ملفات `api/webhooks/*` (استقبال طلبات هنقرستيشن وكيتا) تحتاج تعديل بسيط لصيغة Vercel Functions (`VercelRequest`/`VercelResponse`) قبل ما تشتغل فعليًا على Vercel — حاليًا مكتوبة بصيغة عامة تسهّل نقلها لأي مزود استضافة. أقدر أسويها لك جاهزة لـ Vercel تحديدًا إذا تحب.
- ما تنسى: مفاتيح السر (service role key، أسرار هنقرستيشن/كيتا، مفتاح الدفع) تضاف من **Vercel → Settings → Environment Variables** فقط، وبدون بادئة `VITE_` — أبدًا داخل الكود.
