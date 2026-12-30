/* The moving pictures for Selected Work. Each one is a drawing that depends only on the time:
   S.name = { d: seconds, f: function (t, id) { return the svg inside a 433 by 280 box } }.
   It plays once and rests on its last frame. Colours that change with the theme are variables on .sw-pic (index.html).
   workPic(host, name) fills host and returns { play, first, rest }. */
(function(){
var K='#222',still=matchMedia('(prefers-reduced-motion: reduce)').matches,night=matchMedia('(prefers-color-scheme: dark)'),uid=0,LONGEST=4.8;
function c(x){return Math.max(0,Math.min(1,x))} function p(t,a,b){return c((t-a)/(b-a))} function e(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2} function o(x){return 1-Math.pow(1-x,3)}
function m(a,b,k){return a+(b-a)*k}
function r(x,y,w,h,q,f,s,z){return '<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+(q||0)+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+(z||1.8)+'"':'')+'/>'}
function T(x,y,t,z,f,a,w,ff){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+(f||K)+'" text-anchor="'+(a||'start')+'" font-weight="'+(w||400)+'" font-family="'+(ff||'Geist')+'" xml:space="preserve">'+t+'</text>'}
function L(d,s,z){return '<path d="'+d+'" fill="none" stroke="'+(s||K)+'" stroke-width="'+(z||1.8)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function g(x,y,s,h){return '<g transform="translate('+x+' '+y+') '+(s||'')+'">'+h+'</g>'}
function typed(s,k){return s.slice(0,Math.round(s.length*k))}
function mag(x,y,col){return '<circle cx="'+x+'" cy="'+y+'" r="4.6" fill="none" stroke="'+(col||K)+'" stroke-width="1.8"/>'+L('M'+(x+3.5)+' '+(y+3.5)+'l3.6 3.6',col)}
var cur='<path d="M0 0v15l3.6-3.4 2.3 5.4 2.6-1.1-2.3-5.3h5z" fill="#111" stroke="#fff" stroke-width="1.1"/>';
var S={};
var I='var(--ink)',M='var(--mid)',R='var(--line)',W='var(--win)',HI='var(--hi)',MONO='SF Mono,ui-monospace,Menlo,monospace';
function win(id,h){return '<clipPath id="'+id+'w"><rect x=".5" y="6.500" width="432" height="267" rx="12"/></clipPath>'+r(.5,6.5,432,267,12,W)+'<g clip-path="url(#'+id+'w)"><g transform="translate(0 6)">'+h+'</g></g>'+r(.5,6.5,432,267,12,'none',R,1)}
function chev(x,y,col){return L('M'+x+' '+(y-3.6)+'l3.6 3.6-3.6 3.6',col,1.5)}

// Rapid UI: /prototype typed into the Mac
S.rapid={d:3.6,f:function(t){
  var k=typed('/prototype',p(t,.5,1.4)),hop=Math.abs(Math.sin(p(t,1.7,2.7)*Math.PI*2))*22,sc=280/1279,on=o(p(t,1.5,1.7)),h='<image href="/assets/work/rapid'+(night.matches?'-dark':'')+'.webp" width="1200" height="1279"/>';
  h+=r(190,186,190,150,0,'var(--scr)')+'<svg x="190" y="'+(186-hop)+'" width="190" height="150" viewBox="190 186 190 150"><image href="/assets/work/rapid'+(night.matches?'-dark':'')+'.webp" width="1200" height="1279"/></svg>';
  if(on)h+='<g opacity="'+on+'">'+r(192,370,828,56,8,'var(--pick)')+T(200,411,'&gt;',42,'var(--soft)','start',400,'Menlo,monospace')+T(248,411,'/prototype',38.4,'var(--type)','start',500,'Menlo,monospace')+'</g>';
  h+=r(238,694,300,52,0,'var(--scr)')+T(246,734,k,38.4,'var(--type)','start',400,'Menlo,monospace')+((t%1<.55||t<1.5)?r(246+k.length*23.1,700,19,37,0,'var(--soft)'):'');
  return g(85,0,'scale('+sc+')',h)}};

// Prompted Find: ask Siri, and the film goes back to the map
function clock(s){s=Math.round(s);var a=Math.floor(s/3600),b=Math.floor(s/60)%60;return (a?a+':'+(b<10?'0':''):'')+b+':'+(s%60<10?'0':'')+s%60}
function stand(id){return '<defs><linearGradient id="'+id+'m" x1="0" x2="1"><stop offset="0" stop-color="#A9AAAD"/><stop offset=".5" stop-color="#E3E4E6"/><stop offset="1" stop-color="#A9AAAD"/></linearGradient></defs>'+'<path d="M172 236h89l4 38h-97z" fill="url(#'+id+'m)"/>'+r(150,273,133,5,2.5,'#C4C5C8')+'<path d="M172 236h89l.8 7h-90.600z" fill="#000" opacity=".22"/>'+r(8.5,.5,416,241.500,11,'#111113','#B9BABD',1.6)}
S.pf={d:6.4,f:function(t,id){
  var X=17,Y=9,w=399,hh=224.5,map=p(t,4.7,5),ui=o(p(t,2.2,2.6)),hit=o(p(t,2.8,3.1)),k=e(p(t,3.2,4.1)),tx=X+20,tw=w-40,at=m(.615,.35,k),px=tx+tw*at,ty=Y+hh-34,z=1+.05*p(t,0,4.8),say=typed('Go back to when they find the map',p(t,.6,1.8)),sp=(1-p(t,2.1,2.3))*p(t,.2,.45),sw=say.length*7.05+62;
  var h='<defs><linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></linearGradient></defs><clipPath id="'+id+'v"><rect x="'+X+'" y="'+Y+'" width="'+w+'" height="'+hh+'" rx="2"/></clipPath>';
  h+=stand(id);
  h+='<g clip-path="url(#'+id+'v)"><image href="/assets/work/snow.webp" x="'+(216.5-w*z/2)+'" y="'+(Y+hh/2-hh*z/2)+'" width="'+w*z+'" height="'+hh*z+'"/>'+(map?'<image opacity="'+map+'" href="/assets/work/map.webp" x="'+X+'" y="'+Y+'" width="'+w+'" height="'+hh+'"/>':'');
  if(ui){h+='<g opacity="'+ui+'">'+r(X,Y+hh-110,w,110,0,'url(#'+id+'s)')+T(tx,ty-16,'The Long Ridge',18,'#fff','start',600)+r(tx,ty-2,tw,4,2,'rgba(255,255,255,.38)')+r(tx,ty-2,tw*at,4,2,'#fff');
    if(hit)h+='<g opacity="'+hit+'">'+r(tx+tw*.15,ty-3,9,6,2,'var(--hit)')+r(tx+tw*.345,ty-3,9,6,2,'var(--hit)')+'</g>';h+=r(px-1.2,ty-8,2.4,16,1,k>=1?'#FCD33B':'#fff')+T(px,ty+23,clock(m(4350,2472,k)),12,'#fff','middle',500);
    if(k>.25&&map<1){var a=p(k,.25,.7)*(1-map);h+='<g opacity="'+a+'">'+r(px-49,ty-99,98,57,4,'#fff')+'<image href="/assets/work/map.webp" x="'+(px-47)+'" y="'+(ty-97)+'" width="94" height="53" /></g>'}h+='</g>'}
  if(sp)h+='<g opacity="'+sp+'">'+r(216.5-sw/2,Y+hh-52,sw,34,17,'rgba(24,26,30,.8)')+'<circle cx="'+(216.5-sw/2+17)+'" cy="'+(Y+hh-35)+'" r="11" fill="#fff"/>'+r(216.5-sw/2+14.7,Y+hh-41.5,4.6,8.5,2.3,'#111')+L('M'+(216.5-sw/2+12.8)+' '+(Y+hh-35.5)+'a4.200 4.200 0 0 0 8.400 0M'+(216.5-sw/2+17)+' '+(Y+hh-31.300)+'v2','#111',1.2)+[0,1,2,3].map(function(i){var q=3+4*Math.abs(Math.sin(t*7+i*1.3));return r(216.5-sw/2+34+i*4,Y+hh-35-q,2,q*2,1,'#fff')}).join('')+T(216.5-sw/2+54,Y+hh-30,say,14.5,'#fff')+'</g>';
  return h+'</g>'}};

// Session Indicator: approve from the menu bar, and the agent goes on
S.si={d:4,f:function(t,id){
  var sc=433/1200,h='<svg x="55" y="0" width="1090" height="700" viewBox="0 0 1100 706" preserveAspectRatio="xMidYMid slice"><image href="/assets/work/beams-'+(night.matches?'dark':'light')+'.webp" width="1276" height="706"/></svg>'+'<image href="/assets/work/laptop.webp" width="1200" height="733"/>',ok=t>2.2,pr=Math.sin(p(t,2,2.35)*Math.PI);
  function dot(x,y,rr,col,ph,bg){var z=t<3.7?m(1,.45,(1-Math.cos((t*1.25+ph)*Math.PI*2))/2):1;return '<circle cx="'+x+'" cy="'+y+'" r="'+(rr+1.8)+'" fill="'+bg+'"/><circle cx="'+x+'" cy="'+y+'" r="'+rr*z+'" fill="'+col+'"/>'}
  [[144,0],[322,.3],[367,.6]].forEach(function(q){h+=dot(693,q[0],4.6,'#111',q[1],'#F3F3F3')});
  h+=r(882,169,195,41,0,'#F2E4D3')+(ok?T(1063,196,'Active',19,'#333','end'):r(889,174,78,29,14,'#E3D5C5','#BBAE9F',1)+T(928,195,'Reject',18.5,K,'middle',500)+r(976-pr*-2,174+pr*2,98-pr*4,29-pr*3,14,pr>.3?'#1D4480':'#2B57A3')+T(1025,195,'Approve',18.5,'#fff','middle',500));
  if(ok){h+=dot(693,189,4.6,'#111',.15,'#F2E4D3')+'<circle cx="735.5" cy="40.0" r="5" fill="#111"/>'+r(232,356,430,192,0,'#FCFCFC')+T(238,386,'&#10003; Approved',17,'#2A8A45','start',500,'Menlo,monospace');if(t>2.7)h+=T(238,412,'&rarr; Running find ./src',17,K,'start',400,'Menlo,monospace');if(t>3.2)h+=T(238,438,'&rarr; Writing docs index',17,K,'start',400,'Menlo,monospace')}
  var k=e(p(t,.7,1.8));return g(0,8,'scale('+sc+')',h+g(m(560,1032,k),m(560,196,k),'scale(1.9)',cur))}};

// Smart Find: tabs, screenshots and windows, and what it does for each
function ico(n,k,cx,cy,sc){var h='',a=1-k;
  if(n==0){[[-3,-7,5],[3,5,1],[-2,-6,-4],[4,6,3],[-1,-3,-2]].forEach(function(q,i){h+='<g transform="translate('+q[0]*a+' '+(-15+i*(7-k*.6)+k*2)+') rotate('+q[1]*a+')">'+r(-14.5,-3.8,29,7.600,2.4,W,I,1.9)+'</g>'});if(k)h+='<circle cx="19" cy="-18" r="'+4*k+'" fill="#2F76F6"/>'}
  if(n==1){if(a)h+='<g opacity="'+a+'"><rect x="-17" y="-13" width="34" height="27" rx="3" fill="none" stroke="'+I+'" stroke-width="2" stroke-dasharray="4.500 3.200"/><path d="M-10 8l6.500-8 5 5.500 3-3 5.500 5.500z" fill="'+R+'"/><circle cx="6" cy="-5" r="2.600" fill="'+R+'"/></g>';if(k)h+='<g opacity="'+k+'"><path d="M-13.500-18h18l9 9v27h-27zM4.500-18v9h9" fill="'+W+'" stroke="'+I+'" stroke-width="2" stroke-linejoin="round"/>'+L('M-8-3H8M-8 2.500H8M-8 8H0',I,1.8)+r(2,10.500,8.500,4,1.2,'#2F76F6')+'</g>'}
  if(n==2){h+=r(-18,-14.500,36,29,4,W,I,2)+L('M-18-7.500H18',I,1.8)+[0,1,2].map(function(i){return '<circle cx="'+(-13.500+i*4)+'" cy="-11" r="1.200" fill="'+I+'"/>'}).join('');if(a)h+='<g opacity="'+a+'">'+L('M-12-2H4M-12 3H9M-12 8H0',R,2)+'</g>';[8,13,5,15,10].forEach(function(q,i){if(k)h+=r(-12+i*5.400,11.500-q*k,2.800,q*k,1,i==3?'#2F76F6':I)})}
  if(n==2&&k)h+='<g opacity="'+k+'">'+r(-18,-14.5,36,29,4,'none','#2F76F6',2.4)+'</g>';return '<g transform="translate('+cx+' '+cy+') scale('+sc+')">'+h+'</g>'}
function star(x,y,q,bg,ink){return '<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="'+bg+'"/><path d="M'+x+' '+(y-q*.52)+'q'+q*.1+' '+q*.42+' '+q*.52+' '+q*.52+'q-'+q*.42+' '+q*.1+' -'+q*.52+' '+q*.52+'q-'+q*.1+' -'+q*.42+' -'+q*.52+' -'+q*.52+'q'+q*.42+' -'+q*.1+' '+q*.52+' -'+q*.52+'" fill="'+ink+'"/>'}
function desk(id,h){return '<defs><linearGradient id="'+id+'g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--g1)"/><stop offset=".55" style="stop-color:var(--g2)"/><stop offset="1" style="stop-color:var(--g3)"/></linearGradient></defs><clipPath id="'+id+'w"><rect y="6" width="433" height="268" rx="12"/></clipPath><g clip-path="url(#'+id+'w)"><g transform="translate(0 6)"><rect width="433" height="268" fill="url(#'+id+'g)"/>'+r(0,0,433,21,0,'var(--bar)')+T(12,15,'Finder',11.5,I,'start',600)+T(56,15,'File',11.5,I)+T(84,15,'Edit',11.5,I)+T(114,15,'View',11.5,I)+T(421,15,'Wed Oct 7&#160; 9:41 AM',11.5,I,'end')+h+'</g></g>'+r(.5,6.5,432,267,12,'none',R,1)}
var DO=[['Tabs','sorted'],['Screenshots','named'],['Windows','found']];
S.smart={d:4.6,f:function(t,id){
  var h='',pr=Math.sin(p(t,1.05,1.35)*Math.PI),BX=216.5,BY=232,A=[[-6,8,-7],[2,-9,5],[5,10,-4]];
  DO.forEach(function(n,i){var k=e(p(t,1.35+i*.4,1.95+i*.4)),a=1-k,cx=83+i*133.500,cy=119,b=r(-59,-74,118,148,12,W)+ico(i,k,0,-26,1.55);
    b+=T(0,m(48,41,k),DO[i][0],14.5,I,'middle',600)+'<g opacity="'+p(k,.4,1)+'">'+T(0,m(64,59.5,k),DO[i][1],14.5,'var(--act)','middle',500)+'</g>';
    h+='<g style="filter:drop-shadow(0 4px 7px rgba(0,0,0,.26))" transform="translate('+(cx+A[i][0]*a)+' '+(cy+A[i][1]*a)+') rotate('+A[i][2]*a+')">'+b+'</g>'});
  h+=star(BX,BY,17*(1-.1*pr),'rgba(20,20,22,.88)','#fff');var c1=e(p(t,.3,1)),c2=e(p(t,1.6,2.4));h+=g(m(m(330,BX+3,c1),BX+44,c2),m(m(228,BY+3,c1),BY+4,c2),'',cur);return desk(id,h)}};

// Xcode Symbol Browser: pick a symbol, see its code, never open the file
S.xcode={d:5.4,f:function(t,id){
  var CO={A:'#8A8A8E',C:'#A24FC4',S:'#A24FC4',E:'#D98349',P:'#5FA9BF',M:'#4A7FD0'},h='',c3=o(p(t,1.35,1.7)),tr=t>1.2,lo=t>2.6&&t<3.9,co=t>=3.9,c='';
  function row(x,y,w,k,n,st,ch){return (st?r(x,y,w,20.5,5,st==2?'#2F76F6':HI):'')+r(x+5,y+4,12.5,12.5,3.2,st==2&&k=='P'?'#8FB8FF':CO[k])+T(x+11.250,y+13.7,k,8.8,'#fff','middle',600)+T(x+21,y+14.3,n,11.2,st==2?'#fff':I,'start',st?500:400)+(ch?chev(x+w-7.5,y+10.2,st==2?'#fff':M):'')}
  // what is around it
  c+=r(0,0,88,268,0,HI);['#FF5F57','#FEBC2E','#28C840'].forEach(function(q,i){c+='<circle cx="'+(15+i*12.5)+'" cy="15" r="4" fill="'+q+'"/>'});
  
  c+='<g opacity=".16">'+r(4,50,80,20.5,5,I)+'</g>';[['SwiftPM',0,'#D9A066'],['Package',1,'#D9A066'],['Sources',1,'#6FA8F0'],['Tests',1,'#6FA8F0'],['Fixtures',1,'#6FA8F0'],['Docs',1,'#6FA8F0']].forEach(function(n,i){var x=9+n[1]*8,y=50+i*22;c+='<path d="M'+x+' '+(y+6.5)+'a1.600 1.600 0 0 1 1.600-1.600h3l1.500 1.700h4.800a1.600 1.600 0 0 1 1.600 1.600v6a1.600 1.600 0 0 1-1.600 1.600h-9.300a1.600 1.600 0 0 1-1.600-1.600z" fill="'+n[2]+'"/>'+T(x+17,y+14.3,n[0],11.2,I)});
  c+=T(99,18.6,'SwiftPM',11.6,I,'start',600)+r(158,6,215,18,9,HI)+T(168,18.6,'SwiftPM &rsaquo; My Mac',10.4,I)+T(364,18.6,'Ready | 9:41 AM',10.4,I,'end');
  var bc='SwiftPM &rsaquo; SourceControl &rsaquo; '+(tr?'Tree'+(co?' &rsaquo; contents':lo?' &rsaquo; location':''):'GitRepository');c+=T(99,38,bc,10.4,I);
  h+='<g opacity=".5">'+c+'</g>'+r(401,28,20,13.5,3.5,'none','#2F76F6',1.4)+L('M407.700 28.500v12.500M414.300 28.500v12.500','#2F76F6',1.4);
  ['QueryEngine','SourceControl','SPMBuildCore','SPMSQLite3','Workspace'].forEach(function(n,i){h+=row(92,50+i*22,110,'A',n,i==1?1:0,1)});
  [['C','GitRepository'],['S','Hash'],['S','Commit'],['S','Tree'],['E','Location']].forEach(function(n,i){h+=row(207,50+i*22,110,n[0],n[1],i==0&&!tr?1:i==3&&tr?(t<2.6?2:1):0,1)});
  if(tr)h+='<g opacity="'+c3+'" transform="translate('+(c3-1)*8+' 0)">'+[['P','location'],['P','contents'],['M','init(location:&hellip;)']].map(function(n,i){return row(322,50+i*22,107,n[0],n[1],i==0&&lo||i==1&&co?2:0,0)}).join('')+'</g>';
  h+=L('M88.500 0V268M0 45.500H433M204.500 46V163M319.500 46V163M88 163.500H433',R,1);
  var P='var(--kw)',G='var(--ty)';function ln(y,n,q,on){return (on?r(89,y-13.500,344,19,0,'var(--sel)'):'')+T(117,y,n,10,M,'end',400,MONO)+'<text x="127" y="'+y+'" font-size="11.200" font-family="'+MONO+'" xml:space="preserve">'+q.map(function(z){return '<tspan fill="'+z[1]+'">'+z[0]+'</tspan>'}).join('')+'</text>'}
  var f1=1-p(t,1.2,1.4),f2=p(t,1.4,1.7);
  if(f1)h+='<g opacity="'+f1+'">'+ln(184,303,[['public final class ',P],['GitRepository',G],[' {',I]])+ln(204,304,[['    let ',P],['path: ',I],['AbsolutePath',G]])+ln(224,305,[['    private let ',P],['git: ',I],['GitShellHelper',G]])+'</g>';
  if(f2)h+='<g opacity="'+f2+'">'+ln(182,344,[['/// A Git tree object.','var(--cm)']])+ln(202,346,[['public struct ',P],['Tree',G],[' {',I]])+ln(222,347,[['    public let ',P],['location: ',I],['Location',G]],lo)+ln(242,348,[['    public let ',P],['contents: ',I],['[Entry]',G]],co)+ln(262,350,[['    public init',P],['(location: ',I],['Location',G],[', &hellip;)',I]])+'</g>';
  var k1=e(p(t,.4,1.1)),k2=e(p(t,1.9,2.5)),k3=e(p(t,3.4,3.8));h+=g(m(m(290,268,k1),408,k2),m(m(m(200,127,k1),62,k2),84,k3),'',cur);return win(id,h)}};

/* The backs of the printed cards. v is their own viewBox, n the one on a phone, where f gets small = true. */
// Rapid UI: one run in Terminal, each command and what came back
S.rapidBack={d:4.4,v:'0 0 400 282',f:function(t,id){
  var F=11,h=r(.5,.5,399,281,10,W),y=88;h+='<clipPath id="'+id+'w"><rect x=".5" y=".5" width="399" height="281" rx="10"/></clipPath><g clip-path="url(#'+id+'w)">'+r(0,0,400,24,0,HI)+'</g>'+L('M.5 24H399.5',R,1);
  ['#FF5F57','#FEBC2E','#28C840'].forEach(function(q,i){h+='<circle cx="'+(14+i*14)+'" cy="12.5" r="4.5" fill="'+q+'"/>'});h+=T(200,16.4,'menu-bar-todo &ndash; Claude Code',11.5,I,'middle',600);
  h+=g(10,32,'scale(.3)','<g fill="#ca7b5e"><rect x="6" width="96" height="57"/><rect y="18" width="111" height="8"/><rect x="6" y="63" width="6" height="8"/><rect x="21" y="63" width="6" height="8"/><rect x="84" y="63" width="6" height="8"/><rect x="96" y="63" width="6" height="8"/></g><g fill="#000"><rect x="24" y="15" width="6" height="11"/><rect x="75" y="15" width="7" height="11"/></g>');
  h+=T(56,41,'Claude Code',F,I,'start',700,MONO)+T(135,41,'v2.1.336',F,M,'start',400,MONO)+T(56,55,'~/ideas/menu-bar-todo',F,M,'start',400,MONO);
  [['/prototype a to-do list in the Mac menu bar','Three working options: Menu, Popover, In the Bar'],['/test','Broke it on purpose, and fixed it'],['/craft','The check fills, the row folds away'],['/video','A 30-second video'],['/page','A page to share it']].forEach(function(q,i){
    var a=.15+i*.8,k=typed(q[0],p(t,a,a+.35)),b=p(t,a+.45,a+.6),yy=76+i*30;if(p(t,a,a+.01))h+=T(10,yy,'&gt;',F,M,'start',400,MONO)+T(23,yy,k,F,I,'start',400,MONO);if(b)h+='<g opacity="'+b+'"><circle cx="13.3" cy="'+(yy+10.5)+'" r="3" fill="#2EA44F"/>'+T(23,yy+14.5,q[1],F,M,'start',400,MONO)+'</g>'});
  h+=L('M10 228H390M10 252H390',R,1)+T(10,244,'&#10095;',F,I,'start',400,MONO)+r(23,234,6.6,13,0,'var(--soft)')+T(10,269,'auto mode on',F,'var(--gold)','start',400,MONO)+T(97,269,'(shift+tab to cycle)',F,M,'start',400,MONO);
  return h+r(.5,.5,399,281,10,'none',R,1)}};

// Session Indicator: the pill, its list, and what each part is for
S.siBack={d:3.2,v:'0 0 800 262',n:'428 0 312 262',f:function(t,id,small){
  var C=['var(--ink)','#F0982E','#E5483A','#2EA44F','none'],h='',a=p(t,.1,.5),b=o(p(t,1,1.5)),d=p(t,2.2,2.6);
  function dot(x,y,q,i){return '<circle cx="'+x+'" cy="'+y+'" r="'+(i==4?q-.5:q)+'" fill="'+C[i]+'"'+(i==4?' stroke="'+I+'"':'')+'/>'}
  function btn(x,w,y,s,f){return r(x-w,y-9.5,w,19,9.5,f?'#2F76F6':'none',f?'#2F76F6':R,1)+T(x-w/2,y+4,s,11.5,f?'#fff':I,'middle',500)}
  h+='<g opacity="'+a+'">'+r(604,2,124,30,15,W,R,1);for(var i=0;i<5;i++)h+=dot(622+i*22,17,6.2,i);h+='</g>';
  if(b){var q=r(440,44,288,206,10,W,R,1)+T(454,67,'Agent Sessions',13,I,'start',600)+T(714,67,'5 sessions',12,M,'end');
    [['run-tests','Working&#160; 6m'],['analyze-codebase',''],['write-docs',''],['deploy-pipeline','Done&#160; 2m'],['refactor-api','Idle&#160; 12m']].forEach(function(n,i){var y=94+i*33;if(i==1)q+=r(445,y-15,278,30,6,'var(--sel)');q+=dot(459,y,4.4,i)+T(472,y+4.4,n[0],13,I)+(i==1?btn(652,54,y,'Reject')+btn(715,58,y,'Approve',1):i==2?btn(715,48,y,'Retry',1):T(714,y+4.4,n[1],12,M,'end'))});
    h+='<g opacity="'+b+'" transform="translate(0 '+(b-1)*8+')">'+q+'</g>'}
  if(d)h+=g(m(745,700,e(p(t,2.2,2.9))),m(180,133,e(p(t,2.2,2.9))),'',cur);
  if(!small){[[17,'The pill lives in the menu bar, one dot','for each agent and the state it is in',a,60],[64,'See every session running at once','',b,128],[127,'Answer from the menu, without','switching windows',d,174]].forEach(function(n,i){function no(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="10.5" fill="'+I+'"/>'+T(x,y+4.3,i+1,12,W,'middle',600)}
    h+='<g opacity="'+n[3]+'">'+no(756,n[0])+no(12,n[4])+T(34,n[4]+5,n[1],15,I)+T(34,n[4]+25,n[2],15,I)+'</g>'})}
  return h}};

// Xcode Symbol Browser: the same symbols as indents, then in columns
S.xcodeBack={d:3.6,v:'0 0 800 252',n:'0 0 384 226',f:function(t,id,small){
  var h='',X=small?0:300,w=small?128:166,F=small?12.5:13.5,k=[o(p(t,.9,1.3)),o(p(t,1.6,2)),o(p(t,2.3,2.7))];
  function row(x,y,ww,n,s,z){return (s?r(x,y-12,ww,24,5,s==2?'#2F76F6':HI):'')+T(x+9,y+(z||F)*.34,n,z||F,s==2?'#fff':I,'start',s?600:400)}
  if(!small){h+=T(0,14,'Indented',13,M)+r(.5,26.5,250,224,8,W,R,1);
    [[0,'QueryEngine',0],[0,'SourceControl',1],[1,'Commit',0],[1,'Tree',1],[2,'init(location:contents:)',0],[2,'lookup(_:)',2],[1,'Location',0],[0,'SourceKitLSPAPI',0]].forEach(function(n,i){var y=49+i*25.7;h+=row(8+n[0]*26,y,234-n[0]*26,n[1],n[2],12.5)});h+=L('M264 138h20M278 132l6 6-6 6',I,1.4)}
  var top=small?0:26;h+=(small?'':T(X,14,'In columns',13,M))+r(X+.5,top+.5,w*3+(small?-1:1),small?225:224,8,W,R,1);
  [['Module',['PackageModel','QueryEngine','SourceControl','SourceKitLSPAPI','SPMBuildCore'],2],['Type',['Hash','Commit','Tree','Location','Entry'],2],['Member',['location','contents','init(location:&hellip;)','lookup(_:)'],3]].forEach(function(q,c){
    var x=X+c*w,s='';if(c)s+=L('M'+x+' '+(top+10)+'V'+(top+184),R,1);q[1].forEach(function(n,i){s+=row(x+7,top+27+i*34,w-14,n,i==q[2]?(c==2?2:1):0)});s+=T(x+16,top+209,q[0],12.5,M);
    if(c)s+=L(c==1?'M'+(x-7)+' '+(top+95)+'H'+(x+7):'M'+(x-7)+' '+(top+95)+'H'+x+'V'+(top+129)+'H'+(x+7),I,1.2);h+='<g opacity="'+k[c]+'" transform="translate('+(k[c]-1)*10+' 0)">'+s+'</g>'});
  return h}};

// change only what is different, so an image that stays on screen is never loaded or drawn again from scratch
var box=document.createElementNS('http://www.w3.org/2000/svg','svg');
function same(a,b){
  var x=a.firstChild,y=b.firstChild,nx,ny,i,q;
  while(y){ny=y.nextSibling;
    if(!x)a.appendChild(y);
    else{nx=x.nextSibling;
      if(x.nodeName!==y.nodeName||x.nodeName==='image'&&x.getAttribute('href')!==y.getAttribute('href'))a.replaceChild(y,x);
      else if(x.nodeType===3){if(x.data!==y.data)x.data=y.data}
      else{for(i=y.attributes.length;i--;){q=y.attributes[i];if(x.getAttribute(q.name)!==q.value)x.setAttribute(q.name,q.value)}
        for(i=x.attributes.length;i--;){q=x.attributes[i].name;if(!y.hasAttribute(q))x.removeAttribute(q)}same(x,y)}
      x=nx}
    y=ny}
  while(x){nx=x.nextSibling;a.removeChild(x);x=nx}
}
function load(){['rapid'+(night.matches?'-dark':''),'laptop','snow','map','beams-'+(night.matches?'dark':'light')].forEach(function(n){var i=new Image();i.src='/assets/work/'+n+'.webp';if(i.decode)i.decode().catch(function(){})})}
window.workPic=function(host,name,small){
  var s=S[name],id='w'+(uid++)+'_',raf=0,now=s.d,rate=Math.max(1,s.d/LONGEST),view=small&&s.n||s.v||'0 0 433 280',box4=view.split(' ');host.style.setProperty('--ar',box4[2]/box4[3]);host.innerHTML='<svg viewBox="'+view+'" aria-hidden="true" focusable="false"></svg>';var v=host.firstChild;
  function at(t){now=t;box.innerHTML=s.f(t,id,small);same(v,box)}
  function stop(){cancelAnimationFrame(raf);raf=0}
  function play(){stop();if(still){at(s.d);return}var t0=0;raf=requestAnimationFrame(function k(n){if(!t0)t0=n;if(!host.isConnected){raf=0;return}var t=Math.min(s.d,(n-t0)/1000*rate);at(t);raf=t<s.d?requestAnimationFrame(k):0})}
  if(night.addEventListener)night.addEventListener('change',function(){if(host.isConnected&&!raf)at(now)});
  at(s.d);return {play:play,first:function(){if(!still){stop();at(0)}},rest:function(){stop();at(s.d)}};
};
load();if(night.addEventListener)night.addEventListener('change',load);
})();
