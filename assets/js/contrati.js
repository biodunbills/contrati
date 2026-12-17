(function () {
  "use strict";

  var scriptEl = document.currentScript;
  var scriptSrc = scriptEl ? scriptEl.getAttribute("src") || "" : "";
  var prefix = scriptSrc.indexOf("../") === 0 ? "../" : "";

  if (window.jQuery) {
    window.jQuery.uiBackCompat = true;
  }

  window.elementorFrontendConfig = {
    environmentMode: { edit: false, wpPreview: false, isScriptDebug: false },
    i18n: {
      shareOnFacebook: "Share on Facebook",
      shareOnX: "Share on X",
      pinIt: "Pin it",
      download: "Download",
      downloadImage: "Download image",
      fullscreen: "Fullscreen",
      zoom: "Zoom",
      share: "Share",
      playVideo: "Play Video",
      previous: "Previous",
      next: "Next",
      close: "Close",
      a11yCarouselPrevSlideMessage: "Previous slide",
      a11yCarouselNextSlideMessage: "Next slide",
      a11yCarouselFirstSlideMessage: "This is the first slide",
      a11yCarouselLastSlideMessage: "This is the last slide",
      a11yCarouselPaginationBulletMessage: "Go to slide"
    },
    is_rtl: false,
    breakpoints: { xs: 0, sm: 480, md: 768, lg: 1025, xl: 1440, xxl: 1600 },
    responsive: {
      breakpoints: {
        mobile: { label: "Mobile Portrait", value: 767, default_value: 767, direction: "max", is_enabled: true },
        mobile_extra: { label: "Mobile Landscape", value: 880, default_value: 880, direction: "max", is_enabled: false },
        tablet: { label: "Tablet Portrait", value: 1024, default_value: 1024, direction: "max", is_enabled: true },
        tablet_extra: { label: "Tablet Landscape", value: 1200, default_value: 1200, direction: "max", is_enabled: false },
        laptop: { label: "Laptop", value: 1366, default_value: 1366, direction: "max", is_enabled: false },
        widescreen: { label: "Widescreen", value: 2400, default_value: 2400, direction: "min", is_enabled: false }
      },
      hasCustomBreakpoints: false
    },
    version: "4.4.2",
    is_static: false,
    experimentalFeatures: {
      additional_custom_breakpoints: true,
      container: true,
      theme_builder_v2: true,
      "hello-theme-header-footer": true,
      "nested-elements": true
    },
    urls: {
      assets: prefix + "assets/elementor/",
      ajaxurl: "",
      uploadUrl: prefix + "assets/media"
    },
    nonces: { floatingButtonsClickTracking: "fc018333e4", atomicFormsSendForm: "79a09deee7" },
    swiperClass: "swiper",
    settings: { page: [], editorPreferences: [] },
    kit: {
      active_breakpoints: ["viewport_mobile", "viewport_tablet"],
      global_image_lightbox: "yes",
      lightbox_enable_counter: "yes",
      lightbox_enable_fullscreen: "yes",
      lightbox_enable_zoom: "yes",
      lightbox_enable_share: "yes",
      lightbox_title_src: "title",
      lightbox_description_src: "description",
      hello_header_logo_type: "logo",
      hello_header_menu_layout: "horizontal",
      hello_footer_logo_type: "logo"
    },
    post: { id: 0, title: document.title || "Contrati", excerpt: "", featuredImage: false }
  };

  window.ElementorProFrontendConfig = {
    ajaxurl: "",
    nonce: "7dc2e1c873",
    urls: {
      assets: prefix + "assets/elementor-pro/",
      rest: ""
    },
    settings: { lazy_load_background_images: true },
    popup: { hasPopUps: false },
    shareButtonsNetworks: {
      facebook: { title: "Facebook", has_counter: true },
      twitter: { title: "Twitter" },
      linkedin: { title: "LinkedIn", has_counter: true },
      pinterest: { title: "Pinterest", has_counter: true },
      whatsapp: { title: "WhatsApp" },
      email: { title: "Email" },
      "x-twitter": { title: "X" }
    },
    facebook_sdk: { lang: "en", app_id: "" },
    lottie: { defaultAnimationUrl: "" }
  };

  function lazyloadRunObserver() {
    var lazyloadBackgrounds = document.querySelectorAll(".e-con.e-parent:not(.e-lazyloaded)");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < lazyloadBackgrounds.length; i++) {
        lazyloadBackgrounds[i].classList.add("e-lazyloaded");
      }
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (entry.target) {
              entry.target.classList.add("e-lazyloaded");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "200px 0px 200px 0px" }
    );
    lazyloadBackgrounds.forEach(function (el) {
      observer.observe(el);
    });
  }

  function resolveRelativeUrl(u) {
    if (!u || typeof u !== "string" || /^(https?:|data:|blob:|mailto:|tel:|#)/i.test(u)) {
      return u;
    }
    try {
      return new URL(u, window.location.href).href;
    } catch (e) {
      return u;
    }
  }

  function normalizeLightboxUrls() {
    var nodes = document.querySelectorAll("[data-elementor-lightbox], [data-e-action-hash]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var lb = el.getAttribute("data-elementor-lightbox");
      if (lb) {
        try {
          var obj = JSON.parse(lb);
          if (obj && obj.url) {
            obj.url = resolveRelativeUrl(obj.url);
            el.setAttribute("data-elementor-lightbox", JSON.stringify(obj));
          }
        } catch (e) {}
      }
      var hash = el.getAttribute("data-e-action-hash");
      if (hash) {
        try {
          var decoded = decodeURIComponent(hash);
          var match = decoded.match(/^(#elementor-action:action=lightbox&settings=)(.+)$/);
          if (match) {
            var settings = JSON.parse(atob(match[2]));
            if (settings && settings.url) {
              settings.url = resolveRelativeUrl(settings.url);
              var updated = match[1] + btoa(JSON.stringify(settings));
              el.setAttribute("data-e-action-hash", encodeURIComponent(updated).replace(/^%23/, "#"));
            }
          }
        } catch (e) {}
      }
    }
  }

  function initProjectTabs() {
    var tabGroups = document.querySelectorAll("[data-contrati-tabs]");
    for (var i = 0; i < tabGroups.length; i++) {
      (function (group) {
        var buttons = group.querySelectorAll("[data-tab-target]");
        var panels = group.querySelectorAll("[data-tab-panel]");
        for (var j = 0; j < buttons.length; j++) {
          buttons[j].addEventListener("click", function () {
            var target = this.getAttribute("data-tab-target");
            for (var k = 0; k < buttons.length; k++) {
              var active = buttons[k].getAttribute("data-tab-target") === target;
              buttons[k].classList.toggle("is-active", active);
              buttons[k].setAttribute("aria-selected", active ? "true" : "false");
            }
            for (var p = 0; p < panels.length; p++) {
              var show = panels[p].getAttribute("data-tab-panel") === target;
              panels[p].hidden = !show;
              panels[p].style.display = show ? "" : "none";
            }
          });
        }
      })(tabGroups[i]);
    }
  }

  function initStaticI18n() {
    if (window.wp && window.wp.i18n && typeof window.wp.i18n.setLocaleData === "function") {
      window.wp.i18n.setLocaleData({ "text direction\u0004ltr": ["ltr"] });
    }
  }

  function initCopyrightYear() {
    var year = String(new Date().getFullYear());
    var els = document.querySelectorAll(".contrati-year");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = year;
    }
  }

  function initHeroSlideEffects() {
    var slider = document.querySelector(".elementor-element-f86fefa");
    if (!slider) {
      return;
    }

    var headings = slider.querySelectorAll(".elementor-slide-heading");
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      if (h.getAttribute("data-ct-split") === "1") {
        continue;
      }
      var text = (h.textContent || "").trim();
      if (!text) {
        continue;
      }
      h.setAttribute("data-ct-split", "1");
      h.setAttribute("aria-label", text);
      h.textContent = "";

      var words = text.split(/\s+/);
      var charIdx = 0;
      for (var w = 0; w < words.length; w++) {
        var wordWrap = document.createElement("span");
        wordWrap.className = "ct-hero-word";
        wordWrap.setAttribute("aria-hidden", "true");
        var chars = Array.from(words[w]);
        for (var c = 0; c < chars.length; c++) {
          var ch = document.createElement("span");
          ch.className = "ct-hero-char";
          ch.textContent = chars[c];
          ch.style.setProperty("--char-index", String(charIdx++));
          wordWrap.appendChild(ch);
        }
        h.appendChild(wordWrap);
        if (w < words.length - 1) {
          h.appendChild(document.createTextNode(" "));
        }
      }
    }
  }

  function initScrollEffects() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    var targets = [];
    function mark(el, effect, delayMs) {
      if (!el || el.hasAttribute("data-ct-reveal")) {
        return;
      }
      if (el.closest("header") || el.closest(".elementor-element-ceedf8e") || el.closest(".elementor-element-f86fefa")) {
        return;
      }
      el.setAttribute("data-ct-reveal", effect);
      if (delayMs) {
        el.style.setProperty("--ct-delay", delayMs + "ms");
      }
      targets.push(el);
    }

    // 1. About split image & text
    mark(document.querySelector(".elementor-element-6f39476"), "clip-up", 0);
    mark(document.querySelector(".elementor-element-7f8e7b3"), "slide-right", 120);

    // 2. Team section heading + staggered cards
    var teamHeaders = document.querySelectorAll(".contrati-team-header");
    for (var i = 0; i < teamHeaders.length; i++) {
      mark(teamHeaders[i], "blur-up", 0);
    }
    var teamCards = document.querySelectorAll(".contrati-team-card");
    for (var i = 0; i < teamCards.length; i++) {
      mark(teamCards[i], "stagger-card", (i % 4) * 110);
    }

    // 3. Services / What we offer header + cards
    mark(document.querySelector(".elementor-element-83680e0"), "slide-left", 0);
    var serviceCards = document.querySelectorAll(".elementor-element-2539b1e .elementor-post");
    for (var i = 0; i < serviceCards.length; i++) {
      mark(serviceCards[i], "stagger-card", (i % 4) * 90);
    }

    // 4. Projects tabs, cards & gallery images
    mark(document.querySelector(".contrati-tabs-nav"), "fade-up", 0);
    var projectCards = document.querySelectorAll(".elementor-element-0358ced .elementor-post, .elementor-widget-posts:not(.elementor-element-2539b1e):not(.elementor-element-0358ced) .elementor-post");
    for (var i = 0; i < projectCards.length; i++) {
      mark(projectCards[i], "zoom-in", (i % 4) * 90);
    }
    mark(document.querySelector(".elementor-element-3df0de5"), "fade-up", 100);

    // 5. Testimonials heading + staggered items
    mark(document.querySelector(".ct-testimonials-eyebrow"), "fade-up", 0);
    mark(document.querySelector(".ct-testimonials-heading"), "blur-up", 80);
    var testItems = document.querySelectorAll(".ct-testimonial-item");
    for (var i = 0; i < testItems.length; i++) {
      mark(testItems[i], "stagger-up", (i % 4) * 100);
    }

    // 6. Services page alternating image & text panels
    mark(document.querySelector(".elementor-12 .elementor-element-0c0d735"), "clip-up", 0);
    mark(document.querySelector(".elementor-12 .elementor-element-39b98b7"), "slide-right", 100);
    mark(document.querySelector(".elementor-12 .elementor-element-a887049"), "slide-left", 100);
    mark(document.querySelector(".elementor-12 .elementor-element-2cd9bd6"), "clip-up", 0);
    mark(document.querySelector(".elementor-12 .elementor-element-a4775b7"), "clip-up", 0);
    mark(document.querySelector(".elementor-12 .elementor-element-2623162"), "slide-right", 100);
    mark(document.querySelector(".elementor-12 .elementor-element-b4498cf"), "slide-left", 100);
    mark(document.querySelector(".elementor-12 .elementor-element-30931a8"), "clip-up", 0);

    // 7. CTA band & general subpage parent sections / portfolio images
    mark(document.querySelector(".elementor-element-41393b2"), "fade-up", 0);
    var subSections = document.querySelectorAll(".elementor:not(.elementor-location-header):not(.elementor-location-footer) > .e-con.e-parent:not(.elementor-element-ceedf8e):not(.elementor-element-7d7b989):not(.elementor-element-d564940):not(.elementor-element-83680e0):not(.elementor-element-df02a04):not(.elementor-element-019d8cc):not(.elementor-element-586ab0f):not(.elementor-element-41393b2):not(.elementor-element-789866e)");
    for (var i = 0; i < subSections.length; i++) {
      mark(subSections[i], i % 2 === 0 ? "fade-up" : "blur-up", 0);
    }
    var galleryImgs = document.querySelectorAll(".wp-block-image, .wp-block-gallery .wp-block-image");
    for (var i = 0; i < galleryImgs.length; i++) {
      mark(galleryImgs[i], "zoom-in", (i % 3) * 80);
    }

    // 7. Footer
    mark(document.querySelector("footer.elementor-location-footer"), "fade", 0);

    if (!targets.length) {
      return;
    }

    document.documentElement.classList.add("ct-reveal-ready");

    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < targets.length; i++) {
        targets[i].classList.add("is-revealed");
      }
      return;
    }

    var vh = window.innerHeight || 800;
    var observer = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add("is-revealed");
            observer.unobserve(entries[j].target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    for (var i = 0; i < targets.length; i++) {
      var rect = targets[i].getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        targets[i].classList.add("is-revealed");
      } else {
        observer.observe(targets[i]);
      }
    }
  }

  function initSubpageHeroTextAnimations() {
    var selectors = [
      ".elementor-10 .elementor-element.elementor-element-455e4ed .elementor-heading-title",
      ".elementor-12 .elementor-element.elementor-element-46b2119 .elementor-heading-title",
      ".elementor-13 .elementor-element.elementor-element-b0ec6d7 .elementor-heading-title",
      ".elementor-14 .elementor-element.elementor-element-d9b465d .elementor-heading-title"
    ];
    for (var s = 0; s < selectors.length; s++) {
      var heading = document.querySelector(selectors[s]);
      if (!heading || heading.getAttribute("data-ct-split") === "1") {
        continue;
      }
      var text = (heading.textContent || "").trim();
      if (!text) {
        continue;
      }
      heading.setAttribute("data-ct-split", "1");
      heading.setAttribute("aria-label", text);
      heading.textContent = "";

      var words = text.split(/\s+/);
      var charIdx = 0;
      for (var w = 0; w < words.length; w++) {
        var wordWrap = document.createElement("span");
        wordWrap.className = "ct-hero-word";
        wordWrap.setAttribute("aria-hidden", "true");
        var chars = Array.from(words[w]);
        for (var c = 0; c < chars.length; c++) {
          var ch = document.createElement("span");
          ch.className = "ct-hero-char";
          ch.textContent = chars[c];
          ch.style.setProperty("--char-index", String(charIdx++));
          wordWrap.appendChild(ch);
        }
        heading.appendChild(wordWrap);
        if (w < words.length - 1) {
          heading.appendChild(document.createTextNode(" "));
        }
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initStaticI18n();
    lazyloadRunObserver();
    normalizeLightboxUrls();
    initProjectTabs();
    initCopyrightYear();
    initHeroSlideEffects();
    initSubpageHeroTextAnimations();
    initScrollEffects();
  });
  document.addEventListener("elementor/lazyload/observe", lazyloadRunObserver);

  document.addEventListener(
    "submit",
    function (event) {
      var form = event.target;
      if (!form || !form.classList || !form.classList.contains("elementor-form")) {
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var existingMsg = form.querySelector(".elementor-message");
      if (existingMsg) {
        existingMsg.remove();
      }

      var submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
      }

      var isNewsletter =
        form.querySelectorAll('input:not([type="hidden"]), textarea, select').length === 1 &&
        !!form.querySelector('input[type="email"]');

      setTimeout(function () {
        var msg = document.createElement("div");
        msg.className = "elementor-message elementor-message-success";
        msg.setAttribute("role", "alert");
        msg.textContent = isNewsletter
          ? "Thank you for subscribing!"
          : "Thank you for your message. We will get back to you shortly.";
        form.appendChild(msg);
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
        }
      }, 200);
    },
    true
  );
})();
