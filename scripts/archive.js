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

(function(){
const topics=["The dead internet theory and synthetic feeds","AI slop and the loss of original art","Datacenter electricity and water consumption","Outsourcing your own thoughts","Synthetic reviews and trust","AI training and artist consent","Human-made internet communities","Skrunk: a meme about AI dependency","AI-generated search results","The economics of synthetic content"];
const prompts=["What evidence would actually support this theory?","Where should we draw the line between assistance and dependency?","Could a human-only forum work without invasive verification?","Skrunk is our proposed word for someone who asks AI to do every little thing.","What would a better alternative look like?","The irony is that Skrunk himself is AI-generated.","How can we distinguish genuine creativity from automated output?","Should platforms label synthetic media?","What are the costs that users never see?","What would change your mind about AI?"];
const posts=[...document.querySelectorAll('.postMessage')];if(!posts.length)return;
const notice=document.createElement('p');notice.textContent='Anti-AI Skrunk | Original editorial discussion prompts and satire. Not actual 4chan posts.';notice.style.cssText='font-weight:bold;text-align:center;padding:8px';(document.querySelector('.arcHead')||document.body).append(notice);
document.querySelectorAll('.fileText,.fileThumb,.backlink,.summary,.postertrip').forEach(e=>e.remove());
document.querySelectorAll('.postInfo').forEach(e=>{const link=e.querySelector('.postNum');const view=[...e.querySelectorAll('a')].find(a=>a.textContent==='View thread');e.replaceChildren(document.createTextNode('Skrunk editorial • '));if(link)e.append(link);if(view)e.append(' [',view,']');});
posts.forEach((p,i)=>{p.textContent=(i%5===0?topics[Math.floor(i/5)%topics.length]+': ':'')+prompts[i%prompts.length];if(i%10<7){const img=document.createElement('img');img.src='/skrunk/mascot.svg';img.alt='Anti-AI Skrunk cartoon';img.width=110;img.style.cssText='display:block;margin:4px 0';p.prepend(img);}});
document.querySelectorAll('.aboutLink a').forEach(e=>{e.textContent='About Skrunk';e.href='/skrunk/';});
})();
