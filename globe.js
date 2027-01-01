/* City Climb: globe drawn as running stitch. */
(function(){
const land=topojson.feature(LAND,LAND.objects.land),r=Math.PI/180;
const K={cloth:'#9C1C33',sea:'#8A1229',stitch:'#F3C9C4',coast:'#FBE9E4',thread:'#FFC53D',ink:'#3A0711',white:'#FFFFFF'};
const chain=i=>{const o=[i];while(C[o[o.length-1]][5]>=0)o.push(C[o[o.length-1]][5]);return o};
const pt=i=>[C[i][3],C[i][2]];
const smooth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
function stitched(x,a,b,g,len){ // running stitch along a great circle, spaced by distance on the ground
 const f=d3.geoInterpolate(a,b),D=d3.geoDistance(a,b)*6371,n=Math.max(1,Math.round(D/len));for(let k=0;k<n;k++){x.beginPath();g({type:'LineString',coordinates:[f((k+.12)/n),f((k+.8)/n)]});x.stroke()}}
function lotus(x,a,b,s){x.save();x.translate(a,b);x.fillStyle=K.white;for(let k=0;k<8;k++){x.rotate(Math.PI/4);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(s*.5,-s*.55,0,-s*1.25);x.quadraticCurveTo(-s*.5,-s*.55,0,0);x.fill()}x.fillStyle=K.thread;x.beginPath();x.arc(0,0,s*.36,0,7);x.fill();x.restore()}
/* o: center [lon,lat], zoom, path (chain), at (progress in hops), all (0..1 share of links), font, bounds [x0,y0,x1,y1] */
function draw(x,cx,cy,R,o){const z=o.zoom||1,S=R*z,p=d3.geoOrthographic().rotate([-o.center[0],-o.center[1]]).translate([cx,cy]).scale(S).clipAngle(90).precision(.4),g=d3.geoPath(p,x),B=o.bounds;
 x.save();x.lineCap='round';x.lineJoin='round';if(B){x.beginPath();x.rect(B[0],B[1],B[2]-B[0],B[3]-B[1]);x.clip()}
 x.beginPath();g({type:'Sphere'});x.fillStyle=K.sea;x.fill();
 const vis=(q)=>!B||(q[0]>B[0]-20&&q[0]<B[2]+20&&q[1]>B[1]-20&&q[1]<B[3]+20),c0=Math.cos(o.center[1]*r),s0=Math.sin(o.center[1]*r);
 x.strokeStyle=K.stitch;x.globalAlpha=.55;x.lineWidth=Math.max(1,S*.0042/Math.pow(z,.35));x.beginPath();
 for(let i=0;i<ST.length;i+=3){const la=ST[i+1]*r,d=(ST[i]-o.center[0])*r;if(s0*Math.sin(la)+c0*Math.cos(la)*Math.cos(d)<.04)continue;const a=p([ST[i]-ST[i+2],ST[i+1]]),b=p([ST[i]+ST[i+2],ST[i+1]]);if(!a||!b||!vis(a))continue;x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1])}x.stroke();x.globalAlpha=1;
 x.strokeStyle=K.coast;x.lineWidth=Math.max(1,R*.0045);x.beginPath();g(land);x.stroke();
 x.strokeStyle=K.white;x.lineWidth=R*.008;x.setLineDash([R*.03,R*.022]);x.beginPath();g({type:'Sphere'});x.stroke();x.setLineDash([]);
 if(o.all){const n=Math.floor((C.length-1)*o.all);x.strokeStyle=K.thread;x.globalAlpha=.85;x.lineWidth=Math.max(.8,R*.0036);x.beginPath();for(let i=1;i<=n;i++)g({type:'LineString',coordinates:[pt(i),pt(C[i][5])]});x.stroke();x.globalAlpha=1}
 const lab=[];
 if(o.path){const H=Math.floor(o.at),F=o.at-H;x.strokeStyle=K.thread;x.lineWidth=R*.017;
  for(let k=0;k<o.path.length-1&&k<=H;k++){const a=pt(o.path[k]),b0=pt(o.path[k+1]),b=k===H?d3.geoInterpolate(a,b0)(smooth(F)):b0;if(k===H&&F<=0)break;const D=d3.geoDistance(a,b0)*6371,L=Math.max(14,Math.min(330,D/5))/Math.sqrt(z);stitched(x,a,b,g,L)}
  for(let k=0;k<=Math.min(H,o.path.length-1);k++){const i=o.path[k];if(d3.geoDistance(pt(i),o.center)>1.5)continue;const q=p(pt(i));if(i===1||i===0)lotus(x,q[0],q[1],R*(i===1?.055:.045));else{x.beginPath();x.arc(q[0],q[1],R*.021,0,7);x.fillStyle=K.white;x.fill()}lab.unshift([C[i][0],q,k===H])}}
 if(o.mark!=null&&d3.geoDistance(pt(o.mark),o.center)<1.5){const q=p(pt(o.mark));lotus(x,q[0],q[1],R*.075);lab.unshift([C[o.mark][0],q,true])}
 x.restore();
 const f=o.font||14,U=[];x.textBaseline='middle';const E=B||[cx-R,cy-R,cx+R,cy+R];
 for(const[s,q,hot]of lab){x.font='600 '+(hot?f*1.15:f)+'px "IBM Plex Sans",sans-serif';const W=x.measureText(s).width+f*.9,T=f*1.6,G=f*1.15;
  for(const[a,b]of[[G,-T/2],[-W-G,-T/2],[-W/2,-T-G],[-W/2,G]]){const X=q[0]+a,Y=q[1]+b;if(X<E[0]||X+W>E[2]||Y<E[1]||Y+T>E[3]||U.some(u=>X<u[0]+u[2]&&X+W>u[0]&&Y<u[1]+u[3]&&Y+T>u[1]))continue;U.push([X,Y,W,T]);x.fillStyle=hot?K.thread:K.white;x.beginPath();x.roundRect(X,Y,W,T,T*.22);x.fill();x.fillStyle=K.ink;x.fillText(s,X+f*.45,Y+T/2+f*.05);break}}}
/* camera for a position along a chain */
function cam(path,at,zmax){const H=Math.min(path.length-1,Math.floor(at)),F=at-H,a=pt(path[H]),b=H<path.length-1?pt(path[H+1]):a,zf=k=>k<0||k>=path.length-1?null:Math.max(1,Math.min(zmax||5,2600/C[path[k]][6]));
 const u=smooth(F),c=d3.geoInterpolate(a,b)(u),z0=zf(H-1)||zf(H)||1,z1=zf(H)||z0;const hold=Math.min(z0,z1);return{center:c,zoom:F<.3?z0+(z1-z0)*smooth(F/.3):z1}}
window.Climb={draw,chain,cam,pt,smooth,K};
})();
