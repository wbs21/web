(() => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const menuButton = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-nav]");

  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const appCards = [...document.querySelectorAll("[data-category]")];
  const resultCount = document.querySelector("[data-result-count]");

  if (filterButtons.length && appCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        let visibleCount = 0;

        appCards.forEach((card) => {
          const isVisible = filter === "all" || card.dataset.category === filter;
          card.hidden = !isVisible;
          if (isVisible) {
            visibleCount += 1;
          }
        });

        filterButtons.forEach((item) => {
          item.setAttribute("aria-pressed", String(item === button));
        });

        if (resultCount) {
          resultCount.textContent = `${visibleCount} app${visibleCount === 1 ? "" : "s"}`;
        }
      });
    });
  }
})();
