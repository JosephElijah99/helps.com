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
const key="seen"+location.pathname;let seen;try{seen=sessionStorage.getItem(key);sessionStorage.setItem(key,"1");}catch{}
const intro=$("intro");
if(!seen){
 if(intro&&!matchMedia("(prefers-reduced-motion: reduce)").matches){intro.hidden=false;let done=false;const end=()=>{if(done)return;done=true;intro.classList.add("done");setTimeout(()=>{intro.hidden=true;greet();},800);};$("skip").onclick=end;setTimeout(end,5000);}
 else greet();
}

// PREACHERS: name, years, picture, about, work, quote
const P={
luther:["Martin Luther","1483–1546",W+"Cranach_the_Younger_Portrait_of_Martin_Luther.jpg","German monk whose stand began the Protestant Reformation.","The Ninety-five Theses (1517) and a German translation of the Bible.","“My conscience is captive to the Word of God.”"],
calvin:["John Calvin","1509–1564",W+"John_Calvin_-_Young.jpg","French reformer who served as a pastor and teacher in Geneva.","Institutes of the Christian Religion and many Bible commentaries.","“The knowledge of God and of ourselves.” (Institutes, on true wisdom)"],
wesley:["John Wesley","1703–1791",W+"John_Wesley_by_George_Romney.jpg","English preacher and a founder of Methodism.","Travelled widely, preaching in the open air and organising believers into small groups.","“The best of all is, God is with us.”"],
knox:["John Knox","c. 1514–1572",W+"Portrait_of_John_Knox_(4671577).jpg","Leader of the Reformation in Scotland.","Helped establish the Church of Scotland and wrote a history of the Reformation there.","“Give me Scotland, or I die.” (attributed)"],
ravenhill:["Leonard Ravenhill","1907–1994","ravenhill.jpg","British evangelist known for his call to prayer and revival.","Why Revival Tarries and other books.","“Are the things you are living for worth Christ dying for?”"],
smith:["Oswald J. Smith","1889–1986","smith.jpg","Canadian pastor with a passion for world missions.","Founded The Peoples Church in Toronto.","“The light that shines farthest shines brightest at home.” (attributed)"]};
const byPage={"monthly-diet":["wesley","smith"],muse:["calvin"],about:["knox"]};
const page=Object.keys(byPage).find(k=>location.pathname.includes(k));
const list=byPage[page]||["luther","ravenhill"];
const [name,years,src,bio,work,quote]=P[list[Math.floor(Math.random()*list.length)]];
document.body.insertAdjacentHTML("beforeend",`<aside><button>Close</button><img class="face" src="${src}" alt="${name}"><h3>${name} (${years})</h3><p>${bio}</p><p><strong>Work:</strong> ${work}</p><blockquote style="font-size:1.15rem">${quote}</blockquote></aside>`);
const side=document.querySelector("aside"),face=side.querySelector(".face");
face.onerror=()=>face.outerHTML=`<div class="initials">${name.split(" ").map(w=>w[0]).join("")}</div>`;
side.querySelector("button").onclick=()=>side.classList.remove("open");
setTimeout(()=>side.classList.add("open"),8000);
if($("gallery"))for(const f of photos){$("gallery").insertAdjacentHTML("beforeend",`<figure style="margin:0"><img src="photos/${f}" alt=""><a class="go" href="photos/${f}" download>Download</a></figure>`);}
