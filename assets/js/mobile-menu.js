/*====================================================*
MOBILE SIDE MENU
====================================================*/

function initializeMobileMenu() {


    /*================================================
    ELEMENTS
    =================================================*/

    const menuButton =
        document.getElementById(
            "schoolMenuToggle"
        );


    const sideMenu =
        document.getElementById(
            "mobileSideMenu"
        );


    const closeButton =
        document.getElementById(
            "mobileMenuClose"
        );


    const overlay =
        document.getElementById(
            "mobileMenuOverlay"
        );



    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (!menuButton) {

        console.error(
            "schoolMenuToggle not found"
        );

        return;

    }


    if (!sideMenu) {

        console.error(
            "mobileSideMenu not found"
        );

        return;

    }



    /*================================================
    OPEN MENU
    =================================================*/

    function openMenu() {

        sideMenu.classList.add(
            "active"
        );


        if (overlay) {

            overlay.classList.add(
                "active"
            );

        }


        document.body.classList.add(
            "menu-open"
        );

    }



    /*================================================
    CLOSE MENU
    =================================================*/

    function closeMenu() {

        sideMenu.classList.remove(
            "active"
        );


        if (overlay) {

            overlay.classList.remove(
                "active"
            );

        }


        document.body.classList.remove(
            "menu-open"
        );

    }



    /*================================================
    HAMBURGER BUTTON
    =================================================*/

    menuButton.addEventListener(
        "click",
        function () {

            openMenu();

        }
    );



    /*================================================
    CLOSE BUTTON
    =================================================*/

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function () {

                closeMenu();

            }
        );

    }



    /*================================================
    OVERLAY
    =================================================*/

    if (overlay) {

        overlay.addEventListener(
            "click",
            function () {

                closeMenu();

            }
        );

    }



    /*================================================
    MENU LINKS
    =================================================*/

    const menuLinks =
        sideMenu.querySelectorAll(
            "a"
        );


    menuLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    closeMenu();

                }
            );

        }
    );



    /*================================================
    ESC KEY
    =================================================*/

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                closeMenu();

            }

        }
    );

}