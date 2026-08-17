/*====================================================*
HOME FAQ & TESTIMONIALS
====================================================*/

function initializeHomeFaqTestimonial() {


    /*================================================
    FAQ ELEMENTS
    =================================================*/

    const faqQuestions =
        document.querySelectorAll(
            ".home-faq-question"
        );


    /*================================================
    TESTIMONIAL ELEMENTS
    =================================================*/

    const testimonialTrack =
        document.getElementById(
            "homeTestimonialTrack"
        );


    const testimonialCards =
        document.querySelectorAll(
            ".home-testimonial-card"
        );


    const testimonialDots =
        document.querySelectorAll(
            ".home-testimonial-dot"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (
        !testimonialTrack ||
        testimonialCards.length !== 4 ||
        testimonialDots.length !== 2
    ) {

        console.log(
            "HOME FAQ & TESTIMONIALS: elements not found"
        );

        return;

    }


    /*================================================
    FAQ ACCORDION
    =================================================*/

    faqQuestions.forEach(
        function (question) {

            question.addEventListener(
                "click",
                function () {


                    const isActive =
                        question.classList.contains(
                            "active"
                        );


                    /*--------------------------------
                    CLOSE ALL FAQ
                    --------------------------------*/

                    faqQuestions.forEach(
                        function (item) {

                            item.classList.remove(
                                "active"
                            );


                            const icon =
                                item.querySelector(
                                    ".home-faq-icon i"
                                );


                            if (icon) {

                                icon.className =
                                    "fa-solid fa-plus";

                            }

                        }
                    );


                    /*--------------------------------
                    OPEN CLICKED FAQ
                    --------------------------------*/

                    if (!isActive) {

                        question.classList.add(
                            "active"
                        );


                        const icon =
                            question.querySelector(
                                ".home-faq-icon i"
                            );


                        if (icon) {

                            icon.className =
                                "fa-solid fa-minus";

                        }

                    }

                }
            );

        }
    );


    /*================================================
    TESTIMONIAL SETTINGS
    =================================================*/

    let currentSlide = 0;

    let autoSlide = null;


    /*================================================
    UPDATE TESTIMONIAL SLIDER
    =================================================*/

    function updateTestimonials() {


        const isMobile =
            window.innerWidth <= 768;


        let slideDistance;


        /*--------------------------------------------
        DESKTOP / TABLET

        Card height:
        220px

        Bottom margin:
        32px

        Total:
        252px
        --------------------------------------------*/

        if (!isMobile) {

            slideDistance = 252;

        }


        /*--------------------------------------------
        MOBILE

        Card height:
        245px

        Bottom margin:
        20px

        Total:
        265px
        --------------------------------------------*/

        else {

            if (
                window.innerWidth <= 360
            ) {

                slideDistance = 270;

            }

            else {

                slideDistance = 265;

            }

        }


        /*--------------------------------------------
        SLIDE 1
        CARD 1
        --------------------------------------------*/

        if (
            currentSlide === 0
        ) {

            testimonialTrack.style.transform =
                "translateY(0px)";

        }


        /*--------------------------------------------
        SLIDE 2
        CARD 3

        We skip card 2 because the two dots
        represent:

        DOT 1 = Card 1 + Card 2
        DOT 2 = Card 3 + Card 4
        --------------------------------------------*/

        else {

            testimonialTrack.style.transform =
                "translateY(-" +
                (
                    slideDistance * 2
                ) +
                "px)";

        }


        /*--------------------------------------------
        ACTIVE DOT
        --------------------------------------------*/

        testimonialDots.forEach(
            function (dot) {

                dot.classList.remove(
                    "active"
                );

            }
        );


        if (
            testimonialDots[currentSlide]
        ) {

            testimonialDots[
                currentSlide
            ].classList.add(
                "active"
            );

        }

    }


    /*================================================
    NEXT TESTIMONIAL
    =================================================*/

    function nextTestimonial() {

        currentSlide++;


        if (
            currentSlide >= 2
        ) {

            currentSlide = 0;

        }


        updateTestimonials();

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
                nextTestimonial,
                5000
            );

    }


    /*================================================
    DOT CLICK
    =================================================*/

    testimonialDots.forEach(
        function (dot, index) {

            dot.addEventListener(
                "click",
                function () {


                    currentSlide =
                        index;


                    updateTestimonials();


                    startAutoSlide();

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

            updateTestimonials();

        }
    );


    /*================================================
    INITIALIZE
    =================================================*/

    updateTestimonials();

    startAutoSlide();

}