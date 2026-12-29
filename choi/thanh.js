// Hoi thanh: mot toa thanh dung san bang Blender (cong-cu/nen/thanh.py), nguoi 3D dung tren nen anh.
// Anh rong 463, cao 1120, chup dung goc may cu, vat va nguoi nho lai nen thay rong hon; man thap hon thi cat deu hai dau.
{let nen=null,dang=null,cu=null,bong=null;const NG=[],AW=463,AH=1120,GOC=.74992,XA=Math.hypot(27.508,28.942),L={x0:-6,z0:-3.25,c:0.25,w:49,h:48},Y=new Uint8Array(L.w*L.h);
// o di duoc, xuat tu thanh.py: nam tren lat da, khong vuong nha, may quay thay tron nguoi
'7c00000,7c00000,7c00000,fe00000,1ff00000,1ff00000,1ff00000,1ff00000,1ff00000,1fe00000,1fe00000,1fe00000,1fe00000,1fe00000,fe00000,1fc00000,3fe00000,3ff00000,3ff80000,7ffc0000,1ffff0000,3ffff8000,3ffff8000,3ffff8000,3ffff8000,3ffff8000,3ffff8000,703ffff81c0,783ffff83c0,f83ffff83e0,fffffffffe0,fffffffffe0,fffffffffe0,fffffffffe0,ffe7ffcffe0,ffe1ff0ffe0,1ff00000,1ff00000,fe00000,1ff00000,1ff00000,1ff00000,1ff00000,1ff00000,1ff00000,1ff00000,1ff00000,1ff00000'.split(',').forEach((r,j)=>{const b=BigInt('0x'+r);for(let i=0;i<L.w;i++)Y[j*L.w+i]=Number(b>>BigInt(L.w-1-i)&1n)});
const nap=async()=>{const t=await new T.TextureLoader().loadAsync('a/nen-thanh.webp');t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;nen=t;bong=new T.Mesh(new T.PlaneGeometry(30,40),new T.ShadowMaterial({color:'#4a3420',opacity:.34}));bong.rotation.x=-Math.PI/2;bong.position.y=.02;bong.receiveShadow=true};
const nang=()=>C.sc.children.find(o=>o.isDirectionalLight);
const may=c=>{const k=innerWidth/AW,h=innerHeight/k,z=Math.max(1,h/AH),W=AW*z,H=AH*z,y=(H-h)/2;c.fov=2*Math.atan(AH/926/3.4874)*180/Math.PI;c.position.set(0,Math.sin(GOC)*XA,Math.cos(GOC)*XA);c.rotation.set(-GOC,0,0);c.setViewOffset(W,H,(W-AW)/2,y,AW,h);nen.repeat.set(AW/W,h/H);nen.offset.set((1-AW/W)/2,1-(y+h)/H)};may.xa=1;
window.moThanh=async()=>{await(dang??=nap().catch(e=>{dang=null;throw e}))};
window.hienThanh=b=>{if(b===!!cu)return;const s=nang();if(b){cu={an:C.sc.children.filter(o=>!o.isLight&&o.visible&&![...C.VS].some(q=>q.g===o)),bg:C.sc.background,s:s.position.clone(),mau:s.color.clone()};for(const o of cu.an)o.visible=false;C.sc.add(bong);C.sc.background=nen;s.position.set(-7.2,10,4.6);s.color.set('#fff0dc');C.KH.cam=may;C.doKhung()}
 else{C.sc.remove(bong);for(const o of cu.an)o.visible=true;C.sc.background=cu.bg;s.position.copy(cu.s);s.color.copy(cu.mau);cu=null;NG.length=0}};
// ---- di lai ----
const o_=(x,z)=>{const i=Math.round((x-L.x0)/L.c),j=Math.round((z-L.z0)/L.c);return i<0||j<0||i>=L.w||j>=L.h?-1:j*L.w+i},xz=o=>[L.x0+o%L.w*L.c,L.z0+(o/L.w|0)*L.c];
const NHO=.55,TOC=1.1,lech=(a,b,x,z,k)=>Math.abs(a-x)<1.75*k&&Math.abs(b-z)<2*k,di_=(x,z)=>Y[o_(x,z)]===1;
window.datThanh=(x,z)=>{x*=2.2;z=z*.8+1.9;let r=null,m=1e9;for(let o=0;o<Y.length;o++){if(!Y[o])continue;const[a,b]=xz(o),d=(a-x)**2+(b-z)**2;if(d<m&&Math.abs(a)<4.2&&b<6.2&&!NG.some(n=>lech(n.q.g.position.x,n.q.g.position.z,a,b,1))){m=d;r=[a,0,b]}}return r||[0,0,4]};
// hai diem nhin thang thay nhau qua cac o di duoc
const thang=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.08);for(let i=0;i<=n;i++)if(!di_(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
const duong=(p,b,ne)=>{const a=o_(p[0],p[1]);if(a<0)return[];const can=o=>{const[x,z]=xz(o);return ne.some(e=>Math.hypot(e[0]-x,e[1]-z)<.8)},P=new Map([[a,-1]]),Q=[a],mo=(u,v)=>u>=0&&v>=0&&u<L.w&&v<L.h&&Y[v*L.w+u];
 for(let h=0;h<Q.length&&!P.has(b);h++){const o=Q[h],i=o%L.w,j=o/L.w|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const u=i+dx,v=j+dy,n=v*L.w+u;if(!mo(u,v)||P.has(n)||dx&&dy&&!(mo(i+dx,j)&&mo(i,j+dy))||can(n))continue;P.set(n,o);Q.push(n)}}
 if(!P.has(b))return[];const R=[];for(let o=b;o!==-1;o=P.get(o))R.push(xz(o));R.reverse();const K=[];let t=p;for(let i=0;i<R.length;){let k=i;for(let e=R.length-1;e>i;e--)if(thang(t,R[e])&&!ne.some(q=>gan(t,R[e],q)<.75)){k=e;break}K.push(t=R[k]);i=k+1}return K};
const gan=(a,b,q)=>{const x=b[0]-a[0],z=b[1]-a[1],f=Math.max(0,Math.min(1,((q[0]-a[0])*x+(q[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(a[0]+x*f-q[0],a[1]+z*f-q[1])};
// nguoi nho lai theo ty le toa thanh; chuong mon cua minh dung giua quang truong
window.themNguoi=(q,id,di)=>{q.nho=id;q.to*=NHO;q.sao(q.s);q.hq?.scale.setScalar(NHO);if(!di)q.g.position.z=2.4;NG.push({q,id,di,nghi:.5+Math.random()*4,D:[],v:0,cho:0,buoc:3.335*q.m.scale.x})};
window.nguoiThanh=()=>NG;window.oThanh=di_;
const dungLai=n=>{n.v=0;if(n.q.ten==='chay')n.q.choi('dung')};
// ---- the ten ----
// thanh.js tu dat the: nho theo nguoi, bam sat dau, tranh nguoi khac, tranh nhau. Doi data-id thanh data-ten de tenThanh ben giao dien khong dat de len.
{const k=document.createElement('style');k.textContent='.tenN[data-ten]{font-size:13.5px;line-height:17px;font-weight:700;padding:0 6px 1px;border-radius:7px 3px;background:#fffdf8e8;color:#3d2a22;box-shadow:0 1px 2px #0003}.tenN[data-ten]::after{inset:-5px -3px}.tenN.minh[data-ten]{font-size:15.5px;line-height:20px;padding:0 9px 1px;background:#2f7a45;color:#fff;box-shadow:0 0 0 1.5px #fffdf8,0 1px 4px #0005;z-index:2}';document.head.append(k)}
const phan=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
const datTen=dt=>{const e=document.getElementById('tenN');if(!e||!e.offsetWidth)return;const tl=e.getBoundingClientRect().width/e.offsetWidth,CAO=e.offsetHeight,NUT=[[0,0,463,122],[0,0,80,338],[383,0,463,352],[0,CAO-172,463,CAO]],D=[];
 for(const n of NG){if(!C.VS.has(n.q))continue;const b=n.the?.isConnected?n.the:n.the=e.querySelector(`[data-id="${n.id}"],[data-ten="${n.id}"]`);if(!b)continue;if(b.dataset.id!==undefined){b.dataset.ten=b.dataset.id;delete b.dataset.id;n.w=0}if(!n.w){n.w=b.offsetWidth;n.h=b.offsetHeight}
  const a=n.q.man(0),t=n.q.man(n.q.cao),x=a[0]/tl,y0=t[1]/tl,y1=a[1]/tl,r=(y1-y0)*.3;D.push({n,b,x,y0,y1,r,o:[x-r,y0,x+r,y1]})}
 D.sort((a,b)=>!!a.n.di-!!b.n.di||b.y1-a.y1);const X=[];
 for(const d of D){const{n,x,y0,y1,r}=d,w=n.w,h=n.h,g=(y0+y1)/2,U=[[0,y0-3-h/2,0],[0,y1+4+h/2,14],[w/2+r+3,g-6,22],[-w/2-r-3,g-6,22],[w*.34,y0-3-h/2,8],[-w*.34,y0-3-h/2,8],[w*.34,y1+4+h/2,20],[-w*.34,y1+4+h/2,20],[0,y0-6-h*1.5,16],[w*.34,y0-6-h*1.5,22],[-w*.34,y0-6-h*1.5,22]];
  const gia=(u,i)=>{const c=x+u[0],k=[c-w/2,u[1]-h/2,c+w/2,u[1]+h/2],s=w*h;let v=u[2]-(n.kieu===i?20:0);for(const q of D)if(q!==d){const c=phan(k,q.o)/((q.o[2]-q.o[0])*(q.o[3]-q.o[1]));if(c>.04)v+=14+c*(q.n.di?190:360)};for(const q of X){const c=phan([k[0]-3,k[1]-2,k[2]+3,k[3]+2],q)/s;if(c)v+=22+c*300}for(const q of NUT)v+=phan(k,q)/s*400;v+=(Math.max(0,4-k[0])+Math.max(0,k[2]-459))/w*300;return v};
  let m=1e9,j=0;U.forEach((u,i)=>{const v=gia(u,i);if(v<m){m=v;j=i}});n.giu=(n.giu||0)-dt;if(n.kieu===undefined||j!==n.kieu&&(n.giu<=0||n.giu<.33&&gia(U[n.kieu],n.kieu)>m+30)){n.kieu=j;n.giu=.45}
  const u=U[n.kieu],f=n.lx===undefined?1:Math.min(1,dt*13);n.lx=(n.lx||0)+(u[0]-(n.lx||0))*f;n.ly=n.ly===undefined?u[1]-y0:n.ly+(u[1]-y0-n.ly)*f;
  const cx=x+n.lx,cy=y0+n.ly,k=[cx-w/2,cy-h/2,cx+w/2,cy+h/2];X.push([x+u[0]-w/2,u[1]-h/2,x+u[0]+w/2,u[1]+h/2]);const an=NUT.some(q=>phan(k,q)>w*h*.12)||k[0]<-w*.15||k[2]>463+w*.15;d.b.style.transform=`translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) translate(-50%,-50%)`;d.b.style.visibility=an?'hidden':''}};
window.buocThanh=dt=>{if(!cu)return;diDao(dt);datTen(dt)};
const diDao=dt=>{
 for(const n of NG){if(!n.di||!C.VS.has(n.q))continue;const p=n.q.g.position;
  if(!n.D.length){if((n.nghi-=dt)>0)continue;const khac=NG.filter(m=>m!==n),yen=khac.filter(m=>!m.D.length).map(m=>[m.q.g.position.x,m.q.g.position.z]);
   for(let k=0;k<12&&!n.D.length;k++){const b=Math.random()*Y.length|0;if(!Y[b])continue;const[x,z]=xz(b);if(Math.abs(x)>4.2||z>6.2||Math.hypot(x-p.x,z-p.z)<2||khac.some(m=>{const e=m.D.length?m.D.at(-1):[m.q.g.position.x,m.q.g.position.z];return lech(e[0],e[1],x,z,k<8?1:.6)}))continue;n.D=duong([p.x,p.z],b,yen)}
   n.nghi=2+Math.random()*6;if(!n.D.length)continue}
  let con=0,t=[p.x,p.z];for(const e of n.D){con+=Math.hypot(e[0]-t[0],e[1]-t[1]);t=e}
  // gap nguoi di cat ngang truoc mat thi dung nhuong mot chut
  const[tx,tz]=n.D[0],l0=Math.hypot(tx-p.x,tz-p.z)||1,can=NG.some(m=>{if(m===n||!C.VS.has(m.q))return false;const x=m.q.g.position.x-p.x,z=m.q.g.position.z-p.z,l=Math.hypot(x,z);return l<.75&&(x*(tx-p.x)+z*(tz-p.z))/l0>l*.5&&(m.id<n.id||!m.D.length)});
  if(can&&n.cho<1.6){n.cho+=dt;dungLai(n);continue}if(!can)n.cho=Math.max(0,n.cho-dt*.5);
  // nhip chan khop quang duong: toc do nao thi dong tac chay theo toc do do
  n.v=Math.min(TOC,n.v+dt*4,Math.sqrt(4*con)+.25);if(n.q.ten!=='chay')n.q.choi('chay');if(n.q.ac.chay)n.q.ac.chay.timeScale=Math.max(.3,n.v/n.buoc);
  let b=n.v*dt;while(b>0&&n.D.length){const[x,z]=n.D[0],dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz);if(l>1e-4)n.q.gocT=Math.atan2(dx,dz);if(l<=b){p.x=x;p.z=z;b-=l;n.D.shift()}else{p.x+=dx/l*b;p.z+=dz/l*b;b=0}}
  for(const m of NG){if(m===n||!n.D.length||!C.VS.has(m.q))continue;const g=m.q.g.position,x=p.x-g.x,z=p.z-g.z,l=Math.hypot(x,z);if(l>=.7)continue;const[ex,ez]=n.D[0],e=Math.hypot(ex-p.x,ez-p.z)||1,ux=-(ez-p.z)/e,uz=(ex-p.x)/e,h=(x*ux+z*uz>=0?1:-1)*Math.min(.45*n.v*dt,.7-l),a=p.x+ux*h,b=p.z+uz*h;if(di_(a,b)&&thang([a,b],n.D[0])){p.x=a;p.z=b}}
  if(!n.D.length)dungLai(n)}};
}
