/*====================================================*
HOME HERO SLIDER
====================================================*/

function initializeHomeHero() {

    const slides =
        document.querySelectorAll(
            ".home-hero-slide"
        );


    const previousButton =
        document.getElementById(
            "homeHeroPrev"
        );


    const nextButton =
        document.getElementById(
            "homeHeroNext"
        );


    /*================================================
    CHECK ELEMENTS
    ================================================*/

    if (
        !slides.length ||
        !previousButton ||
        !nextButton
    ) {

        return;

    }


    let currentSlide = 0;

    let autoSlide;



    /*================================================
    SHOW SLIDE
    ================================================*/

    function showSlide(index) {

        slides.forEach(function (slide) {

            slide.classList.remove("active");

        });


        slides[index].classList.add("active");


        currentSlide = index;

    }



    /*================================================
    NEXT SLIDE
    ================================================*/

    function nextSlide() {

        let nextIndex =
            currentSlide + 1;


        if (
            nextIndex >= slides.length
        ) {

            nextIndex = 0;

        }


        showSlide(nextIndex);

    }



    /*================================================
    PREVIOUS SLIDE
    ================================================*/

    function previousSlide() {

        let previousIndex =
            currentSlide - 1;


        if (
            previousIndex < 0
        ) {

            previousIndex =
                slides.length - 1;

        }


        showSlide(previousIndex);

    }



    /*================================================
    START AUTO SLIDER
    ================================================*/

    function startAutoSlide() {

        autoSlide =
            setInterval(
                nextSlide,
                5000
            );

    }



    /*================================================
    RESET AUTO SLIDER
    ================================================*/

    function resetAutoSlide() {

        clearInterval(autoSlide);

        startAutoSlide();

    }



    /*================================================
    NEXT BUTTON
    ================================================*/

    nextButton.addEventListener(
        "click",
        function () {

            nextSlide();

            resetAutoSlide();

        }
    );



    /*================================================
    PREVIOUS BUTTON
    ================================================*/

    previousButton.addEventListener(
        "click",
        function () {

            previousSlide();

            resetAutoSlide();

        }
    );



    /*================================================
    INITIALIZE
    ================================================*/

    showSlide(0);

    startAutoSlide();

}