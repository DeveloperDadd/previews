/*
 * Applies SITE_CONFIG (site-config.js) to the page:
 *   1. Brand colors -> CSS variables on :root
 *   2. Google Fonts -> loaded and set as --headingFont / --bodyFont
 *   3. {{tokens}} in text and attributes -> replaced with config values
 *   4. Marks the current page's nav link as active
 * You shouldn't need to edit this file.
 */
(function () {
  var config = window.SITE_CONFIG || {};
  var root = document.documentElement;

  // ---- 1. Colors ----
  var colors = config.colors || {};
  Object.keys(colors).forEach(function (key) {
    if (colors[key]) root.style.setProperty("--" + key, colors[key]);
  });

  // ---- 2. Fonts ----
  var fonts = config.fonts || {};
  var families = [fonts.heading, fonts.body].filter(Boolean).filter(function (f, i, a) {
    return a.indexOf(f) === i;
  });
  var fontsUrl =
    fonts.googleFontsUrl ||
    (families.length
      ? "https://fonts.googleapis.com/css2?" +
        families
          .map(function (f) {
            return "family=" + encodeURIComponent(f).replace(/%20/g, "+") + ":wght@400;700;900";
          })
          .join("&") +
        "&display=swap"
      : "");
  if (fontsUrl) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = fontsUrl;
    document.head.appendChild(link);
  }
  if (fonts.heading) root.style.setProperty("--headingFont", '"' + fonts.heading + '", sans-serif');
  if (fonts.body) root.style.setProperty("--bodyFont", '"' + fonts.body + '", sans-serif');

  // ---- 3. Tokens ----
  var contact = config.contact || {};
  var computed = {
    year: String(new Date().getFullYear()),
    contact: {
      phoneHref: "tel:" + String(contact.phone || "").replace(/[^\d+]/g, "").replace(/^(\d{10})$/, "+1$1"),
      emailHref: "mailto:" + (contact.email || ""),
    },
  };

  function lookup(path) {
    var sources = [computed, config];
    for (var s = 0; s < sources.length; s++) {
      var value = path.split(".").reduce(function (obj, key) {
        return obj == null ? undefined : obj[key];
      }, sources[s]);
      if (value !== undefined && value !== null && typeof value !== "object") return String(value);
    }
    return undefined;
  }

  var TOKEN = /\{\{\s*([\w.]+)\s*\}\}/g;
  function fill(str) {
    return str.replace(TOKEN, function (match, path) {
      var value = lookup(path);
      if (value === undefined) {
        console.warn("[site.js] No config value for " + match);
        return match;
      }
      return value;
    });
  }

  function replaceTokens(node) {
    // Text nodes
    var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    var textNode;
    while ((textNode = walker.nextNode())) {
      if (textNode.nodeValue.indexOf("{{") !== -1) textNode.nodeValue = fill(textNode.nodeValue);
    }
    // Attributes
    var all = node.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var attrs = all[i].attributes;
      for (var j = 0; j < attrs.length; j++) {
        if (attrs[j].value.indexOf("{{") !== -1) attrs[j].value = fill(attrs[j].value);
      }
    }
  }

  document.title = fill(document.title);
  replaceTokens(document.head);
  replaceTokens(document.body);

  // Contact form: if no formAction is set, send it as an email instead.
  var form = document.querySelector("form[data-contact-form]");
  if (form) {
    if (contact.formAction) {
      form.action = contact.formAction;
      form.method = "POST";
    } else {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var lines = [];
        new FormData(form).forEach(function (value, key) {
          lines.push(key + ": " + value);
        });
        window.location.href =
          "mailto:" + contact.email +
          "?subject=" + encodeURIComponent("Website inquiry") +
          "&body=" + encodeURIComponent(lines.join("\n"));
      });
    }
  }

  // Hide empty map embeds
  document.querySelectorAll("iframe[data-map]").forEach(function (frame) {
    if (!contact.mapEmbed) frame.style.display = "none";
  });

  // ---- 4. Active nav link ----
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[href]").forEach(function (a) {
    if (a.getAttribute("href").split("#")[0] === page) a.classList.add("cs-active");
  });

  root.classList.remove("site-loading");
})();
(() => {
    // Configuration
    const CONFIG = {
        BREAKPOINTS: {
            MOBILE: 1023.5,
        },
        SELECTORS: {
            body: "body",
            navigation: "#cs-navigation",
            hamburger: "#cs-navigation .cs-toggle",
            menuWrapper: "#cs-ul-wrapper",
            dropdownToggle: ".cs-dropdown-toggle",
            dropdown: ".cs-dropdown",
            dropdownMenu: ".cs-drop-ul",
        },
        CLASSES: {
            active: "cs-active",
            menuOpen: "cs-open",
        },
    };

    // DOM Elements
    const elements = {
        body: document.querySelector(CONFIG.SELECTORS.body),
        navigation: document.querySelector(CONFIG.SELECTORS.navigation),
        hamburger: document.querySelector(CONFIG.SELECTORS.hamburger),
        menuWrapper: document.querySelector(CONFIG.SELECTORS.menuWrapper),
    };

    // Utilities
    const isMobile = () => window.matchMedia(`(max-width: ${CONFIG.BREAKPOINTS.MOBILE}px)`).matches;

    const toggleAttribute = (element, attribute, value1 = "true", value2 = "false") => {
        if (!element) return;
        const current = element.getAttribute(attribute);
        element.setAttribute(attribute, current === value1 ? value2 : value1);
    };

    const toggleInert = (element) => element && (element.inert = !element.inert);

    // Dropdown Management
    const dropdownManager = {
        close(dropdown, shouldFocus = false) {
            if (!dropdown || !dropdown.classList.contains(CONFIG.CLASSES.active)) return false;

            dropdown.classList.remove(CONFIG.CLASSES.active);
            const button = dropdown.querySelector(CONFIG.SELECTORS.dropdownToggle);
            const menu = dropdown.querySelector(CONFIG.SELECTORS.dropdownMenu);

            if (button) {
                button.setAttribute("aria-expanded", "false");
                shouldFocus && button.focus();
            }

            if (menu) {
                menu.inert = true;
            }

            return true;
        },

        toggle(element) {
            element.classList.toggle(CONFIG.CLASSES.active);
            const button = element.querySelector(CONFIG.SELECTORS.dropdownToggle);
            const menu = element.querySelector(CONFIG.SELECTORS.dropdownMenu);

            button && toggleAttribute(button, "aria-expanded");
            menu && toggleInert(menu);
        },

        closeAll() {
            if (!elements.navigation) return false;
            let closed = false;

            elements.navigation.querySelectorAll(`${CONFIG.SELECTORS.dropdown}.${CONFIG.CLASSES.active}`).forEach((dropdown) => {
                this.close(dropdown, true);
                closed = true;
            });

            return closed;
        },
    };

    // Menu Management
    const menuManager = {
        toggle() {
            if (!elements.hamburger || !elements.navigation) return;

            const isClosing = elements.navigation.classList.contains(CONFIG.CLASSES.active);

            [elements.hamburger, elements.navigation].forEach((el) => el.classList.toggle(CONFIG.CLASSES.active));
            elements.body.classList.toggle(CONFIG.CLASSES.menuOpen);
            toggleAttribute(elements.hamburger, "aria-expanded");

            // Only manage inert state on mobile devices
            if (elements.menuWrapper && isMobile()) {
                toggleInert(elements.menuWrapper);
            }

            // When closing the mobile menu, also close any open dropdowns
            isClosing && dropdownManager.closeAll();
        },
    };

    // Keyboard Management
    const keyboardManager = {
        handleEscape() {
            if (!elements.navigation) return;

            // Close any open dropdown menus first
            const dropdownsClosed = dropdownManager.closeAll();
            if (dropdownsClosed) return;

            // Then close hamburger menu if open
            if (elements.hamburger && elements.hamburger.classList.contains(CONFIG.CLASSES.active)) {
                menuManager.toggle();
                elements.hamburger.focus();
            }
        },
    };

    // Event Management
    const eventManager = {
        handleDropdownClick(event) {
            if (!isMobile()) return;

            const button = event.target.closest(CONFIG.SELECTORS.dropdownToggle);
            if (!button) return;

            event.preventDefault();
            const dropdown = button.closest(CONFIG.SELECTORS.dropdown);
            if (dropdown) {
                dropdownManager.toggle(dropdown);
            }
        },

        handleDropdownKeydown(event) {
            if (event.key !== "Enter" && event.key !== " ") return;

            const button = event.target.closest(CONFIG.SELECTORS.dropdownToggle);
            if (!button) return;

            event.preventDefault();
            const dropdown = button.closest(CONFIG.SELECTORS.dropdown);
            if (dropdown) {
                dropdownManager.toggle(dropdown);
            }
        },

        handleFocusOut(event) {
            setTimeout(() => {
                if (!event.relatedTarget) return;

                const dropdown = event.target.closest(CONFIG.SELECTORS.dropdown);
                if (dropdown?.classList.contains(CONFIG.CLASSES.active) && !dropdown.contains(event.relatedTarget)) {
                    dropdownManager.close(dropdown);
                }
            }, 10);
        },

        handleMobileFocus(event) {
            if (!isMobile() || !elements.navigation.classList.contains(CONFIG.CLASSES.active)) return;
            if (elements.menuWrapper.contains(event.target) || elements.hamburger.contains(event.target)) return;

            menuManager.toggle();
        },

        handleDropdownHover(event) {
            if (isMobile()) return; // Only apply hover behavior on desktop

            const dropdown = event.target.closest(CONFIG.SELECTORS.dropdown);
            if (!dropdown) return;

            const menu = dropdown.querySelector(CONFIG.SELECTORS.dropdownMenu);
            if (!menu) return;

            if (event.type === "mouseenter") {
                menu.inert = false;
            } else if (event.type === "mouseleave") {
                // Only set inert=true if mouse is leaving the entire dropdown area
                // Use setTimeout to allow mouseleave/mouseenter events to complete
                setTimeout(() => {
                    // Check if mouse is still over the dropdown or its menu
                    if (!dropdown.matches(':hover')) {
                        menu.inert = true;
                    }
                }, 1);
            }
        },
    };

    // Initialization & Setup
    const init = {
        inertState() {
            if (!elements.menuWrapper) return;

            // On mobile, menu starts closed, so set inert=true
            // On desktop, menu is always visible, so set inert=false
            elements.menuWrapper.inert = isMobile();

            // Initialize dropdown menus - they start closed, so inert=true on all devices
            if (elements.navigation) {
                const dropdownMenus = elements.navigation.querySelectorAll(CONFIG.SELECTORS.dropdownMenu);
                dropdownMenus.forEach((dropdown) => {
                    dropdown.inert = true;
                });
            }
        },

        eventListeners() {
            if (!elements.hamburger || !elements.navigation) return;

            // Hamburger menu
            elements.hamburger.addEventListener("click", menuManager.toggle);
            elements.navigation.addEventListener("click", (e) => {
                if (e.target === elements.navigation && elements.navigation.classList.contains(CONFIG.CLASSES.active)) {
                    menuManager.toggle();
                }
            });

            // Dropdown delegation
            elements.navigation.addEventListener("click", eventManager.handleDropdownClick);
            elements.navigation.addEventListener("keydown", eventManager.handleDropdownKeydown);
            elements.navigation.addEventListener("focusout", eventManager.handleFocusOut);

            // Desktop hover listeners for inert management
            elements.navigation.addEventListener("mouseenter", eventManager.handleDropdownHover, true);
            elements.navigation.addEventListener("mouseleave", eventManager.handleDropdownHover, true);

            // Global events
            document.addEventListener("keydown", (e) => e.key === "Escape" && keyboardManager.handleEscape());
            document.addEventListener("focusin", eventManager.handleMobileFocus);

            // Resize handling
            window.addEventListener("resize", () => {
                this.inertState();
                if (!isMobile() && elements.navigation.classList.contains(CONFIG.CLASSES.active)) {
                    menuManager.toggle();
                }
            });
        },
    };

    // Initialize navigation system
    init.inertState();
    init.eventListeners();
})();