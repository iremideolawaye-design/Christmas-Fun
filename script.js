{
    const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
    const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
    const rng=seed=>()=>(seed=(seed*16807)%2147483647,(seed-1)/2147483646);
    const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

    /* ---------- countdown ---------- */
    {const n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate());let x=new Date(n.getFullYear(),11,25);if(t0>x)x=new Date(n.getFullYear()+1,11,25);
        const d=Math.round((x-t0)/864e5);$('#count').textContent=d===0?"It's Christmas Day — the tree is lit!":d===1?'1 sleep until Christmas':d+' sleeps until Christmas';}

    /* ---------- snow ---------- */
    const sc=$('#snow'),sx=sc.getContext('2d');let flakes=[];
    const mk=any=>({x:Math.random()*sc.width,y:any?Math.random()*sc.height:-8,r:Math.random()*2.6+.7,w:Math.random()*6.28});
    function sizeSnow(){sc.width=innerWidth;sc.height=innerHeight;flakes=Array.from({length:Math.min(170,Math.round(innerWidth/7))},()=>mk(true))}
    function snow(){sx.clearRect(0,0,sc.width,sc.height);sx.fillStyle='#fff';
        for(const f of flakes){if(!RM){f.y+=f.r*.45;f.w+=.012;f.x+=Math.sin(f.w)*.4;if(f.y>sc.height+6)Object.assign(f,mk(false))}
            sx.globalAlpha=.35+f.r/6;sx.beginPath();sx.arc(f.x,f.y,f.r,0,6.283);sx.fill()}
        sx.globalAlpha=1;if(!RM)requestAnimationFrame(snow)}
    addEventListener('resize',()=>{sizeSnow();if(RM)snow()});sizeSnow();snow();

    /* ---------- tree lights ---------- */
    const NS='http://www.w3.org/2000/svg';
    const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
    const deco=$('#deco'),LC=['#ff4d5e','#ffd34d','#5ec8ff','#7dff9b','#ff9cf0'];let li=0;
    [[110,32],[165,55],[235,80],[330,108]].forEach(([y,hw],r)=>{
        const dir=r%2?-1:1,P=t=>[200+hw*.86*(2*t-1),y+12*t*dir+10*Math.sin(Math.PI*t)];
        el('polyline',{points:Array.from({length:25},(_,k)=>P(k/24).join(',')).join(' '),fill:'none',stroke:'#f2c14e','stroke-width':2,opacity:.7},deco);
        const n=Math.max(4,Math.round(hw/11));
        for(let k=0;k<n;k++){const [x,yy]=P((k+.5)/n),c=LC[li%LC.length],st=`--d:${(-Math.random()*1.4).toFixed(2)}s;--i:${li}`;
            el('circle',{cx:x,cy:yy+3,r:9,fill:c,class:'lt halo',style:st},deco);el('circle',{cx:x,cy:yy+3,r:4.3,fill:c,class:'lt',style:st},deco);li++}});
    [[176,150,'#c8102e'],[226,128,'#f2c14e'],[150,205,'#5ec8ff'],[250,195,'#c8102e'],[200,262,'#f2c14e'],[128,292,'#c8102e'],[270,284,'#5ec8ff'],[170,346,'#f2c14e'],[240,352,'#c8102e'],[104,350,'#5ec8ff'],[298,345,'#f2c14e']].forEach(([x,y,c])=>{
        el('rect',{x:x-2.5,y:y-11,width:5,height:4,fill:'#cbb68a'},deco);el('circle',{cx:x,cy:y,r:7.5,fill:c},deco);el('circle',{cx:x-2.5,cy:y-2.5,r:2.2,fill:'#fff',opacity:.7},deco)});
    const modes=['','chase','steady'],mnames=['twinkle','chase','steady glow'];let mi=0;
    function treeTap(){mi=(mi+1)%3;deco.classList.remove('chase','steady');if(modes[mi])deco.classList.add(modes[mi]);
        $('#treehint').textContent='Lights: '+mnames[mi]+' — tap again to change';const w=$('#treewrap');w.classList.remove('jig');void w.offsetWidth;w.classList.add('jig')}
    $('#tree').addEventListener('click',treeTap);$('#tree').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();treeTap()}});

    /* ---------- music (synthesised carols, public-domain melodies) ---------- */
    const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
    const parse=s=>s.trim().split(/\s+/).map(tok=>{const [n,d]=tok.split(':');if(n==='R')return[0,+d];const m=n.match(/^([A-G])(#|b)?(\d)$/);return[(+m[3]+1)*12+SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0),+d]});
    const DL='G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 ';
    const OT='D4:1 G4:.75 G4:.25 G4:1.5 A4:.5 B4:.75 B4:.25 B4:1.5 B4:.5 A4:.5 B4:.5 C5:1 F#4:1 A4:1 G4:1 R:1 ',GK='G4:1 G4:1 G4:1 A4:1 G4:1 G4:1 D4:2 E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2 ';
    const SONGS=[
        {t:'Jingle Bells',beat:.3,n:parse('E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4')},
        {t:'We Wish You a Merry Christmas',beat:.36,n:parse('D4:1 G4:1 G4:.5 A4:.5 G4:.5 F#4:.5 E4:1 E4:1 E4:1 A4:1 A4:.5 B4:.5 A4:.5 G4:.5 F#4:1 D4:1 D4:1 B4:1 B4:.5 C5:.5 B4:.5 A4:.5 G4:1 E4:1 D4:.5 D4:.5 E4:1 A4:1 F#4:1 G4:2 R:1')},
        {t:'Joy to the World',beat:.42,n:parse('D5:1 C#5:.75 B4:.25 A4:1.5 G4:.5 F#4:1 E4:1 D4:1.5 A4:.5 B4:1.5 B4:.5 C#5:1.5 C#5:.5 D5:3 R:.5 D5:.5 D5:.5 C#5:.5 B4:.5 A4:.5 A4:.75 G4:.25 F#4:.5 D5:.5 D5:.5 C#5:.5 B4:.5 A4:.5 A4:.75 G4:.25 F#4:.5 F#4:.5 F#4:.5 F#4:.5 F#4:.5 F#4:.75 G4:.25 A4:1.5 G4:.25 F#4:.25 E4:.5 E4:.5 E4:.5 E4:.75 F#4:.25 G4:1.5 F#4:.25 E4:.25 D4:.5 D5:1 B4:.5 A4:.75 G4:.25 F#4:.5 G4:.5 F#4:1 E4:1 D4:2 R:1')},
        {t:'Silent Night',beat:.26,n:parse('G4:3 A4:1 G4:2 E4:6 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 B4:6 C5:4 C5:2 G4:6 A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 F5:3 D5:1 B4:2 C5:6 E5:6 C5:3 G4:1 E4:2 G4:3 F4:1 D4:2 C4:6 R:2')},
        {t:'O Christmas Tree',beat:.4,n:parse(OT+OT+'D5:.5 D5:.5 B4:.5 E5:1.5 D5:.5 D5:.5 C5:.5 C5:1.5 C5:.5 C5:.5 A4:.5 D5:1.5 C5:.5 C5:.5 B4:.5 B4:1 R:1 '+OT)},
        {t:'Good King Wenceslas',beat:.3,n:parse(GK+GK+'D5:1 C5:1 B4:1 A4:1 B4:1 A4:1 G4:2 E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2 D4:1 D4:1 E4:1 F#4:1 G4:1 G4:1 A4:2 D5:1 C5:1 B4:1 A4:1 G4:2 C5:2 G4:4 R:1')},
        {t:'Deck the Halls',beat:.33,n:parse(DL+DL+'D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2')}];
    let ac,mg,noise,on=false,si=0,ni=0,nt=0,tm=null,userPaused=false;
    function bell(m,t,d){const f=440*2**((m-69)/12),end=Math.max(.3,d*1.15);
        [[f,'triangle',.16],[f*2,'sine',.05],[f*3,'sine',.018]].forEach(([fr,ty,v])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=fr;
            g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+end);o.connect(g).connect(mg);o.start(t);o.stop(t+end+.05)})}
    function jingle(t){const s=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;h.type='highpass';h.frequency.value=6500;
        g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(h).connect(g).connect(mg);s.start(t);s.stop(t+.14)}
    function sched(){const H=ac.currentTime+.3;while(nt<H){const s=SONGS[si],[m,d]=s.n[ni],dur=d*s.beat;if(m){bell(m,nt,dur);jingle(nt)}nt+=dur;
        if(++ni>=s.n.length){ni=0;si=(si+1)%SONGS.length;nt+=.9;mui()}}}
    function mstart(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=.7;mg.connect(ac.destination);
        noise=ac.createBuffer(1,ac.sampleRate*.2|0,ac.sampleRate);const ch=noise.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1}
        ac.resume();nt=Math.max(nt,ac.currentTime+.05);on=true;clearInterval(tm);tm=setInterval(sched,80);sched()}catch(e){$('#mstate').textContent='Sound is not available here'}mui()}
    function mstop(){on=false;clearInterval(tm);if(ac)ac.suspend();mui()}
    function mtoggle(){if(on){userPaused=true;mstop()}else{userPaused=false;mstart()}}
    function mui(){$('#msel').value=si;$('#mstate').textContent=on?'Now playing':'Music paused';$('#mplay').setAttribute('aria-pressed',on);
        $('#mplay').setAttribute('aria-label',on?'Pause music':'Play music');$('#mico').setAttribute('d',on?'M6 5h4v14H6zM14 5h4v14h-4z':'M8 5v14l11-7z');
        $('#musicBig span').textContent=on?'Pause the carols':'Play the carols'}
    $('#msel').innerHTML=SONGS.map((s,i)=>`<option value="${i}">${s.t}</option>`).join('');
    $('#msel').addEventListener('change',e=>{si=+e.target.value;ni=0;if(ac)nt=Math.max(nt,ac.currentTime+.4);if(!on){userPaused=false;mstart()}mui()});
    $('#mplay').addEventListener('click',mtoggle);$('#musicBig').addEventListener('click',mtoggle);
    $('#mnext').addEventListener('click',()=>{si=(si+1)%SONGS.length;ni=0;if(ac)nt=Math.max(nt,ac.currentTime+.4);if(!on){userPaused=false;mstart()}mui()});
    function auto(e){if(e.target.closest('.player,#musicBig,select'))return;removeEventListener('pointerdown',auto);if(!userPaused&&!on)mstart()}
    addEventListener('pointerdown',auto);

    /* ---------- stickers (shared by card maker and games) ---------- */
    const ST={
        star(c,s){c.beginPath();for(let i=0;i<10;i++){const r=i%2?s*.22:s*.5,a=-Math.PI/2+i*Math.PI/5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();
            c.fillStyle='#f6c945';c.fill();c.lineWidth=s/28;c.strokeStyle='#b5851a';c.lineJoin='round';c.stroke();c.beginPath();c.arc(-s*.08,-s*.1,s*.06,0,7);c.fillStyle='rgba(255,255,255,.7)';c.fill()},
        snow(c,s){c.lineCap='round';for(const [w,col] of [[s/10,'#6bb7e6'],[s/22,'#fff']]){c.lineWidth=w;c.strokeStyle=col;for(let i=0;i<6;i++){c.save();c.rotate(i*Math.PI/3);c.beginPath();
            c.moveTo(0,0);c.lineTo(0,-s*.46);c.moveTo(0,-s*.28);c.lineTo(-s*.12,-s*.38);c.moveTo(0,-s*.28);c.lineTo(s*.12,-s*.38);c.stroke();c.restore()}}},
        orn(c,s){c.fillStyle='#cbb68a';c.fillRect(-s*.09,-s*.42,s*.18,s*.12);c.strokeStyle='#cbb68a';c.lineWidth=s/30;c.beginPath();c.arc(0,-s*.46,s*.05,0,7);c.stroke();
            const g=c.createRadialGradient(-s*.12,-s*.04,s*.03,0,s*.06,s*.4);g.addColorStop(0,'#ff5a6e');g.addColorStop(1,'#9c0c22');c.fillStyle=g;c.beginPath();c.arc(0,s*.06,s*.38,0,7);c.fill();
            c.save();c.clip();c.fillStyle='#f2c14e';c.fillRect(-s*.4,s*.02,s*.8,s*.08);c.restore();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-s*.14,-s*.08,s*.07,s*.11,.5,0,7);c.fill()},
        gift(c,s){c.fillStyle='#1f8a4c';c.fillRect(-s*.38,-s*.18,s*.76,s*.6);c.fillStyle='rgba(0,0,0,.14)';c.fillRect(s*.07,-s*.18,s*.31,s*.6);c.fillStyle='#27a85d';c.fillRect(-s*.44,-s*.3,s*.88,s*.16);
            c.fillStyle='#d9213f';c.fillRect(-s*.07,-s*.3,s*.14,s*.72);for(const d of[-1,1]){c.beginPath();c.ellipse(d*s*.13,-s*.37,s*.14,s*.08,d*.5,0,7);c.fill()}c.beginPath();c.arc(0,-s*.34,s*.06,0,7);c.fill()},
        candy(c,s){const p=()=>{c.beginPath();c.moveTo(s*.14,s*.46);c.lineTo(s*.14,-s*.16);c.arc(-s*.04,-s*.16,s*.18,0,Math.PI,true);c.lineTo(-s*.22,-s*.04)};
            c.lineCap='round';c.lineWidth=s*.19;c.strokeStyle='#c9c2b8';p();c.stroke();c.lineWidth=s*.15;c.strokeStyle='#fff';p();c.stroke();
            c.setLineDash([s*.09,s*.09]);c.lineCap='butt';c.strokeStyle='#d9213f';p();c.stroke();c.setLineDash([])},
        holly(c,s){for(const d of[-1,1]){c.save();c.rotate(d*.5);c.fillStyle='#1f7a3f';c.beginPath();c.ellipse(d*s*.22,0,s*.25,s*.11,0,0,7);c.fill();
            c.strokeStyle='#145a2d';c.lineWidth=s/40;c.beginPath();c.moveTo(0,0);c.lineTo(d*s*.44,0);c.stroke();c.restore()}
            for(const [x,y] of[[0,.04],[-.08,.13],[.08,.13]]){c.fillStyle='#d9213f';c.beginPath();c.arc(x*s,y*s,s*.075,0,7);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(x*s-s*.02,y*s-s*.02,s*.02,0,7);c.fill()}},
        snowman(c,s){const o=(x,y,r,f)=>{c.beginPath();c.arc(x*s,y*s,r*s,0,7);c.fillStyle=f;c.fill()};c.strokeStyle='#9fb6c6';c.lineWidth=s/30;
            o(0,.2,.26,'#fff');c.stroke();o(0,-.17,.18,'#fff');c.stroke();c.fillStyle='#d9213f';c.fillRect(-s*.17,-s*.04,s*.34,s*.07);c.fillRect(s*.06,-s*.02,s*.07,s*.18);
            c.fillStyle='#222';c.fillRect(-s*.21,-s*.36,s*.42,s*.05);c.fillRect(-s*.12,-s*.52,s*.24,s*.17);o(-.06,-.2,.025,'#222');o(.06,-.2,.025,'#222');o(0,.12,.025,'#222');o(0,.25,.025,'#222');
            c.fillStyle='#f07c1a';c.beginPath();c.moveTo(0,-s*.16);c.lineTo(s*.15,-s*.13);c.lineTo(0,-s*.11);c.fill()},
        bell(c,s){c.fillStyle='#f2c14e';c.strokeStyle='#b5851a';c.lineWidth=s/28;c.beginPath();c.moveTo(-s*.32,s*.24);c.quadraticCurveTo(-s*.24,s*.12,-s*.24,-s*.08);c.quadraticCurveTo(-s*.22,-s*.36,0,-s*.37);
            c.quadraticCurveTo(s*.22,-s*.36,s*.24,-s*.08);c.quadraticCurveTo(s*.24,s*.12,s*.32,s*.24);c.closePath();c.fill();c.stroke();c.fillStyle='#b5851a';c.beginPath();c.arc(0,s*.3,s*.07,0,7);c.fill();
            c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-s*.1,-s*.12,s*.04,s*.13,.2,0,7);c.fill();c.fillStyle='#d9213f';for(const d of[-1,1]){c.beginPath();c.ellipse(d*s*.12,-s*.42,s*.12,s*.06,d*.4,0,7);c.fill()}},
        stocking(c,s){const P=(x,y)=>[x*s,y*s];c.fillStyle='#d9213f';c.beginPath();c.moveTo(...P(-.06,-.3));c.lineTo(...P(.2,-.3));c.lineTo(...P(.2,.24));c.quadraticCurveTo(...P(.2,.42),...P(.02,.42));
            c.lineTo(...P(-.22,.42));c.quadraticCurveTo(...P(-.38,.42),...P(-.35,.29));c.quadraticCurveTo(...P(-.32,.15),...P(-.06,.15));c.closePath();c.fill();
            c.fillStyle='rgba(0,0,0,.14)';c.fillRect(s*.07,-s*.3,s*.13,s*.5);c.fillStyle='#fff';c.fillRect(-s*.11,-s*.44,s*.36,s*.16);c.fillStyle='#1f8a4c';c.beginPath();c.arc(-s*.02,s*.05,s*.05,0,7);c.arc(s*.1,-s*.1,s*.04,0,7);c.fill()}};
    function coalIcon(c,s){c.fillStyle='#26262b';c.beginPath();for(let i=0;i<8;i++){const a=i/8*6.283,r=s*(.36+.07*Math.sin(i*2.3));c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();c.fillStyle='#5a5a62';c.beginPath();c.arc(-s*.1,-s*.1,s*.08,0,7);c.fill()}
    const KEYS=Object.keys(ST),SNAME={star:'star',snow:'snowflake',orn:'ornament',gift:'gift',candy:'candy cane',holly:'holly',snowman:'snowman',bell:'bell',stocking:'stocking'};
    const draw=(c,k,x,y,s,a=0)=>{c.save();c.translate(x,y);c.rotate(a);ST[k](c,s);c.restore()};
    const ICON={};let COAL;for(const k of KEYS){const t=document.createElement('canvas');t.width=t.height=96;draw(t.getContext('2d'),k,48,50,82);ICON[k]=t.toDataURL()}
    {const t=document.createElement('canvas');t.width=t.height=96;const c=t.getContext('2d');c.translate(48,50);coalIcon(c,80);COAL=t.toDataURL()}

    /* ---------- card maker ---------- */
    const cv=$('#card'),cx=cv.getContext('2d'),W=900,H=600;
    const S={theme:'cranberry',font:'moc',sel:'star',stk:[]};
    const FONTS={moc:{t:'700 92px "Mountains of Christmas", serif',b:'700 30px Nunito, sans-serif',lh:42},gv:{t:'96px "Great Vibes", cursive',b:'40px "Great Vibes", cursive',lh:46},pac:{t:'78px Pacifico, cursive',b:'700 30px Nunito, sans-serif',lh:42},nun:{t:'800 76px Nunito, sans-serif',b:'700 30px Nunito, sans-serif',lh:42}};
    const dots=(n,seed,a,maxY=H)=>{const r=rng(seed);cx.fillStyle='#fff';for(let i=0;i<n;i++){cx.globalAlpha=a*(.4+r());cx.beginPath();cx.arc(r()*W,r()*maxY,.8+r()*2.6,0,7);cx.fill()}cx.globalAlpha=1};
    const lin=(x0,y0,x1,y1,a,b)=>{const g=cx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
    const tri=(x,b,h,col)=>{cx.fillStyle=col;cx.beginPath();cx.moveTo(x,b-h);cx.lineTo(x+h*.38,b);cx.lineTo(x-h*.38,b);cx.fill()};
    const THEMES={
        cranberry:{name:'Cranberry',sw:'#c8102e',title:'#f6d77a',ink:'#fffaf2',bg(){cx.fillStyle=lin(0,0,W,H,'#d41c3d','#7a0a1c');cx.fillRect(0,0,W,H);dots(170,11,.35);
                cx.strokeStyle='#f2c14e';cx.lineWidth=4;cx.strokeRect(22,22,W-44,H-44);cx.lineWidth=1.5;cx.strokeRect(34,34,W-68,H-68)}},
        night:{name:'Snowy night',sw:'#1c4a5e',title:'#f6d77a',ink:'#fffaf2',bg(){cx.fillStyle=lin(0,0,0,H,'#0d2238','#1f5568');cx.fillRect(0,0,W,H);dots(110,5,.6,360);
                const g=cx.createRadialGradient(845,66,8,845,66,80);g.addColorStop(0,'rgba(255,246,216,.45)');g.addColorStop(1,'rgba(255,246,216,0)');cx.fillStyle=g;cx.fillRect(760,0,140,150);
                cx.fillStyle='#fff3cf';cx.beginPath();cx.arc(845,66,27,0,7);cx.fill();
                tri(110,535,80,'#0e3b2a');tri(165,545,60,'#0e3b2a');tri(790,545,74,'#0e3b2a');
                cx.fillStyle='#dfeef6';cx.beginPath();cx.ellipse(220,650,400,140,0,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(700,668,440,156,0,0,7);cx.fill()}},
        gold:{name:'Gold foil',sw:'#e8c766',title:'#a3122a',ink:'#4a2a12',bg(){cx.fillStyle='#fbf3e2';cx.fillRect(0,0,W,H);cx.strokeStyle='#c99a2e';cx.lineWidth=5;cx.strokeRect(20,20,W-40,H-40);
                cx.lineWidth=1.5;cx.strokeRect(34,34,W-68,H-68);for(const [x,y] of[[78,78],[822,78],[78,522],[822,522]])draw(cx,'holly',x,y,84)}},
        pine:{name:'Evergreen',sw:'#1f6b45',title:'#f6d77a',ink:'#fffaf2',bg(){cx.fillStyle=lin(0,0,0,H,'#1f6b45','#0b3524');cx.fillRect(0,0,W,H);dots(150,3,.35);
                for(const [x,h] of[[70,120],[140,90],[205,70],[700,70],[765,96],[835,124]])tri(x,568,h,'#0a2b1c');
                cx.fillStyle='#f4fbf7';cx.beginPath();cx.moveTo(0,560);cx.quadraticCurveTo(W/2,535,W,560);cx.lineTo(W,H);cx.lineTo(0,H);cx.fill()}},
        candy:{name:'Candy cane',sw:'repeating-linear-gradient(45deg,#d9213f 0 6px,#fff 6px 12px)',title:'#c8102e',ink:'#5a1020',bg(){cx.fillStyle='#fff';cx.fillRect(0,0,W,H);cx.save();cx.translate(W/2,H/2);cx.rotate(-Math.PI/4);
                cx.fillStyle='#d9213f';for(let x=-800;x<800;x+=80)cx.fillRect(x,-800,38,1600);cx.restore();panel('#fffaf2','#c8102e')}},
        plaid:{name:'Tartan',sw:'#a3122a',title:'#a3122a',ink:'#2a1a10',bg(){cx.fillStyle='#b3122b';cx.fillRect(0,0,W,H);cx.fillStyle='rgba(10,60,35,.45)';
                for(let i=0;i<W;i+=120){cx.fillRect(i+20,0,46,H);cx.fillRect(0,i+20,W,46)}cx.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<W;i+=120){cx.fillRect(i+90,0,10,H);cx.fillRect(0,i+90,W,10)}
                cx.fillStyle='rgba(242,193,78,.8)';for(let i=0;i<W;i+=120){cx.fillRect(i+42,0,2,H);cx.fillRect(0,i+42,W,2)}panel('#fbf3e2','#f2c14e')}},
        ginger:{name:'Gingerbread',sw:'#a0612f',title:'#fffaf2',ink:'#fffaf2',bg(){cx.fillStyle=lin(0,0,W,H,'#ad6b35','#6e3a1a');cx.fillRect(0,0,W,H);const r=rng(21),cols=['#ff4d5e','#7dff9b','#5ec8ff','#ffd34d'];
                for(let i=0;i<60;i++){cx.fillStyle=cols[i%4];cx.save();cx.translate(r()*W,r()*H);cx.rotate(r()*3);cx.fillRect(-6,-2,12,4);cx.restore()}
                cx.fillStyle='#fffaf2';for(let x=40;x<=W-40;x+=28){for(const y of[38,H-38]){cx.beginPath();cx.arc(x,y,11,0,7);cx.fill()}}for(let y=66;y<=H-66;y+=28){for(const x of[38,W-38]){cx.beginPath();cx.arc(x,y,11,0,7);cx.fill()}}}},
        aurora:{name:'Northern lights',sw:'linear-gradient(135deg,#3ef0a0,#7a6cff)',title:'#b8ffe0',ink:'#fffaf2',bg(){cx.fillStyle=lin(0,0,0,H,'#06172a','#0c3340');cx.fillRect(0,0,W,H);dots(90,13,.6,420);
                cx.lineCap='round';[['#3ef0a0',120,70],['#7a6cff',190,55],['#28d0e0',250,40]].forEach(([c,y,w],i)=>{cx.globalAlpha=.28;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(-50,y+60);
                    cx.bezierCurveTo(250,y-80-i*20,600,y+120,950,y-40);cx.stroke()});cx.globalAlpha=1;for(let x=20;x<W;x+=46)tri(x,H,60+((x*37)%50),'#03110c')}},
        frost:{name:'Winter white',sw:'#dcecf7',title:'#1d4f7a',ink:'#24415c',bg(){cx.fillStyle=lin(0,0,0,H,'#ffffff','#d6e9f6');cx.fillRect(0,0,W,H);cx.globalAlpha=.4;
                for(const [x,y,s] of[[70,70,70],[160,40,40],[830,80,80],[740,40,36],[60,520,60],[150,560,36],[840,520,66],[750,565,38]])draw(cx,'snow',x,y,s);cx.globalAlpha=1;
                cx.strokeStyle='#7fb3d5';cx.lineWidth=3;cx.strokeRect(24,24,W-48,H-48)}},
        silver:{name:'Midnight silver',sw:'#1b2a4a',title:'#e6ecf5',ink:'#dfe7f2',bg(){cx.fillStyle=lin(0,0,W,H,'#1d2d50','#0a1224');cx.fillRect(0,0,W,H);dots(140,17,.55);
                cx.strokeStyle='#c9d3e0';cx.lineWidth=4;cx.strokeRect(22,22,W-44,H-44);cx.lineWidth=1.5;cx.strokeRect(34,34,W-68,H-68);for(const [x,y] of[[80,80],[820,80],[80,520],[820,520]]){cx.globalAlpha=.9;draw(cx,'star',x,y,44)}cx.globalAlpha=1}}};
    function panel(f,st){cx.fillStyle=f;cx.strokeStyle=st;cx.lineWidth=5;cx.beginPath();cx.roundRect?cx.roundRect(70,46,W-140,H-92,26):cx.rect(70,46,W-140,H-92);cx.fill();cx.stroke()}
    function wrap(t,max){const out=[];for(const para of t.split('\n')){let line='';for(const w of para.split(/\s+/)){const tt=line?line+' '+w:w;if(cx.measureText(tt).width>max&&line){out.push(line);line=w}else line=tt}out.push(line)}return out}
    function drawCard(){const th=THEMES[S.theme],f=FONTS[S.font];cx.clearRect(0,0,W,H);th.bg();cx.textAlign='center';
        cx.font=f.t;cx.fillStyle=th.title;cx.fillText('Merry Christmas',W/2,132);
        cx.font=f.b;cx.fillStyle=th.ink;const to=$('#cTo').value.trim(),fr=$('#cFrom').value.trim();
        if(to)cx.fillText(`Dear ${to},`,W/2,206);
        let lines=wrap($('#cMsg').value.trim(),620);if(lines.length>5){lines=lines.slice(0,5);lines[4]+='…'}
        lines.forEach((l,i)=>cx.fillText(l,W/2,262+i*f.lh));
        if(fr)cx.fillText(`Love, ${fr}`,W/2,488);
        for(const s of S.stk)draw(cx,s.k,s.x,s.y,s.s,s.a)}
    const PRE=['Wishing you a season full of warm lights, good food and the people you love most.','May your days be merry and bright, and your stocking extra full this year!',
        'Thank you for making this year so special. Here’s to cocoa, carols and more adventures together.','Peace, joy and a little bit of snow — have the cosiest Christmas ever.'];
    $('#cPreset').innerHTML=PRE.map((p,i)=>`<option value="${i}">${p.slice(0,42)}…</option>`).join('');$('#cMsg').value=PRE[0];
    $('#themes').innerHTML=Object.entries(THEMES).map(([k,t])=>`<button type="button" class="chip" data-t="${k}" aria-pressed="${k===S.theme}"><i style="background:${t.sw}"></i>${t.name}</button>`).join('');
    $('#stks').innerHTML=KEYS.map(k=>`<button type="button" class="stk" data-k="${k}" aria-pressed="${k===S.sel}" aria-label="${SNAME[k]} sticker"><img src="${ICON[k]}" alt=""></button>`).join('');
    $('#themes').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;S.theme=b.dataset.t;$$('#themes .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));drawCard()});
    $('#stks').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;S.sel=b.dataset.k;$$('#stks .stk').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#stkTip').textContent=`Sticker selected: ${SNAME[S.sel]}. Tap the card to place it.`});
    $('#cPreset').addEventListener('change',e=>{$('#cMsg').value=PRE[e.target.value];drawCard()});
    $('#cFont').addEventListener('change',e=>{S.font=e.target.value;drawCard()});
    ['#cTo','#cMsg','#cFrom'].forEach(s=>$(s).addEventListener('input',drawCard));
    $('#cform').addEventListener('submit',e=>e.preventDefault());
    cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();S.stk.push({k:S.sel,x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H,s:+$('#cSize').value,a:(Math.random()-.5)*.5});drawCard()});
    $('#undo').addEventListener('click',()=>{S.stk.pop();drawCard()});$('#clear').addEventListener('click',()=>{S.stk=[];drawCard()});
    $('#save').addEventListener('click',()=>{try{$('#saveimg').src=cv.toDataURL('image/png');$('#saveov').hidden=false;$('#closeov').focus()}catch(e){$('#cStatus').textContent='Could not make the image here — try a screenshot instead.'}});
    $('#closeov').addEventListener('click',()=>{$('#saveov').hidden=true});
    $('#copy').addEventListener('click',async()=>{const to=$('#cTo').value.trim(),fr=$('#cFrom').value.trim();const txt=`${to?`Dear ${to},\n\n`:''}${$('#cMsg').value.trim()}${fr?`\n\nLove, ${fr}`:''}`;
        try{await navigator.clipboard.writeText(txt);$('#cStatus').textContent='Message copied.'}catch(e){$('#cStatus').textContent='Copying is blocked here — select the message text instead.'}});
    if(document.fonts){document.fonts.ready.then(drawCard);['700 40px "Mountains of Christmas"','40px "Great Vibes"','40px Pacifico','800 30px Nunito','700 30px Nunito'].forEach(f=>document.fonts.load(f).then(drawCard).catch(()=>{}))}

    /* ---------- game tabs ---------- */
    $$('.tab').forEach(t=>t.addEventListener('click',()=>{$$('.tab').forEach(x=>x.setAttribute('aria-selected',x===t));$$('.panel').forEach(p=>p.hidden=p.id!=='p-'+t.dataset.g);if(t.dataset.g!=='catch')catchStop();if(t.dataset.g!=='pop')popStop()}));

    /* ---------- present catch ---------- */
    const cg=$('#cg'),g=cg.getContext('2d'),GW=720,GH=460;
    let run=false,raf=0,last=0,px=GW/2,items=[],pops=[],score=0,lives=3,spawnT=0,keys={},best=+(store.get('xmas-catch')||0);
    const sky=(()=>{const r=rng(9);return Array.from({length:60},()=>[r()*GW,r()*300,r()*1.6+.5])})();
    function coal(c,s){c.fillStyle='#26262b';c.beginPath();for(let i=0;i<8;i++){const a=i/8*6.283,r=s*(.36+.07*Math.sin(i*2.3));c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();c.fillStyle='#5a5a62';c.beginPath();c.arc(-s*.1,-s*.1,s*.08,0,7);c.fill()}
    function gscene(){g.fillStyle='#0e2a40';g.fillRect(0,0,GW,GH);const gr=g.createLinearGradient(0,0,0,GH);gr.addColorStop(0,'#0c2236');gr.addColorStop(1,'#1d4d60');g.fillStyle=gr;g.fillRect(0,0,GW,GH);
        g.fillStyle='#fff';for(const [x,y,r] of sky){g.globalAlpha=.6;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.globalAlpha=1;
        g.fillStyle='#eef6fb';g.beginPath();g.moveTo(0,440);g.quadraticCurveTo(GW/2,425,GW,440);g.lineTo(GW,GH);g.lineTo(0,GH);g.fill();
        g.fillStyle='#fffaf2';g.beginPath();g.roundRect?g.roundRect(px-56,392,112,16,8):g.rect(px-56,392,112,16);g.fill();
        g.fillStyle='#c8102e';g.beginPath();g.roundRect?g.roundRect(px-50,404,100,34,10):g.rect(px-50,404,100,34);g.fill();g.fillStyle='rgba(0,0,0,.18)';g.fillRect(px,404,50,30);
        g.fillStyle='#f2c14e';g.fillRect(px-9,410,18,14);
        for(const it of items)it.k==='coal'?(g.save(),g.translate(it.x,it.y),g.rotate(it.a),coal(g,46),g.restore()):draw(g,it.k,it.x,it.y,46,it.a);
        g.font='800 22px Nunito, sans-serif';g.textAlign='center';for(const p of pops){g.globalAlpha=1-p.t/.8;g.fillStyle=p.c;g.fillText(p.txt,p.x,p.y)}g.globalAlpha=1;
        g.textAlign='left';g.fillStyle='#fffaf2';g.fillText(`Score ${score}`,20,36);g.fillStyle='#c9dccf';g.font='700 16px Nunito, sans-serif';g.fillText(`Best ${best}`,20,60);
        for(let i=0;i<lives;i++)draw(g,'orn',GW-28-i*34,30,30)}
    function gupdate(dt){if(keys.L)px-=560*dt;if(keys.R)px+=560*dt;px=Math.max(50,Math.min(GW-50,px));
        if((spawnT-=dt)<=0){spawnT=Math.max(.38,.95-score*.012);const r=Math.random(),cp=Math.min(.35,.14+score*.004);
            items.push({k:r<cp?'coal':r<cp+.1?'star':r<cp+.32?'candy':'gift',x:40+Math.random()*(GW-80),y:-30,v:(150+Math.min(280,score*4))*(.85+Math.random()*.3),a:0,va:(Math.random()-.5)*2})}
        for(const it of items){it.y+=it.v*dt;it.a+=it.va*dt;
            if(!it.done&&it.y>380&&it.y<430&&Math.abs(it.x-px)<62){it.done=true;
                if(it.k==='coal'){lives--;pops.push({x:it.x,y:380,t:0,txt:'Coal!',c:'#ff8a8a'})}else{const p=it.k==='star'?3:1;score+=p;pops.push({x:it.x,y:380,t:0,txt:'+'+p,c:'#f6d77a'})}}}
        items=items.filter(it=>!it.done&&it.y<GH+40);for(const p of pops){p.t+=dt;p.y-=40*dt}pops=pops.filter(p=>p.t<.8);
        if(lives<=0)gover()}
    function loop(ts){if(!run)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;gupdate(dt);gscene();if(run)raf=requestAnimationFrame(loop)}
    function gstart(){items=[];pops=[];score=0;lives=3;spawnT=.4;px=GW/2;run=true;$('#gov').hidden=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
    function gover(){run=false;if(score>best){best=score;store.set('xmas-catch',best)}gscene();
        $('#govT').textContent='Game over!';$('#govP').textContent=`You scored ${score}. Best so far: ${best}.`;$('#gstart').textContent='Play again';$('#gov').hidden=false}
    function catchStop(){if(!run)return;run=false;cancelAnimationFrame(raf);$('#govT').textContent='Paused';$('#govP').textContent=`Score ${score} — start a fresh round when you are ready.`;$('#gstart').textContent='New game';$('#gov').hidden=false}
    $('#gstart').addEventListener('click',gstart);
    cg.addEventListener('pointermove',e=>{const r=cg.getBoundingClientRect();px=(e.clientX-r.left)/r.width*GW});
    cg.addEventListener('pointerdown',e=>{const r=cg.getBoundingClientRect();px=(e.clientX-r.left)/r.width*GW});
    addEventListener('keydown',e=>{if(!run)return;if(e.key==='ArrowLeft'){keys.L=1;e.preventDefault()}if(e.key==='ArrowRight'){keys.R=1;e.preventDefault()}});
    addEventListener('keyup',e=>{if(e.key==='ArrowLeft')keys.L=0;if(e.key==='ArrowRight')keys.R=0});
    gscene();

    /* ---------- memory match ---------- */
    let mFirst=null,mLock=false,mMoves=0,mPairs=0,mSec=0,mTimer=null,mBest=store.get('xmas-mem');
    const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
    function mDeal(){clearInterval(mTimer);mTimer=null;mFirst=null;mLock=false;mMoves=0;mPairs=0;mSec=0;$('#mMoves').textContent=0;$('#mTime').textContent='0:00';$('#mMsg').textContent='';$('#mBest').textContent=mBest?mBest+' moves':'–';
        $('#mem').innerHTML=(()=>{const k=shuffle([...KEYS]).slice(0,8);return shuffle([...k,...k])})().map(k=>`<button type="button" class="mc" data-k="${k}" aria-label="Hidden card"><span class="mi"><span class="fc fb"></span><span class="fc ff"><img src="${ICON[k]}" alt=""></span></span></button>`).join('')}
    $('#mem').addEventListener('click',e=>{const c=e.target.closest('.mc');if(!c||mLock||c===mFirst||c.classList.contains('done'))return;
        if(!mTimer)mTimer=setInterval(()=>{$('#mTime').textContent=fmt(++mSec)},1000);
        c.classList.add('flip');c.setAttribute('aria-label',SNAME[c.dataset.k]);if(!mFirst){mFirst=c;return}
        $('#mMoves').textContent=++mMoves;const a=mFirst;mFirst=null;
        if(a.dataset.k===c.dataset.k){a.classList.add('done');c.classList.add('done');if(++mPairs===8){clearInterval(mTimer);
            if(!mBest||mMoves<+mBest){mBest=mMoves;store.set('xmas-mem',mBest);$('#mBest').textContent=mBest+' moves'}
            $('#mMsg').textContent=`All pairs found in ${mMoves} moves and ${fmt(mSec)}. Merry matching!`}}
        else{mLock=true;setTimeout(()=>{a.classList.remove('flip');c.classList.remove('flip');a.setAttribute('aria-label','Hidden card');c.setAttribute('aria-label','Hidden card');mLock=false},850)}});
    $('#mReset').addEventListener('click',mDeal);mDeal();

    /* ---------- word scramble ---------- */
    const WORDS=[['REINDEER','They pull the sleigh'],['SNOWMAN','Has a carrot for a nose'],['MISTLETOE','Stand under it for a kiss'],['ORNAMENT','Hangs on a branch'],['GINGERBREAD','Cookies shaped like little people'],
        ['STOCKING','Hung by the chimney with care'],['SLEIGH','Santa’s ride'],['TINSEL','Sparkly strands on the tree'],['WREATH','A ring of evergreen on the door'],['NUTCRACKER','A wooden soldier and a ballet'],
        ['CHIMNEY','Santa’s way in'],['POINSETTIA','A plant with red leaves'],['EGGNOG','A creamy holiday drink'],['CAROLS','Songs sung door to door'],['SNOWFLAKE','No two are alike'],['PRESENTS','Wrapped and under the tree']];
    let order=shuffle([...WORDS.keys()]),wi=0,hints=0,sScore=0,streak=0,cur;
    const scram=w=>{let s;do{s=shuffle([...w]).join('')}while(s===w);return s};
    function sNext(){if(wi>=order.length){order=shuffle(order);wi=0}cur=WORDS[order[wi]];hints=0;$('#tiles').innerHTML=[...scram(cur[0])].map(l=>`<b>${l}</b>`).join('');
        $('#clue').textContent='';$('#sIn').value='';$('#sNum').textContent=wi+1;}
    function sStats(){$('#sScore').textContent=sScore;$('#sStreak').textContent=streak}
    $('#sform').addEventListener('submit',e=>{e.preventDefault();const a=$('#sIn').value.toUpperCase().replace(/[^A-Z]/g,'');if(!a)return;
        if(a===cur[0]){const p=Math.max(2,10-hints*3);sScore+=p;streak++;$('#sMsg').textContent=`Correct! ${cur[0]} — +${p} points.`;sStats();wi++;setTimeout(sNext,1100)}
        else{streak=0;sStats();$('#sMsg').textContent='Not quite — try again!';const t=$('#tiles');t.classList.remove('shk');void t.offsetWidth;t.classList.add('shk')}});
    $('#sHint').addEventListener('click',()=>{hints++;const w=cur[0];$('#clue').textContent=hints===1?`Clue: ${cur[1]}`:`Clue: ${cur[1]} · Starts with ${w.slice(0,Math.min(hints-1,w.length-1))}${'_'.repeat(w.length-Math.min(hints-1,w.length-1))}`.replace(/_/g,' _')});
    $('#sSkip').addEventListener('click',()=>{streak=0;sStats();$('#sMsg').textContent=`The word was ${cur[0]}.`;wi++;sNext()});
    sNext();

    /* ---------- pop the ornaments ---------- */
    let pScore=0,pLeft=30,pT=null,pTick=null,pBest=+(store.get('xmas-pop')||0),pOn=false;
    $('#pgrid').innerHTML=Array.from({length:9},(_,i)=>`<button type="button" class="hole" data-i="${i}" aria-label="Wreath ${i+1}"><img alt=""></button>`).join('');$('#pBest').textContent=pBest;
    const holes=$$('.hole');
    function popUp(){if(!pOn)return;const free=holes.filter(h=>!h.classList.contains('up'));if(free.length){const h=free[Math.floor(Math.random()*free.length)],r=Math.random(),k=r<.18?'coal':r<.3?'star':'orn';
        h.dataset.k=k;const img=h.querySelector('img');img.src=k==='coal'?COAL:ICON[k];h.classList.add('up');const life=Math.max(550,1100-pScore*12);
        h._t=setTimeout(()=>h.classList.remove('up'),life)}pT=setTimeout(popUp,Math.max(320,700-pScore*8))}
    holes.forEach(h=>h.addEventListener('pointerdown',()=>{if(!pOn||!h.classList.contains('up'))return;clearTimeout(h._t);h.classList.remove('up');
        pScore=Math.max(0,pScore+(h.dataset.k==='coal'?-2:h.dataset.k==='star'?3:1));$('#pScore').textContent=pScore;h.classList.add('hit');setTimeout(()=>h.classList.remove('hit'),150)}));
    function popStart(){pScore=0;pLeft=30;pOn=true;$('#pScore').textContent=0;$('#pTime').textContent=30;$('#pMsg').textContent='';$('#pStart').hidden=true;clearTimeout(pT);clearInterval(pTick);popUp();
        pTick=setInterval(()=>{$('#pTime').textContent=--pLeft;if(pLeft<=0)popEnd()},1000)}
    function popEnd(){pOn=false;clearTimeout(pT);clearInterval(pTick);holes.forEach(h=>h.classList.remove('up'));if(pScore>pBest){pBest=pScore;store.set('xmas-pop',pBest);$('#pBest').textContent=pBest}
        $('#pMsg').textContent=`Time! You popped ${pScore} points.`;$('#pStart').textContent='Play again';$('#pStart').hidden=false}
    function popStop(){if(pOn){popEnd();$('#pMsg').textContent='Stopped — start again whenever you like.'}}
    $('#pStart').addEventListener('click',popStart);

    /* ---------- stars vs snowflakes ---------- */
    let bd,tOver,tw=0,tl=0,td=0;const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const winner=b=>LINES.find(l=>b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]]);
    function tRender(){$('#ttt').innerHTML=bd.map((v,i)=>`<button type="button" class="cell" data-i="${i}" aria-label="${v?(v==='X'?'Star':'Snowflake'):'Empty square '+(i+1)}">${v?`<img src="${ICON[v==='X'?'star':'snow']}" alt="">`:''}</button>`).join('')}
    function tNew(){bd=Array(9).fill('');tOver=false;tRender();$('#tMsg').textContent='Your move!'}
    function tCheck(){const w=winner(bd);if(w){tOver=true;w.forEach(i=>$('#ttt').children[i].classList.add('win'));
        if(bd[w[0]]==='X'){tw++;$('#tMsg').textContent='Three stars — you win!'}else{tl++;$('#tMsg').textContent='The snowflakes win this one.'}}
    else if(bd.every(Boolean)){tOver=true;td++;$('#tMsg').textContent='A tie — very festive.'}
        $('#tW').textContent=tw;$('#tL').textContent=tl;$('#tD').textContent=td;return tOver}
    function aiMove(){const empty=bd.map((v,i)=>v?-1:i).filter(i=>i>=0);
        const tryFor=p=>empty.find(i=>{bd[i]=p;const w=winner(bd);bd[i]='';return w});
        let m=tryFor('O');if(m===undefined)m=tryFor('X');if(m===undefined&&!bd[4])m=4;
        if(m===undefined){const c=[0,2,6,8].filter(i=>!bd[i]);m=Math.random()<.8&&c.length?c[Math.floor(Math.random()*c.length)]:empty[Math.floor(Math.random()*empty.length)]}
        bd[m]='O';tRender();tCheck()}
    $('#ttt').addEventListener('click',e=>{const c=e.target.closest('.cell');if(!c||tOver||bd[c.dataset.i])return;bd[c.dataset.i]='X';tRender();if(tCheck())return;
        $('#tMsg').textContent='Snowflakes are thinking…';tOver=true;setTimeout(()=>{tOver=false;aiMove();if(!tOver)$('#tMsg').textContent='Your move!'},450)});
    $('#tReset').addEventListener('click',tNew);tNew();

    /* ---------- trivia ---------- */
    const QS=[['In “The Twelve Days of Christmas”, what is given on the fifth day?',['Five gold rings','Five French hens','Five geese a-laying','Five maids a-milking']],
        ['Which reindeer is famous for his red nose?',['Rudolph','Dasher','Blitzen','Comet']],
        ['Which country popularised the decorated indoor Christmas tree?',['Germany','Norway','England','Canada']],
        ['What red-leaved Christmas plant is named after Joel Poinsett?',['Poinsettia','Holly','Amaryllis','Mistletoe']],
        ['In “A Christmas Carol”, what is Scrooge’s first name?',['Ebenezer','Jacob','Bob','Tiny']],
        ['How many reindeer pull the sleigh in “A Visit from St. Nicholas”?',['Eight','Six','Nine','Twelve']],
        ['Which city is home to the Rockefeller Center Christmas tree?',['New York City','Chicago','Boston','Washington, D.C.']],
        ['“Feliz Navidad” means Merry Christmas in which language?',['Spanish','Italian','Portuguese','French']],
        ['What flavour is a classic candy cane?',['Peppermint','Cinnamon','Cherry','Vanilla']],
        ['In The Nutcracker ballet, which fairy rules the Land of Sweets?',['Sugar Plum Fairy','Snow Fairy','Lilac Fairy','Tooth Fairy']],
        ['What do people traditionally kiss under at Christmas?',['Mistletoe','Holly','Ivy','A wreath']],
        ['Which carol was first performed in Oberndorf, Austria, in 1818?',['Silent Night','Jingle Bells','Joy to the World','Deck the Halls']]];
    let qList,qi,qs,qAns;
    function qStart(){qList=shuffle([...QS]).slice(0,10);qi=0;qs=0;qShow()}
    function qShow(){const [q,o]=qList[qi];qAns=o[0];$('#qNum').textContent=qi+1;$('#qScore').textContent=qs;$('#qText').textContent=q;$('#qMsg').textContent='';$('#qNext').hidden=true;
        $('#qOpts').innerHTML=shuffle([...o]).map(a=>`<button type="button" class="opt">${a}</button>`).join('')}
    $('#qOpts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||!$('#qNext').hidden)return;const ok=b.textContent===qAns;if(ok)qs++;
        $$('#qOpts .opt').forEach(x=>{if(x.textContent===qAns)x.classList.add('right');else if(x===b)x.classList.add('wrong')});
        $('#qScore').textContent=qs;$('#qMsg').textContent=ok?'Correct!':`Not quite — it’s ${qAns}.`;$('#qNext').textContent=qi===9?'See my score':'Next question';$('#qNext').hidden=false});
    $('#qNext').addEventListener('click',()=>{if(++qi<10)return qShow();const best=Math.max(qs,+(store.get('xmas-quiz')||0));store.set('xmas-quiz',best);
        $('#qText').textContent=`You got ${qs} out of 10! ${qs>=8?'True Christmas expert.':qs>=5?'Nicely done, elf.':'Time for a cocoa and a rematch.'}`;$('#qOpts').innerHTML='';
        $('#qMsg').textContent=`Best score: ${best}/10`;$('#qNext').textContent='Play again';$('#qNext').hidden=false;qi=-1;qList=shuffle([...QS]).slice(0,10)});
    qStart();

    /* ---------- advent calendar ---------- */
    const KIND={fact:['Christmas fact','star'],todo:['Fun thing to do','gift'],riddle:['Riddle','bell'],note:['A little note','holly']};
    const ADV=[0,
        ['fact','The first commercial Christmas card was made in London in 1843, commissioned by Sir Henry Cole.'],
        ['todo','Make paper snowflakes — fold, snip, unfold — and tape them to a window.'],
        ['riddle','What do you call a snowman in July?','A puddle!'],
        ['note','You make this season brighter just by being in it.'],
        ['fact','“Jingle Bells” was first published in 1857 under the title “One Horse Open Sleigh.”'],
        ['fact','It’s St. Nicholas Eve tonight! In many European countries, children leave their shoes out on December 5 hoping St. Nicholas will fill them with treats.'],
        ['riddle','What falls all winter but never gets hurt?','Snow!'],
        ['todo','Build a blanket fort, make hot cocoa and watch your favourite holiday movie.'],
        ['note','Take a deep breath. You are doing better than you think.'],
        ['fact','In December 1965, “Jingle Bells” became the first song played in space — astronauts on Gemini 6 played it on a harmonica and bells.'],
        ['todo','Write a thank-you note to someone who helped you this year.'],
        ['riddle','What do elves learn in school?','The elf-abet!'],
        ['fact','Today is St. Lucia’s Day. In Sweden, children dress in white gowns and one girl wears a crown of candles to bring light to the darkest season.'],
        ['todo','Take an evening walk (or drive) to see the best Christmas lights in your neighbourhood.'],
        ['note','Somebody out there is really glad you exist. Probably lots of somebodies.'],
        ['fact','Every year since 1947, Norway has sent London a giant Christmas tree for Trafalgar Square as a thank-you for Britain’s help during World War II.'],
        ['riddle','What kind of photos do elves take?','Elfies!'],
        ['todo','Learn every word of one carol and sing it out loud — extra points for harmonies.'],
        ['fact','Poinsettias are native to Mexico, where they are called “flor de Nochebuena” — Christmas Eve flower.'],
        ['riddle','Why is Santa so good at karate?','Because he has a black belt!'],
        ['todo','It’s close to the winter solstice, the shortest day of the year up north. Make it cosy: candles, a blanket and a good book by the tree.'],
        ['note','The kindness you gave this year mattered more than you know.'],
        ['riddle','What do you call Santa’s little helpers?','Subordinate clauses!'],
        ['todo','Christmas Eve! Leave out cookies for Santa and carrots for the reindeer, then follow his journey on NORAD Tracks Santa — a tradition since 1955.'],
        ['note','Merry Christmas! Wishing you a day full of laughter, good food and the people you love most. Thank you for opening every door with us.']];
    const ORDER=[12,3,19,7,24,1,15,9,25,21,5,17,10,2,22,14,6,18,11,23,4,13,8,20,16];
    const DCOL=[['#c8102e','#fffaf2'],['#1f7a3f','#fffaf2'],['#f2c14e','#7a0a1c'],['#fffaf2','#a3122a']];
    let opened=new Set();try{opened=new Set(JSON.parse(store.get('xmas-advent')||'[]'))}catch(e){}
    const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
    const nowD=()=>{const n=new Date();return{m:n.getMonth(),d:n.getDate(),key:n.toDateString()}};
    const canOpen=k=>{const t=nowD();return t.m===11&&k<=t.d};
    let aDay='';
    function renderAdvent(){const t=nowD();aDay=t.key;
        $('#astat').textContent=t.m!==11?`The calendar opens on December 1 — today is ${MON[t.m]} ${t.d}. Come back soon!`:
            t.d>25?'Christmas has come! Every door is open for you to revisit.':t.d===25?'Merry Christmas! The big door 25 is ready.':`Today is December ${t.d} — door ${t.d} is waiting for you.`;
        $('#doors').innerHTML=ORDER.map(k=>{const [bg,fg]=DCOL[k%4],ok=canOpen(k),o=ok&&opened.has(k);
            return `<button type="button" class="dw${k===25?' big':''}${ok?'':' locked'}${o?' open':''}${t.m===11&&k===t.d?' today':''}" data-k="${k}" aria-label="Door ${k}${ok?'':' (opens December '+k+')'}">
      <span class="behind"><img src="${ICON[KIND[ADV[k][0]][1]]}" alt=""></span><span class="door" style="background:${bg};color:${fg}">${k}</span></button>`}).join('')}
    function showDoor(k){const [kind,text,ans]=ADV[k];$('#aImg').src=ICON[KIND[kind][1]];$('#aKind').textContent=KIND[kind][0];$('#aTitle').textContent=`December ${k}`;$('#aText').textContent=text;
        $('#aReveal').hidden=!ans;$('#aAns').hidden=true;$('#aAns').textContent=ans||'';$('#aov').hidden=false;$('#aClose').focus()}
    $('#doors').addEventListener('click',e=>{const b=e.target.closest('.dw');if(!b)return;const k=+b.dataset.k;
        if(!canOpen(k)){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('#astat').textContent=nowD().m===11?`Door ${k} opens on December ${k}. No peeking!`:'The calendar opens on December 1. No peeking!';return}
        const first=!b.classList.contains('open');b.classList.add('open');opened.add(k);store.set('xmas-advent',JSON.stringify([...opened]));setTimeout(()=>showDoor(k),first?550:0)});
    $('#aReveal').addEventListener('click',()=>{$('#aAns').hidden=false;$('#aReveal').hidden=true});
    $('#aClose').addEventListener('click',()=>{$('#aov').hidden=true});
    $('#aov').addEventListener('click',e=>{if(e.target.id==='aov')$('#aov').hidden=true});
    addEventListener('keydown',e=>{if(e.key==='Escape'){$('#aov').hidden=true;$('#saveov').hidden=true}});
    setInterval(()=>{if(nowD().key!==aDay)renderAdvent()},60000);
    renderAdvent();

    /* ---------- title colours ---------- */
    const TC=['#f2c14e','#ff4d5e','#7dff9b','#5ec8ff','#ff9cf0','#fffaf2'];let tci=0;
    setInterval(()=>{tci=(tci+1)%TC.length;const t=$('.title');t.style.color=TC[tci];t.style.textShadow=`0 0 26px ${TC[tci]}80,0 4px 0 #7a0a1c`},3000);

    /* ---------- routing ---------- */
    const VIEWS=['home','card-maker','games','advent','wish-list'];
    function route(){const h=location.hash.slice(1),v=VIEWS.includes(h)?h:'home';$$('.view').forEach(s=>s.classList.toggle('on',s.id===v));if(v!=='games'){catchStop();popStop()}if(v==='card-maker')drawCard();scrollTo(0,0)}
    addEventListener('hashchange',route);route();mui();
}

/* ============ wish list ============ */
{
    const COLORS=['#c8102e','#f2c14e','#3a7bd5','#e86fb3','#9b5de5','#ff8c42','#2ec4b6','#c0c0c0'];
    const SLOTS=[[150,95],[118,140],[184,138],[150,158],[95,170],[205,168],[128,205],[176,210],[80,232],[220,230],[150,236],[110,262],[192,264],[62,292],[238,290],[150,282],[100,300],[200,302],[130,170],[170,180],[150,305],[45,308],[255,308],[150,125]];
    let wishes=[],col=null,filter='all',editId=null,lastDel=null,toastT;
    const $=id=>document.getElementById(id);
    const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const LP=[[70,170],[95,176],[120,180],[150,182],[180,180],[205,176],[230,170],[55,240],[85,246],[115,250],[150,252],[185,250],[215,246],[245,240],[35,306],[70,312],[110,316],[150,318],[190,316],[230,312],[265,306]];
    const LC=['#ff5964','#ffe066','#6ec6ff','#b9f18c'];
    $('wlLights').innerHTML=LP.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${LC[i%4]}" class="wl-tw" style="animation-delay:${(i%5)*.3}s"/>`).join('');
    const LS='xmas-wishlist-v1';
    const loadLocal=()=>{try{return JSON.parse(localStorage.getItem(LS))||[]}catch(e){return []}};
    const saveLocal=()=>{try{localStorage.setItem(LS,JSON.stringify(wishes))}catch(e){}};
    function drawTree(){
        $('wlOrns').innerHTML=wishes.slice(0,SLOTS.length).map((w,i)=>{const[x,y]=SLOTS[i],c=COLORS[(w.color|0)%COLORS.length];
            return `<g class="wl-orn" data-id="${esc(w.id)}" style="transform-origin:${x}px ${y-8}px" tabindex="0" role="button" aria-label="${esc(w.name)}"><title>${esc(w.name)}</title><line x1="${x}" y1="${y-14}" x2="${x}" y2="${y-9}" stroke="#ccc" stroke-width="1.5"/><rect x="${x-3}" y="${y-11}" width="6" height="4" rx="1" fill="#c9a227"/><circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y}" r="9" fill="url(#wlshine)"/>${w.got?`<path d="M${x-4} ${y} l3 3 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>`:''}</g>`}).join('');
        const n=wishes.length,g=wishes.filter(w=>w.got).length;
        $('wlCount').textContent=n?`${n} wish${n>1?'es':''} on the tree · ${g} granted`:'No ornaments yet. Add your first wish!';
    }
    function render(){
        drawTree();
        const shown=wishes.filter(w=>filter==='all'||(filter==='got'?w.got:!w.got));
        if(!shown.length){$('wlList').innerHTML=`<div class="wl-empty"><strong>${wishes.length?'Nothing here yet':'Your tree is waiting'}</strong>${wishes.length?'Try a different filter.':'Add a wish above and watch it appear as an ornament.'}</div>`;return}
        $('wlList').innerHTML=shown.map(w=>{const d=new Date(w.created);
            return `<article class="wl-tag${w.got?' got':''}" id="wl-${esc(w.id)}" style="--c:${COLORS[(w.color|0)%COLORS.length]}"><h4>${esc(w.name)}</h4><p class="wl-why">${esc(w.why)}</p><div class="wl-meta">Added ${d.toLocaleDateString(undefined,{month:'short',day:'numeric'})}</div><div class="wl-acts"><button type="button" class="wl-act${w.got?' on':''}" data-a="got" data-id="${esc(w.id)}" aria-pressed="${!!w.got}">${w.got?'Got it!':'Mark as gotten'}</button><button type="button" class="wl-act" data-a="edit" data-id="${esc(w.id)}">Edit</button><button type="button" class="wl-act del" data-a="del" data-id="${esc(w.id)}">Remove</button></div></article>`}).join('');
    }
    function setAll(list){wishes=list.slice().sort((a,b)=>a.created-b.created);render()}
    function showErr(e){$('wlErr').textContent=e&&e.code==='invalid_argument'?'You can view this list but not change it.':"Couldn't save that. Please try again."}
    async function put(w){
        if(col){try{const {id,...body}=w;await col.doc(id).set(body)}catch(e){showErr(e)}}
        else{const i=wishes.findIndex(x=>x.id===w.id);if(i<0)wishes.push(w);else wishes[i]=w;saveLocal();setAll(wishes)}
    }
    async function remove(id){
        if(col){try{await col.doc(id).delete()}catch(e){showErr(e)}}
        else{wishes=wishes.filter(w=>w.id!==id);saveLocal();render()}
    }
    function endEdit(){editId=null;$('wlName').value='';$('wlWhy').value='';$('wlFormTitle').textContent='Make a wish';$('wlSubmit').textContent='Hang it on the tree';$('wlCancel').hidden=true}
    $('wlForm').addEventListener('submit',async ev=>{
        ev.preventDefault();$('wlErr').textContent='';
        const name=$('wlName').value.trim(),why=$('wlWhy').value.trim();
        if(!name){$('wlErr').textContent='Give your wish a name first.';$('wlName').focus();return}
        if(editId){const w=wishes.find(x=>x.id===editId);if(w)await put({...w,name,why});endEdit();return}
        const w={id:'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,why,got:false,created:Date.now(),color:wishes.length%COLORS.length};
        if(col){wishes.push(w);render()}
        await put(w);
        $('wlName').value='';$('wlWhy').value='';$('wlName').focus();
        requestAnimationFrame(()=>{const o=document.querySelector(`.wl-orn[data-id="${w.id}"]`);if(o)o.classList.add('wl-pop')});
    });
    $('wlCancel').addEventListener('click',endEdit);
    $('wlList').addEventListener('click',async e=>{
        const b=e.target.closest('[data-a]');if(!b)return;const w=wishes.find(x=>x.id===b.dataset.id);if(!w)return;
        if(b.dataset.a==='got')await put({...w,got:!w.got});
        if(b.dataset.a==='edit'){editId=w.id;$('wlName').value=w.name;$('wlWhy').value=w.why||'';$('wlFormTitle').textContent='Edit wish';$('wlSubmit').textContent='Save changes';$('wlCancel').hidden=false;$('wlForm').scrollIntoView({behavior:'smooth',block:'center'});$('wlName').focus()}
        if(b.dataset.a==='del'){lastDel=w;await remove(w.id);$('wlToastMsg').textContent=`Removed “${w.name}”`;$('wlToast').classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>$('wlToast').classList.remove('show'),5000)}
    });
    $('wlUndo').addEventListener('click',async()=>{if(lastDel){const w=lastDel;lastDel=null;await put(w)}$('wlToast').classList.remove('show')});
    document.querySelector('.wl-fil').addEventListener('click',e=>{const c=e.target.closest('.wl-chip');if(!c)return;filter=c.dataset.f;document.querySelectorAll('.wl-chip').forEach(x=>x.setAttribute('aria-pressed',x===c));render()});
    function jump(o){if(filter!=='all'){filter='all';document.querySelectorAll('.wl-chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f==='all'));render()}const t=$('wl-'+o.dataset.id);if(t){t.scrollIntoView({behavior:'smooth',block:'center'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),900)}}
    $('wlOrns').addEventListener('click',e=>{const o=e.target.closest('.wl-orn');if(o)jump(o)});
    $('wlOrns').addEventListener('keydown',e=>{const o=e.target.closest('.wl-orn');if(o&&(e.key==='Enter'||e.key===' ')){e.preventDefault();jump(o)}});
    setAll(loadLocal());
    $('wlNote').textContent='Wishes are saved on this device.';
    (async()=>{
        let db=null;try{db=window.claude&&await window.claude.use('db')}catch(e){}
        if(!db)return;
        col=db.collection('wishes');
        const timer=setTimeout(()=>{$('wlNote').textContent="Can't reach your saved list right now. It may be out of date."},10000);
        col.onSnapshot(snap=>{
            if(!snap.metadata.fromCache){clearTimeout(timer);$('wlNote').textContent='Your list is saved and syncs across your devices.'}
            setAll(snap.docs.map(d=>({id:d.id,...d.data()})));
        },()=>{clearTimeout(timer);col=null;$('wlNote').textContent='Wishes are saved on this device.'});
    })();
}