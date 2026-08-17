/*====================================================*
COMPONENT LOADER
====================================================*/

function loadComponent(id, file) {

    return fetch(file)

        .then(function (response) {

            if (!response.ok) {

                throw new Error(
                    file + " not found"
                );

            }

            return response.text();

        })

        .then(function (data) {

            const element =
                document.getElementById(id);


            if (!element) {

                throw new Error(
                    "#" + id + " not found"
                );

            }


            element.innerHTML = data;

        })

        .catch(function (error) {

            console.error(error);

        });

}



/*====================================================*
LOAD HEADER
====================================================*/

loadComponent(
    "header",
    "components/header.html"
);



/*====================================================*
LOAD HERO
====================================================*/

loadComponent(
    "hero",
    "components/hero.html"
)

.then(function () {

    initializeHomeHero();

});

loadComponent(
    "homeWelcome",
    "components/home-welcome.html"
);

loadComponent(
    "mobileMenu",
    "components/mobile-menu.html"
)
.then(function () {

    initializeMobileMenu();

});

loadComponent(
    "homeAbout",
    "components/home-about.html"
);

loadComponent(
    "homeNotice",
    "components/home-notice.html"
)
.then(function () {

    initializeHomeNotice();

});

loadComponent(
    "homeLearning",
    "components/home-learning.html"
);

loadComponent(
    "homeStatistics",
    "components/home-statistics.html"
).then(
    function () {

        initializeHomeStatistics();

    }
);

loadComponent(
    "homeFaqTestimonial",
    "components/home-faq-testimonial.html"
).then(
    function () {

        initializeHomeFaqTestimonial();

    }
);

loadComponent(
    "footer",
    "components/footer.html"
);

loadComponent(
    "about-banner",
    "components/about-banner.html"
);

loadComponent(
    "about-welcome",
    "components/about-welcome.html"
);

loadComponent(
    "about-mission",
    "components/about-mission.html"
);

loadComponent(
    "about-house",
    "components/about-house.html"
);

loadComponent(
    "notice-banner",
    "components/notice-banner.html"
);

loadComponent(
    "notice-grid",
    "components/notice-grid.html"
);

loadComponent(
    "feature-banner",
    "components/feature-banner.html"
);

loadComponent(
    "teacher-section",
    "components/teacher-section.html"
)
.then(function () {

    initializeTeacherSlider();

});

loadComponent(
    "featureEvents",
    "components/home-notice.html"
)
.then(function () {

    initializeHomeNotice();

});

loadComponent(
    "subscribe",
    "components/subscribe.html"
);

loadComponent(
    "gallery-banner",
    "components/gallery-banner.html"
);

loadComponent(
    "gallery-section",
    "components/gallery-section.html"
);

loadComponent(
    "fee-structure-content",
    "components/fee-structure-content.html"
);

loadComponent(
    "admission-banner",
    "components/admission-banner.html"
);

loadComponent(
    "admission-info",
    "components/admission-info.html"
);

loadComponent(
    "contact-banner",
    "components/contact-banner.html"
);

loadComponent(
    "contact-info",
    "components/contact-info.html"
);