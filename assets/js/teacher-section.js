/*====================================================*
TEACHER SLIDER
====================================================*/

function initializeTeacherSlider() {

    const track =
        document.getElementById("teachersTrack");

    const dots =
        document.querySelectorAll(".teachers-dot");


    if (!track || !teachersData.length) {
        return;
    }


    /*================================================
    VARIABLES
    =================================================*/

    let currentPosition = 0;

    let autoSlide = null;

    let currentMode = null;


    /*================================================
    CHECK MOBILE
    =================================================*/

    function isMobile() {

        return window.innerWidth <= 768;

    }


    /*================================================
    CREATE TEACHER CARD
    =================================================*/

    function createTeacherCard(teacher) {

        const card =
            document.createElement("div");

        card.className =
            "teacher-card";


        card.innerHTML = `

            <div class="teacher-image">

                <img
                    src="${teacher.image}"
                    alt="${teacher.name}"
                >

            </div>


            <div class="teacher-content">

                <h3>
                    ${teacher.name}
                </h3>

                <p>
                    ${teacher.qualification}
                </p>

            </div>

        `;


        return card;

    }


    /*================================================
    CREATE SLIDE
    =================================================*/

    function createSlide(teachers) {

        const slide =
            document.createElement("div");

        slide.className =
            "teachers-slide";


        teachers.forEach(function (teacher) {

            slide.appendChild(
                createTeacherCard(teacher)
            );

        });


        return slide;

    }


    /*================================================
    BUILD DESKTOP SLIDES
    =================================================*/

    function buildDesktopSlides() {

        track.innerHTML = "";


        /*
        Desktop:

        1 2 3
        4 5 6

        7 8 9
        10 11 12
        */


        for (
            let i = 0;
            i < teachersData.length;
            i += 6
        ) {

            const page =
                teachersData.slice(
                    i,
                    i + 6
                );


            track.appendChild(
                createSlide(page)
            );

        }

    }


    /*================================================
    BUILD MOBILE SLIDES
    =================================================*/

    function buildMobileSlides() {

        track.innerHTML = "";


        /*
        Mobile:

        1  2
        3  4
        5  6
        7  8
        9  10
        11 12
        */


        for (
            let i = 0;
            i < teachersData.length;
            i += 2
        ) {

            const page =
                teachersData.slice(
                    i,
                    i + 2
                );


            track.appendChild(
                createSlide(page)
            );

        }

    }


    /*================================================
    UPDATE DOTS
    =================================================*/

    function updateDots() {

        dots.forEach(
            function (dot, index) {

                dot.classList.toggle(
                    "active",
                    index === currentPosition
                );

            }
        );

    }


    /*================================================
    MOVE SLIDER
    =================================================*/

    function moveSlider(position) {

        const slides =
            document.querySelectorAll(
                ".teachers-slide"
            );


        if (!slides.length) {
            return;
        }


        const total =
            slides.length;


        /*--------------------------------------------
        LOOP
        ---------------------------------------------*/

        if (position >= total) {

            position = 0;

        }


        if (position < 0) {

            position = total - 1;

        }


        currentPosition =
            position;


        /*--------------------------------------------
        MOVE
        ---------------------------------------------*/

        track.style.transform =
            `translateX(-${currentPosition * 100}%)`;


        /*--------------------------------------------
        DESKTOP DOTS ONLY
        ---------------------------------------------*/

        if (!isMobile()) {

            updateDots();

        }

    }


    /*================================================
    BUILD CORRECT LAYOUT
    =================================================*/

    function buildSlider() {

        const mobile =
            isMobile();


        const newMode =
            mobile
                ? "mobile"
                : "desktop";


        if (currentMode === newMode) {

            return;

        }


        currentMode =
            newMode;


        currentPosition = 0;


        /*--------------------------------------------
        BUILD PAGES
        ---------------------------------------------*/

        if (mobile) {

            buildMobileSlides();

        } else {

            buildDesktopSlides();

        }


        /*--------------------------------------------
        RESET POSITION
        ---------------------------------------------*/

        track.style.transform =
            "translateX(0)";


        updateDots();

    }


    /*================================================
    DOT CLICK
    =================================================*/

    dots.forEach(
        function (dot, index) {

            dot.addEventListener(
                "click",
                function () {

                    if (isMobile()) {

                        return;

                    }


                    moveSlider(index);

                    restartAutoSlide();

                }
            );

        }
    );


    /*================================================
    AUTOMATIC SLIDER
    =================================================*/

    function startAutoSlide() {

        clearInterval(autoSlide);


        autoSlide =
            setInterval(
                function () {

                    const slides =
                        document.querySelectorAll(
                            ".teachers-slide"
                        );


                    if (!slides.length) {
                        return;
                    }


                    let nextPosition =
                        currentPosition + 1;


                    if (
                        nextPosition >=
                        slides.length
                    ) {

                        nextPosition = 0;

                    }


                    moveSlider(
                        nextPosition
                    );

                },
                5000
            );

    }


    /*================================================
    RESTART AUTO SLIDE
    =================================================*/

    function restartAutoSlide() {

        clearInterval(autoSlide);

        startAutoSlide();

    }


    /*================================================
    RESIZE
    =================================================*/

    let resizeTimer;


    window.addEventListener(
        "resize",
        function () {

            clearTimeout(
                resizeTimer
            );


            resizeTimer =
                setTimeout(
                    function () {

                        buildSlider();

                    },
                    150
                );

        }
    );


    /*================================================
    INITIALIZE
    =================================================*/

    buildSlider();

    startAutoSlide();

}


/*====================================================*
START SLIDER
====================================================*/

document.addEventListener(
    "DOMContentLoaded",
    function () {

        initializeTeacherSlider();

    }
);