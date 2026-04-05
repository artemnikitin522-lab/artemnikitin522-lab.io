var CART_KEY = 'cart';

function readCartMap() {
  var raw = localStorage.getItem(CART_KEY);
  if (!raw) return {};
  try {
    var parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      var m = {};
      parsed.forEach(function(id) {
        var k = String(id);
        m[k] = { qty: (m[k] ? m[k].qty : 0) + 1 };
      });
      return m;
    }
    if (parsed && typeof parsed === 'object') {
      var m = {};
      Object.keys(parsed).forEach(function(k) {
        var v = parsed[k];
        if (typeof v === 'number') {
          m[k] = { qty: Math.max(1, v) };
        } else if (v && typeof v.qty === 'number') {
          m[k] = { qty: Math.max(1, v.qty) };
        }
      });
      return m;
    }
  } catch (e) {}
  return {};
}

function writeCartMap(map) {
  localStorage.setItem(CART_KEY, JSON.stringify(map));
}