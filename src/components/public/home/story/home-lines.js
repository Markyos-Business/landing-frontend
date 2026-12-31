// Markyos home lines. They leave the core of the logo and grow into its ring.
// homeLines({w,h,x,y,count,turn,corners,size,weight,core,span,animate,spin}) returns an SVG string.
// turn: 0 is home, 180 is fully drifted. corners: 5 formal, 100 Markyos, 195 warm. core: "lines" or "solid".
const PHI=(1+5**.5)/2,H=1/PHI+.5+2*PHI,HB=.5+PHI,TAU=Math.PI*2;
const fold=t=>Math.abs((((t+Math.PI/4)%(Math.PI/2))+Math.PI/2)%(Math.PI/2)-Math.PI/4);
const rCore=t=>{t=fold(t);const h=HB,R=PHI;if(h*Math.tan(t)<=.5)return h/Math.cos(t);const b=h*(Math.cos(t)+Math.sin(t)),d=b*b-(2*h*h-R*R);return b-Math.sqrt(Math.max(d,0))};
const rStar=t=>{t=fold(t);const q=1+PHI,h=HB,b=h*(Math.cos(t)+Math.sin(t));return b-Math.sqrt(Math.max(b*b-(2*h*h-q*q),0))};
const rBox=(t,h,R)=>{t=fold(t);const c=Math.cos(t),s=Math.sin(t),f=h-R;if(h*Math.tan(t)<=f)return h/c;const b=f*(c+s);return b+Math.sqrt(Math.max(b*b-(2*f*f-R*R),0))};
const N=120;
function radii(u,soft){const base=(H-PHI/2)/H,q=Math.max(.06,Math.min(soft<=1?base*soft:base+(1-base)*(soft-1),.999)),box=(t,h)=>rBox(t,h,h*q),o=[];
 for(let i=0;i<N;i++){const t=TAU*i/N;let r;if(u<=1)r=rStar(t)*(1-u)+rCore(t)*u;else if(u<=2){const v=u-1,e=v*v*(3-2*v)*.55+v*.45;r=rCore(t)*(1-e)+box(t,H)*e}else r=box(t,H*(1+(u-2)*.52));o.push(r)}
 const dg=u<=1?5:u<2?5+3*(1-Math.abs(2*(u-1)-1)):Math.max(0,5-9*(u-2));if(dg<.5)return o;const s=dg*N/360,m=Math.ceil(3*s),w=[];let W=0;for(let j=-m;j<=m;j++){const g=Math.exp(-((j/s)**2)/2);w.push(g);W+=g}
 return o.map((_,i)=>{let a=0;for(let j=-m;j<=m;j++)a+=w[j+m]*o[(i+j+N)%N];return a/W})}
const pts=(r,k,a,x,y)=>{const p=[];for(let i=0;i<N;i++){const t=TAU*i/N+a;p.push([x+r[i]*k*Math.cos(t),y+r[i]*k*Math.sin(t)])}return p};
const segs=p=>p.map((b,i)=>{const a=p[(i-1+N)%N],c=p[(i+1)%N],d=p[(i+2)%N];return[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1]]});
const coreD=(k,x,y)=>{const a=.5*k,h=HB*k,R=PHI*k,d=Math.abs(HB-Math.sqrt((1+PHI)**2-HB*HB))*k,Q=(1+PHI)*k;return`M${x-a} ${y-h}H${x+a}A${R} ${R} 0 0 0 ${x+h} ${y-a}V${y+a}A${R} ${R} 0 0 0 ${x+a} ${y+h}H${x-a}A${R} ${R} 0 0 0 ${x-h} ${y+a}V${y-a}A${R} ${R} 0 0 0 ${x-a} ${y-h}ZM${x} ${y-d}A${Q} ${Q} 0 0 1 ${x-d} ${y}A${Q} ${Q} 0 0 1 ${x} ${y+d}A${Q} ${Q} 0 0 1 ${x+d} ${y}A${Q} ${Q} 0 0 1 ${x} ${y-d}Z`};

export function homeLines({w=1080,h=1080,x=.5,y=.5,count=30,turn=0,corners=100,size=80,weight=2,core="lines",ink="currentColor",span=9.5,animate=false,spin=0,fit="meet"}={}){
 const X=x*w,Y=y*h,f=v=>+v.toFixed(1),u0=core==="lines"?.12:1.45,go=animate?(spin||turn):0;let o="";
 // In slice mode even the widest crop fits inside the viewBox. Skip rings
 // beyond its farthest corner without changing the spacing or speed of the rest.
 const limit = Math.hypot(Math.max(X, w-X), Math.max(Y, h-Y)) + weight;
 for(let i=0;i<count;i++){const t=count>1?i/(count-1):0,r=radii(u0+(span-u0)*t**1.15,corners/100),deg=animate?go*(1-t)**.8:turn*t;
  if (fit === "slice" && Math.min(...r) * size > limit) continue;
  const p=pts(r,size,animate?0:deg*Math.PI/180,0,0),d=`M${f(p[0][0])} ${f(p[0][1])}${segs(p).map(s=>"C"+s.map(f).join(" ")).join("")}Z`;
  o+=animate&&deg>1?`<path class="mk-hl" style="--a:${f(deg)}deg;--period:${f(76+148*t)}s;animation-delay:${f(-(1-t)*.5)}s" d="${d}"/>`:`<path d="${d}"/>`}
 return `<svg preserveAspectRatio="xMidYMid ${fit}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g transform="translate(${X} ${Y})" fill="none" stroke="${ink}" stroke-width="${weight}" stroke-linejoin="round"><g class="mk-contours">${o}</g>${core==="solid"?`<path fill="${ink}" stroke="none" fill-rule="evenodd" d="${coreD(size,0,0)}"/>`:""}</g></svg>`}
