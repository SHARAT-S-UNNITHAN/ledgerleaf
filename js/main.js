/* ==========================================================================
   Ledgerleaf — shared interactions (demo)
   Header, mobile nav, accordions, tabs, scroll reveal, counters, hero
   projection switcher, newsletter + contact demo forms.
   No dependencies. Everything is local to the browser.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* ---------- Header scroll state ---------- */
  function initHeader() {
    var header = $('[data-header]');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    var header = $('[data-header]');
    var toggle = $('[data-nav-toggle]');
    var nav = $('#site-nav');
    if (!header || !toggle || !nav) return;

    function setOpen(open) {
      header.classList.toggle('nav-open', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('nav-open'));
    });

    $all('a', nav).forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        header.classList.contains('nav-open') &&
        !header.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) setOpen(false);
    });

    /* Close the mobile menu when a same-page anchor is followed. */
    window.addEventListener('hashchange', function () {
      setOpen(false);
    });
  }

  /* ---------- Accordions (process steps + FAQ) ---------- */
  function initAccordions() {
    $all('[data-accordion]').forEach(function (accordion) {
      var single = accordion.getAttribute('data-single') === 'true';
      var triggers = $all('.acc-trigger', accordion);

      function itemOf(trigger) {
        return trigger.closest('.step, .faq-item, .acc-item');
      }

      function setState(trigger, open) {
        var item = itemOf(trigger);
        if (!item) return;
        item.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      }

      triggers.forEach(function (trigger) {
        var item = itemOf(trigger);
        /* Respect the state written in the HTML. */
        var initiallyOpen = !!(item && item.classList.contains('is-open'));
        trigger.setAttribute('aria-expanded', initiallyOpen ? 'true' : 'false');

        trigger.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          if (single) {
            triggers.forEach(function (other) {
              if (other !== trigger) setState(other, false);
            });
          }
          setState(trigger, !isOpen);
        });

        /* Arrow keys move between headers, like a native accordion. */
        trigger.addEventListener('keydown', function (event) {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          var index = triggers.indexOf(trigger);
          var next = triggers[index + (event.key === 'ArrowDown' ? 1 : -1)];
          if (next) next.focus();
        });
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var items = $all('[data-reveal]');
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Count-up stats ---------- */
  function initCounters() {
    var counters = $all('[data-count]');
    if (!counters.length) return;

    function format(n) {
      return Math.round(n).toLocaleString('en-IN');
    }

    function run(el) {
      var target = Number(el.getAttribute('data-count')) || 0;
      if (reduceMotion) {
        el.textContent = format(target);
        return;
      }
      var duration = 1500;
      var start = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        el.textContent = format(Number(el.getAttribute('data-count')) || 0);
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            run(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Hero projection switcher ---------- */
  function initProjection() {
    var card = $('[data-projection]');
    if (!card) return;

    var money = (window.LedgerleafCalc && window.LedgerleafCalc.money) || function (v) {
      return '₹' + Math.round(v).toLocaleString('en-IN');
    };
    var sipFV = (window.LedgerleafCalc && window.LedgerleafCalc.sipFutureValue) || function (p, r, y) {
      var i = r / 100 / 12;
      var n = Math.round(y * 12);
      return i === 0 ? p * n : p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    };

    var MODES = {
      grow: {
        title: 'Grow steadily',
        label: 'Projected corpus in 15 years',
        note: '₹15,000 / month · 12% p.a. · 15 years (illustrative)',
        monthly: '₹15,000',
        horizon: '15 yrs',
        risk: 'Moderate',
        p: 15000,
        r: 12,
        y: 15
      },
      protect: {
        title: 'Protect what matters',
        label: 'Safety cushion in 10 years',
        note: '₹5,000 / month · 8% p.a. · 10 years (illustrative)',
        monthly: '₹5,000',
        horizon: '10 yrs',
        risk: 'Low',
        p: 5000,
        r: 8,
        y: 10
      },
      retire: {
        title: 'Retire on your terms',
        label: 'Nest egg in 25 years',
        note: '₹20,000 / month · 12% p.a. · 25 years (illustrative)',
        monthly: '₹20,000',
        horizon: '25 yrs',
        risk: 'Balanced',
        p: 20000,
        r: 12,
        y: 25
      }
    };

    var tabs = $all('[data-set-mode]', card);
    var bars = $all('.bar', card);
    var figure = $('[data-mode-figure]', card);

    function setText(selector, text) {
      var el = $(selector, card);
      if (el) el.textContent = text;
    }

    function render(key) {
      var mode = MODES[key];
      if (!mode) return;

      card.setAttribute('data-mode', key);
      setText('[data-mode-title]', mode.title);
      setText('[data-mode-label]', mode.label);
      setText('[data-mode-note]', mode.note);
      setText('[data-mode-monthly]', mode.monthly);
      setText('[data-mode-horizon]', mode.horizon);
      setText('[data-mode-risk]', mode.risk);

      var finalValue = sipFV(mode.p, mode.r, mode.y);
      if (figure) figure.textContent = money(finalValue);

      var count = bars.length || 1;
      bars.forEach(function (bar, index) {
        /* Each bar is the value at that point along the horizon,
           scaled so the last bar is always full height. */
        var yearsAtBar = (mode.y * (index + 1)) / count;
        var value = sipFV(mode.p, mode.r, yearsAtBar);
        var pct = Math.max(8, (value / finalValue) * 100);
        bar.style.setProperty('--h', pct.toFixed(1) + '%');
        bar.style.opacity = (0.32 + 0.68 * (index / Math.max(1, count - 1))).toFixed(2);
      });

      tabs.forEach(function (tab) {
        var active = tab.getAttribute('data-set-mode') === key;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        render(tab.getAttribute('data-set-mode'));
      });

      tab.addEventListener('keydown', function (event) {
        var dir = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!dir) return;
        event.preventDefault();
        var next = tabs[(index + dir + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
    });

    render(card.getAttribute('data-mode') || 'grow');
  }

  /* ---------- Tabs (calculators page) ---------- */
  function initTabs() {
    $all('[data-tabs]').forEach(function (root) {
      var tabs = $all('[role="tab"]', root);
      var panels = $all('[role="tabpanel"]', root);
      if (!tabs.length) return;

      function activate(tab, focus) {
        tabs.forEach(function (t) {
          var selected = t === tab;
          t.setAttribute('aria-selected', selected ? 'true' : 'false');
          t.setAttribute('tabindex', selected ? '0' : '-1');
        });

        panels.forEach(function (panel) {
          var match = panel.id === tab.getAttribute('aria-controls');
          if (match) panel.removeAttribute('hidden');
          else panel.setAttribute('hidden', '');
        });

        if (focus) tab.focus();
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
          activate(tab, false);
        });

        tab.addEventListener('keydown', function (event) {
          var dir = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
          if (!dir) return;
          event.preventDefault();
          activate(tabs[(index + dir + tabs.length) % tabs.length], true);
        });
      });

      /* Deep link support, e.g. calculators.html#panel-retire */
      var hash = window.location.hash.replace('#', '');
      var fromHash = tabs.filter(function (tab) {
        return tab.getAttribute('aria-controls') === hash;
      })[0];
      var initial = fromHash || tabs.filter(function (tab) {
        return tab.getAttribute('aria-selected') === 'true';
      })[0] || tabs[0];
      activate(initial, false);

      window.addEventListener('hashchange', function () {
        var id = window.location.hash.replace('#', '');
        tabs.forEach(function (tab) {
          if (tab.getAttribute('aria-controls') === id) {
            activate(tab, false);
            var panel = document.getElementById(id);
            if (panel) panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
          }
        });
      });
    });
  }

  /* ---------- Newsletter (demo) ---------- */
  function initNewsletter() {
    $all('[data-newsletter]').forEach(function (form) {
      var msg = $('[data-newsletter-msg]', form.parentElement) || $('[data-newsletter-msg]', form);
      var input = $('input[type="email"]', form);
      var button = $('button[type="submit"]', form);
      var originalLabel = button ? button.textContent : '';

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var email = input ? input.value.trim() : '';
        var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

        if (!msg) return;

        if (!valid) {
          msg.textContent = 'Please enter a valid email address.';
          msg.classList.add('is-error');
          if (input) input.focus();
          return;
        }

        msg.classList.remove('is-error');
        msg.textContent = 'You are on the list — demo only, nothing was sent.';
        if (input) input.value = '';
        if (button) {
          button.textContent = 'Subscribed ✓';
          window.setTimeout(function () {
            button.textContent = originalLabel;
          }, 2600);
        }
      });
    });
  }

  /* ---------- Contact form (demo, no network) ---------- */
  function initContactForm() {
    var form = $('[data-contact-form]');
    if (!form) return;

    var success = $('[data-form-success]', form.parentElement) || $('[data-form-success]', form);
    var nameField = form.querySelector('[name="name"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var firstName = nameField && nameField.value.trim()
        ? nameField.value.trim().split(/\s+/)[0]
        : 'there';

      if (success) {
        success.textContent =
          'Thanks, ' + firstName + '! This is a demo form, so nothing was sent or stored. ' +
          'On a live site, your message would now be on its way to the studio inbox.';
        success.classList.add('is-visible');
        success.setAttribute('role', 'status');
      }

      form.reset();
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    var year = String(new Date().getFullYear());
    $all('[data-year]').forEach(function (el) {
      el.textContent = year;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initNav();
    initAccordions();
    initReveal();
    initCounters();
    initProjection();
    initTabs();
    initNewsletter();
    initContactForm();
    initYear();
  });
})();
