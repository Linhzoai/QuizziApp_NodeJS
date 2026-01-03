// Course Filter and Limit Selector
document.addEventListener("DOMContentLoaded", function () {
  // Pagination handling
  const paginationNumbers = document.querySelectorAll(".pagination-number");
  const prevBtn = document.querySelector(".pagination-prev");
  const nextBtn = document.querySelector(".pagination-next");

  // Get current page from URL
  const urlParams = new URLSearchParams(window.location.search);
  const currentPage = parseInt(urlParams.get("page")) || 1;

  // Set active page
  paginationNumbers.forEach((btn) => {
    const page = parseInt(btn.getAttribute("data-page"));
    if (page === currentPage) {
      btn.classList.add("active");
    }

    btn.addEventListener("click", () => {
      const page = btn.getAttribute("data-page");
      const limit = document.getElementById("limitSelect").value;
      const url = new URL(window.location);
      url.searchParams.set("page", page);
      url.searchParams.set("limit", limit);
      window.location.href = url;
    });
  });

  // Previous button
  if (prevBtn) {
    if (currentPage <= 1) {
      prevBtn.disabled = true;
    }

    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        const limit = document.getElementById("limitSelect").value;
        const url = new URL(window.location);
        url.searchParams.set("page", currentPage - 1);
        url.searchParams.set("limit", limit);
        window.location.href = url;
      }
    });
  }

  // Next button
  if (nextBtn) {
    const totalPages = paginationNumbers.length;
    if (currentPage >= totalPages) {
      nextBtn.disabled = true;
    }

    nextBtn.addEventListener("click", () => {
      if (currentPage < totalPages) {
        const limit = document.getElementById("limitSelect").value;
        const url = new URL(window.location);
        url.searchParams.set("page", currentPage + 1);
        url.searchParams.set("limit", limit);
        window.location.href = url;
      }
    });
  }

  const limitSelect = document.getElementById("limitSelect");
  if (limitSelect) {
    limitSelect.addEventListener("change", function () {
      const limit = this.value;
      const url = new URL(window.location);
      url.searchParams.set("limit", limit);
      url.searchParams.set("page", 1);
      window.location.href = url;
    });

    // Set selected value từ URL
    const urlParams = new URLSearchParams(window.location.search);
    const currentLimit = urlParams.get("limit") || "6";
    limitSelect.value = currentLimit;
  }
  // Filter buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      // Toggle active class
      filterBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // Filter courses
      const courseCards = document.querySelectorAll(".course-card");
      courseCards.forEach((card) => {
        const difficulty = card.getAttribute("data-difficulty");

        if (filter === "all" || difficulty === filter) {
          card.style.display = "";
          setTimeout(() => (card.style.opacity = "1"), 10);
        } else {
          card.style.opacity = "0";
          setTimeout(() => (card.style.display = "none"), 10);
        }
      });
    });
  });

  // View toggle (Grid/List)
  const viewBtns = document.querySelectorAll(".view-btn");
  const coursesGrid = document.querySelector(".courses-grid");

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const view = this.getAttribute("data-view");

      // Toggle active class
      viewBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // Switch view
      if (view === "list") {
        coursesGrid.classList.add("list-view");
      } else {
        coursesGrid.classList.remove("list-view");
      }
    });
  });
});
