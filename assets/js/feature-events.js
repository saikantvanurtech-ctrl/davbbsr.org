/*====================================================*
HOME NOTICE SLIDER
====================================================*/

function initializeHomeNotice() {


    /*================================================
    ELEMENTS
    =================================================*/

    const slider =
        document.querySelector(
            ".home-notice-slider"
        );


    const track =
        document.getElementById(
            "homeNoticeTrack"
        );


    const cards =
        document.querySelectorAll(
            ".home-notice-card"
        );


    const dots =
        document.querySelectorAll(
            ".home-notice-dot"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (
        !slider ||
        !track ||
        cards.length !== 6 ||
        dots.length !== 2
    ) {

        return;

    }


    /*================================================
    SETTINGS
    =================================================*/

    let currentSlide = 0;

    let autoSlide = null;


    const desktopSlides = 4;

    const mobileSlides = 6;


    /*================================================
    UPDATE SLIDER
    =================================================*/

    function updateSlider() {


        const isMobile =
            window.innerWidth <= 768;


        /*================================================
        MOBILE
        =================================================*/

        if (isMobile) {


            /*
            One complete card per slide.
            */

            const sliderWidth =
                slider.clientWidth;


            const moveAmount =
                currentSlide *
                sliderWidth;


            track.style.transform =
                "translate3d(-" +
                moveAmount +
                "px, 0, 0)";


        }


        /*================================================
        DESKTOP
        =================================================*/

        else {


            /*
            Three cards are visible.

            Available width:
            slider width

            Two gaps:
            32px + 32px

            Card width:
            (slider width - 64px) / 3
            */

            const sliderWidth =
                slider.clientWidth;


            const gap = 32;


            const cardWidth =
                (
                    sliderWidth -
                    (gap * 2)
                ) / 3;


            /*
            One slide = one card + one gap.
            */

            const moveAmount =
                currentSlide *
                (
                    cardWidth +
                    gap
                );


            track.style.transform =
                "translate3d(-" +
                moveAmount +
                "px, 0, 0)";

        }


        /*================================================
        ACTIVE CARD
        =================================================*/

        cards.forEach(
            function (card) {

                card.classList.remove(
                    "active"
                );

            }
        );


        /*
        Only add active class to
        the first visible card.
        */

        cards[
            currentSlide
        ].classList.add(
            "active"
        );


        /*================================================
        DOTS
        =================================================*/

        if (
            currentSlide <= 2
        ) {

            dots[0].classList.add(
                "active"
            );

            dots[1].classList.remove(
                "active"
            );

        } else {

            dots[0].classList.remove(
                "active"
            );

            dots[1].classList.add(
                "active"
            );

        }

    }


    /*================================================
    NEXT SLIDE
    =================================================*/

    function nextSlide() {


        const isMobile =
            window.innerWidth <= 768;


        /*----------------------------------------------
        MOBILE
        ----------------------------------------------*/

        if (isMobile) {


            currentSlide++;


            if (
                currentSlide >= mobileSlides
            ) {

                currentSlide = 0;

            }

        }


        /*----------------------------------------------
        DESKTOP
        ----------------------------------------------*/

        else {


            currentSlide++;


            if (
                currentSlide >= desktopSlides
            ) {

                currentSlide = 0;

            }

        }


        updateSlider();

    }


    /*================================================
    START AUTO SLIDER
    =================================================*/

    function startAutoSlide() {


        clearInterval(
            autoSlide
        );


        autoSlide =
            setInterval(
                nextSlide,
                5000
            );

    }


    /*================================================
    RESET AUTO SLIDER
    =================================================*/

    function resetAutoSlide() {


        clearInterval(
            autoSlide
        );


        startAutoSlide();

    }


    /*================================================
    DOT CLICK
    =================================================*/

    dots.forEach(
        function (dot, index) {


            dot.addEventListener(
                "click",
                function () {


                    /*
                    DOT 1
                    */

                    if (
                        index === 0
                    ) {

                        currentSlide = 0;

                    }


                    /*
                    DOT 2
                    */

                    if (
                        index === 1
                    ) {

                        currentSlide = 3;

                    }


                    updateSlider();

                    resetAutoSlide();

                }
            );

        }
    );


    /*================================================
    WINDOW RESIZE
    =================================================*/

    window.addEventListener(
        "resize",
        function () {


            const isMobile =
                window.innerWidth <= 768;


            /*
            Desktop has only 4 positions.
            */

            if (
                !isMobile &&
                currentSlide >= desktopSlides
            ) {

                currentSlide = 0;

            }


            /*
            Mobile has 6 positions.
            */

            if (
                isMobile &&
                currentSlide >= mobileSlides
            ) {

                currentSlide = 0;

            }


            updateSlider();

        }
    );


    /*================================================
    INITIALIZE
    =================================================*/

    updateSlider();

    startAutoSlide();

}