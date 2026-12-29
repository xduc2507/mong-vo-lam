// Dien lai tran danh do luat goc tinh (BattleReplay: SpawnInfoList + States) bang canh 3D
{const KX=.72,KZ=.56,TO=1.25,GAN=1.5,SAU=.66,ST={IDLE:1,THUONG:2,CHIEU:3,NIEM:4,DI:5,CHET:6,CHOANG:7,DINH:8};
const DAU={2:'khoa',3:'mau',4:'doc',5:'phong',6:'yeu',7:'pha',8:'chay',13:'cham',15:'hut',16:'tang',61:'thu',39:'thu'};
const KHOI=[[[1],'EFF_CHOANG'],[[39],'EFF_HO_THE'],[[3],'EFF_XUAT_HUYET'],[[4],'EFF_TRUNG_DOC'],[[8],'EFF_TAU_HOA']];
window.maMau=c=>{if(!c)return null;const a=c.toLowerCase(),b=c.slice(3).toLowerCase();return coMau(a)?a:coMau(b)?b:null};
let MAVC;const tenVC=n=>{MAVC??=Object.fromEntries(Object.entries(DL['enum_vctype.json']).map(([k,v])=>[v,k]));return MAVC[n]};
window.cfgVC=c=>DL['cfg_vocong.json'][c]||{};
window.ganVK=async(q,vk)=>{const k=vk&&vk.slice(3);if(!k||!(k in VKD)||q.vkMa===k)return;q.vkMa=k;try{await BKH.napVk('',k)}catch{return}if(!C.VS.has(q)||!BKH.coVk(k))return;const{g,t}=BKH.kiemGoc(k);
 if(q.kiem){q.kiem.geometry=g;q.kiem.material.map=t;q.kiem.material.needsUpdate=true;q.kiem.children.forEach(e=>{if(e.geometry)e.geometry=g})}
 else{const h=q.m.getObjectByName('jnt_weapon_R');if(!h)return;const m=new T.MeshLambertMaterial({map:t,side:T.DoubleSide}),o=new T.Mesh(g,m);q.mats.push(m);o.rotation.set(...BKH.XOAY);o.castShadow=true;o.frustumCulled=false;h.add(o);q.kiem=o}};
window.dungTran=(rep,{xong,chieu,dauNoi})=>{
 const H=new Map(),cho=[],sau=[],datSau=(s,f)=>sau.push([t+s,f]),tre=new Map();let t=0,i=0,het=false,nghi=0;
 const S=rep.States.filter(s=>s.T!==undefined),cuoi=(S.at(-1)?.T||0);
 const P=(x,z)=>new T.Vector3(Math.max(-3.9,Math.min(3.9,x*KX)),0,Math.max(-4.3,Math.min(4.5,z*KZ)));
 const dung=(ma,ben,x,z,vk)=>{const q=new C.Quan(ma,{ben,gia:1,danh:true,to:TO});q.v.scale.setScalar(1.12);q.g.position.copy(P(x,z));q.goc=q.gocT=ben?0:Math.PI;ganVK(q,vk);return q};
 for(const s of rep.SpawnInfoList){const ma=maMau(s.Name);if(!ma)continue;const ben=s.TeamID,q=s.DuBi?null:dung(ma,ben,s.PosX,s.PosZ,s.VK);
  const h={id:s.HID,ten:s.Name,ma,ben,q,hp:s.HP,hm:s.HPMax,mp:s.MP,mm:s.MPMax,hu:new Map(),duong:[[0,s.PosX,s.PosZ,0]],vet:P(s.PosX,s.PosZ),as:s.AS,du:!!s.DuBi,vk:s.VK};H.set(s.HID,h);}
 for(const s of S){const d=s.SD;if(!d||d.X===undefined)continue;H.get(d.HID)?.duong.push([s.T,d.X,d.Z,d.S===ST.DI])}
 const oDau=h=>{const D=h.duong;let k=h.k||0;while(k+1<D.length&&D[k+1][0]<=t)k++;h.k=k;const a=D[k],b=D[k+1];if(!a[3]||!b)return[a[1],a[2],false];const f=Math.min(1,(t-a[0])/Math.max(.01,b[0]-a[0]));return[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,Math.hypot(b[1]-a[1],b[2]-a[2])>.02,(b[1]-a[1])*KX,(b[2]-a[2])*KZ]};
 const song=h=>h&&!h.chet&&C.VS.has(h.q);
 const he=h=>{const n=DL['cfg_nhanvat.json'][h.ten]||{},L=[['Mệnh',n.MenhTT],['Ngoại',n.NgoaiTT],['Thân',n.ThanPhapTT],['Khí',n.NoiTT]];return L.sort((a,b)=>(b[1]||0)-(a[1]||0))[0][0]};
 const so=n=>Math.round(n).toLocaleString('vi-VN');
 const ganHU=h=>{const q=h.q;h.kh??={};for(const[L,ten]of KHOI){const co=[...h.hu.values()].some(x=>L.includes(x));if(co&&!h.kh[ten]){h.kh[ten]=1;HH.phat(ten,q.g.position,{s:.9,dai:60,tat:.25,boIcon:1,theo:()=>q.g.position,con:()=>song(h)&&h.kh[ten]})}else if(!co)h.kh[ten]=0}};
 const raChieu=(h,s)=>{const d=s.SD,code=tenVC(d.VCD.VC),c=cfgVC(code),hang=c.Hang||1,dich=H.get(d.VCD.TID),q=h.q,cham=(c.CastTime||1)*.6,phu=c.CongKichStr==='PHU_TRO';
  const nhom=new Map();for(let j=i;j<S.length&&S[j].T<=s.T+cham+3;j++)for(const u of S[j].HUAList||[])if(u.ByVC===code&&u.TD&&!S[j].da&&H.get(u.HID)?.ben!==h.ben&&S[j].T<=s.T+cham+1.3){const L=nhom.get(u.HID)||nhom.set(u.HID,[]).get(u.HID);L.push(S[j])}
  const L=[...nhom.keys()].map(k=>H.get(k)).filter(song);if(dich&&dich!==h&&!phu){const n=L.indexOf(dich);if(n>0)L.splice(n,1);if(n&&song(dich))L.unshift(dich)}
  const D=X.ra({vc:code,ma:h.ma,gia:hang+2,he:he(h)},{q,H:L.map(x=>x.q)});
  if(!D){const m=C.MAU_HE[he(h)];q.choi('danh_2',.7);C.thaiCuc(q.g.position,m,2.1,.75);C.vong(q.g.position,m,1.8,.5);if(L[0]){q.nhin(L[0].q.g.position);C.tia(q.g.position,L[0].q.g.position,m,.85,.26)}}
  else for(const[id,E]of nhom)E.forEach((e,n)=>{e.da=1;const k=E.length>1?Math.round(n*(D.length-1)/(E.length-1)):D.length-1,x=Math.max(e.T,s.T+D[E.length>1?k:Math.floor((D.length-1)/2)]);cho.push([x,e,{tu:h,n:E.length,i:n,hang}]);const g=H.get(id);if(g)g.treo=Math.max(g.treo||0,x)});
  q.loe=.5;C.keu(hang>2?'tuyet':'chieu',.2,.4);chieu?.(h,code,c)};
 const maTreo=h=>(h.treo||0)>t;
 const xuLy=(s,vc)=>{
  if(s.DauNoi){dauNoi?.(rep);return}
  if(s.VaoTran){const h=H.get(s.VaoTran.HID);if(h?.du){h.du=false;h.mp=s.VaoTran.MP;h.q=dung(h.ma,h.ben,s.SD.X,s.SD.Z,h.vk);C.vong(h.q.g.position,'#ffe39a',1.5,.45);C.keu('keu',.12,.2)}}
  if(s.SD){const d=s.SD,h=H.get(d.HID);if(song(h)){const q=h.q;switch(d.S){
   case ST.THUONG:{const g=H.get(d.AT.TID);if(!song(g))break;q.nhin(g.q.g.position);const dai=Math.min(.75,Math.max(.35,d.AT.AS*.9)),ten=d.AT.CNbr%2?'danh_3':'danh_1';if(!(q.vo>0))q.choi(ten,dai);const xa=(h.that||q.g.position).distanceTo(g.that||g.q.g.position)>2;
    if(xa)datSau(.16,()=>{if(song(h)&&song(g)){C.vetBay(q.g.position,g.q.g.position,C.MAU_HE[he(h)],{to:.24,dai:.14});C.keu('nem',.14,.12)}});else datSau(.25,()=>C.keu('can',.12,.12));break}
   case ST.CHIEU:raChieu(h,s);break;
   case ST.CHOANG:case ST.DINH:q.choi('choang');h.liet=true;break;
   case ST.IDLE:if(h.liet){h.liet=false;q.choi('dung')}break;
   case ST.CHET:if(maTreo(h)){cho.push([h.treo+.05,s]);break}h.chet=true;h.hp=0;q.choi('guc',.9);C.keu('guc',.26,.15);q.tan=1.5;q.tt=null;break}}}
  for(const u of s.HUAList||[]){const h=H.get(u.HID);if(!song(h))continue;if(u.VCHD){h.hu.set(u.VCHD.ID,u.VCHD.Type);ganHU(h);continue}
   const d=u.TD?.TTData;if(!d)continue;if(d.Ne){C.chu(h.q,'Né','#7cc4ff',12.5,.8);continue}if(!d.HpMatDi)continue;
   C.chu(h.q,so(d.HpMatDi)+(d.Cr?'!':''),d.Cr?'#ff4a26':u.ByVC?'#ffb21c':'#f1ece2',d.Cr?17:u.ByVC?15:12);h.q.loe=.3;
   if(vc&&song(vc.tu))X.noTrung(h.q,vc.tu.q,{he:he(vc.tu),i:vc.i,n:vc.n,gia:vc.hang+2,mau:X.CMOI(u.ByVC)?.mau});else if(!u.ByVC)h.q.trung(C.KH.goc||h.q.g.position.clone().add(new T.Vector3(0,0,h.ben?1:-1)),.1,.03)}
  for(const u of s.HURList||[]){const h=H.get(u.HID);if(h){h.hu.delete(u.HUID);if(song(h))ganHU(h)}}
  if(s.TKHP){const h=H.get(s.TKHP.HID);if(h){if(s.HUTrD?.HpLost<0&&song(h)){C.chu(h.q,'+'+so(-s.HUTrD.HpLost),'#3fdc72',13);C.keu('hoi',.12,.6)}h.hp=s.TKHP.HP}}
  if(s.TKMP){const h=H.get(s.TKMP.HID);if(h)h.mp=s.TKMP.MP}
  if(s.TKHPMax){const h=H.get(s.TKHPMax.HID);if(h)h.hm=s.TKHPMax.HPMax}
  if(s.HSData){const h=H.get(s.HSData.HID);if(song(h)){h.hp=s.HSData.HP;HH.phat('EFF_HOI_SINH',h.q.g.position,{s:.75,k:1.6,dai:1.1});C.chu(h.q,'Hồi sinh!','#ffd45a',18,1.6)}}};
 const V={H,rep,get t(){return t},get cuoi(){return cuoi},
  buoc(dt){if(het)return;t+=dt;for(let k=sau.length;k--;)if(sau[k][0]<=t)sau.splice(k,1)[0][1]();while(i<S.length&&S[i].T<=t){const s=S[i++];if(!s.da)xuLy(s)}
   cho.sort((a,b)=>a[0]-b[0]);while(cho.length&&cho[0][0]<=t){const[,s,v]=cho.shift();xuLy(s,v)}
   // chi tach hinh cho khoi chong len nhau, vi tri that trong luat giu nguyen
   const DS=[...H.values()].filter(song);for(const h of DS){const[x,z,di,hx,hz]=oDau(h);h.di=di;h.hx=hx;h.hz=hz;h.e=P(x,z);h.that=h.e.clone()}
   for(let n=0;n<5;n++)for(let a=0;a<DS.length;a++)for(let b=a+1;b<DS.length;b++){const A=DS[a],K=DS[b],x=K.e.x-A.e.x,z=K.e.z-A.e.z,l=Math.hypot(x,z*SAU);if(l>=GAN)continue;const f=(GAN-l)/2,u=l>.02?x/l:a%2?1:-1,v=l>.02?z*SAU/l:0;A.e.x-=u*f;A.e.z-=v*f;K.e.x+=u*f;K.e.z+=v*f}
   for(const h of DS){const di=h.di,q=h.q,p=q.g.position,e=h.e;if(h.cho!==q){h.cho=q;p.x=e.x;p.z=e.z}const d=e.clone().sub(p),l=Math.hypot(d.x,d.z);
    // chay theo toc do that (khong theo quang moi khung, vi may cang muot thi quang do cang nho); buoc chan goc di 3,46 moi giay
    let v=0;const vo=q.vo>0,tay=q.ten?.startsWith('danh')&&!(q.ac[q.ten]?.time>.28),xe=(di||l>(q.ten==='chay'?.1:.55))&&!tay;if(!vo&&l>.003&&dt>0){const b=Math.min(l,dt*(xe?Math.max(2.6,Math.min(7,l*6)):.12));p.x+=d.x/l*b;p.z+=d.z/l*b;v=b/dt}
    h.toc=(h.toc||0)+(v-(h.toc||0))*Math.min(1,dt*16);
    if(!vo&&!h.liet){const c=q.ten==='chay';if(xe&&h.toc>.5&&(c||q.ten==='dung'||q.ten?.startsWith('danh'))){if(di)q.gocT=Math.atan2(h.hx,h.hz);else if(l>.004)q.nhin(e);if(!c)q.choi('chay')}else if(c&&h.toc<.3)q.choi('dung');
     if(q.ten==='chay'&&q.ac.chay)q.ac.chay.timeScale=Math.max(.6,Math.min(1.4,h.toc/3.46))}
    q.tt={dau:[...new Set([...h.hu.values()].map(k=>DAU[k]).filter(Boolean))].slice(0,2),choang:[...h.hu.values()].includes(1),m:Math.max(0,Math.min(1,h.hp/h.hm)),mm:h.hm,nl:h.mp/h.mm,kh:0,phong:[...h.hu.values()].includes(5),do:[]}}
   if(i>=S.length&&!cho.length){nghi+=dt;if(nghi>1.3){het=true;xong()}}},
  dung(){het=true},
  phan(b){let a=0,c=0,n=0;for(const h of H.values())if(h.ben===b){a+=Math.max(0,h.hp);c+=h.hm;if(!h.chet)n++}return[a/c,n]}};
 return V};
window.donSan=()=>{for(const q of[...C.VS])q.huy();C.xoaHU()};}
