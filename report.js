const FW={"H":[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,556,556,222,556,333,1000,556,556,333,1000,667,333,1000,556,611,556,556,222,222,333,333,350,556,1000,333,1000,500,333,944,556,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],"HB":[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,761,556,611,278,556,500,1000,556,556,333,1000,667,333,1000,611,611,611,611,278,278,500,500,350,556,1000,333,1000,556,333,944,611,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],"T":[250,333,408,500,500,833,778,180,333,333,500,564,250,333,250,278,500,500,500,500,500,500,500,500,500,500,278,278,564,564,564,444,921,722,667,667,722,611,556,722,722,333,389,722,611,889,722,722,556,722,667,556,611,722,722,944,722,722,611,333,278,333,469,500,333,444,500,444,500,444,333,500,500,278,278,500,278,778,500,500,500,500,333,389,278,500,500,722,500,500,444,480,200,480,541,761,500,444,333,500,444,1000,500,500,333,1000,556,333,889,444,611,444,444,333,333,444,444,350,500,1000,333,980,389,333,722,444,444,722,250,333,500,500,500,500,200,500,333,760,276,500,564,333,760,333,400,564,300,300,333,500,453,250,333,300,310,500,750,750,750,444,722,722,722,722,722,722,889,667,611,611,611,611,333,333,333,333,722,722,722,722,722,722,722,564,722,722,722,722,722,722,556,500,444,444,444,444,444,444,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,564,500,500,500,500,500,500,500,500],"TI":[250,333,420,500,500,833,778,214,333,333,500,675,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,675,675,675,500,920,611,611,667,722,611,611,722,722,333,444,667,556,833,667,722,611,722,611,500,556,722,611,833,611,556,556,389,278,389,422,500,333,500,500,444,500,444,278,500,500,278,278,444,278,722,500,500,500,500,389,389,278,500,444,667,444,444,389,400,275,400,541,761,500,500,333,500,556,889,500,500,333,1000,500,333,944,500,556,500,500,333,333,556,556,350,500,889,333,980,389,333,667,500,389,556,250,389,500,500,500,500,275,500,333,760,276,500,675,333,760,333,400,675,300,300,333,500,523,250,333,300,310,500,750,750,750,500,611,611,611,611,611,611,889,667,611,611,611,611,333,333,333,333,722,667,722,722,722,722,722,675,722,722,722,722,722,556,611,500,500,500,500,500,500,500,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,675,500,500,500,500,500,444,500,444]};
(function(){
'use strict';
const C={teal:[15,76,92],ink:[20,33,43],grey:[91,107,118],light:[241,244,245],line:[207,214,218],green:[24,121,74],red:[184,58,44],amberBg:[255,243,214],amberTx:[107,69,0],greenBg:[228,244,234],white:[255,255,255],bar:[232,238,240]};
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const FIDX={H:'F1',HB:'F2',T:'F3',TI:'F4'};
const WIN={0x2013:0x96,0x2014:0x97,0x2018:0x91,0x2019:0x92,0x201C:0x93,0x201D:0x94,0x2022:0x95,0x20AC:0x80,0x2026:0x85};
const W=595.28,H=841.89,M=40,CW=W-2*M,TOP=70,BOTTOM=748;
const pad=n=>String(n).padStart(2,'0');
const r2=n=>Math.round(n*100)/100;
function money(n){n=r2(n);const s=Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});return (n<0?'-':'')+'$'+s;}
function smoney(n){return (n<0?'-':'+')+money(Math.abs(n));}
function fmtDate(d){const p=d.split('-');return (+p[2])+' '+MN[p[1]-1].slice(0,3)+' '+p[0];}
function addM(ym,n){let a=ym.split('-').map(Number),y=a[0],m=a[1];m+=n-1;y+=Math.floor(m/12);m=((m%12)+12)%12;return y+'-'+pad(m+1);}
function mShort(ym){const p=ym.split('-');return MN[p[1]-1].slice(0,3)+' '+p[0].slice(2);}
function mLong(ym){const p=ym.split('-');return MN[p[1]-1]+' '+p[0];}
function range(a,b){const r=[];let x=a;while(x<=b&&r.length<400){r.push(x);x=addM(x,1);}return r;}
function codes(str){const out=[];for(const ch of String(str==null?'':str)){let c=ch.codePointAt(0);if(WIN[c])c=WIN[c];else if(c>255||c<32)c=63;out.push(c);}return out;}
function tw(str,font,size,cs){const cc=codes(str);let w=0;for(const c of cc){const v=FW[font][c-32];w+=(v==null?500:v);}return w*size/1000+(cs||0)*cc.length;}
function esc(str){let s='';for(const c of codes(str)){if(c===40||c===41||c===92)s+='\\'+String.fromCharCode(c);else if(c>=32&&c<=126)s+=String.fromCharCode(c);else s+='\\'+c.toString(8).padStart(3,'0');}return s;}
function fit(str,font,size,maxW){str=String(str);if(tw(str,font,size)<=maxW)return str;while(str.length>1&&tw(str+'...',font,size)>maxW)str=str.slice(0,-1);return str.trimEnd()+'...';}
function wrap(str,font,size,maxW,maxLines){
  const words=String(str).split(/\s+/).filter(Boolean),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(tw(t,font,size)<=maxW)cur=t;else{if(cur)lines.push(cur);cur=w;}}
  if(cur)lines.push(cur);if(!lines.length)lines.push('');
  if(lines.length>maxLines){const keep=lines.slice(0,maxLines);keep[maxLines-1]=fit(lines.slice(maxLines-1).join(' '),font,size,maxW);return keep;}
  return lines.map(l=>fit(l,font,size,maxW));
}

function build(S,o){
  const pages=[];let pg=null,y=0,flowTop=0;
  let tf={s:1,ox:0,oy:0};
  const X=x=>tf.ox+x*tf.s,Yt=v=>tf.oy+v*tf.s,SZ=v=>v*tf.s;
  const f=n=>(+n).toFixed(2);
  const col=(c,st)=>(c[0]/255).toFixed(3)+' '+(c[1]/255).toFixed(3)+' '+(c[2]/255).toFixed(3)+(st?' RG':' rg');
  const op=s=>pg.push(s);
  function paint(fill,stroke){return fill&&stroke?'B':fill?'f':'S';}
  function style(fill,stroke,lw){let s='';if(fill)s+=col(fill)+' ';if(stroke)s+=col(stroke,1)+' '+f((lw||0.6)*tf.s)+' w ';return s;}
  function rect(x,yy,w,h,fill,stroke,lw){op(style(fill,stroke,lw)+f(X(x))+' '+f(H-Yt(yy)-h*tf.s)+' '+f(w*tf.s)+' '+f(h*tf.s)+' re '+paint(fill,stroke));}
  function rrect(x,yy,w,h,r,fill,stroke,lw){
    const s=tf.s,px=X(x),py=H-Yt(yy)-h*s,Wd=w*s,Hd=h*s,R=r*s,k=0.5523*R;
    const P=[
      f(px+R)+' '+f(py)+' m',f(px+Wd-R)+' '+f(py)+' l',
      f(px+Wd-R+k)+' '+f(py)+' '+f(px+Wd)+' '+f(py+R-k)+' '+f(px+Wd)+' '+f(py+R)+' c',
      f(px+Wd)+' '+f(py+Hd-R)+' l',
      f(px+Wd)+' '+f(py+Hd-R+k)+' '+f(px+Wd-R+k)+' '+f(py+Hd)+' '+f(px+Wd-R)+' '+f(py+Hd)+' c',
      f(px+R)+' '+f(py+Hd)+' l',
      f(px+R-k)+' '+f(py+Hd)+' '+f(px)+' '+f(py+Hd-R+k)+' '+f(px)+' '+f(py+Hd-R)+' c',
      f(px)+' '+f(py+R)+' l',
      f(px)+' '+f(py+R-k)+' '+f(px+R-k)+' '+f(py)+' '+f(px+R)+' '+f(py)+' c h'];
    op(style(fill,stroke,lw)+P.join(' ')+' '+paint(fill,stroke));
  }
  function line(x1,y1,x2,y2,c,lw){op(col(c,1)+' '+f((lw||0.6)*tf.s)+' w '+f(X(x1))+' '+f(H-Yt(y1))+' m '+f(X(x2))+' '+f(H-Yt(y2))+' l S');}
  function text(x,yy,str,font,size,c,oo){
    oo=oo||{};const sz=SZ(size),cs=(oo.cs||0)*tf.s,w=tw(str,font,sz,cs);
    let x0=X(x);if(oo.align==='right')x0-=w-cs;else if(oo.align==='center')x0-=(w-cs)/2;
    op('BT /'+FIDX[font]+' '+f(sz)+' Tf '+(cs?f(cs)+' Tc ':'')+col(c)+' '+f(x0)+' '+f(H-Yt(yy))+' Td ('+esc(str)+') Tj'+(cs?' 0 Tc':'')+' ET');
  }
  function check(cx,cy,c){op(col(c,1)+' 1.3 w 1 J 1 j '+f(cx-3.5)+' '+f(H-(cy+0.2))+' m '+f(cx-1.2)+' '+f(H-(cy+2.8))+' l '+f(cx+3.6)+' '+f(H-(cy-3))+' l S');}
  function dash(cx,cy,c){line(cx-3.2,cy,cx+3.2,cy,c,1.7);}

  function logoA(ox,oy,s){
    tf={s:s,ox:ox,oy:oy};
    rrect(10,10,42,60,4,C.teal);
    [18,32,46].forEach(v=>{rect(17,v,10,8,C.white);rect(35,v,10,8,C.white);});
    rect(26,58,12,12,C.white);
    text(64,42,'PLOT 445','HB',25,C.teal,{cs:1});
    text(65,59,'MANSOURIEH','H',11,C.grey,{cs:3});
    tf={s:1,ox:0,oy:0};
  }
  function logoE(ox,oy,s){
    tf={s:s,ox:ox,oy:oy};
    rrect(12,12,56,56,6,null,C.teal,3);
    text(40,51,'JS','TI',30,C.teal,{align:'center'});
    text(82,46,'Jack S. Semaan','T',17,C.ink);
    line(82,54,190,54,C.teal,1);
    tf={s:1,ox:0,oy:0};
  }

  if(o.start<S.settings.openingDate)o.start=S.settings.openingDate;
  const title=S.settings.title||'Building';
  const periodTxt=fmtDate(o.start)+' - '+fmtDate(o.end);
  function newPage(first){
    pg=[];pages.push(pg);
    if(first){y=0;return;}
    text(M,38,title,'HB',9,C.teal);
    text(W-M,38,'Account statement, '+periodTxt,'H',8.5,C.grey,{align:'right'});
    line(M,46,W-M,46,C.line,0.6);
    y=TOP;flowTop=TOP;
  }
  function ensure(h){if(y+h>BOTTOM){newPage();return true;}return false;}
  function startGroup(){if(y>flowTop+5)newPage();}
  function sectionTitle(t,sub){ensure(40);text(M,y+10,t,'HB',11,C.ink);if(sub)text(W-M,y+10,sub,'H',8.5,C.grey,{align:'right'});y+=20;}

  const sign=e=>e.kind==='in'?e.amount:-e.amount;
  if(o.start<S.settings.openingDate)o.start=S.settings.openingDate;
  const all=[...S.entries].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.kind===b.kind?a.seq-b.seq:(a.kind==='in'?-1:1)));
  const opening=r2(S.settings.openingBalance+all.filter(e=>e.date<o.start).reduce((t,e)=>t+sign(e),0));
  const inP=all.filter(e=>e.date>=o.start&&e.date<=o.end);
  const income=r2(inP.filter(e=>e.kind==='in').reduce((t,e)=>t+e.amount,0));
  const spent=r2(inP.filter(e=>e.kind==='out').reduce((t,e)=>t+e.amount,0));
  const closing=r2(opening+income-spent);
  const cm=o.today.slice(0,7);
  const aptLabel=a=>(a.floor?a.floor+' - ':'')+a.name;
  const paidKey=(a,m)=>a+'|'+m;
  const isPaid=(a,m)=>!!S.paid[paidKey(a,m)];
  const fee=S.settings.fee;

  /* ---------- page 1 ---------- */
  newPage(true);
  logoA(M-4,30,0.62);
  text(W-M,50,'BUILDING ACCOUNT STATEMENT','H',8,C.grey,{align:'right',cs:1.5});
  text(W-M,65,'Period: '+periodTxt,'H',9,C.ink,{align:'right'});
  text(W-M,78,'Issued '+fmtDate(o.today),'H',9,C.grey,{align:'right'});
  line(M,92,W-M,92,C.teal,1.8);
  y=108;
  const bw=(CW-24)/4,bh=54;
  const kpis=[['Opening balance',money(opening),C.ink],['Received',money(income),C.green],['Spent',money(spent),C.red],['Closing balance',money(closing),C.white]];
  kpis.forEach((k,i)=>{
    const bx=M+i*(bw+8);
    if(i===3){rect(bx,y,bw,bh,C.teal);text(bx+10,y+18,k[0],'H',8.5,[200,226,232]);text(bx+10,y+41,k[1],'HB',17,C.white);}
    else{rect(bx,y,bw,bh,null,C.line,0.6);text(bx+10,y+18,k[0],'H',8.5,C.grey);text(bx+10,y+41,k[1],'HB',17,k[2]);}
  });
  y+=bh+22;flowTop=y;

  if(o.sections.grid){
    sectionTitle('Apartment contributions',money(fee)+' per apartment per month');
    const endM=o.end.slice(0,7)<cm?o.end.slice(0,7):cm;
    let ms=[];
    if(S.settings.gridStart<=endM){
      ms=range(o.start.slice(0,7)>S.settings.gridStart?o.start.slice(0,7):S.settings.gridStart,endM);
      while(ms.length<6&&addM(ms[0],-1)>=S.settings.gridStart)ms.unshift(addM(ms[0],-1));
      if(ms.length>12)ms=ms.slice(-12);
    }
    if(!S.apartments.length||!ms.length){text(M,y+8,'No apartment records for this period.','H',9,C.grey);y+=24;}
    else{
      const nameW=150,cw=(CW-nameW)/ms.length,rh=17;
      ensure(18+rh*(S.apartments.length+1)+10);
      rect(M,y,CW,18,C.light);
      text(M+8,y+12,'Apartment','H',8,C.grey);
      ms.forEach((m,i)=>text(M+nameW+cw*i+cw/2,y+12,mShort(m),'H',8,C.grey,{align:'center'}));
      y+=18;
      S.apartments.forEach(a=>{
        text(M+8,y+11.5,fit(aptLabel(a),'H',8.5,nameW-14),'H',8.5,C.ink);
        ms.forEach((m,i)=>{const cx=M+nameW+cw*i+cw/2;if(isPaid(a.id,m))check(cx,y+8.5,C.green);else dash(cx,y+8.5,C.red);});
        y+=rh;line(M,y,W-M,y,C.line,0.4);
      });
      text(M+8,y+12,'Apartments paid','H',8,C.grey);
      ms.forEach((m,i)=>text(M+nameW+cw*i+cw/2,y+12,S.apartments.filter(a=>isPaid(a.id,m)).length+'/'+S.apartments.length,'H',8,C.grey,{align:'center'}));
      y+=24;
      const rows=[];let total=0;
      S.apartments.forEach(a=>{const ow=range(S.settings.gridStart,endM).filter(m=>!isPaid(a.id,m));if(ow.length){const amt=ow.length*fee;total+=amt;
        rows.push(a.name+'   '+money(amt)+'   ('+(ow.length<=4?ow.map(mShort).join(', '):ow.length+' months, '+mShort(ow[0])+' to '+mShort(ow[ow.length-1]))+')');}});
      if(!total){ensure(34);rect(M,y,CW,26,C.greenBg);text(M+10,y+17,'All apartments are up to date as of '+fmtDate(o.end>o.today?o.today:o.end)+'.','H',9,C.green);y+=40;}
      else{
        const bh2=26+rows.length*12;ensure(bh2+8);
        rect(M,y,CW,bh2,C.amberBg);
        text(M+10,y+17,'Outstanding: '+money(total),'HB',9.5,C.amberTx);
        rows.forEach((r,i)=>text(M+10,y+31+i*12,r,'H',8.5,C.amberTx));
        y+=bh2+16;
      }
    }
  }

  /* ---------- spending ---------- */
  if(o.sections.cats){
    const by={};inP.filter(e=>e.kind==='out').forEach(e=>{const l=o.catLabel(e.cat);by[l]=(by[l]||0)+e.amount;});
    const list=Object.keys(by).map(k=>[k,r2(by[k])]).sort((a,b)=>b[1]-a[1]);
    if(y+40+Math.max(1,list.length)*21>BOTTOM)newPage();
    sectionTitle('Spending by category',money(spent)+' in total');
    if(!list.length){text(M,y+8,'No expenses in this period.','H',9,C.grey);y+=26;}
    else{
      const mx=list[0][1],bx=M+140,bwid=250;
      list.forEach(([k,v])=>{ensure(22);
        text(M,y+10,fit(k,'H',9,130),'H',9,C.ink);
        rect(bx,y+2,bwid,10,C.bar);rect(bx,y+2,Math.max(2,bwid*v/mx),10,C.teal);
        text(W-M,y+10,money(v)+'  -  '+Math.round(v/spent*100)+'%','H',9,C.ink,{align:'right'});
        y+=21;});
      y+=14;
    }
  }
  if(o.sections.months){
    const ms=range(o.start.slice(0,7),o.end.slice(0,7));
    if(y+60+Math.min(ms.length,4)*17>BOTTOM)newPage();
    sectionTitle('Monthly summary');
    const cx=[M+8,M+270,M+370,W-M-8];
    const head=()=>{rect(M,y,CW,18,C.light);text(cx[0],y+12,'Month','H',8,C.grey);text(cx[1],y+12,'Received','H',8,C.grey,{align:'right'});text(cx[2],y+12,'Spent','H',8,C.grey,{align:'right'});text(cx[3],y+12,'Net','H',8,C.grey,{align:'right'});y+=18;};
    head();
    ms.forEach(m=>{
      if(y+17>BOTTOM){newPage();head();}
      const mi=inP.filter(e=>e.date.slice(0,7)===m&&e.kind==='in').reduce((t,e)=>t+e.amount,0);
      const mo=inP.filter(e=>e.date.slice(0,7)===m&&e.kind==='out').reduce((t,e)=>t+e.amount,0);
      const net=r2(mi-mo);
      text(cx[0],y+12,mLong(m),'H',9,C.ink);text(cx[1],y+12,money(mi),'H',9,C.ink,{align:'right'});text(cx[2],y+12,money(mo),'H',9,C.ink,{align:'right'});
      text(cx[3],y+12,smoney(net),'H',9,net<0?C.red:C.ink,{align:'right'});
      y+=17;line(M,y,W-M,y,C.line,0.4);
    });
    ensure(20);
    text(cx[0],y+13,'Total','HB',9,C.ink);text(cx[1],y+13,money(income),'HB',9,C.ink,{align:'right'});text(cx[2],y+13,money(spent),'HB',9,C.ink,{align:'right'});text(cx[3],y+13,smoney(r2(income-spent)),'HB',9,(income-spent)<0?C.red:C.ink,{align:'right'});
    y+=26;
  }

  /* ---------- transactions ---------- */
  if(o.sections.tx){
    if(y+100>BOTTOM)newPage();
    sectionTitle('Transactions',inP.length+' entr'+(inP.length===1?'y':'ies'));
    const cX={d:M+8,desc:M+66,cat:M+282,amt:M+420,bal:W-M-8};
    const head=()=>{rect(M,y,CW,18,C.light);text(cX.d,y+12,'Date','H',8,C.grey);text(cX.desc,y+12,'Description','H',8,C.grey);text(cX.cat,y+12,'Category','H',8,C.grey);text(cX.amt,y+12,'Amount','H',8,C.grey,{align:'right'});text(cX.bal,y+12,'Balance','H',8,C.grey,{align:'right'});y+=18;};
    head();
    text(cX.desc,y+12,'Opening balance','H',8.5,C.grey);text(cX.bal,y+12,money(opening),'H',8.5,C.grey,{align:'right'});y+=17;line(M,y,W-M,y,C.line,0.4);
    let bal=opening;
    inP.forEach(e=>{
      const lines=wrap(e.desc,'H',8.5,208,2),rh=lines.length*10.5+7;
      if(y+rh>BOTTOM){newPage();head();}
      bal=r2(bal+sign(e));
      text(cX.d,y+11.5,fmtDate(e.date),'H',8.5,C.ink);
      lines.forEach((l,i)=>text(cX.desc,y+11.5+i*10.5,l,'H',8.5,C.ink));
      text(cX.cat,y+11.5,fit(o.catLabel(e.cat),'H',8,128),'H',8,C.grey);
      text(cX.amt,y+11.5,smoney(sign(e)),'H',8.5,e.kind==='in'?C.green:C.red,{align:'right'});
      text(cX.bal,y+11.5,money(bal),'H',8.5,C.ink,{align:'right'});
      y+=rh;line(M,y,W-M,y,C.line,0.4);
    });
    ensure(48);
    y+=6;
    text(cX.desc,y+12,'Received '+money(income)+'   Spent '+money(spent),'H',8.5,C.grey);
    text(cX.bal,y+12,'Closing balance  '+money(closing),'HB',9.5,C.teal,{align:'right'});
    y+=22;
  }

  /* ---------- footers ---------- */
  const n=pages.length;
  pages.forEach((p,i)=>{
    pg=p;
    line(M,757,W-M,757,C.line,0.6);
    text(M,768,'PREPARED BY','H',6.5,C.grey,{cs:1});
    logoE(M-4,768,0.46);
    text(W-M,792,'Page '+(i+1)+' of '+n,'H',8.5,C.grey,{align:'right'});
  });
  return assemble(pages,title+' - account statement');
}

function assemble(pages,title){
  const objs=[];
  const add=s=>{objs.push(s);return objs.length;};
  add('<< /Type /Catalog /Pages 2 0 R >>');
  add('PAGES');
  ['Helvetica','Helvetica-Bold','Times-Roman','Times-Italic'].forEach(f=>add('<< /Type /Font /Subtype /Type1 /BaseFont /'+f+' /Encoding /WinAnsiEncoding >>'));
  add('<< /Title ('+esc(title)+') /Creator (Building Ledger) /Producer (Building Ledger) >>');
  const kids=[];
  pages.forEach(p=>{
    const content=p.join('\n');
    const pageId=objs.length+1,contId=objs.length+2;
    kids.push(pageId+' 0 R');
    add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W.toFixed(2)+' '+H.toFixed(2)+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents '+contId+' 0 R >>');
    add('<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');
  });
  objs[1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+pages.length+' >>';
  let out='%PDF-1.4\n';const offs=[];
  objs.forEach((s,i)=>{offs.push(out.length);out+=(i+1)+' 0 obj\n'+s+'\nendobj\n';});
  const xr=out.length;
  out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+offs.map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('');
  out+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R /Info 7 0 R >>\nstartxref\n'+xr+'\n%%EOF';
  const bytes=new Uint8Array(out.length);for(let i=0;i<out.length;i++)bytes[i]=out.charCodeAt(i)&255;
  return bytes;
}
window.BLReport={build:build};
})();
