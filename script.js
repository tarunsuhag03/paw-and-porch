document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Service Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      serviceCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 3. Live Stay Cost Estimator
  const serviceSelect = document.getElementById("serviceSelect");
  const daysCount = document.getElementById("daysCount");
  const estimateBanner = document.getElementById("estimateBanner");

  function updateEstimate() {
    if (!serviceSelect || !daysCount || !estimateBanner) return;
    const rate = Number(serviceSelect.value) || 0;
    const days = Math.max(1, Number(daysCount.value) || 1);

    if (rate === 0) {
      estimateBanner.innerHTML =
        "Estimated Total: <strong>₹0 (Complimentary 45-min trial visit)</strong>";
    } else {
      const total = rate * days;
      estimateBanner.innerHTML = `Estimated Total: <strong>₹${total.toLocaleString("en-IN")}</strong> (for ${days} ${days === 1 ? "night/day" : "nights/days"})`;
    }
  }

  if (serviceSelect && daysCount) {
    serviceSelect.addEventListener("change", updateEstimate);
    daysCount.addEventListener("input", updateEstimate);
    updateEstimate();
  }

  // 4. Form Validation & Interactive Confirmation
  const inquiryForm = document.getElementById("inquiryForm");
  const formFeedback = document.getElementById("formFeedback");

  if (inquiryForm && formFeedback) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const parentName = document.getElementById("parentName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const dogInfo = document.getElementById("dogInfo").value.trim();
      const startDate = document.getElementById("startDate").value;
      const notes = document.getElementById("notes").value.trim();

      if (!parentName || !phone || !dogInfo || !startDate || !notes) {
        formFeedback.textContent = "Please complete all required fields (*) before submitting.";
        formFeedback.className = "form-feedback error";
        return;
      }

      if (!/^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ""))) {
        formFeedback.textContent = "Please enter a valid 10-digit Indian mobile number.";
        formFeedback.className = "form-feedback error";
        return;
      }

      const selectedOption = serviceSelect.options[serviceSelect.selectedIndex].text;
      formFeedback.textContent = `Thank you, ${parentName}! Your request for ${dogInfo} (${selectedOption}) starting ${startDate} has been logged. Ananya will confirm on +91 ${phone} within 2 hours.`;
      formFeedback.className = "form-feedback success";
      inquiryForm.reset();
      updateEstimate();
    });
  }
});
