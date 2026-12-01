// ============================================================
//  YOUR DISCLAIMER
//  Write it between the two backticks ` ` on the line below.
//  Use <br> for a new line. It shows at the bottom of every
//  page: the homepage, every board and every thread.
// ============================================================
const DISCLAIMER = `All trademarks and copyrights on this page are owned by their respective parties. Images uploaded are the responsibility of the Poster. Comments are owned by the Poster.<br>All threads, posts and images on this site are fan-made and fictional. They were never posted on 4chan, and this site is not affiliated with 4chan in any way.`;

document.querySelectorAll('.siteDisclaimer').forEach(function (el) { el.innerHTML = DISCLAIMER; });
