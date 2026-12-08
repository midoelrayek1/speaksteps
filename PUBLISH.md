# 🚀 رفع SpeakSteps على GitHub — `midoelrayek1/speaksteps`

**اللينك النهائي:** `https://midoelrayek1.github.io/speaksteps/`

---

## الخطوات (5 دقايق) — رفع يدوي بالـ drag & drop

1. افتح: <https://github.com/midoelrayek1/speaksteps>
2. دوس **Add file → Upload files**
3. من الفولدر ده (`repo-speaksteps-final`) اسحب **كل** الملفات والمجلدات:
   - كل ملفات `.html` و `.js` و `.py` و `.md` و `.sh` و `.bat` و `.mjs` و `.svg` و `LICENSE`
   - **مجلد `fonts/`** ← مهم جدًا (من غيره الخطوط هتبقى خط افتراضي)
   - **مجلد `.github/`** و ملف **`.nojekyll`** ← للنشر التلقائي والفحص
   - في ويندوز: داخل الفولدر دوس **View → Show → Hidden items** عشان تشوف الملفات اللي بتبدأ بنقطة.
4. في **Commit message** اكتب: `SpeakSteps — English from zero with pronunciation scoring`
5. دوس **Commit changes**
6. **Settings → Pages** → **Source: Deploy from a branch** → Branch = **main** → Folder = **/ (root)** → **Save**
   *(أو اختار **GitHub Actions** لو حبيت — الـ workflow `pages.yml` جاهز)*
7. استنى 1–2 دقيقة → افتح **https://midoelrayek1.github.io/speaksteps/**

---

## ✅ تأكد من 4 حاجات بعد الرفع

| # | الحاجة | إزاي تتأكد |
|---|---|---|
| 1 | **الكريدي** | تحت في الفوتر: «برمجة وتطوير محمد مختار · v0-1@live.com · © 2026 جميع الحقوق محفوظة» |
| 2 | **الخطوط** | الشكل لازم يبان بخط Cairo (لو الشكل مختلف → مجلد `fonts` مارفعش) |
| 3 | **المايك** | دوس 🎤 → المتصفح يطلب إذن → **Allow**. الصفحة https فبيشتغل على الموبايل واللاب |
| 4 | **بطاقة المشاركة** | ابعت اللينك في واتساب وشوف الصورة/العنوان ظاهرين |

---

## شريك AI (لو هتخليه للناس)
- **ماتحطش مفتاح الـ API في أي ملف في الريبو.**
- كل واحد يحط مفتاحه في ⚙️ جوه التطبيق — بيتحفظ على جهازه هو بس.
- لو عايزه شغال للناس من غير ما يفتحوا حساب: انشر `ai-proxy.js` على Render/Vercel وحط المفتاح في Environment Variables، وبعدين في التطبيق اختار «سيرفر خاص / Proxy».

---

## تحديث المحتوى بعدين
1. عدّل `units.js` / `units2.js` / `ielts.js` / `shadow.js`
2. شغّل: `python3 build.py`  ← يحدّث `speaksteps.html`
3. ارفع الملفات المعدّلة بـ drag & drop تاني → GitHub Pages بيتحدّث لوحده في دقيقة

> في تبويب **Actions**: workflow اسمه **Verify** بيفحص بعد كل رفع (JS سليم · الملفات موجودة · `speaksteps.html` محدّث · الكريدي موجود). لو ظهر ✗ يبقى فيه حاجة ناقصة، و**pages** هو اللي بينشر.

---

## محتوى الفولدر

```
index.html          الصفحة + الستايل
app.js              المحرّك (تنقل · اختبارات · مايك · تقييم · حفظ)
units.js units2.js  المنهج: 21 وحدة A0 → C1
ielts.js            آيلتس سبيكينج
shadow.js           اسمع وردّد
partner.js          شريك الكلام (سيناريوهات)
ai.js               شريك AI
speaksteps.html     نسخة الملف الواحد (يشتغل بالدبل كليك)
og.svg              صورة المشاركة
fonts/              30 خط (Cairo + Barlow) — أوفلاين
ai-proxy.js         بروكسي المفتاح (اختياري)
build.py            إعادة تجميع الملف الواحد
start-*.bat/sh/mjs  تشغيل محلي على localhost
.github/workflows/  نشر تلقائي + فحص
LICENSE             جميع الحقوق محفوظة © 2026 محمد مختار
README.md           وصف المشروع
PUBLISH.md          الملف ده
```

---

## الحقوق
**© 2026 محمد مختار — جميع الحقوق محفوظة.** ممنوع النسخ/إعادة النشر/الاستخدام التجاري بدون إذن كتابي — راجع `LICENSE`.
للإذن: [v0-1@live.com](mailto:v0-1@live.com)
