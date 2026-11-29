/* Header navigation behaviours.
 *
 * Two independent widgets live in the header:
 *
 *   1. The mobile menu (#nav-mobile), toggled by the hamburger
 *      (#nav-toggle). Hidden by default via `hidden`; `md:hidden`
 *      keeps it hidden at desktop widths.
 *   2. The desktop "Home" dropdown (#home-menu). The word "Home"
 *      links to /, while the caret button opens the list of PO-33
 *      sections. The menu also opens on hover / keyboard focus and
 *      closes on Escape, outside click, or pointer-leave.
 *
 * Each widget is initialised in its own block so a missing element
 * on a future template can never disable the other one.
 */
(function () {
  'use strict';

  /* ── 1. Mobile menu ─────────────────────────────────────────── */
  (function () {
    const btn = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-mobile');
    const iconOpen = document.getElementById('nav-toggle-icon-open');
    const iconClose = document.getElementById('nav-toggle-icon-close');
    if (!btn || !menu) return;

    function isOpen() {
      return !menu.classList.contains('hidden');
    }

    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    btn.addEventListener('click', function () {
      setOpen(!isOpen());
    });

    // Close the menu when the user picks an item.
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setOpen(false);
      });
    });

    // Escape closes the menu and returns focus to the toggle.
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && isOpen()) {
        setOpen(false);
        btn.focus();
      }
    });

    // If the user rotates / resizes to a wide viewport, force the menu
    // closed so the next narrow viewport starts from a known state.
    const mql = window.matchMedia('(min-width: 768px)');
    function onChange(e) { if (e.matches) setOpen(false); }
    if (mql.addEventListener) mql.addEventListener('change', onChange);
    else if (mql.addListener) mql.addListener(onChange);
  })();

  /* ── 2. Desktop dropdown (Home → PO-33 sections) ────────────── */
  (function () {
    const wrappers = Array.prototype.slice.call(
      document.querySelectorAll('[data-dropdown]')
    );
    if (!wrappers.length) return;

    const desktop = window.matchMedia('(min-width: 768px)');

    wrappers.forEach(function (wrapper) {
      const toggle = wrapper.querySelector('[data-dropdown-toggle]');
      const panelId = toggle && toggle.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!toggle || !panel) return;

      function isOpen() {
        return toggle.getAttribute('aria-expanded') === 'true';
      }

      function setOpen(open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.classList.toggle('hidden', !open);
      }

      /* Caret button: click toggles (keyboard + touch friendly). */
      toggle.addEventListener('click', function (ev) {
        ev.preventDefault();
        setOpen(!isOpen());
      });

      /* Hover intent on desktop. Pointer events are ignored on touch
         so a tap does not open-then-immediately-close the panel. */
      wrapper.addEventListener('pointerenter', function (ev) {
        if (!desktop.matches || ev.pointerType === 'touch') return;
        setOpen(true);
      });
      wrapper.addEventListener('pointerleave', function (ev) {
        if (!desktop.matches || ev.pointerType === 'touch') return;
        // Keep open while keyboard focus is inside the menu.
        if (!wrapper.contains(document.activeElement)) setOpen(false);
      });

      /* Keyboard: focus entering the wrapper opens the menu; leaving
         the last focusable child closes it. */
      wrapper.addEventListener('focusin', function () {
        if (desktop.matches) setOpen(true);
      });
      wrapper.addEventListener('focusout', function (ev) {
        if (!wrapper.contains(ev.relatedTarget)) setOpen(false);
      });

      /* Escape closes and returns focus to the caret. */
      wrapper.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && isOpen()) {
          setOpen(false);
          toggle.focus();
        }
      });

      /* A click anywhere outside closes the menu. */
      document.addEventListener('click', function (ev) {
        if (isOpen() && !wrapper.contains(ev.target)) setOpen(false);
      });

      /* Following a link inside the menu closes it. */
      panel.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          setOpen(false);
        });
      });

      /* Viewport changes reset the dropdown to a known state. */
      function onChange(e) {
        if (!e.matches) setOpen(false);
      }
      if (desktop.addEventListener) desktop.addEventListener('change', onChange);
      else if (desktop.addListener) desktop.addListener(onChange);
    });
  })();
})();

