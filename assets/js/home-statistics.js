/*====================================================*
HOME STATISTICS
====================================================*/

function initializeHomeStatistics() {


    /*================================================
    ELEMENTS
    =================================================*/

    const section =
        document.getElementById(
            "homeStatistics"
        );


    const counters =
        document.querySelectorAll(
            ".home-stat-number"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (
        !section ||
        !counters.length
    ) {

        return;

    }



    /*================================================
    SETTINGS
    =================================================*/

    let started = false;



    /*================================================
    START COUNTER
    =================================================*/

    function startCounters() {


        if (started) {

            return;

        }


        started = true;



        counters.forEach(
            function (counter) {


                const target =
                    parseInt(
                        counter.dataset.target,
                        10
                    );


                if (
                    isNaN(target)
                ) {

                    return;

                }



                let current = 0;



                const duration = 1800;


                const stepTime =
                    Math.max(
                        Math.floor(
                            duration / target
                        ),
                        20
                    );



                const counterTimer =
                    setInterval(
                        function () {


                            current++;


                            counter.textContent =
                                current;



                            if (
                                current >= target
                            ) {

                                counter.textContent =
                                    target;


                                clearInterval(
                                    counterTimer
                                );

                            }


                        },
                        stepTime
                    );

            }
        );

    }



    /*================================================
    INTERSECTION OBSERVER
    =================================================*/

    if (
        "IntersectionObserver"
        in window
    ) {


        const observer =
            new IntersectionObserver(
                function (
                    entries,
                    observerInstance
                ) {


                    entries.forEach(
                        function (entry) {


                            if (
                                entry.isIntersecting
                            ) {


                                startCounters();


                                observerInstance.unobserve(
                                    entry.target
                                );


                            }

                        }
                    );

                },
                {
                    threshold: 0.25
                }
            );


        observer.observe(
            section
        );


    } else {


        /*============================================
        FALLBACK
        ============================================*/

        startCounters();

    }

}