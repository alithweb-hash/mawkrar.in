/**
 * إعدادات Firebase والبيانات الافتراضية لموقع الجمعية العلمية الجيوتقنية العراقية
 *
 * لتفعيل الربط السحابي الحقيقي:
 * 1. أنشئ مشروعاً في https://console.firebase.google.com/
 * 2. فعّل Authentication (Email/Password) و Cloud Firestore
 * 3. استبدل القيم التالية ببيانات مشروعك من Project Settings > Your apps
 */
window.ISGS_FIREBASE_CONFIG = {
    apiKey: "AIzaSyA62zi5sk3wmiSFvrfIqIhXFh5Brs1M8uA",
    authDomain: "mawkkarar.firebaseapp.com",
    projectId: "mawkkarar",
    storageBucket: "mawkkarar.firebasestorage.app",
    messagingSenderId: "308637082707",
    appId: "1:308637082707:web:7a76f300673f35daa952a6",
    measurementId: "G-97LBFN5DN0"
};

window.ISGS_LOCAL_STORAGE_KEY = "isgs_site_data_v1";

window.ISGS_DEFAULT_DATA = {
    settings: {
        siteName: "الجمعية العلمية الجيوتقنية العراقية",
        siteTagline: "العلم والمعرفة لأسس أكثر أمانًا",
        topMeta: "منذ 2001 · بغداد، العراق",
        heroEyebrow: "الجمعية العلمية الجيوتقنية العراقية",
        heroTitle: "العلم والخبرة لأسس أكثر أمانًا.",
        heroSubtitle: "منذ عام 2001، نجمع الباحثين والمهندسين لتطوير ميكانيك التربة وهندسة الأسس ودعم بنى تحتية آمنة ومستدامة في العراق.",
        heroPrimaryText: "المؤتمر الدولي السادس ←",
        heroPrimaryLink: "https://icge-iraq.uobaghdad.edu.iq/",
        heroCredit: "من أرشيف الجمعية · المؤتمر الدولي الخامس 2025",
        aboutHeading: "معرفة علمية لأسس أكثر أمانًا",
        aboutP1: "تأسست الجمعية العلمية الجيوتقنية العراقية عام 2001، وتجمع الأكاديميين والمهندسين والباحثين وطلبة الدراسات العليا لتطوير ميكانيك التربة وهندسة الأسس والممارسة الجيوتقنية في العراق.",
        aboutP2: "تدعم الجمعية تبادل المعرفة والتعاون بين الجامعات والمؤسسات والممارسين في العراق وخارجه من خلال المؤتمرات والندوات وورش العمل والنشر العلمي.",
        visionText: "الارتقاء بالهندسة الجيوتقنية في العراق من خلال البحث العلمي والابتكار وتبادل المعرفة والتطوير المهني، ودعم ممارسات آمنة ومستدامة ومرنة لخدمة البنى التحتية والمجتمع.",
        missionText: "تعزيز علم وممارسة الهندسة الجيوتقنية عبر التعليم والبحث والمؤتمرات وورش العمل والمنشورات، وبناء شراكات وطنية ودولية بين الجامعات والمؤسسات الحكومية والاستشاريين والقطاع الصناعي.",
        membershipText: "ترحب الجمعية باستفسارات الأكاديميين والمهندسين والباحثين والطلبة المهتمين بالهندسة الجيوتقنية. تواصل مع الجمعية مباشرة لمعرفة شروط العضوية الحالية وإجراءات الانضمام وفرص المشاركة.",
        contactIntro: "للاستفسار عن الأنشطة والمؤتمرات والتعاون العلمي والعضوية، تواصل معنا عبر القنوات التالية.",
        address: "الجادرية، بغداد، العراق",
        email: "mahdi_karkush@coeng.uobaghdad.edu.iq",
        phone: "+964 780 105 8893",
        facebookHandle: "@issmfe",
        facebookUrl: "https://www.facebook.com/issmfe",
        journalUrl: "https://jgeoei.com",
        journalAboutUrl: "https://jgeoei.com/index.php/jgei/about",
        journalTitle: "نافذة للبحث الهندسي وتبادل المعرفة",
        journalDesc: "مجلة الهندسة الجيوتقنية والبنى التحتية (JGEI) مجلة علمية محكّمة تصدرها الجمعية، وتغطي الهندسة الجيوتقنية والمدنية والبنى التحتية والاستدامة.",
        journalCoverTitle: "مجلة الهندسة الجيوتقنية والبنى التحتية",
        journalCoverMeta: "JGEI · تصدرها الجمعية · تأسست عام 2025",
        heroImage: "https://iqsgs.com/wp-content/uploads/2025/07/image2.jpg",
        publicationsNotice: "روابط المنشورات تفتح صفحات الناشرين الأصلية، وتبقى شروط الوصول وحقوق النشر كما يحددها كل ناشر.",
        colorPrimary: "#134e3a",
        colorDeep: "#0b3326",
        colorAccent: "#1f7a5c",
        colorGold: "#c99e42",
        colorPaper: "#f7f4eb",
        colorAltBg: "#f3f7f5"
    },
    news: [
        {
            id: "news-1",
            title: "تطبيقات تكنولوجيا الركائز في مشاريع البنى التحتية بمحافظة الأنبار",
            date: "22 تشرين الثاني 2026",
            href: "https://iqsgs.com/pile-technology-anbar-2026/",
            img: "https://iqsgs.com/wp-content/uploads/2026/11/anbar-pile-seminar-2026.jpg",
            order: 1
        },
        {
            id: "news-2",
            title: "دعوة لحضور ندوة تكنولوجيا الركائز في الأنبار",
            date: "18 تشرين الثاني 2026",
            href: "https://iqsgs.com/anbar-pile-seminar-final-invitation-2026/",
            img: "https://iqsgs.com/wp-content/uploads/2026/11/anbar-seminar-invitation-2026-11-18-509x600.jpg",
            order: 2
        },
        {
            id: "news-3",
            title: "تعديل موعد ندوة تكنولوجيا الركائز في الأنبار إلى 21 تشرين الثاني 2026",
            date: "9 تشرين الثاني 2026",
            href: "https://iqsgs.com/anbar-pile-seminar-date-change-november-2026/",
            img: "https://iqsgs.com/wp-content/uploads/2026/11/anbar-seminar-postponement-2026-11-09-600x540.jpg",
            order: 3
        },
        {
            id: "news-4",
            title: "إعلان التسجيل والمشاركة في ندوة تكنولوجيا الركائز بجامعة المعارف",
            date: "6 تشرين الثاني 2026",
            href: "https://iqsgs.com/anbar-pile-seminar-registration-november-2026/",
            img: "https://iqsgs.com/wp-content/uploads/2026/11/anbar-seminar-registration-2026-11-06-600x540.jpg",
            order: 4
        }
    ],
    conferences: [
        {
            id: "conf-2026",
            year: "2026",
            title: "المؤتمر الدولي السادس للهندسة الجيوتقنية – العراق",
            titleHref: "https://icge-iraq.uobaghdad.edu.iq/",
            meta: "جامعة بغداد · 7–8 تشرين الأول 2026",
            linkLabel: "التقرير والتفاصيل ←",
            href: "https://www.facebook.com/issmfe/posts/pfbid032K1okTgxpgS4pZAk3dqYmbtYT5JCX7KQ6cpEnQhjdrrjhW5ZjZiNp8KVdogNK1Wnl"
        },
        {
            id: "conf-2025",
            year: "2025",
            title: "المؤتمر الدولي الخامس للهندسة الجيوتقنية – العراق",
            titleHref: "https://iqsgs.com/fifth-international-conference-on-geotechnical-engineering-iraq/",
            meta: "جامعة كومار للعلوم والتكنولوجيا · السليمانية",
            linkLabel: "التقرير والتفاصيل ←",
            href: "https://iqsgs.com/fifth-international-conference-on-geotechnical-engineering-iraq/"
        },
        {
            id: "conf-2024",
            year: "2024",
            title: "المؤتمر الدولي الرابع للهندسة الجيوتقنية ومؤتمر وارث الأول للعلوم الهندسية",
            titleHref: "https://iqsgs.com/fouthr-international-conference-on-geotechnical-engineering-iraq-warith-first-international-conference-of-engineering-sciences/",
            meta: "جامعة وارث الأنبياء · 17–18 نيسان 2024",
            linkLabel: "التقرير والتفاصيل ←",
            href: "https://iqsgs.com/fouthr-international-conference-on-geotechnical-engineering-iraq-warith-first-international-conference-of-engineering-sciences/"
        },
        {
            id: "conf-2023",
            year: "2023",
            title: "المؤتمر الدولي للهندسة الجيوتقنية والطاقة – العراق",
            titleHref: "https://iqsgs.com/international-conference-on-geotechnical-engineering-and-energetic-iraq/",
            meta: "جامعة المشرق · بغداد",
            linkLabel: "التقرير والتفاصيل ←",
            href: "https://iqsgs.com/international-conference-on-geotechnical-engineering-and-energetic-iraq/"
        },
        {
            id: "conf-2022",
            year: "2022",
            title: "المؤتمر الدولي الثالث للهندسة الجيوتقنية – العراق",
            titleHref: "https://iqsgs.com/third-international-conference-geotechnical-engineering-iraq-2022/",
            meta: "جامعتا بغداد وكربلاء · 29–31 أيار 2022 · 207 بحوث مقبولة",
            linkLabel: "التقرير والصورة ←",
            href: "https://iqsgs.com/third-international-conference-geotechnical-engineering-iraq-2022/"
        },
        {
            id: "conf-2021",
            year: "2021",
            title: "المؤتمر الدولي الثاني للهندسة الجيوتقنية – العراق",
            titleHref: "https://iqsgs.com/the-second-international-conference-on-geotechnical-engineering-iraq/",
            meta: "المعهد التقني في عقرة · دهوك",
            linkLabel: "التقرير والتفاصيل ←",
            href: "https://iqsgs.com/the-second-international-conference-on-geotechnical-engineering-iraq/"
        },
        {
            id: "conf-2020",
            year: "2020",
            title: "المؤتمر الدولي الأول للهندسة الجيوتقنية – العراق",
            titleHref: "https://iqsgs.com/international-conference-on-geotechnical-engineering-iraq/",
            meta: "جامعة بغداد · بغداد",
            linkLabel: "التقرير والتفاصيل ←",
            href: "https://iqsgs.com/international-conference-on-geotechnical-engineering-iraq/"
        }
    ],
    publications: [
        {
            id: "pub-1",
            tag: "JGEI",
            title: "مجلة الهندسة الجيوتقنية والبنى التحتية",
            desc: "الموقع الرسمي لمجلة الجمعية: الأعداد المنشورة ومعلومات المؤلفين ونطاق النشر.",
            linkLabel: "زيارة المجلة ←",
            href: "https://jgeoei.com",
            order: 1
        },
        {
            id: "pub-2",
            tag: "المؤتمر الخامس · 2025",
            title: "سلسلة مؤتمرات IOP: علوم الأرض والبيئة",
            desc: "المجلد 1545: بحوث مختارة محكّمة من المؤتمر الدولي الخامس للهندسة الجيوتقنية – العراق.",
            linkLabel: "الناشر وبيانات الوقائع ←",
            href: "https://doi.org/10.1088/1755-1315/1545/1/011001",
            order: 2
        },
        {
            id: "pub-3",
            tag: "المؤتمر الرابع · 2024",
            title: "الاتجاهات الحالية في الهندسة المدنية والعلوم الهندسية 2024",
            desc: "وقائع مرتبطة بالمؤتمر، متاحة لدى الناشر Springer.",
            linkLabel: "عرض الكتاب لدى Springer ←",
            href: "https://link.springer.com/book/10.1007/978-981-97-9364-8",
            order: 3
        }
    ]
};

window.ISGSFirebaseHelper = (function () {
    function isConfigured() {
        const cfg = window.ISGS_FIREBASE_CONFIG || {};
        return Boolean(
            cfg.apiKey &&
            cfg.projectId &&
            !String(cfg.apiKey).includes("PUT_YOUR_") &&
            !String(cfg.projectId).includes("PUT_YOUR_") &&
            typeof window.firebase !== "undefined"
        );
    }

    function initApp() {
        if (!isConfigured()) return null;
        if (!window.firebase.apps.length) {
            window.firebase.initializeApp(window.ISGS_FIREBASE_CONFIG);
        }
        return {
            app: window.firebase.app(),
            auth: window.firebase.auth(),
            db: window.firebase.firestore()
        };
    }

    function cloneDefaults() {
        return JSON.parse(JSON.stringify(window.ISGS_DEFAULT_DATA));
    }

    function loadLocalData() {
        try {
            const raw = localStorage.getItem(window.ISGS_LOCAL_STORAGE_KEY);
            if (!raw) return cloneDefaults();
            const parsed = JSON.parse(raw);
            return {
                settings: Object.assign({}, window.ISGS_DEFAULT_DATA.settings, parsed.settings || {}),
                news: Array.isArray(parsed.news) ? parsed.news : cloneDefaults().news,
                conferences: Array.isArray(parsed.conferences) ? parsed.conferences : cloneDefaults().conferences,
                publications: Array.isArray(parsed.publications) ? parsed.publications : cloneDefaults().publications
            };
        } catch (err) {
            return cloneDefaults();
        }
    }

    function saveLocalData(data) {
        localStorage.setItem(window.ISGS_LOCAL_STORAGE_KEY, JSON.stringify(data));
    }

    async function fetchAllData() {
        const fb = initApp();
        if (!fb) {
            return { mode: "local", data: loadLocalData() };
        }

        try {
            const [settingsSnap, newsSnap, confSnap, pubSnap] = await Promise.all([
                fb.db.collection("site").doc("settings").get(),
                fb.db.collection("news").get(),
                fb.db.collection("conferences").get(),
                fb.db.collection("publications").get()
            ]);

            const defaults = cloneDefaults();

            const settings = settingsSnap.exists
                ? Object.assign({}, defaults.settings, settingsSnap.data())
                : defaults.settings;

            const news = !newsSnap.empty
                ? newsSnap.docs
                    .map((d) => Object.assign({ id: d.id }, d.data()))
                    .sort((a, b) => (a.order || 999) - (b.order || 999))
                : defaults.news;

            const conferences = !confSnap.empty
                ? confSnap.docs
                    .map((d) => Object.assign({ id: d.id }, d.data()))
                    .sort((a, b) => Number(b.year || 0) - Number(a.year || 0))
                : defaults.conferences;

            const publications = !pubSnap.empty
                ? pubSnap.docs
                    .map((d) => Object.assign({ id: d.id }, d.data()))
                    .sort((a, b) => (a.order || 999) - (b.order || 999))
                : defaults.publications;

            return {
                mode: "firebase",
                data: { settings, news, conferences, publications }
            };
        } catch (err) {
            console.warn("Firestore read fallback to local/default:", err);
            return { mode: "local", data: loadLocalData() };
        }
    }

    function applyThemeColors(settings) {
        if (!settings || typeof document === "undefined") return;
        const root = document.documentElement.style;
        if (settings.colorPrimary) root.setProperty("--navy", settings.colorPrimary);
        if (settings.colorDeep) root.setProperty("--deep", settings.colorDeep);
        if (settings.colorAccent) root.setProperty("--teal", settings.colorAccent);
        if (settings.colorGold) root.setProperty("--gold", settings.colorGold);
        if (settings.colorPaper) root.setProperty("--paper", settings.colorPaper);
        if (settings.colorAltBg) root.setProperty("--alt-bg", settings.colorAltBg);
    }

    return {
        isConfigured,
        initApp,
        cloneDefaults,
        loadLocalData,
        saveLocalData,
        fetchAllData,
        applyThemeColors
    };
})();
