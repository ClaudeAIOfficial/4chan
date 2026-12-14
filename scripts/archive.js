// Turn the [Google] [Yandex] [Bing] links into reverse-image searches for the hosted image.
(function () {
  if (!/^https?:$/.test(location.protocol)) return; // opened from disk: links just open the image
  var engines = {
    google: function (u) { return 'https://lens.google.com/uploadbyurl?url=' + encodeURIComponent(u); },
    yandex: function (u) { return 'https://yandex.com/images/search?rpt=imageview&url=' + encodeURIComponent(u); },
    bing: function (u) { return 'https://www.bing.com/images/search?view=detailv2&iss=sbi&q=imgurl:' + encodeURIComponent(u); }
  };
  document.querySelectorAll('a.isearch').forEach(function (a) {
    var f = engines[a.getAttribute('data-engine')];
    if (f) a.href = f(new URL(a.getAttribute('data-img'), location.href).href);
  });
})();

