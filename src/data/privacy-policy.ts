import type { Locale } from "../i18n";

/**
 * Privacy policy text. Facts here describe how Rawafid and the Rawafid Shipping app for Shopify
 * actually handle data; update them together with the product. `{email}` becomes a mailto link.
 */

export type PolicyBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };

export interface PolicySection {
  id: string;
  title: string;
  blocks: PolicyBlock[];
}

export interface PrivacyPolicy {
  title: string;
  description: string;
  updatedLabel: string;
  /** ISO date of the last change. */
  updated: string;
  intro: string[];
  tocTitle: string;
  sections: PolicySection[];
}

const p = (text: string): PolicyBlock => ({ type: "p", text });
const ul = (...items: string[]): PolicyBlock => ({ type: "ul", items });

export const PRIVACY_UPDATED = "2026-12-04";

const en: PrivacyPolicy = {
  title: "Privacy Policy",
  description:
    "How Rawafid handles personal data in its dashboard, its public tracking page and the Rawafid Shipping app for Shopify.",
  updatedLabel: "Last updated",
  updated: PRIVACY_UPDATED,
  intro: [
    "Rawafid (“Rawafid”, “we”, “us”) runs a shipping platform for online stores in Egypt: the Rawafid dashboard, the public shipment tracking page, and the Rawafid Shipping app for Shopify. This policy explains what personal data we handle, why, who we share it with, and the choices you have.",
    "It covers two groups of people: merchants who use Rawafid, with their team members, and the merchants’ customers, whose orders we ship.",
  ],
  tocTitle: "On this page",
  sections: [
    {
      id: "who",
      title: "Who is responsible",
      blocks: [
        p(
          "For merchant accounts, Rawafid decides how the data is used and is responsible for it. For the customer details in a merchant’s orders, the merchant is responsible: we handle those details on the merchant’s behalf, to ship their orders.",
        ),
        p(
          "If you bought from a store that ships with Rawafid, the store is your first contact for questions about your order. You can also write to us.",
        ),
      ],
    },
    {
      id: "collect",
      title: "What we collect",
      blocks: [
        p("From merchants and their teams:"),
        ul(
          "Account details: name, email address, phone number and password, the company name, and the team members you invite with their roles.",
          "Store and shipping settings: pickup addresses, shipping boxes, prices, and the shipping companies you connect, including the account details or keys you give us for them.",
          "Wallet and payments: wallet balance, top-ups, cash-on-delivery settlements and other transactions. Card payments go through our payment providers (Paymob and Kashier) on their own pages; we don’t receive or store full card numbers.",
          "Messages you send us for support.",
        ),
        p(
          "About the merchants’ customers, from the merchant, the merchant’s store, or a connected platform such as Shopify:",
        ),
        ul(
          "Name, phone number and delivery address (governorate, area and street details).",
          "Order details: items, amounts, the cash-on-delivery amount and notes.",
          "Shipment details reported by the shipping company: tracking numbers, status updates, delivery attempts, returns and exchanges.",
        ),
        p("When you use our websites:"),
        ul(
          "Technical data such as IP address, browser and device type, and request logs, which we use to run and secure the service.",
          "Data your browser keeps for us (local storage) to keep you signed in and remember your language and theme. We don’t use advertising cookies or third-party analytics trackers.",
        ),
      ],
    },
    {
      id: "use",
      title: "How we use it",
      blocks: [
        ul(
          "To create orders, and to book, label, track, return and exchange shipments with the shipping companies you choose.",
          "To run your wallet, collect and settle cash-on-delivery amounts, and process payments.",
          "To show shipment progress in the dashboard and on the public tracking page, and to send you notifications.",
          "To give support, keep accounts secure, and prevent fraud and misuse.",
          "To improve Rawafid, using aggregated data that doesn’t identify anyone.",
          "To meet our legal, tax and accounting duties.",
        ),
        p("We don’t sell personal data, and we don’t use it for advertising."),
      ],
    },
    {
      id: "shopify",
      title: "The Rawafid Shipping app for Shopify",
      blocks: [
        p(
          "When a store installs the app, Shopify gives us the store’s domain and access to the data the app asks for: orders (including the customer’s name, phone number and delivery address), fulfillments, products, customers and locations. The app uses this access to send the store’s orders to Rawafid and to keep them up to date in Shopify.",
        ),
        p("The app’s own database keeps:"),
        ul(
          "the store’s domain and the access token Shopify gives the app;",
          "the store’s Rawafid key, encrypted;",
          "the store’s settings: pickup location, box, automatic sending, governorate mapping and order-number prefix;",
          "a link between each Shopify order and its Rawafid order and shipment: IDs, status, tracking number, tracking link and shipping company;",
          "a log of what the app did, kept for 90 days.",
        ),
        p(
          "The app doesn’t keep customers’ names, phone numbers or addresses in its own database. It reads them from Shopify when it sends an order, and Rawafid then keeps them as order and shipment details, as described above.",
        ),
        p(
          "In Shopify, the app creates and updates fulfillments with the tracking number and tracking link, and adds Rawafid tags to orders.",
        ),
        p("When Shopify sends a privacy request:"),
        ul(
          "Customer data request: we tell the store what we hold about that customer.",
          "Customer erasure: the app deletes its log and shipping messages for that customer’s orders. To also erase the customer’s details from Rawafid’s order and shipment records, the store can write to us (see “Your choices and rights”).",
          "Store erasure, which Shopify sends 48 hours after the app is uninstalled: the app deletes everything it holds for that store. When the app is uninstalled, it also disconnects the store from Rawafid and cancels the store’s key.",
        ),
      ],
    },
    {
      id: "tracking",
      title: "The public tracking page",
      blocks: [
        p(
          "Every shipment has a tracking link that the store can send to its customer. Anyone who has the link can see the shipment’s status and progress, the shipping company, the tracking number and the store’s name. The page doesn’t show the customer’s name, phone number or address. Links use long random codes, so they can’t be guessed.",
        ),
      ],
    },
    {
      id: "share",
      title: "Who we share it with",
      blocks: [
        ul(
          "Shipping companies the merchant chooses: the customer’s name, phone number, address and the order details they need to deliver, return or exchange the shipment.",
          "Shopify, for stores that use our Shopify app: the fulfillment, tracking and tag updates described above.",
          "Payment providers (Paymob and Kashier), to process wallet top-ups and payments.",
          "Service providers that host and run Rawafid for us: servers, databases, website hosting and email delivery. They may use the data only to provide their service to us.",
          "Authorities, when the law requires it, or to protect the rights and safety of our users or of Rawafid.",
          "A buyer or successor, if Rawafid’s business is sold or merged. This policy keeps applying to the data.",
        ),
        p(
          "Some of these providers may process data outside Egypt. When they do, we expect them to protect it as this policy describes.",
        ),
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      blocks: [
        p(
          "We use encrypted connections (HTTPS), limit access by role within each merchant account, and keep secret keys encrypted. No system is completely secure, so please use a strong password, keep it private, and tell us right away if you think your account has been misused.",
        ),
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      blocks: [
        ul(
          "Account, order, shipment and wallet data: for as long as the account is active, then for as long as tax, accounting and legal duties require, or as needed to resolve disputes.",
          "The Shopify app’s log: 90 days. Everything else the app holds for a store: until Shopify’s store erasure request, 48 hours after the app is uninstalled.",
          "Technical logs: for a short time, for security and troubleshooting.",
        ),
      ],
    },
    {
      id: "rights",
      title: "Your choices and rights",
      blocks: [
        p(
          "Depending on the law that applies to you, including Egypt’s Personal Data Protection Law (Law No. 151 of 2020), you can ask to:",
        ),
        ul(
          "see the personal data we hold about you;",
          "correct it;",
          "delete it, or limit how we use it;",
          "get a copy of it;",
          "object to how we use it, or withdraw your consent.",
        ),
        p(
          "Merchants can change most of their details in the dashboard. For anything else, write to {email}. If you are a store’s customer, you can also contact the store, since it controls your order details.",
        ),
        p(
          "We may need to confirm who you are first, and we may keep some data when the law requires it or while a shipment is still open.",
        ),
      ],
    },
    {
      id: "children",
      title: "Children",
      blocks: [
        p(
          "Rawafid is a service for businesses. It isn’t meant for children, and we don’t knowingly collect children’s data.",
        ),
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        p(
          "We may update this policy as Rawafid changes. We’ll change the date at the top, and tell merchants about important changes in the dashboard or by email.",
        ),
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      blocks: [p("Rawafid, Cairo, Egypt."), p("Email: {email}")],
    },
  ],
};

const ar: PrivacyPolicy = {
  title: "سياسة الخصوصية",
  description:
    "كيف تتعامل روافد مع البيانات الشخصية في لوحة التحكم وصفحة تتبّع الشحنات وتطبيق Rawafid Shipping على شوبيفاي.",
  updatedLabel: "آخر تحديث",
  updated: PRIVACY_UPDATED,
  intro: [
    "تدير روافد («روافد» أو «نحن») منصة شحن للمتاجر الإلكترونية في مصر، تشمل لوحة تحكم روافد، وصفحة تتبّع الشحنات العامة، وتطبيق Rawafid Shipping على شوبيفاي. توضّح هذه السياسة البيانات الشخصية التي نتعامل معها، ولماذا، ومع من نشاركها، والخيارات المتاحة لك.",
    "وهي تخص فئتين من الأشخاص: التجّار الذين يستخدمون روافد وأعضاء فرقهم، وعملاء هؤلاء التجّار الذين نشحن طلباتهم.",
  ],
  tocTitle: "محتويات الصفحة",
  sections: [
    {
      id: "who",
      title: "من المسؤول عن البيانات",
      blocks: [
        p(
          "بالنسبة لحسابات التجّار، تحدد روافد طريقة استخدام البيانات وتتحمّل مسؤوليتها. أما بيانات العملاء الموجودة في طلبات التاجر، فالتاجر هو المسؤول عنها، ونحن نتعامل معها نيابةً عنه لشحن طلباته.",
        ),
        p(
          "إذا اشتريت من متجر يشحن عبر روافد، فالمتجر هو أول جهة تتواصل معها بخصوص طلبك، ويمكنك أيضًا مراسلتنا.",
        ),
      ],
    },
    {
      id: "collect",
      title: "البيانات التي نجمعها",
      blocks: [
        p("من التجّار وفرقهم:"),
        ul(
          "بيانات الحساب: الاسم والبريد الإلكتروني ورقم الهاتف وكلمة المرور، واسم الشركة، وأعضاء الفريق الذين تدعوهم وصلاحياتهم.",
          "إعدادات المتجر والشحن: عناوين الاستلام، وصناديق الشحن، والأسعار، وشركات الشحن التي تربطها، بما في ذلك بيانات الحساب أو المفاتيح التي تعطيها لنا لهذه الشركات.",
          "المحفظة والمدفوعات: رصيد المحفظة، وعمليات الشحن، وتسويات مبالغ التحصيل عند الاستلام، وباقي المعاملات. تتم المدفوعات بالبطاقة عبر مزوّدي الدفع لدينا (Paymob وKashier) على صفحاتهم الخاصة، ولا نستلم أرقام البطاقات كاملة ولا نخزّنها.",
          "الرسائل التي ترسلها لنا لطلب الدعم.",
        ),
        p("عن عملاء التجّار، ونحصل عليها من التاجر أو من متجره أو من منصة مرتبطة مثل شوبيفاي:"),
        ul(
          "الاسم ورقم الهاتف وعنوان التوصيل (المحافظة والمنطقة وتفاصيل الشارع).",
          "تفاصيل الطلب: المنتجات والمبالغ ومبلغ التحصيل عند الاستلام والملاحظات.",
          "تفاصيل الشحنة كما تبلغنا بها شركة الشحن: أرقام التتبع، وتحديثات الحالة، ومحاولات التوصيل، والمرتجعات والاستبدال.",
        ),
        p("عند استخدامك لمواقعنا:"),
        ul(
          "بيانات تقنية مثل عنوان IP ونوع المتصفح والجهاز وسجلات الطلبات، ونستخدمها لتشغيل الخدمة وتأمينها.",
          "بيانات يحفظها متصفحك لنا (التخزين المحلي) لإبقائك مسجّلًا للدخول وتذكّر لغتك والمظهر الذي اخترته. لا نستخدم ملفات تعريف ارتباط إعلانية ولا أدوات تحليلات تابعة لجهات خارجية.",
        ),
      ],
    },
    {
      id: "use",
      title: "كيف نستخدم البيانات",
      blocks: [
        ul(
          "لإنشاء الطلبات، وحجز الشحنات وطباعة بوالصها وتتبّعها وإرجاعها واستبدالها مع شركات الشحن التي تختارها.",
          "لتشغيل محفظتك، وتحصيل مبالغ الدفع عند الاستلام وتسويتها، ومعالجة المدفوعات.",
          "لعرض تقدّم الشحنات في لوحة التحكم وعلى صفحة التتبّع العامة، وإرسال الإشعارات لك.",
          "لتقديم الدعم، وتأمين الحسابات، ومنع الاحتيال وسوء الاستخدام.",
          "لتحسين روافد باستخدام بيانات إجمالية لا تحدد هوية أي شخص.",
          "للوفاء بالتزاماتنا القانونية والضريبية والمحاسبية.",
        ),
        p("لا نبيع البيانات الشخصية، ولا نستخدمها في الإعلانات."),
      ],
    },
    {
      id: "shopify",
      title: "تطبيق Rawafid Shipping على شوبيفاي",
      blocks: [
        p(
          "عندما يثبّت متجرٌ التطبيق، يعطينا شوبيفاي نطاق المتجر وصلاحية الوصول إلى البيانات التي يطلبها التطبيق: الطلبات (بما فيها اسم العميل ورقم هاتفه وعنوان التوصيل)، والتنفيذ (Fulfillments)، والمنتجات، والعملاء، والمواقع. يستخدم التطبيق هذه الصلاحية لإرسال طلبات المتجر إلى روافد وتحديثها في شوبيفاي.",
        ),
        p("تحتفظ قاعدة بيانات التطبيق نفسه بما يلي:"),
        ul(
          "نطاق المتجر ورمز الوصول الذي يعطيه شوبيفاي للتطبيق؛",
          "مفتاح روافد الخاص بالمتجر، مشفّرًا؛",
          "إعدادات المتجر: موقع الاستلام، والصندوق، والإرسال التلقائي، وربط المحافظات، وبادئة رقم الطلب؛",
          "ربط كل طلب في شوبيفاي بطلبه وشحنته في روافد: المعرّفات والحالة ورقم التتبع ورابط التتبع وشركة الشحن؛",
          "سجلّ بما قام به التطبيق، يُحفظ لمدة 90 يومًا.",
        ),
        p(
          "لا يحتفظ التطبيق بأسماء العملاء أو أرقام هواتفهم أو عناوينهم في قاعدة بياناته. يقرأها من شوبيفاي عند إرسال الطلب، ثم تحتفظ بها روافد ضمن تفاصيل الطلب والشحنة كما هو موضّح أعلاه.",
        ),
        p(
          "في شوبيفاي، ينشئ التطبيق عمليات التنفيذ ويحدّثها برقم التتبع ورابط التتبع، ويضيف وسوم روافد إلى الطلبات.",
        ),
        p("عندما يرسل شوبيفاي طلبًا متعلقًا بالخصوصية:"),
        ul(
          "طلب بيانات عميل: نُبلغ المتجر بما نحتفظ به عن هذا العميل.",
          "طلب حذف بيانات عميل: يحذف التطبيق سجلّه ورسائل الشحن الخاصة بطلبات هذا العميل. ولحذف بيانات العميل أيضًا من سجلات الطلبات والشحنات في روافد، يمكن للمتجر مراسلتنا (راجع «خياراتك وحقوقك»).",
          "طلب حذف بيانات متجر، ويرسله شوبيفاي بعد 48 ساعة من إلغاء تثبيت التطبيق: يحذف التطبيق كل ما يحتفظ به لهذا المتجر. وعند إلغاء التثبيت، يفصل التطبيق المتجر عن روافد ويلغي مفتاحه أيضًا.",
        ),
      ],
    },
    {
      id: "tracking",
      title: "صفحة التتبّع العامة",
      blocks: [
        p(
          "لكل شحنة رابط تتبّع يمكن للمتجر إرساله إلى عميله. يستطيع أي شخص لديه الرابط رؤية حالة الشحنة ومراحلها، وشركة الشحن، ورقم التتبع، واسم المتجر. لا تعرض الصفحة اسم العميل أو رقم هاتفه أو عنوانه. وتستخدم الروابط رموزًا عشوائية طويلة، فلا يمكن تخمينها.",
        ),
      ],
    },
    {
      id: "share",
      title: "مع من نشارك البيانات",
      blocks: [
        ul(
          "شركات الشحن التي يختارها التاجر: اسم العميل ورقم هاتفه وعنوانه وتفاصيل الطلب التي تحتاجها لتوصيل الشحنة أو إرجاعها أو استبدالها.",
          "شوبيفاي، للمتاجر التي تستخدم تطبيقنا: تحديثات التنفيذ والتتبع والوسوم الموضّحة أعلاه.",
          "مزوّدو الدفع (Paymob وKashier)، لمعالجة شحن المحفظة والمدفوعات.",
          "مزوّدو الخدمات الذين يستضيفون روافد ويشغّلونها لصالحنا: الخوادم، وقواعد البيانات، واستضافة المواقع، وإرسال البريد الإلكتروني. ولا يحق لهم استخدام البيانات إلا لتقديم خدمتهم لنا.",
          "الجهات الرسمية، عندما يفرض القانون ذلك، أو لحماية حقوق مستخدمينا أو روافد وسلامتهم.",
          "مشترٍ أو خلفٌ قانوني، إذا بيع نشاط روافد أو اندمج مع غيره، وتظل هذه السياسة سارية على البيانات.",
        ),
        p(
          "قد يعالج بعض هؤلاء المزوّدين البيانات خارج مصر، وفي هذه الحالة نلزمهم بحمايتها كما تصف هذه السياسة.",
        ),
      ],
    },
    {
      id: "security",
      title: "كيف نحمي البيانات",
      blocks: [
        p(
          "نستخدم اتصالات مشفّرة (HTTPS)، ونحدّ من الوصول حسب صلاحيات كل عضو داخل حساب التاجر، ونحفظ المفاتيح السرية مشفّرة. لا يوجد نظام آمن تمامًا، لذا ننصحك باستخدام كلمة مرور قوية والحفاظ على سرّيتها، وإبلاغنا فورًا إذا اشتبهت في إساءة استخدام حسابك.",
        ),
      ],
    },
    {
      id: "retention",
      title: "مدة الاحتفاظ بالبيانات",
      blocks: [
        ul(
          "بيانات الحساب والطلبات والشحنات والمحفظة: طوال مدة نشاط الحساب، ثم للمدة التي تتطلبها الالتزامات الضريبية والمحاسبية والقانونية، أو بقدر ما يلزم لحل النزاعات.",
          "سجلّ تطبيق شوبيفاي: 90 يومًا. وباقي ما يحتفظ به التطبيق لكل متجر: حتى طلب شوبيفاي لحذف بيانات المتجر، بعد 48 ساعة من إلغاء تثبيت التطبيق.",
          "السجلات التقنية: لفترة قصيرة، لأغراض الأمان وحل المشكلات.",
        ),
      ],
    },
    {
      id: "rights",
      title: "خياراتك وحقوقك",
      blocks: [
        p(
          "بحسب القانون الذي ينطبق عليك، ومنه قانون حماية البيانات الشخصية المصري (القانون رقم 151 لسنة 2020)، يحق لك أن تطلب:",
        ),
        ul(
          "الاطلاع على البيانات الشخصية التي نحتفظ بها عنك؛",
          "تصحيحها؛",
          "حذفها، أو تقييد طريقة استخدامها؛",
          "الحصول على نسخة منها؛",
          "الاعتراض على طريقة استخدامها، أو سحب موافقتك.",
        ),
        p(
          "يستطيع التجّار تعديل معظم بياناتهم من لوحة التحكم، ولأي طلب آخر راسلنا على {email}. وإذا كنت عميلًا لأحد المتاجر، يمكنك أيضًا التواصل مع المتجر، لأنه المسؤول عن تفاصيل طلبك.",
        ),
        p(
          "قد نحتاج إلى التحقق من هويتك أولًا، وقد نحتفظ ببعض البيانات إذا فرض القانون ذلك أو طالما الشحنة لم تكتمل بعد.",
        ),
      ],
    },
    {
      id: "children",
      title: "الأطفال",
      blocks: [
        p("روافد خدمة موجّهة للأعمال، وليست مخصصة للأطفال، ولا نجمع بيانات الأطفال عن علم."),
      ],
    },
    {
      id: "changes",
      title: "التغييرات على هذه السياسة",
      blocks: [
        p(
          "قد نحدّث هذه السياسة مع تطوّر روافد. سنغيّر التاريخ في أعلى الصفحة، ونُبلغ التجّار بالتغييرات المهمة عبر لوحة التحكم أو البريد الإلكتروني.",
        ),
      ],
    },
    {
      id: "contact",
      title: "تواصل معنا",
      blocks: [p("روافد، القاهرة، مصر."), p("البريد الإلكتروني: {email}")],
    },
  ],
};

const policies: Record<Locale, PrivacyPolicy> = { ar, en };

export function getPrivacyPolicy(locale: Locale): PrivacyPolicy {
  return policies[locale];
}
