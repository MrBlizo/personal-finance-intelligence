# Microsoft Store submission kit

Everything to paste into Partner Center for **Personal Finance**.

## 1. Before the first build for the Store

1. Partner Center › Apps and games › your reserved app › **Product identity**.
2. Copy into `packaging/store.json`:
   - `identity_name` ← *Package/Identity/Name*
   - `publisher` ← *Package/Identity/Publisher* (starts with `CN=`)
   - `publisher_display_name` ← *Package/Properties/PublisherDisplayName*
3. Run `build.bat`. Upload `dist\PFI-<version>-x64.msix` under **Packages**.
   The Store signs the package; no certificate is needed.

## 2. Properties

| Field | Value |
|---|---|
| Category | Personal finance |
| Subcategory | Budgeting / Personal finance tools |
| Privacy policy URL | https://github.com/MrBlizo/personal-finance-intelligence/blob/main/PRIVACY.md |
| Website | https://github.com/MrBlizo/personal-finance-intelligence |
| Support contact | https://github.com/MrBlizo/personal-finance-intelligence/issues |
| Product declarations | Does not access/collect personal information outside the device; no in-app purchases |
| System requirements | x64, Windows 10 2004 (19041) or later; 1 GB disk; 4 GB RAM recommended |

**Age ratings questionnaire:** utility app; no user-generated content shared
with others, no violence, no purchases, no location, no chat. Expected rating:
3+ / Everyone.

**Restricted capability justification (runFullTrust):** "Personal Finance
Intelligence is a desktop (WinUI 3) app. It runs a local analysis service on
127.0.0.1, started and stopped by the app, that stores the user's finances in
a local SQLite database on their own PC. This component needs the
full-trust desktop model."

**Notes for certification:** "No account needed. Open the app, add an
account (Accounts › Add account) and a few transactions (Ctrl+N), or import
any bank CSV file under Import. First start takes a few seconds while the
private database is created."

## What's new in 1.0.5 (paste into "What's new in this version")

**English**

Version 1.0.5
• A "Support Personal Finance" button at the foot of the menu opens Ko-fi, for anyone who wants to leave a tip. It unlocks nothing: every feature stays free for everyone.
• The Android app has the same option in Settings › About.

**Français**

Version 1.0.5
• Un bouton « Soutenir Personal Finance » en bas du menu ouvre Ko-fi, pour qui souhaite laisser un pourboire. Il ne débloque rien : toutes les fonctions restent gratuites pour tout le monde.
• L'application Android propose la même option dans Paramètres › À propos.

**العربية**

الإصدار 1.0.5
• زر «ادعم Personal Finance» أسفل القائمة يفتح Ko-fi لمن يرغب في ترك إكرامية. لا يفتح أي ميزة: كل الميزات تبقى مجانية للجميع.
• تطبيق Android يقدّم الخيار نفسه في الإعدادات › حول.

## What's new in 1.0.4 (paste into "What's new in this version")

**English**

Version 1.0.4
• Choose your date format in Settings › General: MM/DD/YYYY, DD/MM/YYYY or YYYY-MM-DD. Automatic follows the language.
• Date fields show and read dates in that order, whatever the Windows language, with a calendar button next to them.

**Français**

Version 1.0.4
• Choisissez le format de date dans Paramètres › Général : MM/JJ/AAAA, JJ/MM/AAAA ou AAAA-MM-JJ. Automatique suit la langue.
• Les champs de date affichent et lisent les dates dans cet ordre, quelle que soit la langue de Windows, avec un bouton calendrier à côté.

**العربية**

الإصدار 1.0.4
• اختر صيغة التاريخ من الإعدادات › عام: MM/DD/YYYY أو DD/MM/YYYY أو YYYY-MM-DD. «تلقائي» يتبع اللغة.
• حقول التاريخ تعرض التواريخ وتقرؤها بهذا الترتيب مهما كانت لغة Windows، مع زر تقويم بجانبها.

## What's new in 1.0.3 (paste into "What's new in this version")

**English**

Version 1.0.3
• One soft colour backdrop behind the whole app, with the page shown as frosted glass over it.
• Income and expenses are drawn in the lime and pink of the net-worth card.
• "Month by month" is now called "Monthly budget".
• Switching between light and dark mode grows as a circle from the theme button.
• No more classic scrollbar along the window edge.
• Phone: the net-worth card has the same shapes as on the PC, the same backdrop is behind every screen, and screens fade smoothly into each other.

**Français**

Version 1.0.3
• Un seul fond aux couleurs douces derrière toute l'application, avec la page en verre dépoli par-dessus.
• Les revenus et les dépenses prennent le vert citron et le rose de la carte du patrimoine.
• « Mois par mois » s'appelle maintenant « Budget mensuel ».
• Le passage entre mode clair et mode sombre s'étend en cercle depuis le bouton de thème.
• Plus de barre de défilement classique le long de la fenêtre.
• Téléphone : la carte du patrimoine a les mêmes formes que sur le PC, le même fond est derrière chaque écran, et les écrans s'enchaînent en fondu.

**العربية**

الإصدار 1.0.3
• خلفية واحدة بألوان هادئة خلف التطبيق كله، والصفحة تظهر فوقها كزجاج مصنفر.
• الدخل والمصاريف يظهران بالأخضر الليموني والوردي من بطاقة صافي الثروة.
• «شهراً بشهر» أصبح اسمه «الميزانية الشهرية».
• التبديل بين الوضع الفاتح والداكن يتسع كدائرة من زر المظهر.
• لا مزيد من شريط التمرير التقليدي على حافة النافذة.
• الهاتف: بطاقة صافي الثروة بنفس أشكال الحاسوب، ونفس الخلفية خلف كل شاشة، والشاشات تنتقل بتلاشٍ ناعم.

## What's new in 1.0.2 (paste into "What's new in this version")

**English**

Version 1.0.2
• Big amounts always fit their tiles, whatever the window size.
• Tables fit their cards; a soft fade shows when more columns are to the side.
• Rows of tiles fill evenly, and charts with few months get slimmer, rounded bars.
• Pages slide in softly, buttons respond to a press and errors get noticed.
• A calmer backdrop behind the app.

**Français**

Version 1.0.2
• Les gros montants tiennent toujours dans leur tuile, quelle que soit la taille de la fenêtre.
• Les tableaux tiennent dans leur carte ; un léger fondu indique d'autres colonnes à côté.
• Les rangées de tuiles se remplissent régulièrement, et les graphiques de quelques mois ont des barres plus fines et arrondies.
• Les pages glissent en douceur, les boutons réagissent au clic et les erreurs se remarquent.
• Un arrière-plan plus calme.

**العربية**

الإصدار 1.0.2
• المبالغ الكبيرة تتسع دائمًا داخل بطاقاتها مهما كان حجم النافذة.
• الجداول تتسع داخل بطاقاتها، وتلاشٍ خفيف يدل على وجود أعمدة أخرى جانبًا.
• صفوف البطاقات تمتلئ بالتساوي، والرسوم البيانية لأشهر قليلة أصبحت بأعمدة أنحف ومستديرة.
• الصفحات تنزلق بلطف، والأزرار تستجيب للضغط، والأخطاء تلفت الانتباه.
• خلفية أهدأ للتطبيق.

## What's new in 1.0.1 (paste into "What's new in this version")

**English**

Version 1.0.1
• New name: Personal Finance.
• One calm indigo look in light and dark mode, the same on the phone, with softer chart colours.
• Shorter menu: pages are grouped under Money, Planning and Reports & insights.
• Figures count up and charts move smoothly when they change.
• The user guide is now in Settings › About.
• Android: scanning a receipt works again.

**Français**

Version 1.0.1
• Nouveau nom : Personal Finance.
• Un seul look indigo, calme, en mode clair et sombre, le même sur le téléphone, avec des graphiques aux couleurs plus douces.
• Menu plus court : les pages sont regroupées sous Argent, Planification et Rapports et analyses.
• Les montants s'animent et les graphiques changent en douceur.
• Le guide d'utilisation se trouve maintenant dans Paramètres › À propos.
• Android : le scan des tickets fonctionne de nouveau.

**العربية**

الإصدار 1.0.1
• اسم جديد: Personal Finance.
• مظهر نيلي هادئ واحد في الوضعين الفاتح والداكن، وهو نفسه على الهاتف، مع ألوان أهدأ للرسوم البيانية.
• قائمة أقصر: الصفحات مجمّعة تحت المال والتخطيط والتقارير والتحليلات.
• الأرقام تتحرك عند ظهورها والرسوم البيانية تتغير بسلاسة.
• دليل الاستخدام موجود الآن في الإعدادات › حول.
• أندرويد: مسح الإيصالات يعمل من جديد.

## 3. Store listing: English

**Product name:** Personal Finance : Budget Planner (reserved in Partner Center; "Personal Finance" alone is taken)

**Short description (≤ 100):** Budgets, investments and cash-flow forecasts.
Private: your data stays on your PC.

**Description:**

Personal Finance brings all your money together in one native
Windows 11 app, without an account and without the cloud.

• Accounts in any currency: checking, savings, cash, cards, investments and
loans, converted to the currency you report in.
• Import bank statements (CSV) from any bank. Personal Finance remembers each format and
learns your categories from the transactions you categorise yourself.
• Bills & recurring payments: rent, salary and subscriptions post themselves
on the due date, and Windows reminds you before they are due.
• Budgets and savings goals with progress and projections.
• Investments with prices from Yahoo Finance and
CoinGecko (no keys needed), money-weighted and
time-weighted returns, dividends and target allocation.
• Cash-flow forecast with probability bands, built from your own history.
• Insights: unusual expenses, subscriptions, category changes.
• Monthly PDF report, Excel export and net-worth history.
• Windows Hello app lock, automatic backups, light and dark mode.
• English, French and Arabic.

Your data is stored in a private database on your PC. Personal Finance has no ads, no
tracking and no account. Source code: github.com/MrBlizo/personal-finance-intelligence

**Features (up to 20):**
- Multi-currency accounts with automatic exchange rates
- CSV import with presets and duplicate detection
- Categories learned from your own history
- Recurring payments that post themselves
- Bill reminders as Windows notifications
- Budgets with month-end projection
- Savings goals linked to accounts
- Investment tracking with XIRR and time-weighted return
- Target allocation and rebalancing amounts
- Cash-flow forecast with probability bands
- Spending insights
- Monthly PDF report and Excel export
- Windows Hello app lock
- Automatic backups and restore
- Works offline; no account

**Search terms (up to 7):** budget, personal finance, expense tracker,
investment tracker, cash flow, net worth, money manager

**Copyright:** © 2026 Ibrahim (MrBlizo)

## 4. Store listing: Français

**Description courte :** Budgets, placements et prévisions de trésorerie.
Privé : vos données restent sur votre PC.

**Description :**

Personal Finance réunit tout votre argent dans une application
Windows 11 native, sans compte et sans cloud.

• Comptes dans toutes les devises : courant, épargne, espèces, cartes,
placements et prêts, convertis dans votre devise de référence.
• Import des relevés bancaires (CSV) de n'importe quelle banque. Personal Finance retient
chaque format et apprend vos catégories à partir de celles que vous
attribuez vous-même.
• Factures et paiements récurrents : loyer, salaire et abonnements se
comptabilisent seuls à l'échéance, et Windows vous les rappelle à l'avance.
• Budgets et objectifs d'épargne avec suivi et projections.
• Placements avec cours Yahoo Finance et CoinGecko (sans clé),
rendements pondérés par les
capitaux et dans le temps, dividendes et répartition cible.
• Prévision de trésorerie avec intervalles de probabilité.
• Analyses : dépenses inhabituelles, abonnements, variations par catégorie.
• Rapport mensuel PDF, export Excel et évolution du patrimoine.
• Verrouillage Windows Hello, sauvegardes automatiques, mode clair et sombre.
• Français, anglais et arabe.

Vos données sont stockées dans une base privée sur votre PC. Sans publicité,
sans pistage, sans compte.

**Mots-clés :** budget, finances personnelles, suivi des dépenses,
placements, trésorerie, patrimoine, gestion d'argent

## 5. Store listing: العربية

**وصف قصير:** الميزانيات والاستثمارات وتوقعات التدفق النقدي. خاص: بياناتك
تبقى على حاسوبك.

**الوصف:**

يجمع Personal Finance كل أموالك في تطبيق Windows 11 أصلي، بلا
حساب وبلا سحابة.

• حسابات بأي عملة: جارية، ادخار، نقد، بطاقات، استثمارات وقروض، محوّلة إلى
عملة التقارير التي تختارها.
• استيراد كشوف الحسابات البنكية (CSV) من أي بنك. يتذكر Personal Finance صيغة كل ملف
ويتعلم فئاتك من المعاملات التي تصنفها بنفسك.
• الفواتير والدفعات المتكررة: الإيجار والراتب والاشتراكات تُسجَّل تلقائياً
في موعدها، ويذكّرك Windows قبل استحقاقها.
• ميزانيات وأهداف ادخار مع التقدم والتوقعات.
• استثمارات بأسعار من Yahoo Finance وCoinGecko (دون مفاتيح)، عائد مرجّح بالأموال وزمنياً،
توزيعات الأرباح والتوزيع المستهدف.
• توقع التدفق النقدي مع نطاقات احتمالية.
• تحليلات: مصاريف غير عادية، اشتراكات، تغيرات حسب الفئة.
• تقرير شهري PDF وتصدير Excel وتطور صافي الثروة.
• قفل Windows Hello، نسخ احتياطي تلقائي، وضع فاتح وداكن.
• العربية والفرنسية والإنجليزية.

تُحفظ بياناتك في قاعدة بيانات خاصة على حاسوبك. بلا إعلانات وبلا تتبع وبلا
حساب.

**كلمات البحث:** ميزانية، مالية شخصية، تتبع المصاريف، استثمار، تدفق نقدي،
صافي الثروة، إدارة المال

## 6. Screenshots (required: at least 1, recommended 4–6)

1366×768 or larger, PNG. Use demo data (no real finances):
Home, Transactions, Investments (Performance tab), Bills & recurring,
Reports, Settings. Optional: one in Arabic and one in dark mode.
The 1.0 (Expressive) set is in `packaging/store-screenshots-1.0/{en,fr,ar}/`; upload each language to its own listing. The 0.9 set is in `packaging/store-screenshots-0.9/`.
