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
