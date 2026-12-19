/* ==========================================================================
   Ledgerleaf — calculator engine (demo)
   Works on any element with [data-calculator="sip|lumpsum|retire"].
   Everything runs locally in the browser; no data leaves the page.
   ========================================================================== */
(function () {
  'use strict';

  var inr = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  function money(value) {
    return inr.format(Math.round(value));
  }

  function trim(value) {
    var n = Number(value);
    return Number.isInteger(n) ? String(n) : n.toFixed(1);
  }

  function rawFormat(value, format) {
    var n = Number(value);
    if (format === 'currency') return money(n);
    if (format === 'percent') return trim(n) + '%';
    if (format === 'years') return trim(n) + (n === 1 ? ' year' : ' years');
    return String(n);
  }

  /* Future value of a monthly SIP compounded monthly, contribution at
     the start of each month. */
  function sipFutureValue(monthly, annualRate, years) {
    var i = annualRate / 100 / 12;
    var n = Math.round(years * 12);
    if (i === 0) return monthly * n;
    return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  }

  /* Lumpsum future value compounded annually. */
  function lumpsumFutureValue(amount, annualRate, years) {
    return amount * Math.pow(1 + annualRate / 100, years);
  }

  /* Each calculator returns a map of output-name -> { value, type }. */
  var ENGINES = {
    sip: function (v) {
      var invested = v.amount * 12 * v.years;
      var total = sipFutureValue(v.amount, v.rate, v.years);
      return {
        total: { value: total, type: 'money' },
        invested: { value: invested, type: 'money' },
        gains: { value: Math.max(0, total - invested), type: 'money' }
      };
    },

    lumpsum: function (v) {
      var total = lumpsumFutureValue(v.amount, v.rate, v.years);
      return {
        total: { value: total, type: 'money' },
        invested: { value: v.amount, type: 'money' },
        gains: { value: Math.max(0, total - v.amount), type: 'money' }
      };
    },

    retire: function (v) {
      var years = Math.max(1, v.retireAge - v.age);
      var futureMonthly = v.expense * Math.pow(1 + v.inflation / 100, years);
      /* 25x annual expense is the classic 4% withdrawal rule of thumb. */
      var corpus = futureMonthly * 12 * 25;
      var i = v.rate / 100 / 12;
      var n = Math.round(years * 12);
      var factor = i === 0 ? n : ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      var monthlySip = corpus / factor;
      return {
        years: { value: years, type: 'years' },
        monthly: { value: futureMonthly, type: 'money' },
        total: { value: corpus, type: 'money' },
        sip: { value: monthlySip, type: 'money' }
      };
    }
  };

  function formatResult(result) {
    return result.type === 'years' ? trim(result.value) + ' yrs' : money(result.value);
  }

  function initCalculator(scope) {
    var type = scope.getAttribute('data-calculator');
    var engine = ENGINES[type];
    if (!engine) return;

    var inputs = Array.prototype.slice.call(scope.querySelectorAll('[data-input]'));

    function values() {
      var v = {};
      inputs.forEach(function (input) {
        v[input.getAttribute('data-input')] = Number(input.value);
      });
      return v;
    }

    function paintFill(input) {
      var min = Number(input.min) || 0;
      var max = Number(input.max) || 100;
      var pct = ((Number(input.value) - min) / (max - min)) * 100;
      input.style.setProperty('--fill', Math.max(0, Math.min(100, pct)) + '%');
    }

    function update() {
      var v = values();

      /* Slider fills + raw values shown beside each label. */
      inputs.forEach(function (input) {
        paintFill(input);
        var key = input.getAttribute('data-input') + '-raw';
        var raw = scope.querySelector('[data-out="' + key + '"]');
        if (raw) raw.textContent = rawFormat(input.value, input.getAttribute('data-format'));
      });

      var results = engine(v);
      var total = results.total ? results.total.value : 0;

      Object.keys(results).forEach(function (key) {
        var out = scope.querySelector('[data-out="' + key + '"]');
        if (out) out.textContent = formatResult(results[key]);
      });

      /* Split bar: invested vs gains (when present). */
      var barInvested = scope.querySelector('[data-bar="invested"]');
      var barGains = scope.querySelector('[data-bar="gains"]');
      if (barInvested && barGains && results.invested && total > 0) {
        var investedPct = Math.max(0, Math.min(100, (results.invested.value / total) * 100));
        barInvested.style.width = investedPct.toFixed(1) + '%';
        barGains.style.width = (100 - investedPct).toFixed(1) + '%';
      }
    }

    inputs.forEach(function (input) {
      input.addEventListener('input', update);
    });

    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var scopes = document.querySelectorAll('[data-calculator]');
    Array.prototype.forEach.call(scopes, initCalculator);
  });

  /* Small public helper so other scripts can reuse the maths. */
  window.LedgerleafCalc = {
    money: money,
    sipFutureValue: sipFutureValue,
    lumpsumFutureValue: lumpsumFutureValue
  };
})();
