// Course Detail Page Interactions
document.addEventListener("DOMContentLoaded", function () {
  //Show list question
  const btnAddListQuestion = document.querySelector(".btn-add-list_question");
  const inputFile = document.getElementById("fileInput");
  btnAddListQuestion.addEventListener("click", function () {
    inputFile.click();
  });
  inputFile.addEventListener("change", function (event) {
    const file = event.target.files[0];
    const reader = new FileReader();
    if (file) {
      reader.onload = function (e) {
        const content = e.target.result;
        const input_form = document.createElement("form");
        input_form.method = "POST";
        input_form.action = `/question/${btnAddListQuestion.getAttribute(
          "id-course"
        )}/add-multiple`;
        input_form.style.display = "none";
        const input_data = document.createElement("input");
        input_data.type = "hidden";
        input_data.name = "questions_data";
        input_data.value = JSON.stringify(content);
        input_form.appendChild(input_data);
        document.body.appendChild(input_form);
        input_form.submit();
      };
      reader.readAsText(file);
    }
  });
  const btnListQuestion = document.querySelector(".btn-list-question");
  btnListQuestion.addEventListener("click", function () {
    const id = this.getAttribute("id-course");
    const form_temp = document.createElement("form");
    form_temp.method = "GET";
    form_temp.action = `/question/${id}/list`;
    document.body.appendChild(form_temp);
    form_temp.submit();
  });

  //Add question
  const btnAddQuestion = document.querySelector(".btn-add-question");
  btnAddQuestion.addEventListener("click", function () {
    const id = this.getAttribute("id-course");
    const form_temp = document.createElement("form");
    form_temp.method = "GET";
    form_temp.action = `/question/${id}/add`;
    document.body.appendChild(form_temp);
    form_temp.submit();
  });

  // Start Course Button
  const btnStartCourse = document.querySelectorAll(".btn-start-course");
  if (btnStartCourse) {
    btnStartCourse.forEach((item) => {
      item.addEventListener("click", function () {
        const id = this.getAttribute("id-course");
        const form_temp = document.createElement("form");
        form_temp.method = "GET";
        form_temp.action = `/question/${id}/play`;
        document.body.appendChild(form_temp);
        form_temp.submit();
      });
    });
  }

  // Bookmark Button
  const btnBookmark = document.querySelector(".btn-bookmark");
  if (btnBookmark) {
    let isBookmarked = false;
    btnBookmark.addEventListener("click", function () {
      isBookmarked = !isBookmarked;
      const icon = this.querySelector("ion-icon");

      if (isBookmarked) {
        icon.setAttribute("name", "bookmark");
        this.style.background = "rgba(255, 255, 255, 0.3)";
        showNotification("Đã lưu khóa học!");
      } else {
        icon.setAttribute("name", "bookmark-outline");
        this.style.background = "rgba(255, 255, 255, 0.1)";
        showNotification("Đã bỏ lưu khóa học!");
      }
    });
  }

  // Image Play Button
  const courseImage = document.querySelector(".course-image-detail");
  if (courseImage) {
    courseImage.addEventListener("click", function () {
      // TODO: Open video preview or course introduction
      alert("Xem video giới thiệu khóa học (Coming soon!)");
    });
  }

  // Smooth scroll animation on load
  const cards = document.querySelectorAll(".info-card");
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "0";
        entry.target.style.transform = "translateY(30px)";

        setTimeout(() => {
          entry.target.style.transition = "all 0.6s ease";
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, 100);

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  cards.forEach((card) => observer.observe(card));
});

// Helper function to show notifications
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = "custom-notification";
  notification.innerHTML = `
    <ion-icon name="checkmark-circle"></ion-icon>
    <span>${message}</span>
  `;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 600;
    z-index: 9999;
    animation: slideInRight 0.3s ease;
  `;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animations CSS
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(styleSheet);
