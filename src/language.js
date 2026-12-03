const translations = {
    en: {
        "title.home": "amadeonesi",
        "title.about": "amadeonesi - about me",
        "title.files": "amadeonesi - files",
        "title.projects": "amadeonesi - projects",
        "title.onion": "amadeonesi - The Onion",
        "title.cutegit": "CuteGit - amadeonesi",
        "title.history": "Cold War - History project",
        "common.backHome": "Back to home",
        "common.home": "home",
        "home.about": "about me",
        "home.projects": "projects",
        "home.files": "files",
        "home.history": "history project",
        "home.cutefish": "Cutefish apps",
        "about.heading": "about me",
        "about.bio": "My name is Amadeo Nesi. I am obsessed with obsolete technology.",
        "about.email": "Email",
        "files.heading": "files",
        "files.intro": "A collection of useful files, categorized by operating system and architecture.",
        "files.linux": "Linux software (tested only on Debian)",
        "files.windows": "Software for Windows ARM32/ARMv7 (Windows RT and 10)",
        "projects.heading": "projects",
        "projects.intro": "I do not have many projects yet, but here are a few interesting ones.",
        "onion.heading": "The Onion",
        "cutegit.tagline": "A native Git client for Cutefish.",
        "cutegit.description": "CuteGit is a desktop Git client inspired by the GitHub Desktop workflow and built with cutefish-toolkit. It is a native C++20 application for Wayland: it does not use Electron, and its GitHub web panel is optional.",
        "cutegit.downloads": "Downloads",
        "cutegit.features": "Features",
        "cutegit.feature1": "Open a local repository, clone an existing one, or create a new repository.",
        "cutegit.feature2": "Review changed files and diffs, then stage or unstage changes.",
        "cutegit.feature3": "Write a commit summary and description, then commit to the current branch.",
        "cutegit.feature4": "Browse commit history and inspect each commit's changes.",
        "cutegit.feature5": "Switch or create branches, and fetch, pull, or push.",
        "cutegit.feature6": "Configure the origin remote and manage multiple GitHub accounts.",
        "cutegit.feature7": "Search GitHub repositories and clone them from the app.",
        "cutegit.feature8": "Browse recent repositories and reopen the last one.",
        "cutegit.feature9": "Use the optional embedded GitHub panel with navigation controls.",
        "cutegit.feature10": "Follow Cutefish light and dark themes.",
        "cutegit.build": "Build",
        "cutegit.buildIntro": "Install cutefish-toolkit and prepare the dependencies with the project scripts. On Debian 13:",
        "cutegit.package": "To build an installable package, run scripts/package-deb.sh. The package is written to dist/.",
        "cutegit.runtime": "The app opens a Wayland window and runs in a Cutefish session. The embedded web panel requires the optional WebKit package; without it, the link opens GitHub in your browser.",
        "cutegit.disclaimer": "CuteGit is independent and is not affiliated with or endorsed by GitHub. BSD-3-Clause license.",
        "history.navTitle": "the cold war (history project)",
        "history.nav1": "1. cold war",
        "history.nav2": "2. May 1968",
        "history.nav3": "3. Vietnam",
        "history.nav4": "4. past and present",
        "history.nav5": "5. conclusion",
        "history.navSources": "sources",
        "history.title": "the cold war",
        "history.byline": "by Amadeo Nesi",
        "history.screen1": "screen 1",
        "history.context": "the context: the cold war",
        "history.what": "what was it?",
        "history.whatText": "a political, ideological, and military confrontation (1945–1991) without direct armed conflict between superpowers, due to the fear of nuclear destruction.",
        "history.bipolar": "a bipolar world",
        "history.bipolarText": "the world was divided into two blocs: the capitalist West (US) and the communist East (USSR).",
        "history.culture": "culture and daily life",
        "history.cultureText": "the cold war shaped cinema, the space race, and everyday life. it led many young people to reject nuclear fear and consumerism, at least temporarily.",
        "history.image1": "Stalin farming aura, Truman dressed like a nerd, and Churchill constantly two minutes away from a heart attack",
        "history.screen2": "screen 2",
        "history.mayTitle": "event: May 1968 in France",
        "history.mayDate": "date and place: May and June 1968, Paris, France.",
        "history.mayPeople": "participants: university students and millions of workers taking part in a general strike.",
        "history.mayCauses": "causes: Charles de Gaulle's authoritarianism, rigid education, rejection of consumerism, and opposition to imperialism.",
        "history.mayDemands": "demands: education reform, individual freedoms, self-management, and better wages.",
        "history.mayOutcome": "response and consequences: initial police repression, negotiations in the Grenelle Agreements, and an irreversible cultural shift in French society.",
        "history.image2": "a wall in May 1968, painted with “be realistic, demand the impossible.”",
        "history.screen3": "screen 3",
        "history.vietnamTitle": "the movement against the Vietnam War",
        "history.vietnamActors": "issue and participants: the movement denounced US military intervention, civilian bombings, and the draft. students, artists, and peace activists took part.",
        "history.vietnamDemands": "demands: immediate troop withdrawal, Vietnam's self-determination, conscientious objection, and reduced military spending.",
        "history.vietnamActions": "actions and achievements: mass marches, draft-card burnings, and festivals such as Woodstock. the movement weakened public support for the war and helped force the US withdrawal in 1973.",
        "history.image3": "a group of Vietnamese people hiding in the mud from US soldiers.",
        "history.linkTitle": "the link between May 1968 and Vietnam",
        "history.linkText": "both movements were connected by young people's rejection of authoritarianism and cold war logic. protests in France were initially sparked by the arrest of students protesting the war.",
        "history.screen4": "screen 4",
        "history.presentTitle": "past and present",
        "history.presentIntro": "chosen cause: youth political participation and the right to peaceful protest.",
        "history.changedTitle": "what has changed?",
        "history.changedText": "young people are now recognized as political actors, with youth voting rights and established student unions.",
        "history.currentTitle": "what remains?",
        "history.currentText": "street demonstrations and organizing remain central ways to demand peace and rights.",
        "history.unresolvedTitle": "what remains unresolved?",
        "history.unresolvedText": "the repression of youth protests and the huge budgets devoted to global armed conflicts.",
        "history.example": "current example: student encampments at universities around the world (2024–2026) demanding a ceasefire and an end to funding the arms industry, reflecting tensions similar to those of the 1960s.",
        "history.closing": "closing",
        "history.conclusionTitle": "conclusion",
        "history.conclusionText": "young people in the 1960s profoundly challenged authority, refusing to accept a world shaped by the cold war, authoritarianism, and the nuclear threat. through May 1968 in France and protests against the Vietnam War, they showed that traditional structures no longer matched their desire for freedom. by connecting protest with culture, they transformed daily life and expanded democratic rights. youth movements today show that this rejection of the status quo is still alive. those young people are now adults who watch right-wing channels and use Facebook: people change, and not always for the better.",
        "history.documentation": "documentation",
        "history.sources": "required sources",
        "history.source1": "1. class material: November 5 assignment, “women, family, and sexuality in the 1960s.” group 3: “sexuality, the body, and social control.” reading: “sexuality and repression.”",
        "history.source2": "2. historical photograph: Wikimedia Commons (Potsdam Conference, July 1945), Cecilienhof Palace, Berlin. <a href=\"https://commons.wikimedia.org/wiki/File:L_to_R,_Soviet_Prime_Minister_Josef_Stalin,_President_Harry_S._Truman,_and_Prime_Minister_Winston_Churchill_of_Great..._-_NARA_-_198774.jpg\" target=\"_blank\">Wikimedia Commons</a>.",
        "history.source3": "3. song from the period: <em>“Eve of Destruction”</em>, written by P. F. Sloan and performed by Barry McGuire (1965, US). <a href=\"https://en.wikipedia.org/wiki/Eve_of_Destruction\" target=\"_blank\">view reference</a>.",
        "history.source4": "4. online research: articles “May 1968 in France” and “opposition to the Vietnam War,” <a href=\"https://en.wikipedia.org/wiki/May_1968_in_France\" target=\"_blank\">Wikipedia</a>.",
        "history.footer": "Amadeo Nesi."
    },
    es: {}
};

document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.defaultContent = element.innerHTML;
});

document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.dataset.defaultContent = element.innerHTML;
});

document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.dataset.defaultAlt = element.alt;
});

document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.defaultAriaLabel = element.getAttribute("aria-label") || "";
});

const languageKey = "site-language";
const supportedLanguages = ["es", "en"];
let currentLanguage = localStorage.getItem(languageKey);

if (!supportedLanguages.includes(currentLanguage)) {
    const browserLanguage = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    currentLanguage = browserLanguage.startsWith("es") ? "es" : browserLanguage.startsWith("en") ? "en" : "en";
}

function applyLanguage(language) {
    currentLanguage = language;
    localStorage.setItem(languageKey, language);
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        const translatedText = translations[language]?.[key];
        if (translatedText !== undefined) element.textContent = translatedText;
        else if (language === "es") element.innerHTML = element.dataset.defaultContent;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
        const translatedHtml = translations[language]?.[element.dataset.i18nHtml];
        if (translatedHtml !== undefined) element.innerHTML = translatedHtml;
        else if (language === "es") element.innerHTML = element.dataset.defaultContent;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const translatedAlt = translations[language]?.[element.dataset.i18nAlt];
        if (translatedAlt !== undefined) element.alt = translatedAlt;
        else if (language === "es") element.alt = element.dataset.defaultAlt;
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const translatedLabel = translations[language]?.[element.dataset.i18nAriaLabel];
        if (translatedLabel !== undefined) element.setAttribute("aria-label", translatedLabel);
        else if (language === "es") element.setAttribute("aria-label", element.dataset.defaultAriaLabel);
    });

    const toggle = document.querySelector("#language-toggle");
    if (toggle) {
        toggle.textContent = language === "es" ? "Español" : "English";
        toggle.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
        toggle.setAttribute("aria-pressed", String(language === "en"));
    }
}

applyLanguage(currentLanguage);

document.querySelector("#language-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLanguage === "es" ? "en" : "es");
});
