// Nap game: luc mo chi tai du lieu, luat, bo dung 3D va hai mau dong tac; hinh, am thanh, mau nhan vat, hieu ung tai rieng tung tep khi can.
// Moi lan tai deu co gioi han cho va tu thu lai, khong bao gio dung im.
{let MUC,tong=0,da=0;const fetch0=window.fetch.bind(window),GOI={},v=k=>k+(MUC?.v?.[k]?'?v='+MUC.v[k]:'');
// tai mot tep: 15 giay khong nhan them byte nao thi bo, thu lai toi 4 lan
const tai=async(u,dem)=>{for(let i=0;;i++){const c=new AbortController();let h,n=0;const gia=()=>{clearTimeout(h);h=setTimeout(()=>c.abort(),15000)};try{gia();const r=await fetch0(u,{signal:c.signal,cache:i?'reload':'default'});if(!r.ok)throw Error('HTTP '+r.status);let ra;if(r.body?.getReader){const L=[],d=r.body.getReader();for(;;){const x=await d.read();if(x.done)break;gia();L.push(x.value);n+=x.value.length;dem?.(x.value.length)}ra=new Uint8Array(n);let o=0;for(const x of L){ra.set(x,o);o+=x.length}}else{ra=new Uint8Array(await r.arrayBuffer());n=ra.length;dem?.(n)}clearTimeout(h);return ra}catch(e){clearTimeout(h);dem?.(-n);if(i>=3)throw Error('mạng yếu, chưa tải được '+u.split('?')[0]);await new Promise(r=>setTimeout(r,600*(i+1)))}}};
const goi=(k,dem)=>GOI[k]??=tai(v(k),dem).catch(e=>{delete GOI[k];throw e});
const han=(p,s,t)=>Promise.race([p,new Promise((_,l)=>setTimeout(()=>l(Error(t)),s))]);
const chay=(b,ten)=>new Promise((r,l)=>{const s=document.createElement('script'),u=URL.createObjectURL(new Blob([b],{type:'text/javascript'}));s.src=u;s.onload=()=>{URL.revokeObjectURL(u);r()};s.onerror=()=>l(Error('không chạy được '+ten));document.body.append(s)});
const chu=t=>new TextDecoder().decode(t);
window.KHO=window.KHOJ=window.KHOW=k=>{const u=MUC.rieng[k];if(!u){console.warn('thieu',k);return''}return new URL(u,location.href).href};
window.coTep=k=>!!MUC.rieng[k];window.coMau=k=>!!MUC.mau[k];
window.fetch=(u,o)=>{const m=String(u?.url||u).match(/\/?mh\/([a-z0-9_]+)$/);if(!m)return fetch0(u,o);const t=MUC.mau[m[1]];if(!t)return Promise.resolve(new Response('',{status:404}));return goi(t[0]).then(b=>{delete GOI[t[0]];return new Response(b,{headers:{'Content-Type':'model/gltf-binary'}})})};
window.napDau=async tien=>{MUC=JSON.parse(chu(await tai('goi.json'+(window.BAN?'?v='+BAN:''))));const k2=['khau_xu_co','nhac_linh_san'].map(k=>MUC.mau[k]);tong=Object.values(MUC.co).reduce((a,b)=>a+b)+k2.reduce((a,t)=>a+t[2],0);
 const dem=n=>{da+=n;tien(Math.max(0,Math.min(.95,da/tong*.95)),'Đang tải')};
 for(const t of k2)goi(t[0],dem).catch(()=>{});const[d,l,m]=await Promise.all(['du-lieu.json','luat.js','may.js'].map(k=>goi(k,dem)));for(const k in GOI)if(!k.startsWith('mau/'))delete GOI[k];
 tien(.96,'Đang mở sách luật');window.DL=JSON.parse(chu(d));PB.khoaCho(DL);window.MAU_TEN=Object.keys(MUC.mau);await chay(l,'luật');window.LUAT=napLuat(DL);
 tien(.98,'Đang dựng cảnh');await chay(m,'bộ dựng hình');for(const k of MAU_TEN)M3[k]='mh/'+k;const s=await han(window.san,45000,'dựng cảnh quá lâu');if(s!==1)throw Error(s);tien(1,'Xong')};
}
