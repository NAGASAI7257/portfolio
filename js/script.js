/* ==========================================================================
   script.js
   Small, dependency-free interactions:
   1. Typewriter effect for the hero "developer.js" code block
   2. Active-tab highlighting as the user scrolls (scrollspy)
   3. Mobile tab-bar toggle
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  typeHeroCode();
  setupScrollSpy();
  setupMobileMenu();
  document.getElementById("statusYear").textContent = new Date().getFullYear();
});

/* --------------------------------------------------------------------------
   1. Typewriter effect
   -------------------------------------------------------------------------- */
function typeHeroCode() {
  const target = document.getElementById("typedCode");
  if (!target) return;

  // Respect users who prefer reduced motion: render instantly, no animation.
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lines = [
    { text: "const developer = {", html: '<span class="kw">const</span> developer = {' },
    { text: '  name: "Lakkadasu Daneswar Nagasai",', html: '  name: <span class="str">"Lakkadasu Daneswar Nagasai"</span>,' },
    { text: '  role: "Aspiring Software Development Engineer",', html: '  role: <span class="str">"Aspiring Software Development Engineer"</span>,' },
    { text: "  cgpa: 9.03,", html: "  cgpa: <span class=\"fn\">9.03</span>," },
    { text: '  stack: ["React", "Node.js", "Express", "Flask", "MySQL"],', html: '  stack: [<span class="str">"React"</span>, <span class="str">"Node.js"</span>, <span class="str">"Express"</span>, <span class="str">"Flask"</span>, <span class="str">"MySQL"</span>],' },
    { text: '  status: "Open to SDE Internships",', html: '  status: <span class="str">"Open to SDE Internships"</span>,' },
    { text: "};", html: "};" },
  ];

  if (prefersReducedMotion) {
    target.innerHTML = lines
      .map((line, i) => `<span class="line-num">${i + 1}</span>${line.html}`)
      .join("\n");
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let renderedSoFar = "";

  function typeNextChar() {
    if (lineIndex >= lines.length) {
      target.innerHTML = renderedSoFar; // final clean render, no cursor
      return;
    }

    const currentLine = lines[lineIndex];
    charIndex++;

    const partialLine = currentLine.text.slice(0, charIndex);
    const previousLines = lines
      .slice(0, lineIndex)
      .map((l, i) => `<span class="line-num">${i + 1}</span>${l.html}`)
      .join("\n");

    const currentRendered = `<span class="line-num">${lineIndex + 1}</span>${escapeAndHighlight(partialLine, currentLine)}<span class="cursor"></span>`;

    renderedSoFar = previousLines + (previousLines ? "\n" : "") + currentRendered;
    target.innerHTML = renderedSoFar;

    if (charIndex >= currentLine.text.length) {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeNextChar, 120);
    } else {
      setTimeout(typeNextChar, 16);
    }
  }

  // Simple partial-line highlighter: once the full line is typed we already
  // have the final `html`, so mid-line we just show plain text to keep this
  // fast and dependency-free.
  function escapeAndHighlight(partialText, line) {
    if (partialText === line.text) return line.html;
    return partialText.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  typeNextChar();
}

/* --------------------------------------------------------------------------
   2. Scrollspy — highlight the matching tab as sections scroll into view
   -------------------------------------------------------------------------- */
function setupScrollSpy() {
  const sections = document.querySelectorAll(".section");
  const tabs = document.querySelectorAll(".tab");

  if (!sections.length || !tabs.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          tabs.forEach((tab) => {
            tab.classList.toggle("active", tab.dataset.tab === id);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   3. Mobile menu toggle — shows/hides the tab bar on narrow screens
   -------------------------------------------------------------------------- */
function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const tabbar = document.getElementById("tabbar");
  if (!toggle || !tabbar) return;

  toggle.addEventListener("click", () => {
    const isOpen = tabbar.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after picking a tab on mobile
  tabbar.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      tabbar.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
