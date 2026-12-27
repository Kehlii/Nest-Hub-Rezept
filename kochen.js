// Reine Textlogik fürs Kochen: Zeitangaben erkennen und Zutatenmengen umrechnen.
(function (root) {
  var FRAC = { '½': 1 / 2, '¼': 1 / 4, '¾': 3 / 4, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 1 / 8 };
  var WORDS = {
    ein: 1, eine: 1, einer: 1, einem: 1, einen: 1, anderthalb: 1.5, eineinhalb: 1.5, zweieinhalb: 2.5,
    zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10,
    zwölf: 12, fünfzehn: 15, zwanzig: 20, dreißig: 30, vierzig: 40, fünfundvierzig: 45, sechzig: 60
  };
  var NUM = '\\d+\\s+\\d\\/\\d|\\d\\/\\d|\\d+\\s*[½¼¾⅓⅔⅛]|\\d{1,3}(?:\\.\\d{3})+(?!\\d)|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔⅛]';
  var TO = '\\s*(?:-|–|—|bis(?:\\s+zu)?)\\s*';

  function number(s) {
    s = s.trim().toLowerCase();
    if (WORDS[s]) return WORDS[s];
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) return Number(s.replace(/\./g, ''));
    var m = s.match(/^(?:(\d+)\s+)?(\d)\/(\d)$/);
    if (m) return Number(m[3]) ? Number(m[1] || 0) + m[2] / m[3] : 0;
    m = s.match(/^(\d*)\s*([½¼¾⅓⅔⅛])$/);
    if (m) return Number(m[1] || 0) + FRAC[m[2]];
    return Number(s.replace(',', '.'));
  }

  var words = Object.keys(WORDS).sort(function (a, b) { return b.length - a.length; }).join('|');
  var TIME = new RegExp('(^|[^\\wäöüß.,/½¼¾⅓⅔⅛])(?:' +
    '((?:eine[rn]?\\s+|1\\s+)?(?:(halbe[n]?)\\s+Stunde|(dreiviertel)\\s*stunde|(viertel)\\s*stunde))|' +
    '(?:(' + NUM + '|' + words + ')' + TO + ')?(' + NUM + '|' + words + ')\\s*' +
    '(Stunden?|Std\\.?|h|Minuten?|Min\\.?|Sekunden?|Sek\\.?))(?![\\wäöüß])', 'gi');

  // Liefert [{start, end, seconds}]. Bei Spannen wie "10–12 Minuten" zählt der kleinere Wert.
  function findTimes(line) {
    var found = [], m;
    TIME.lastIndex = 0;
    while ((m = TIME.exec(line))) {
      var start = m.index + m[1].length, end = TIME.lastIndex, unit, seconds;
      if (m[2]) { unit = 'h'; seconds = m[3] ? 1800 : m[4] ? 2700 : 900; }
      else {
        unit = /^(st|h)/i.test(m[8]) ? 'h' : /^m/i.test(m[8]) ? 'm' : 's';
        seconds = Math.round(number(m[6] || m[7]) * { h: 3600, m: 60, s: 1 }[unit]);
      }
      var last = found[found.length - 1];
      // "1 Stunde und 30 Minuten" ist eine einzige Angabe.
      if (last && /^\s*(und\s+)?$/.test(line.slice(last.end, start)) && 'hms'.indexOf(unit) > 'hms'.indexOf(last.unit)) {
        last.end = end; last.seconds += seconds; last.unit = unit;
      } else found.push({ start: start, end: end, seconds: seconds, unit: unit });
      TIME.lastIndex = end;
    }
    return found.filter(function (t) { return t.seconds > 0 && t.seconds <= 86400; });
  }

  function format(n, unit) {
    var metric = /^(k?g|mg|[cdm]?l|gramm|kilo\w*|liter)$/i.test(unit);
    if (!metric && n < 20) {
      var whole = Math.floor(n + 0.02), rest = n - whole;
      if (Math.abs(rest) <= 0.02) return String(whole);
      for (var f in FRAC) if (Math.abs(rest - FRAC[f]) <= 0.02) return (whole || '') + f;
    }
    var digits = n >= 20 ? 0 : n >= 10 || (!metric && n >= 0.1) ? 1 : 2;
    return String(Number(n.toFixed(digits))).replace('.', ',');
  }

  var AMOUNT = new RegExp('^((?:ca\\.?|circa|etwa)\\s*)?(' + NUM + ')(?:(' + TO + ')(' + NUM + '))?(?=\\s|[a-zäöü]|$)(?!er\\b)(?!\\s*%)', 'i');
  function hasAmount(line) { return AMOUNT.test(line); }
  // Rechnet nur die Menge am Zeilenanfang um; "1 Dose (400 g)" wird zu "2 Dose (400 g)".
  function scaleLine(line, factor) {
    var m = line.match(AMOUNT);
    if (!m || factor === 1) return line;
    var rest = line.slice(m[0].length), unit = (rest.match(/^\s*([a-zäöü]+)/i) || [])[1] || '';
    return (m[1] || '') + format(number(m[2]) * factor, unit) +
      (m[4] ? m[3] + format(number(m[4]) * factor, unit) : '') + rest;
  }

  var PORTIONS = /(\d+)(\s*)(Personen|Person|Portionen|Portion|Stück|Stk\.?|Muffins|Gläser)(?![\wäöüß])/i;
  function findPortions(lines) {
    for (var i = 0; i < lines.length; i++) {
      var m = /^(#+\s*)?(für|fuer|ergibt|\d+\s*(Person|Portion))/i.test(lines[i]) && lines[i].match(PORTIONS);
      if (m && Number(m[1]) > 0) return { line: i, count: Number(m[1]), word: m[3] };
    }
    return null;
  }

  root.Kochen = { findTimes: findTimes, scaleLine: scaleLine, hasAmount: hasAmount, findPortions: findPortions, format: format, PORTIONS: PORTIONS };
})(typeof window === 'undefined' ? module.exports : window);
