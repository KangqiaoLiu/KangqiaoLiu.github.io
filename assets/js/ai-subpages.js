(function () {
  "use strict";

  var body = document.body;
  if (!body.classList.contains("is-archive-page")) return;

  var archive = document.querySelector(".archive");
  var metrics = document.getElementById("subpage-metrics");
  var isZh = body.classList.contains("is-zh");
  if (!archive) return;

  function label(en, zh) {
    return isZh ? zh : en;
  }

  function addMetric(value, text) {
    if (!metrics) return;
    var item = document.createElement("span");
    item.className = "subpage-metric";
    item.innerHTML = "<strong>" + value + "</strong><span>" + text + "</span>";
    metrics.appendChild(item);
  }

  function firstYear(text) {
    var match = text.match(/\b(?:19|20)\d{2}\b/);
    return match ? match[0] : "";
  }

  function addYearBadge(item) {
    var year = firstYear(item.textContent || "");
    if (!year || item.querySelector(":scope > .entry-year")) return;
    var badge = document.createElement("span");
    badge.className = "entry-year";
    badge.textContent = year;
    item.insertBefore(badge, item.firstChild);
  }

  function promoteLeadingDate(item) {
    var nodes = Array.prototype.slice.call(item.childNodes);
    for (var index = 0; index < nodes.length; index += 1) {
      var node = nodes[index];
      if (node.nodeType !== Node.TEXT_NODE) continue;
      var match = node.nodeValue.match(/^\s*((?:19|20)\d{2}[^\n]*)\s*(?:\n|$)/);
      if (!match) continue;

      var badge = document.createElement("span");
      badge.className = "entry-year";
      badge.textContent = match[1].trim();
      node.nodeValue = node.nodeValue.slice(match[0].length);
      item.insertBefore(badge, node);
      return;
    }
  }

  function promoteTeachingDate(item) {
    var date = item.querySelector(":scope > strong:first-child, :scope > p > strong:first-child");
    if (date && firstYear(date.textContent || "")) date.classList.add("entry-year");
  }

  function reveal(elements) {
    var targets = Array.prototype.slice.call(elements);
    targets.forEach(function (element, index) {
      element.classList.add("subpage-reveal");
      element.style.transitionDelay = Math.min(index % 5, 4) * 55 + "ms";
    });

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (element) { element.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries, activeObserver) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });

    targets.forEach(function (element) { observer.observe(element); });
  }

  if (body.classList.contains("is-research")) {
    var themes = archive.querySelectorAll(":scope > ul > li");
    var findings = archive.querySelectorAll(":scope > ul > li > ul > li");

    addMetric(themes.length, label("research themes", "研究主题"));
    addMetric(findings.length, label("selected results", "代表性结果"));
    reveal(archive.querySelectorAll(":scope > h1:not(.page__title), :scope > ul > li"));
  }

  if (body.classList.contains("is-projects")) {
    var projectItems = archive.querySelectorAll(":scope > .project-list > .project-card");
    var publicRepositories = archive.querySelectorAll(":scope > .project-list a[href*='github.com']");

    addMetric(projectItems.length, label("featured projects", "精选项目"));
    addMetric(publicRepositories.length, label("public repositories", "公开仓库"));
    reveal(projectItems);
  }

  if (body.classList.contains("is-publications")) {
    var publicationLists = archive.querySelectorAll(":scope > ol");
    var publicationItems = archive.querySelectorAll(":scope > ol > li");
    publicationItems.forEach(addYearBadge);

    // The bibliography contains preprints followed by peer-reviewed works.
    var preprints = publicationLists.length > 0 ? publicationLists[0].children.length : 0;
    var peerReviewed = publicationLists.length > 1 ? publicationLists[1].children.length : 0;
    var files = Array.prototype.filter.call(archive.querySelectorAll("a.btn"), function (link) {
      return /\.pdf(?:[?#]|$)/i.test(link.getAttribute("href") || "");
    }).length;

    addMetric(preprints + peerReviewed, label("works", "成果"));
    addMetric(peerReviewed, label("peer-reviewed", "同行评审"));
    addMetric(preprints, label("preprints", "预印本"));
    addMetric(files, label("PDF links", "PDF 链接"));
    reveal(archive.querySelectorAll(":scope > h2, :scope > ol > li"));

    // Discover categories and counts directly from the actual bibliography.
    var fieldCounts = new Map();
    var entryFields = new Map();
    var cardButtons = Array.from(archive.querySelectorAll(".pub-tag[data-pub-field]"));
    publicationItems.forEach(function (item) {
      var fields = new Set(Array.from(item.querySelectorAll(".pub-tag[data-pub-field]"), function (tag) { return tag.dataset.pubField; }));
      entryFields.set(item, fields);
      fields.forEach(function (field) { fieldCounts.set(field, (fieldCounts.get(field) || 0) + 1); });
    });
    if (fieldCounts.size && publicationLists.length) {
      var activeField = "";
      var toolbar = document.createElement("div");
      toolbar.className = "pub-filter";
      toolbar.setAttribute("role", "group");
      toolbar.setAttribute("aria-label", label("Filter by research field", "按研究领域筛选"));
      var heading = document.createElement("span");
      heading.className = "pub-filter-label";
      heading.textContent = label("Research fields", "研究领域");
      toolbar.appendChild(heading);
      var controls = document.createElement("div");
      controls.className = "pub-filter-controls";
      toolbar.appendChild(controls);
      var status = document.createElement("span");
      status.className = "pub-filter-status";
      status.setAttribute("aria-live", "polite");
      status.setAttribute("aria-atomic", "true");
      toolbar.appendChild(status);
      var filterButtons = new Map();
      function applyFilter(field) {
        activeField = field;
        var visible = 0;
        publicationItems.forEach(function (item) {
          var match = !field || entryFields.get(item).has(field);
          item.hidden = !match;
          if (match) { item.classList.add("is-visible"); visible += 1; }
        });
        publicationLists.forEach(function (list) {
          var hasMatches = Array.from(list.children).some(function (item) { return !item.hidden; });
          list.hidden = !hasMatches;
          var sectionHeading = list.previousElementSibling;
          if (sectionHeading && sectionHeading.tagName === "H2") {
            sectionHeading.hidden = !hasMatches;
            if (hasMatches) sectionHeading.classList.add("is-visible");
          }
        });
        filterButtons.forEach(function (button, key) { button.setAttribute("aria-pressed", String(key === field)); });
        cardButtons.forEach(function (button) { button.setAttribute("aria-pressed", String(!!field && button.dataset.pubField === field)); });
        status.textContent = label(visible + " / " + publicationItems.length + " works", "显示 " + visible + " / " + publicationItems.length + " 篇");
      }
      function addFilter(field, name, count) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "pub-tag pub-filter-button " + (field ? "pub-tag--" + field.replace(/\./g, "-") : "pub-filter-all");
        button.dataset.pubField = field;
        button.textContent = name;
        var number = document.createElement("span");
        number.className = "pub-filter-count";
        number.textContent = count;
        button.appendChild(number);
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", function () { applyFilter(field === activeField ? "" : field); });
        controls.appendChild(button);
        filterButtons.set(field, button);
      }
      addFilter("", label("All", "全部"), publicationItems.length);
      Array.from(fieldCounts.keys()).sort(function (a, b) { return a === "ai" ? -1 : b === "ai" ? 1 : a.localeCompare(b); }).forEach(function (field) {
        addFilter(field, field, fieldCounts.get(field));
      });
      var firstHeading = publicationLists[0].previousElementSibling;
      archive.insertBefore(toolbar, firstHeading && firstHeading.tagName === "H2" ? firstHeading : publicationLists[0]);
      cardButtons.forEach(function (button) {
        button.disabled = false;
        button.addEventListener("click", function () {
          var field = button.dataset.pubField;
          applyFilter(field === activeField ? "" : field);
          filterButtons.get(activeField).focus({ preventScroll: true });
          toolbar.scrollIntoView({ block: "start", behavior: "auto" });
        });
      });
      applyFilter("");
    }
  }

  if (body.classList.contains("is-cv")) {
    var cvSections = archive.querySelectorAll(":scope > h2");
    var cvItems = archive.querySelectorAll(":scope > h2 + ul > li");
    cvItems.forEach(promoteLeadingDate);

    addMetric(cvSections.length, label("sections", "分区"));
    addMetric(cvItems.length, label("entries", "条目"));
    reveal(archive.querySelectorAll(":scope > h2, :scope > h2 + ul > li"));
  }

  if (body.classList.contains("is-talks")) {
    var talkItems = archive.querySelectorAll(":scope > ol > li");
    talkItems.forEach(addYearBadge);
    var invited = Array.prototype.filter.call(talkItems, function (item) {
      return /invited seminar|邀请报告/i.test(item.textContent || "");
    }).length;

    addMetric(talkItems.length, label("presentations", "学术报告"));
    addMetric(invited, label("invited seminars", "邀请报告"));
    reveal(archive.querySelectorAll(":scope > h2, :scope > ol > li"));
  }

  if (body.classList.contains("is-teaching")) {
    var teachingSections = archive.querySelectorAll(":scope > h2");
    var teachingItems = archive.querySelectorAll(":scope > h2 + ol > li");
    teachingItems.forEach(promoteTeachingDate);

    addMetric(teachingSections.length, label("sections", "分区"));
    addMetric(teachingItems.length, label("teaching entries", "教学条目"));
    reveal(archive.querySelectorAll(":scope > h2, :scope > h2 + ol > li"));
  }
})();