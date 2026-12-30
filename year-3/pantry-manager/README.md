# Smart Home Pantry Manager

A lightweight web app for tracking kitchen groceries, catching items before they expire, building a low-stock shopping list, and finding simple meals from what is already at home. Built with plain HTML, CSS, and JavaScript so it runs directly in any browser or on GitHub Pages with no build step.

![Smart Home Pantry Manager preview](preview.png)

## What it does

- **Pantry tracker:** add, edit, search, filter, and adjust item quantities with `+` / `-` buttons. Data is saved in `localStorage`.
- **Rule-based expiry alerts:** calculates days left using local dates (avoids timezone off-by-one shifts) and sorts items by urgency (`Expired`, `Expires today`, `Expiring soon`, `Use this week`, `Fresh`).
- **Auto shopping list:** flags items at or below their minimum stock level and expired items that need replacing. Includes one-click restock, extra manual items, checkboxes, and copy-to-clipboard.
- **Meal ideas matcher:** compares usable (in-stock, non-expired) pantry items against a small built-in recipe list using basic name normalization (`eggs` matches `egg`, `tomatoes` matches `tomato`). Recipes that use expiring items are prioritized first. No external API or AI model is called — everything runs locally in the browser.
- **Bilingual UI:** includes an `EN / العربية` switch that updates labels and switches layout direction between LTR and RTL.
- **Starter sample data:** loads a small sample pantry only on the first visit when `localStorage` is empty so the interface is immediately usable.

## Run locally

Open `index.html` directly in a browser, or serve the folder with a quick local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes on implementation

- Zero frameworks, zero external dependencies, no backend required.
- All user input is rendered through `document.createElement` and `textContent` (no `innerHTML` with user data).
- `localStorage` reads are wrapped in `try/catch` with field validation so malformed storage values do not break the page.
- Style structure takes inspiration from simple pre-2022 vanilla JavaScript grocery/list projects on GitHub: [`karanikolasms/groceryList`](https://github.com/karanikolasms/groceryList), [`EneCatalinM/GroceryList`](https://github.com/EneCatalinM/GroceryList), and [`AyshaHakeem/grocery-list`](https://github.com/AyshaHakeem/grocery-list).

## License

MIT — Rama Alhefdi, 2026.

---

<div dir="rtl">

## مدير مؤونة المنزل الذكي

تطبيق ويب خفيف لمتابعة أغراض المطبخ، والتنبيه قبل انتهاء الصلاحية، وإنشاء قائمة تسوق تلقائية للأصناف المنخفضة، واقتراح وجبات بسيطة من الموجود حاليًا في البيت. مبني بـ HTML و CSS و JavaScript فقط بدون أي أطر عمل أو خطوات بناء، لذلك يعمل مباشرة في المتصفح وعلى GitHub Pages.

### المميزات

- **متابعة المؤونة:** إضافة وتعديل وبحث وتصفية الأصناف وتغيير الكميات بزرّي `+` و `-`، مع حفظ محلي داخل `localStorage`.
- **تنبيهات صلاحية واضحة:** تحسب الأيام المتبقية حسب التاريخ المحلي وتُرتّب الأصناف حسب الأولوية (منتهي، ينتهي اليوم، قريب الانتهاء، يُستهلك هذا الأسبوع، جديد).
- **قائمة تسوق تلقائية:** تُضيف تلقائيًا الأصناف التي وصلت للحد الأدنى أو انتهت صلاحيتها، مع زر لإعادة التعبئة السريعة، وإمكانية إضافة أصناف يدوية، ونسخ القائمة.
- **أفكار وجبات محلية:** تطابق الأصناف المتوفرة غير المنتهية مع مجموعة وصفات يومية بسيطة مع توحيد الأسماء الإنجليزية (مثل `eggs` و `egg`)، وتُقدّم الوصفات التي تستخدم أصنافًا قريبة الانتهاء. المطابقة تعتمد على قواعد برمجية محلية فقط بدون أي ذكاء اصطناعي أو API خارجي.
- **واجهة ثنائية اللغة:** زر `EN / العربية` يبدّل النصوص واتجاه الصفحة بين LTR و RTL.
- **بيانات تجريبية أولية:** تُحمَّل عينة بسيطة تلقائيًا عند أول زيارة فقط (عندما يكون `localStorage` فارغًا) لتجربة التطبيق مباشرة.

### طريقة التشغيل

افتح ملف `index.html` مباشرة في المتصفح، أو شغّل خادمًا محليًا:

```bash
python3 -m http.server 8000
```

ثم افتح `http://localhost:8000`.

### ملاحظات تقنية

- بدون أطر عمل أو مكتبات خارجية أو خادم خلفي.
- لا يستخدم `innerHTML` مع مدخلات المستخدم؛ يتم عرض كل النصوص باستخدام `createElement` و `textContent`.
- قراءة `localStorage` محمية بـ `try/catch` مع التحقق من صحة البيانات قبل استخدامها.

</div>
