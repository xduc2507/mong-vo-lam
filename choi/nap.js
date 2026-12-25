// Nap cac goi tep: goi.json ghi moi tep nam o goi nao, tu dau, dai bao nhieu
{const GOI={};let MUC,tong=0,da=0;const URLS=new Map();
const goiTai=(ten,dem)=>GOI[ten]??=(async()=>{for(let i=0;;i++)try{const r=await fetch0(ten+(MUC.v?.[ten]?'?v='+MUC.v[ten]:''));if(!r.ok)throw Error('HTTP '+r.status);const L=[],d=r.body.getReader();for(;;){const x=await d.read();if(x.done)break;L.push(x.value);if(dem)dem(x.value.length)}const n=L.reduce((a,b)=>a+b.length,0),u=new Uint8Array(n);let o=0;for(const x of L){u.set(x,o);o+=x.length}return u}catch(e){if(i>1){delete GOI[ten];throw e}await new Promise(r=>setTimeout(r,800))}})();
const fetch0=window.fetch.bind(window),mime=k=>/\.png/.test(k)?'image/png':/\.wav/.test(k)?'audio/wav':'image/webp';
const lay=k=>{const m=MUC.tep[k];return m&&(GOI[m[0]].xong?.subarray(m[1],m[1]+m[2]))};
// cac ham nay thay cho duong dan tep trong bo dung 3D
window.KHO=k=>{if(!URLS.has(k)){const b=lay(k);if(!b){console.warn('thieu',k);return''}URLS.set(k,URL.createObjectURL(new Blob([b],{type:mime(k)})))}return URLS.get(k)};
window.KHOJ=k=>JSON.parse(new TextDecoder().decode(lay(k)));
window.KHOW=k=>{const b=lay(k);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return'data:audio/wav;base64,'+btoa(s)};
window.coTep=k=>!!MUC.tep[k];
window.coMau=k=>!!MUC.mau[k];
window.fetch=(u,o)=>{const m=String(u?.url||u).match(/\/?mh\/([a-z0-9_]+)$/);if(!m)return fetch0(u,o);const t=MUC.mau[m[1]];if(!t)return Promise.resolve(new Response('',{status:404}));return goiTai(t[0]).then(b=>new Response(b.slice(t[1],t[1]+t[2]),{headers:{'Content-Type':'model/gltf-binary'}}))};
const ma=u=>new Promise((r,l)=>{const s=document.createElement('script');s.src=u+(MUC.v?.[u]?'?v='+MUC.v[u]:'');s.onload=r;s.onerror=()=>l(Error('Không tải được '+u));document.body.append(s)});
window.napDau=async tien=>{MUC=await(await fetch0('goi.json'+(window.BAN?'?v='+BAN:''))).json();for(const k of MUC.dau)tong+=MUC.co[k];const bao=n=>{da+=n;tien(Math.min(1,da/tong))};
 const J=goiTai('du-lieu.json',bao);await Promise.all(MUC.dau.filter(k=>k!=='du-lieu.json').map(async k=>{const b=await goiTai(k,bao);GOI[k].xong=b}));
 window.DL=JSON.parse(new TextDecoder().decode(await J));PB.khoaCho(DL);window.MAU_TEN=Object.keys(MUC.mau);
 await ma('luat.js');window.LUAT=napLuat(DL);await ma('may.js');for(const k of MAU_TEN)M3[k]='mh/'+k;const s=await window.san;if(s!==1)throw Error(s)}}
