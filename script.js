
/* =====================================================
   FELME UNIVERSALISM
   Website JavaScript
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.querySelector(".menu-toggle");
    const primaryNav = document.querySelector(".primary-nav");

    if (menuToggle && primaryNav) {

        menuToggle.addEventListener("click", function () {

            const isOpen = primaryNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu after clicking a navigation link

        primaryNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                primaryNav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });

    }


    // 2. AUTOMATIC FOOTER YEAR

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 3. DISCUSSION EMAIL FORM

    const discussionForm = document.getElementById("discussion-form");

    const visitorName = document.getElementById("visitor-name");
    const visitorMessage = document.getElementById("visitor-message");
    const formNote = document.getElementById("form-note");

    if (discussionForm) {

        discussionForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = visitorName.value.trim();
            const message = visitorMessage.value.trim();

            if (!name || !message) {

                formNote.textContent =
                    "Please enter your name and message.";

                return;
            }

            const subject = "Universalism Website Discussion";

            const body =
                "Name: " + name + "\n\n" +
                "Message:\n" + message;

            const emailLink =
                "mailto:Dkttubealish@gmail.com" +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            formNote.textContent =
                "Opening your email application...";

            window.location.href = emailLink;

        });

    }


    // 4. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        if (!menuToggle || !primaryNav) return;

        const clickedInside =
            menuToggle.contains(event.target) ||
            primaryNav.contains(event.target);

        if (!clickedInside) {

            primaryNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        }

    });


    // 5. PREVENT EMPTY ANCHOR NAVIGATION

    document.querySelectorAll('a[href="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {
            event.preventDefault();
        });

    });

});
