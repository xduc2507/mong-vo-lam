// Hoi thanh: san mon phai dung san bang Blender (cong-cu/nen/thanh.py), nguoi 3D dung tren nen anh.
// Anh rong 463, cao 1120, chup dung goc may va khoang cach luc vao tran; man thap hon thi cat deu hai dau.
{let nen=null,dang=null,cu=null,bong=null;const NG=[],AW=463,AH=1120,GOC=.74992,XA=Math.hypot(27.508,28.942),L={x0:-3.9,z0:-7.8,c:.3,w:27,h:56},Y=new Uint8Array(L.w*L.h);
const chan=(x,z)=>{if(Math.abs(x)>3.6||z<-6.6||z>7.6)return 1;if(z>-6.2&&z<4.4&&x<-1.9)return 1;if(z>-5.6&&z<2.2&&x>2.1)return 1;if(z>=2.2&&z<4.6&&x>2.9)return 1;
 for(const[a,b]of[[-2.35,-5.4],[2.35,-5.4],[-2.5,6.3],[2.5,6.3]])if(Math.abs(x-a)<.6&&z>b-1.9&&z<b+.6)return 1;return Math.hypot(x,z-1.2)<1.25?1:0};
for(let j=0;j<L.h;j++)for(let i=0;i<L.w;i++)Y[j*L.w+i]=chan(L.x0+i*L.c,L.z0+j*L.c)?0:1;
const nap=async()=>{const t=await new T.TextureLoader().loadAsync('a/nen-thanh.webp');t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;nen=t;bong=new T.Mesh(new T.PlaneGeometry(30,40),new T.ShadowMaterial({color:'#4a3420',opacity:.34}));bong.rotation.x=-Math.PI/2;bong.position.y=.02;bong.receiveShadow=true};
const nang=()=>C.sc.children.find(o=>o.isDirectionalLight);
const may=c=>{const k=innerWidth/AW,h=innerHeight/k,z=Math.max(1,h/AH),W=AW*z,H=AH*z,y=(H-h)/2;c.fov=2*Math.atan(AH/926/3.4874)*180/Math.PI;c.position.set(0,Math.sin(GOC)*XA,Math.cos(GOC)*XA);c.rotation.set(-GOC,0,0);c.setViewOffset(W,H,(W-AW)/2,y,AW,h);nen.repeat.set(AW/W,h/H);nen.offset.set((1-AW/W)/2,1-(y+h)/H)};may.xa=1;
window.moThanh=async()=>{await(dang??=nap().catch(e=>{dang=null;throw e}))};
window.hienThanh=b=>{if(b===!!cu)return;const s=nang();if(b){cu={an:C.sc.children.filter(o=>!o.isLight&&o.visible&&![...C.VS].some(q=>q.g===o)),bg:C.sc.background,s:s.position.clone(),mau:s.color.clone()};for(const o of cu.an)o.visible=false;C.sc.add(bong);C.sc.background=nen;s.position.set(-7.2,10,4.6);s.color.set('#fff0dc');C.KH.cam=may;C.doKhung()}
 else{C.sc.remove(bong);for(const o of cu.an)o.visible=true;C.sc.background=cu.bg;s.position.copy(cu.s);s.color.copy(cu.mau);cu=null;NG.length=0}};
// ---- di lai ----
const o_=(x,z)=>{const i=Math.round((x-L.x0)/L.c),j=Math.round((z-L.z0)/L.c);return i<0||j<0||i>=L.w||j>=L.h?-1:j*L.w+i},xz=o=>[L.x0+o%L.w*L.c,L.z0+(o/L.w|0)*L.c];
window.datThanh=(x,z)=>{let r=null,m=1e9;for(let o=0;o<Y.length;o++){if(!Y[o])continue;const[a,b]=xz(o),d=(a-x)**2+(b-z)**2;if(d<m){m=d;r=[a,0,b]}}return r};
const duong=(a,b)=>{const P=new Map([[a,-1]]),Q=[a];for(let h=0;h<Q.length&&!P.has(b);h++){const o=Q[h],i=o%L.w;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const u=i+dx,v=(o/L.w|0)+dy,n=v*L.w+u;if(u<0||v<0||u>=L.w||v>=L.h||P.has(n)||!Y[n])continue;P.set(n,o);Q.push(n)}}if(!P.has(b))return[];const R=[];for(let o=b;o!==a;o=P.get(o))R.push(o);R.reverse();return R.filter((_,i)=>i%3===2||i===R.length-1)};
// nguoi dao choi: nghi mot luc roi di toi mot cho khac con trong tren san
window.themNguoi=(q,id,di)=>{q.nho=id;NG.push({q,id,di,nghi:1+Math.random()*6,D:[]})};
window.nguoiThanh=()=>NG;
window.buocThanh=dt=>{if(!cu)return;
 for(const n of NG){if(!n.di||!C.VS.has(n.q))continue;const p=n.q.g.position;if(!n.D.length){if((n.nghi-=dt)>0)continue;for(let k=0;k<12;k++){const b=Math.random()*Y.length|0;if(!Y[b])continue;const[x,z]=xz(b);if(NG.some(m=>{if(m===n)return 0;const e=m.D.length?xz(m.D.at(-1)):[m.q.g.position.x,m.q.g.position.z];return Math.hypot(e[0]-x,e[1]-z)<2.3}))continue;n.D=duong(o_(p.x,p.z),b);if(n.D.length)break}n.nghi=4+Math.random()*8;if(!n.D.length)continue;n.q.choi('chay');if(n.q.ac.chay)n.q.ac.chay.timeScale=.62}
  const[x,z]=xz(n.D[0]),dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz),b=1.15*dt;if(l<=b){n.D.shift();if(!n.D.length)n.q.choi('dung')}else{p.x+=dx/l*b;p.z+=dz/l*b;n.q.gocT=Math.atan2(dx,dz)}}};
}
