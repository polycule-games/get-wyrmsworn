// Anonymous visit counts for the games on this site: how many people are new, come back on a later day, play for a minute, and try
// a second game. Each count is only a name such as "back/starshell". Nothing says who anyone is: no id, no cookie. The browser keeps
// the date of its first visit and the names of the games it has opened, and never sends them. Do Not Track and Global Privacy Control are honored.
(function () {
  var game = location.pathname.split('/')[1]; if (!game) return;
  var n = navigator; if (n.globalPrivacyControl || n.doNotTrack === '1') return;
  var sent = [], tries = 0;
  function flush() {
    var g = window.goatcounter;
    if (!g || !g.count) { if (tries++ < 60) setTimeout(flush, 500); return; }
    while (sent.length) g.count({ path: sent[0], title: sent.shift(), event: true });
  }
  function say(name) { sent.push(name); if (sent.length === 1) flush(); }
  var s = {}; try { s = JSON.parse(localStorage.getItem('visits') || '{}') || {}; } catch (e) { return; }
  var d = new Date(), today = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5);
  s.games = s.games || [];
  if (s.first === undefined) { s.first = today; say('new/' + game); }
  else if (s.last !== today) {                      // once a day: back on a later day than the last one
    var age = today - s.first;
    say('back/' + game);
    say('back-after/' + (age <= 1 ? '1-day' : age < 7 ? '2-6-days' : age < 14 ? '7-13-days' : age < 30 ? '14-29-days' : '30-days-or-more'));
  }
  if (s.games.indexOf(game) < 0) { if (s.games.length) say('another-game/' + game); s.games.push(game); if (s.games.length === 2) say('second-game'); }
  s.last = today;
  try { localStorage.setItem('visits', JSON.stringify(s)); } catch (e) {}
  var secs = 0, t = setInterval(function () { if (!document.hidden && ++secs === 60) { say('played-a-minute/' + game); clearInterval(t); } }, 1000);
})();
