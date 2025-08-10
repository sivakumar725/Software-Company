document.addEventListener("DOMContentLoaded", () => {
  const joinBtn = document.querySelector(".join-btn");
  const modal = document.getElementById("joinModal");
  const closeModal = document.getElementById("closeModal");
  const joinForm = document.getElementById("joinForm");
  const thankYouMessage = document.createElement("div");

  // Show modal on "Join Us" click
  joinBtn.addEventListener("click", function (e) {
    e.preventDefault();
    modal.style.display = "flex";
    joinForm.style.display = "block"; // Reset in case it was hidden
    thankYouMessage.remove(); // Remove thank you message if exists
  });

  // Close modal
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close when clicking outside the form
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // Form Submit Handler
  joinForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Hide form
    joinForm.style.display = "none";

    // Show thank you message
    thankYouMessage.innerText = "Thanks for your interest to join us. Our HR team will contact you shortly.";
    thankYouMessage.style.background = "#d4edda";
    thankYouMessage.style.color = "#155724";
    thankYouMessage.style.padding = "15px";
    thankYouMessage.style.borderRadius = "6px";
    thankYouMessage.style.textAlign = "center";
    thankYouMessage.style.marginTop = "10px";
    thankYouMessage.style.fontWeight = "bold";
    modal.querySelector(".modal-content").appendChild(thankYouMessage);

    // Reset form after delay
    setTimeout(() => {
      joinForm.reset();
      modal.style.display = "none";
    }, 10000); // hide modal after 4 seconds
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openJobCheck");
  const modal = document.getElementById("jobCheckModal");
  const closeBtn = document.getElementById("closeJobCheckModal");
  const form = document.getElementById("jobSkillForm");
  const resultBox = document.getElementById("jobCheckMessage");

  const jobList = [
    { role: "Frontend Developer", location: "Chennai", skills: ["HTML", "CSS", "React", "Javascript"] },
    { role: "Backend Developer", location: "Chennai", skills: ["Java", "Spring Boot", "SQL"] },
    { role: "UI/UX Designer", location: "Chennai", skills: ["Figma", "Adobe XD"] },
    { role: "DevOps Engineer", location: "Chennai", skills: ["AWS", "Docker", "Jenkins"] },
    { role: "Full Stack Developer", location: "Chennai", skills: ["MERN", "Node", "MongoDB"] },
    { role: "QA Engineer", location: "Chennai", skills: ["Selenium", "JUnit"] }
  ];

  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "flex";
    form.reset();
    resultBox.textContent = "";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const skill = document.getElementById("jobSkillInput").value.toLowerCase().trim();
  const location = document.getElementById("jobLocationInput").value.toLowerCase().trim();

  const match = jobList.find(job =>
    job.location.toLowerCase() === location &&
    job.skills.some(s => s.toLowerCase() === skill)
  );

  if (match) {
    resultBox.innerHTML = `✅ <b>${match.role}</b> is available in <b>${location}</b> for your skill <b>${skill}</b>.`;
    resultBox.style.color = "#155724";

    // Scroll and highlight the matched card
    setTimeout(() => {
      document.getElementById("jobCheckModal").style.display = "none";

      setTimeout(() => {
        // Scroll to careers section
        const careers = document.getElementById("careers");
        careers.scrollIntoView({ behavior: "smooth" });

        // Highlight job card
        const allCards = document.querySelectorAll(".job-card");
        allCards.forEach(card => {
          if (card.dataset.role && card.dataset.role.toLowerCase() === match.role.toLowerCase()) {
            card.classList.add("job-highlight");

            // Remove highlight after 4 seconds
            setTimeout(() => {
              card.classList.remove("job-highlight");
            }, 10000);
          }
        });
      }, 400);
    }, 1500);
  } else {
    resultBox.innerHTML = `❌ No openings found for <b>${skill}</b> in <b>${location}</b>.`;
    resultBox.style.color = "#721c24";
  }
});
});
document.addEventListener("DOMContentLoaded", () => {
  const applyModal = document.getElementById("applyModal");
  const closeApply = document.getElementById("closeApplyModal");
  const applyForm = document.getElementById("applyForm");
  const thankYouMsg = document.getElementById("applyThankYou");
  const jobTitleSpan = document.getElementById("jobTitlePlaceholder");

  // Open apply modal with job title
  document.querySelectorAll(".apply-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const jobCard = e.target.closest(".job-card");
      const jobTitle = jobCard.querySelector("h3").innerText;

      jobTitleSpan.textContent = jobTitle;
      applyModal.style.display = "flex";

      applyForm.reset();
      thankYouMsg.style.display = "none";
      applyForm.style.display = "block";
    });
  });

  // Close modal
  closeApply.addEventListener("click", () => {
    applyModal.style.display = "none";
  });

  // Close when clicking outside modal
  window.addEventListener("click", e => {
    if (e.target === applyModal) {
      applyModal.style.display = "none";
    }
  });

  // Form submit
  applyForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Optional: get form values for debugging
    const name = document.getElementById("applicantName").value;
    const email = document.getElementById("applicantEmail").value;
    const phone = document.getElementById("countryCode").value + " " + document.getElementById("applicantPhone").value;


    const native = document.getElementById("applicantNative").value;
    const country = document.getElementById("applicantCountry").value;
    const state = document.getElementById("applicantState").value;
    const pincode = document.getElementById("applicantPincode").value;
    const message = document.getElementById("applicantMessage").value;
    const resume = document.getElementById("resumeUpload").files[0];

    console.log("Form submitted:", {
      name, email, phone, native, country, state, pincode, message, resume
    });

    // Show thank you message
    thankYouMsg.innerHTML = `✅ Thanks <b>${name}</b>! Your application for <b>${jobTitleSpan.textContent}</b> was received.`;
    thankYouMsg.style.display = "block";
    applyForm.style.display = "none";

    setTimeout(() => {
      applyModal.style.display = "none";
      applyForm.style.display = "block";
      thankYouMsg.style.display = "none";
      applyForm.reset();
    }, 5000);
  });
});

