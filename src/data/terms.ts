import type { Locale } from "../i18n";
import { p, ul, type LegalDocument } from "./legal-document";

export const TERMS_UPDATED = "2026-12-19";

const en: LegalDocument = {
  title: "Terms of Service",
  description:
    "The terms for using Rawafid: the dashboard, the Shopify app, the WooCommerce plugin and the public tracking page.",
  updatedLabel: "Last updated",
  updated: TERMS_UPDATED,
  intro: [
    "These terms apply to Rawafid (“Rawafid”, “we”, “us”): the Rawafid dashboard, the Rawafid Shipping app for Shopify, the Rawafid plugin for WooCommerce, and the public shipment tracking page. By creating an account or using any of them, you agree to these terms on behalf of yourself and the business you represent.",
    "Please read them together with our Privacy Policy, which explains how we handle personal data.",
  ],
  tocTitle: "On this page",
  sections: [
    {
      id: "service",
      title: "What Rawafid does",
      blocks: [
        p(
          "Rawafid is software for online stores. It lets you create and manage orders, connect your own accounts with shipping companies, book shipments, print labels, track deliveries, and handle returns and exchanges from one place, and it connects to stores on Shopify and WooCommerce.",
        ),
        p(
          "Rawafid is not a shipping company. We don’t pick up, carry or deliver parcels, and we don’t collect money from your customers. We may add, change or remove features and supported shipping companies over time.",
        ),
      ],
    },
    {
      id: "account",
      title: "Your account",
      blocks: [
        ul(
          "Rawafid is for businesses. You must be legally able to enter into a contract, and to act for the business you register.",
          "Give accurate details when you sign up, and keep them up to date.",
          "Keep your password private. You are responsible for everything done through your account, including by team members you invite and the roles you give them.",
          "Tell us right away at {email} if you think someone has used your account without permission.",
        ),
      ],
    },
    {
      id: "shipping",
      title: "Shipping companies",
      blocks: [
        p(
          "When you book a shipment through your own account with a shipping company, the contract to carry that shipment is between you and the shipping company. Rawafid is not a party to it.",
        ),
        ul(
          "The shipping company alone is responsible for pickup, delivery, delays, loss of or damage to shipments, and returns. Claims about a shipment go to the shipping company, under its own terms.",
          "Shipping prices and fees are set by your agreement with the shipping company. Prices and estimates shown in Rawafid are for convenience; the shipping company’s invoice is what counts.",
          "You must follow each shipping company’s terms, including its rules on what can be shipped.",
        ),
        p(
          "If you have a problem with a shipment, we’ll help by giving you the shipment details we hold, but we can’t decide claims for the shipping company.",
        ),
      ],
    },
    {
      id: "cod",
      title: "Cash on delivery",
      blocks: [
        p(
          "For shipments booked through your own accounts with shipping companies, the shipping company collects cash on delivery from your customer and pays it to you directly, under your agreement with it. Rawafid doesn’t receive, hold or transfer these amounts, and isn’t responsible for their collection or for delays in paying them out.",
        ),
        p(
          "Collection amounts and statuses shown in Rawafid come from the shipping companies and are for your information.",
        ),
      ],
    },
    {
      id: "use",
      title: "Your responsibilities",
      blocks: [
        p("When you use Rawafid, you agree to:"),
        ul(
          "ship only goods that are legal to sell and ship in Egypt, and that the shipping company accepts;",
          "give accurate order and shipment details, including the customer’s address and phone number, the contents, the weight and the amount to collect;",
          "have the right to share your customers’ details with us and with the shipping companies you choose, as described in our Privacy Policy;",
          "not misuse Rawafid: no access to other accounts, no attempts to break or overload the service, no copying or reverse engineering it, and no reselling it without our written permission.",
        ),
        p(
          "You are responsible for claims that arise from the goods you ship, the details you give, or a breach of these terms, and you will cover Rawafid’s losses from them.",
        ),
      ],
    },
    {
      id: "plans",
      title: "Plans and payment",
      blocks: [
        ul(
          "Plans and their prices are shown on our website and in the dashboard, in Egyptian pounds.",
          "Paid plans are paid from your Rawafid wallet. You add money to the wallet with a card through our payment provider, on its own page.",
          "A paid plan renews automatically at the end of each period, from your wallet balance. If the balance doesn’t cover the renewal, we keep trying for a short grace period; after that, your account moves to the free plan.",
          "You can turn off automatic renewal at any time. Your plan then stays active until the end of the period you paid for.",
          "When you change plans, the unused part of your current plan isn’t credited back.",
          "We may change plan prices. A new price applies from your next renewal, and we’ll tell you before it does.",
        ),
      ],
    },
    {
      id: "refunds",
      title: "Refunds",
      blocks: [
        p(
          "Subscription fees and wallet balance are not refundable, including when you change plans or close your account, except for compelling reasons that Rawafid accepts after reviewing each case, such as a charge made twice by mistake.",
        ),
        p("To ask for a refund for such a reason, write to {email} with the details of the charge."),
      ],
    },
    {
      id: "integrations",
      title: "Shopify and WooCommerce",
      blocks: [
        p(
          "If you connect a Shopify or WooCommerce store, your use of that platform is also governed by its own terms. Rawafid isn’t responsible for those platforms’ outages or changes. Uninstalling our app or plugin disconnects your store from Rawafid.",
        ),
      ],
    },
    {
      id: "data",
      title: "Your data",
      blocks: [
        p(
          "Your store data stays yours. You allow us to use it only to provide and improve Rawafid, as described in our Privacy Policy. For your customers’ details, you are responsible for them, and we handle them on your behalf to ship your orders.",
        ),
      ],
    },
    {
      id: "ip",
      title: "Rawafid’s rights",
      blocks: [
        p(
          "Rawafid, its software, design and brand belong to us. These terms give you the right to use Rawafid for your business while your account is active, and nothing more. If you send us suggestions, we may use them without any obligation to you.",
        ),
      ],
    },
    {
      id: "availability",
      title: "Availability",
      blocks: [
        p(
          "We work to keep Rawafid available at all times, but we can’t promise it will never be interrupted. We may pause it for maintenance, and parts of it depend on services we don’t control, such as the shipping companies’ systems, payment providers, Shopify and WooCommerce.",
        ),
      ],
    },
    {
      id: "liability",
      title: "Limits of our responsibility",
      blocks: [
        p(
          "Rawafid is provided as it is and as available. To the extent the law allows:",
        ),
        ul(
          "we aren’t responsible for what shipping companies, payment providers or store platforms do or fail to do;",
          "we aren’t responsible for lost profits, lost sales, or other indirect losses;",
          "our total responsibility for any claim is limited to the amount you paid Rawafid in the three months before the event that led to it.",
        ),
      ],
    },
    {
      id: "termination",
      title: "Suspension and closing an account",
      blocks: [
        p("You can stop using Rawafid and ask us to close your account at any time by writing to {email}."),
        p(
          "We may suspend or close an account that breaks these terms, is used for fraud or illegal activity, or when the law requires it. Where we can, we’ll tell you first and give you a chance to fix the problem.",
        ),
        p(
          "When an account is closed, access to it ends. Shipments already booked stay with the shipping companies. The remaining subscription and wallet balance are handled as described under “Refunds”, and data is kept as described in our Privacy Policy.",
        ),
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      blocks: [
        p(
          "We may update these terms as Rawafid changes. We’ll change the date at the top and tell merchants about important changes in the dashboard or by email. If you keep using Rawafid after a change takes effect, you accept the updated terms.",
        ),
      ],
    },
    {
      id: "law",
      title: "Governing law",
      blocks: [
        p(
          "These terms are governed by the laws of Egypt. We’ll try to settle any disagreement with you directly first; if we can’t, the courts of Cairo will decide it.",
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

const ar: LegalDocument = {
  title: "الشروط والأحكام",
  description: "شروط استخدام روافد: لوحة التحكم، وتطبيق شوبيفاي، وإضافة ووكومرس، وصفحة تتبّع الشحنات.",
  updatedLabel: "آخر تحديث",
  updated: TERMS_UPDATED,
  intro: [
    "تنطبق هذه الشروط على روافد («روافد» أو «نحن»): لوحة تحكم روافد، وتطبيق Rawafid Shipping على شوبيفاي، وإضافة روافد على ووكومرس، وصفحة تتبّع الشحنات العامة. بإنشائك حسابًا أو استخدامك لأيٍّ منها، فإنك توافق على هذه الشروط عن نفسك وعن النشاط التجاري الذي تمثّله.",
    "يُرجى قراءتها مع سياسة الخصوصية، التي توضّح كيف نتعامل مع البيانات الشخصية.",
  ],
  tocTitle: "محتويات الصفحة",
  sections: [
    {
      id: "service",
      title: "ما تقدّمه روافد",
      blocks: [
        p(
          "روافد برنامج للمتاجر الإلكترونية، يتيح لك إنشاء الطلبات وإدارتها، وربط حساباتك الخاصة لدى شركات الشحن، وحجز الشحنات، وطباعة البوالص، وتتبّع التوصيل، وإدارة المرتجعات والاستبدال من مكان واحد، كما يرتبط بالمتاجر على شوبيفاي وووكومرس.",
        ),
        p(
          "روافد ليست شركة شحن؛ فنحن لا نستلم الطرود ولا ننقلها ولا نوصّلها، ولا نحصّل أموالًا من عملائك. وقد نضيف مزايا أو شركات شحن مدعومة أو نغيّرها أو نوقفها مع الوقت.",
        ),
      ],
    },
    {
      id: "account",
      title: "حسابك",
      blocks: [
        ul(
          "روافد موجّهة للأعمال. يجب أن تكون أهلًا قانونًا للتعاقد، ومخوّلًا بالتصرّف عن النشاط التجاري الذي تسجّله.",
          "قدّم بيانات صحيحة عند التسجيل، وحافظ على تحديثها.",
          "حافظ على سرّية كلمة المرور. أنت مسؤول عن كل ما يتم من خلال حسابك، بما في ذلك ما يقوم به أعضاء الفريق الذين تدعوهم والصلاحيات التي تمنحها لهم.",
          "أبلغنا فورًا على {email} إذا اشتبهت في أن أحدًا استخدم حسابك دون إذن.",
        ),
      ],
    },
    {
      id: "shipping",
      title: "شركات الشحن",
      blocks: [
        p(
          "عندما تحجز شحنة من خلال حسابك الخاص لدى إحدى شركات الشحن، يكون عقد نقل هذه الشحنة بينك وبين شركة الشحن، ولا تكون روافد طرفًا فيه.",
        ),
        ul(
          "شركة الشحن وحدها مسؤولة عن الاستلام والتوصيل والتأخير، وعن ضياع الشحنات أو تلفها، وعن المرتجعات. وتُوجَّه أي مطالبة تخص شحنة إلى شركة الشحن وفق شروطها.",
          "تحدّد أسعارَ الشحن ورسومَه اتفاقيتُك مع شركة الشحن. والأسعار والتقديرات المعروضة في روافد للتسهيل فقط، والمعتمد هو فاتورة شركة الشحن.",
          "عليك الالتزام بشروط كل شركة شحن، ومنها قواعدها بشأن ما يجوز شحنه.",
        ),
        p(
          "إذا واجهتك مشكلة في شحنة، سنساعدك بتزويدك بتفاصيل الشحنة المتوفرة لدينا، لكننا لا نستطيع البتّ في المطالبات نيابةً عن شركة الشحن.",
        ),
      ],
    },
    {
      id: "cod",
      title: "الدفع عند الاستلام",
      blocks: [
        p(
          "في الشحنات المحجوزة من خلال حساباتك الخاصة لدى شركات الشحن، تحصّل شركة الشحن مبلغ الدفع عند الاستلام من عميلك وتحوّله إليك مباشرةً وفق اتفاقيتك معها. ولا تستلم روافد هذه المبالغ ولا تحتفظ بها ولا تحوّلها، وليست مسؤولة عن تحصيلها أو عن التأخر في صرفها.",
        ),
        p("مبالغ التحصيل وحالاته المعروضة في روافد مصدرها شركات الشحن، وهي للعلم فقط."),
      ],
    },
    {
      id: "use",
      title: "مسؤولياتك",
      blocks: [
        p("عند استخدامك لروافد، فإنك توافق على:"),
        ul(
          "ألّا تشحن إلا بضائع يجوز بيعها وشحنها قانونًا في مصر، وتقبلها شركة الشحن؛",
          "تقديم بيانات صحيحة للطلبات والشحنات، ومنها عنوان العميل ورقم هاتفه، ومحتوى الشحنة، ووزنها، والمبلغ المطلوب تحصيله؛",
          "أن يكون لك الحق في مشاركة بيانات عملائك معنا ومع شركات الشحن التي تختارها، كما توضّح سياسة الخصوصية؛",
          "عدم إساءة استخدام روافد: لا دخول إلى حسابات الآخرين، ولا محاولات لتعطيل الخدمة أو إثقالها، ولا نسخها أو تفكيكها، ولا إعادة بيعها دون إذن كتابي منّا.",
        ),
        p(
          "أنت مسؤول عن أي مطالبات تنشأ عن البضائع التي تشحنها، أو البيانات التي تقدّمها، أو مخالفتك لهذه الشروط، وتتحمّل ما يلحق بروافد من خسائر بسببها.",
        ),
      ],
    },
    {
      id: "plans",
      title: "الباقات والدفع",
      blocks: [
        ul(
          "الباقات وأسعارها معروضة على موقعنا وفي لوحة التحكم، بالجنيه المصري.",
          "تُدفع الباقات المدفوعة من محفظتك في روافد. وتشحن المحفظة بالبطاقة عبر مزوّد الدفع لدينا، على صفحته الخاصة.",
          "تتجدّد الباقة المدفوعة تلقائيًا في نهاية كل فترة من رصيد محفظتك. وإذا لم يكفِ الرصيد للتجديد، نعيد المحاولة خلال مهلة قصيرة، وبعدها ينتقل حسابك إلى الباقة المجانية.",
          "يمكنك إيقاف التجديد التلقائي في أي وقت، وتظل باقتك سارية حتى نهاية الفترة التي دفعت ثمنها.",
          "عند تغيير الباقة، لا يُرَدّ الجزء غير المستخدم من باقتك الحالية.",
          "قد نغيّر أسعار الباقات. ويُطبَّق السعر الجديد من التجديد التالي، وسنبلغك قبل ذلك.",
        ),
      ],
    },
    {
      id: "refunds",
      title: "الاسترداد",
      blocks: [
        p(
          "رسوم الاشتراك ورصيد المحفظة غير قابلة للاسترداد، بما في ذلك عند تغيير الباقة أو إغلاق الحساب، إلا لأسباب قهرية تقبلها روافد بعد مراجعة كل حالة، مثل خصم المبلغ مرتين بالخطأ.",
        ),
        p("لطلب الاسترداد لسبب من هذه الأسباب، راسلنا على {email} مع تفاصيل العملية."),
      ],
    },
    {
      id: "integrations",
      title: "شوبيفاي وووكومرس",
      blocks: [
        p(
          "إذا ربطت متجرًا على شوبيفاي أو ووكومرس، يخضع استخدامك لتلك المنصة لشروطها الخاصة أيضًا. ولا تتحمّل روافد مسؤولية أعطال هذه المنصات أو تغييراتها. وإلغاء تثبيت تطبيقنا أو إضافتنا يفصل متجرك عن روافد.",
        ),
      ],
    },
    {
      id: "data",
      title: "بياناتك",
      blocks: [
        p(
          "بيانات متجرك ملكك، وتسمح لنا باستخدامها فقط لتقديم روافد وتحسينها، كما توضّح سياسة الخصوصية. أما بيانات عملائك، فأنت المسؤول عنها، ونحن نتعامل معها نيابةً عنك لشحن طلباتك.",
        ),
      ],
    },
    {
      id: "ip",
      title: "حقوق روافد",
      blocks: [
        p(
          "روافد وبرمجياتها وتصميمها وعلامتها التجارية ملك لنا. وتمنحك هذه الشروط حق استخدام روافد لنشاطك التجاري طوال مدة نشاط حسابك، لا أكثر. وإذا أرسلت لنا اقتراحات، يحق لنا استخدامها دون أي التزام تجاهك.",
        ),
      ],
    },
    {
      id: "availability",
      title: "إتاحة الخدمة",
      blocks: [
        p(
          "نعمل على إبقاء روافد متاحة طوال الوقت، لكن لا يمكننا أن نضمن عدم انقطاعها أبدًا. فقد نوقفها مؤقتًا للصيانة، وتعتمد أجزاء منها على خدمات لا نتحكم فيها، مثل أنظمة شركات الشحن ومزوّدي الدفع وشوبيفاي وووكومرس.",
        ),
      ],
    },
    {
      id: "liability",
      title: "حدود مسؤوليتنا",
      blocks: [
        p("تُقدَّم روافد بحالتها وبحسب إتاحتها. وفي الحدود التي يسمح بها القانون:"),
        ul(
          "لا نتحمّل مسؤولية ما تفعله شركات الشحن أو مزوّدو الدفع أو منصات المتاجر أو ما تقصّر فيه؛",
          "لا نتحمّل مسؤولية الأرباح أو المبيعات الفائتة، أو أي خسائر غير مباشرة؛",
          "لا تتجاوز مسؤوليتنا الإجمالية عن أي مطالبة المبلغَ الذي دفعته لروافد خلال الأشهر الثلاثة السابقة للواقعة التي نشأت عنها.",
        ),
      ],
    },
    {
      id: "termination",
      title: "إيقاف الحساب وإغلاقه",
      blocks: [
        p("يمكنك التوقف عن استخدام روافد وطلب إغلاق حسابك في أي وقت بمراسلتنا على {email}."),
        p(
          "قد نوقف أو نغلق الحساب الذي يخالف هذه الشروط، أو يُستخدم في الاحتيال أو في نشاط غير قانوني، أو إذا فرض القانون ذلك. وكلما أمكن، سنبلغك أولًا ونمنحك فرصة لإصلاح المشكلة.",
        ),
        p(
          "عند إغلاق الحساب، ينتهي الوصول إليه. وتبقى الشحنات المحجوزة بالفعل لدى شركات الشحن. ويُعامَل المتبقي من الاشتراك ورصيد المحفظة كما هو موضّح في «الاسترداد»، وتُحفظ البيانات كما توضّح سياسة الخصوصية.",
        ),
      ],
    },
    {
      id: "changes",
      title: "التغييرات على هذه الشروط",
      blocks: [
        p(
          "قد نحدّث هذه الشروط مع تطوّر روافد. سنغيّر التاريخ في أعلى الصفحة، ونُبلغ التجّار بالتغييرات المهمة عبر لوحة التحكم أو البريد الإلكتروني. واستمرارك في استخدام روافد بعد سريان التغيير يعني موافقتك على الشروط المحدّثة.",
        ),
      ],
    },
    {
      id: "law",
      title: "القانون الواجب التطبيق",
      blocks: [
        p(
          "تخضع هذه الشروط لقوانين جمهورية مصر العربية. وسنحاول أولًا حل أي خلاف معك وديًّا، فإن تعذّر ذلك، تختص محاكم القاهرة بالفصل فيه.",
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

const terms: Record<Locale, LegalDocument> = { ar, en };

export function getTerms(locale: Locale): LegalDocument {
  return terms[locale];
}
