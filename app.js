// EDIT VERSES HERE (KJV)
const verses=[["For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.","John 3:16"],["Thy word is a lamp unto my feet, and a light unto my path.","Psalm 119:105"],["Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.","Proverbs 3:5-6"],["Now faith is the substance of things hoped for, the evidence of things not seen.","Hebrews 11:1"],["I can do all things through Christ which strengtheneth me.","Philippians 4:13"],["The grass withereth, the flower fadeth: but the word of our God shall stand for ever.","Isaiah 40:8"]];
const W="https://commons.wikimedia.org/wiki/Special:FilePath/";
const pics=[[W+"Great_Isaiah_Scroll_Ch53.jpg?width=900","Great Isaiah Scroll, chapter 53"],[W+"Gutenberg_Bible_WDL7782.jpg?width=900","The Gutenberg Bible"],["cross.png","The cross"],[W+"Great_Isaiah_Scroll.jpg?width=1600","The Great Isaiah Scroll"],[W+"Gutenberg_Bible_scan.jpg","A Gutenberg Bible page"]];
const $=id=>document.getElementById(id);
document.body.insertAdjacentHTML("beforeend",'<dialog id="pop"><img class="logo" src="logo.png" alt="helps.com"><blockquote id="pv"></blockquote><p id="pr"></p><button id="ok">Continue to Helps</button></dialog><dialog id="zoom"><img alt=""><p></p><button>Close</button></dialog>');
const pick=()=>verses[Math.floor(Math.random()*verses.length)];
function fill(q,r){const v=pick();$(q).textContent=v[0];$(r).textContent=v[1]+" (KJV)";}
const greet=()=>{fill("pv","pr");$("pop").showModal();};
$("ok").onclick=()=>$("pop").close();
$("zoom").querySelector("button").onclick=()=>$("zoom").close();
const reel=$("reel");
if(reel)for(const [src,cap] of [...pics,...pics]){const i=new Image();i.src=src;i.alt=cap;i.onerror=()=>i.remove();i.onclick=()=>{$("zoom").querySelector("img").src=src;$("zoom").querySelector("p").textContent=cap;$("zoom").showModal();};reel.append(i);}
if($("vt")){fill("vt","vr");$("again").onclick=()=>fill("vt","vr");}
// Greeting and intro show once per visit, not on every page.
let seen;try{seen=sessionStorage.getItem("helps-entered");sessionStorage.setItem("helps-entered","1");}catch{}
// Also skip when arriving from another page of this site.
if(location.host&&document.referrer.includes(location.host))seen=true;
const intro=$("intro");
if(!seen){
 if(intro&&!matchMedia("(prefers-reduced-motion: reduce)").matches){intro.hidden=false;let done=false;const end=()=>{if(done)return;done=true;intro.classList.add("done");setTimeout(()=>{intro.hidden=true;greet();},800);};$("skip").onclick=end;setTimeout(end,5000);}
 else greet();
}

// PREACHERS: name, years, Wikipedia article (supplies the portrait), life, work, quote
const P={
luther:["Martin Luther","1483–1546","Martin_Luther","A German monk and professor at Wittenberg, Luther came to teach that a sinner is justified by faith and not by earning it. His protest against the sale of indulgences grew into the Protestant Reformation. Summoned to the Diet of Worms in 1521, he refused to withdraw his writings.","The Ninety-five Theses (1517), a German Bible that ordinary people could read, two catechisms and hymns such as A Mighty Fortress.","“My conscience is captive to the Word of God.”"],
tyndale:["William Tyndale","c. 1494–1536","William_Tyndale","An English scholar determined that a ploughboy should know the Scriptures. Unable to do his work in England, he translated on the Continent while copies were smuggled home. He was betrayed, imprisoned near Brussels and executed in 1536.","The first printed English New Testament translated from Greek. Much of his wording lives on in the King James Version.","“Lord, open the King of England’s eyes.” (reported last words)"],
calvin:["John Calvin","1509–1564","John_Calvin","A French scholar who fled persecution and spent most of his ministry in Geneva. He preached through book after book of the Bible and trained pastors who carried Reformed teaching across Europe.","Institutes of the Christian Religion, commentaries on much of the Bible and the founding of the Geneva Academy.","“The knowledge of God and of ourselves” make up nearly all true wisdom. (Institutes)"],
knox:["John Knox","c. 1514–1572","John_Knox","A Scottish priest turned reformer, Knox was taken captive and forced to row in French galleys. After time in England and Geneva, he returned home in 1559 to lead the Reformation with bold preaching.","Helped draw up the Scots Confession, shaped the Church of Scotland and wrote a history of the Reformation there.","“Give me Scotland, or I die.” (attributed)"],
wesley:["John Wesley","1703–1791","John_Wesley","An Anglican clergyman whose heart was “strangely warmed” at a meeting in Aldersgate Street in 1738. He then travelled Britain on horseback, preaching in fields and gathering believers into small groups for mutual care and discipline.","Founded the Methodist movement; left journals and sermons, and campaigned against slavery.","“The best of all is, God is with us.”"],
whitefield:["George Whitefield","1714–1770","George_Whitefield","An English evangelist with an extraordinary voice, Whitefield preached outdoors to crowds of thousands. He crossed the Atlantic repeatedly and became a leading figure of the Great Awakening.","Thousands of sermons in Britain and America, and support for an orphan house in Georgia.","“Let the name of Whitefield perish, but Christ be glorified.”"],
edwards:["Jonathan Edwards","1703–1758","Jonathan_Edwards_(theologian)","A pastor in Northampton, Massachusetts, Edwards joined deep learning with warm devotion. He saw revival in his congregation and later served as a missionary pastor at Stockbridge.","Religious Affections, Freedom of the Will and his Resolutions for godly living.","“Resolved, never to lose one moment of time.”"],
spurgeon:["Charles Spurgeon","1834–1892","Charles_Spurgeon","Converted at fifteen, Spurgeon was pastoring in London by nineteen. His plain, vivid preaching filled the Metropolitan Tabernacle, though he often battled illness and depression.","Morning and Evening, The Treasury of David, a pastors’ college and an orphanage.","“Look unto me, and be ye saved” — Isaiah 45:22, the text of his conversion."],
moody:["Dwight L. Moody","1837–1899","Dwight_L._Moody","A shoe salesman with little schooling, Moody began by gathering poor children into a Sunday school in Chicago. He became one of the best known evangelists in America and Britain.","City-wide evangelistic campaigns with singer Ira Sankey, and the schools that include Moody Bible Institute.","“Moody, save all you can.” (his sense of calling)"]};
const byPage={"monthly-diet":["wesley","whitefield","moody"],muse:["calvin","spurgeon","edwards"],about:["knox","luther"]};
const page=Object.keys(byPage).find(k=>location.pathname.includes(k));
const list=byPage[page]||["luther","tyndale"];
const [name,years,wiki,bio,work,quote]=P[list[Math.floor(Math.random()*list.length)]];
// The panel appears only if a portrait really loads.
fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+wiki).then(r=>r.json()).then(d=>{
 const img=new Image();img.className="face";img.alt=name;
 img.onload=()=>{
  document.body.insertAdjacentHTML("beforeend",`<button class="tab">Voices of faith</button><aside><button>Close</button><h3>${name} (${years})</h3><p>${bio}</p><p><strong>Work:</strong> ${work}</p><blockquote style="font-size:1.2rem">${quote}</blockquote><p><a href="https://en.wikipedia.org/wiki/${wiki}" target="_blank" rel="noopener">Read more and see portrait credit</a></p></aside>`);
  const side=document.querySelector("aside"),tab=document.querySelector(".tab");
  side.querySelector("h3").before(img);
  tab.onclick=()=>side.classList.add("open");
  side.querySelector("button").onclick=()=>side.classList.remove("open");
  if(matchMedia("(min-width:900px)").matches)setTimeout(()=>side.classList.add("open"),8000);
 };
 img.src=d.thumbnail.source;
}).catch(()=>{});
if($("gallery"))for(const f of photos){$("gallery").insertAdjacentHTML("beforeend",`<figure style="margin:0"><img src="photos/${f}" alt=""><a class="go" href="photos/${f}" download>Download</a></figure>`);}
