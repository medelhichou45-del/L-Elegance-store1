متجر الأناقة | L'ÉLÉGANCE — النسخة المنظمة
============================================

كل قسم مستقل بملف JavaScript ومجلد صور خاص به:

categories/
  accessories/
    accessories.js
    images/
  makeup/
    makeup.js
    images/
  perfumes/
    perfumes.js
    images/
  hygiene/
    hygiene.js
    images/
  offers/
    offers.js
    images/

طريقة إضافة صورة ومنتج:
1) افتح مجلد القسم المطلوب.
2) انسخ صور المنتج إلى مجلد images الخاص بذلك القسم.
3) افتح ملف JavaScript الخاص بالقسم.
4) أضف منتجاً داخل products بهذا الشكل، مع تغيير الاسم والثمن والوصف واسم الصورة:

{
  name: "خاتم أنيق",
  price: "50 درهم",
  description: "خاتم بتصميم أنيق",
  image: "categories/accessories/images/bague.jpg"
}

ملاحظة: يجب أن يطابق اسم الصورة المكتوب في الكود اسم الملف وامتداده تماماً.
لإضافة منتج آخر، أضف فاصلة بعد المنتج السابق ثم انسخ كتلة المنتج.

إعداد روابط التواصل:
افتح js/main.js وعدّل STORE_CONFIG:
- whatsapp: رقمك بصيغة دولية بدون + أو مسافات، مثال المغرب 2126XXXXXXXX
- facebook: رابط صفحتك
- instagram: رابط حسابك
- tiktok: رابط حسابك

رقم واتساب وروابط التواصل والمنتجات الموجودة حالياً أمثلة تجريبية.
افتح index.html لمعاينة الموقع محلياً.
