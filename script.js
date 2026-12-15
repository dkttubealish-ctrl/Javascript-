
"use strict";

document.addEventListener("DOMContentLoaded", function () {

  // =====================================
  // 1. MOBILE NAVIGATION
  // =====================================

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  function closeMenu() {
    if (!menuButton || !navigation) return;

    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    // Close the menu after selecting a link.
    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu when the Escape key is pressed.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }


  // =====================================
  // 2. AUTOMATIC FOOTER YEAR
  // =====================================

  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =====================================
  // 3. UNIVERSALISM DISCUSSION FORM
  // =====================================

  const discussionForm = document.getElementById("discussion-form");
  const nameInput = document.getElementById("visitor-name");
  const messageInput = document.getElementById("visitor-message");
  const formNote = document.getElementById("form-note");

  if (
    discussionForm &&
    nameInput &&
    messageInput &&
    formNote
  ) {
    discussionForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const visitorName = nameInput.value.trim();
      const visitorMessage = messageInput.value.trim();

      if (!visitorName || !visitorMessage) {
        formNote.textContent =
          "Please enter your name and message before submitting.";
        return;
      }

      const emailAddress = "Dkttubealish@gmail.com";
      const subject = "Universalism website discussion";

      const emailBody =
        "Name: " + visitorName +
        "\n\nMessage:\n" + visitorMessage;

      const mailtoLink =
        "mailto:" + emailAddress +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(emailBody);

      formNote.textContent =
        "Opening your email application. Please send the prepared message there.";

      window.location.href = mailtoLink;
    });
  }


  // =====================================
  // 4. ACTIVE NAVIGATION LINK
  // =====================================

  const sections = document.querySelectorAll("main section[id]");
  const navigationLinks = document.querySelectorAll(
    ".primary-nav a[href^='#']"
  );

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const currentId = "#" + entry.target.id;

            navigationLinks.forEach(function (link) {
              const isActive =
                link.getAttribute("href") === currentId;

              link.classList.toggle("active", isActive);

              if (isActive) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

});
