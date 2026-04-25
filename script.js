const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("is-open");
  });
}

if (siteHeader) {
  const syncHeaderState = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });
}

const revealItems = document.querySelectorAll(
  ".site-header, .hero-copy > *, .hero-media, .hero-card-row > *, .hero-metrics li, .page-hero-copy > *, .page-hero-visual, .section-heading, .logo-row > *, .service-card, .service-package-card, .service-personal-cta > *, .project-card, .testimonial-card, .process-card, .detail-card, .case-study, .story-card, .team-card, .contact-card, .contact-side article, .collaborator-card, .instagram-live-copy, .instagram-embed-shell, .cta-section > *, .site-footer > *"
);

if ("IntersectionObserver" in window && revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal", "is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.transitionDelay = `${Math.min(0.36, index * 0.03)}s`;
    observer.observe(item);
  });
}

const web3FormsKey =
  document
    .querySelector('meta[name="web3forms-access-key"]')
    ?.getAttribute("content")
    ?.trim() || "";

const web3FormsUrl = "https://api.web3forms.com/submit";
const web3FormsForms = document.querySelectorAll("[data-web3forms-form]");

const upsertFormStatus = (form, type, message) => {
  let status = form.querySelector(".form-status");

  if (!status) {
    status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("aria-live", "polite");
    form.appendChild(status);
  }

  status.className = `form-status form-status-${type}`;
  status.textContent = message;
};

web3FormsForms.forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!web3FormsKey || web3FormsKey === "YOUR_ACCESS_KEY_HERE") {
      upsertFormStatus(
        form,
        "error",
        "Add your Web3Forms access key in the page head before submitting this form."
      );
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const defaultButtonLabel = submitButton?.textContent || "Submit";
    const formData = new FormData(form);

    formData.set("access_key", web3FormsKey);

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    upsertFormStatus(form, "loading", "Sending your message...");

    try {
      const response = await fetch(web3FormsUrl, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong while sending the form.");
      }

      upsertFormStatus(
        form,
        "success",
        form.dataset.successMessage ||
          "Thanks for reaching out. Your message has been sent successfully."
      );
      form.reset();
    } catch (error) {
      upsertFormStatus(
        form,
        "error",
        error instanceof Error
          ? error.message
          : "We could not send your message right now. Please try again."
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = defaultButtonLabel;
      }
    }
  });
});

const accordionToggles = document.querySelectorAll(".service-accordion-toggle");

accordionToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const panel = toggle.nextElementSibling;
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    const icon = toggle.querySelector(".accordion-icon");

    toggle.setAttribute("aria-expanded", String(!isExpanded));

    if (panel) {
      panel.classList.toggle("is-open", !isExpanded);
    }

    if (icon) {
      icon.textContent = isExpanded ? "+" : "-";
    }
  });
});

const floatingWhatsAppLinks = document.querySelectorAll(".floating-whatsapp");

if (floatingWhatsAppLinks.length > 0) {
  const phoneNumber = "2349138823341";
  const defaultMessage =
    "Hello Lowskitech, I would like to chat about building a website.";

  const chatPanel = document.createElement("aside");
  chatPanel.className = "whatsapp-chat-panel";
  chatPanel.setAttribute("aria-hidden", "true");
  chatPanel.innerHTML = `
    <div class="whatsapp-chat-header">
      <img class="whatsapp-chat-avatar" src="assets/logol.jpeg" alt="Lowskitech logo" />
      <div class="whatsapp-chat-meta">
        <strong>Lowskitech</strong>
        <span class="whatsapp-chat-status">Usually replies quickly on WhatsApp</span>
        <span class="whatsapp-chat-number">+234 913 882 3341</span>
      </div>
      <button class="whatsapp-chat-close" type="button" aria-label="Close WhatsApp chat">×</button>
    </div>
    <div class="whatsapp-chat-body">
      <div class="whatsapp-chat-thread">
        <div class="whatsapp-chat-bubble support">
          Hi there. Welcome to Lowskitech.
          <span class="whatsapp-chat-time">Just now</span>
        </div>
        <div class="whatsapp-chat-bubble support soft">
          I am online and ready to help with your website, pricing, or project questions.
          <span class="whatsapp-chat-time">Just now</span>
        </div>
      </div>
      <div class="whatsapp-chat-quick-replies">
        <button class="whatsapp-chat-chip" type="button" data-message="Hello Lowskitech, I need a website and would like to get started.">I need a website</button>
        <button class="whatsapp-chat-chip" type="button" data-message="Hello Lowskitech, please share your pricing and package options.">Pricing</button>
        <button class="whatsapp-chat-chip" type="button" data-message="Hello Lowskitech, I would like to talk to support about my project.">Talk to support</button>
      </div>
      <textarea class="whatsapp-chat-input" placeholder="Type your message here...">${defaultMessage}</textarea>
      <div class="whatsapp-chat-actions">
        <button class="button whatsapp-chat-send" type="button">Continue To WhatsApp</button>
        <button class="button button-secondary whatsapp-chat-cancel" type="button">Close</button>
      </div>
      <p class="whatsapp-chat-note">
        This chat box stays on the page. The real WhatsApp conversation opens only when you choose to continue.
      </p>
    </div>
  `;

  document.body.appendChild(chatPanel);

  const chatInput = chatPanel.querySelector(".whatsapp-chat-input");
  const closeButtons = chatPanel.querySelectorAll(
    ".whatsapp-chat-close, .whatsapp-chat-cancel"
  );
  const sendButton = chatPanel.querySelector(".whatsapp-chat-send");
  const quickReplyButtons = chatPanel.querySelectorAll(".whatsapp-chat-chip");

  const openChatPanel = () => {
    chatPanel.classList.add("is-open");
    chatPanel.setAttribute("aria-hidden", "false");
    if (chatInput) {
      window.setTimeout(() => chatInput.focus(), 120);
    }
  };

  const closeChatPanel = () => {
    chatPanel.classList.remove("is-open");
    chatPanel.setAttribute("aria-hidden", "true");
  };

  floatingWhatsAppLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openChatPanel();
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeChatPanel);
  });

  quickReplyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const message = button.getAttribute("data-message");
      if (chatInput && message) {
        chatInput.value = message;
        chatInput.focus();
      }
    });
  });

  sendButton?.addEventListener("click", () => {
    const typedMessage = chatInput?.value.trim() || defaultMessage;
    const chatUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(typedMessage)}`;
    window.open(chatUrl, "_blank", "noopener,noreferrer");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && chatPanel.classList.contains("is-open")) {
      closeChatPanel();
    }
  });
}
