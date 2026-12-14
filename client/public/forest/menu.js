/* Medvale • Misty Forest
   All position data are in the original illustration's coordinate system.
   One embedded WebP supplies the palette and the original artwork for every plane. */
function createVale(image, surface) {
  'use strict';
  const W=1672, H=941, PI=Math.PI, TAU=2*PI;
  const {sin,cos,abs,min,max,round,floor,pow,exp,hypot}=Math;
  const unit=u=>min(1,max(0,u));
  const mix=(a,b,m)=>a+m*(b-a);
  function smooth(a,b,x){const f=unit((x-a)/(b-a));return f*f*(3-2*f)}
  function canvas(w,h) {
    const c=document.createElement('canvas');
    c.width=w;c.height=h;return c;
  }
  const atlas=canvas(W,H), ink=atlas.getContext('2d',{willReadFrequently:true});
  ink.drawImage(image,0,0);
  const pixels=ink.getImageData(0,0,W,H), data=pixels.data;
  const copy=(src,x,y,w,h)=>{
    const a=canvas(w,h);a.getContext('2d').drawImage(src,x,y,w,h,0,0,w,h);return a;
  };
  const crop=(x,y,w,h)=>copy(atlas,x,y,w,h);
  const at=(x,y)=>(y*W+x)*4;
  let seed=80975;
  function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const rand=(m,n)=>m+(n-m)*random();
  const ui={}, trees=[],grass=[],blooms=[];
  function blank(x,y,w,h){return {x,y,w,h,img:canvas(w,h)}}

  // Reconstruct the narrow slivers of sky behind the moving silhouettes with
  // normalised, multiscale colour interpolation from uncovered neighbours.
  function extend(x0,y0,w,h,mask,soft) {
    let a=new Float32Array(w*h*4);
    for(let y=0,j=0;y<h;y++)for(let x=0,k=at(x0,y0+y);x<w;x++,k+=4,j+=4){
      if(mask[j>>2]>.004)continue;
      a[j]=data[k];a[j+1]=data[k+1];a[j+2]=data[k+2];a[j+3]=1;
    }
    function solve(src,sw,sh,level) {
      const dw=(sw+1)>>1,dh=(sh+1)>>1;
      if(sw===1&&sh===1) {
        let z=src[3]||1;
        for(let i=0;i<3;i++)src[i]/=z;
        return;
      }
      const dst=new Float32Array(dw*dh*4);
      for(let y=0;y<sh;y++)for(let x=0,i=4*sw*y;x<sw;x++,i+=4){
        const p=((x>>1)+dw*(y>>1))*4;
        dst[p]+=src[i]*.25;dst[p+1]+=src[i+1]*.25;
        dst[p+2]+=src[i+2]*.25;dst[p+3]+=src[i+3]*.25;
      }
      solve(dst,dw,dh,level+1);
      for(let y=0;y<sh;y++){
        const j=.5*y-.25, j0=max(0,floor(j)),j1=min(dh-1,j0+1),dy=max(0,j-j0);
        for(let x=0,k=4*y*sw;x<sw;x++,k+=4){
          const i=.5*x-.25,i0=max(0,floor(i)),i1=min(dw-1,i0+1),dx=max(0,i-i0);
          const aa=(j0*dw+i0)*4,bb=(j0*dw+i1)*4,cc=(j1*dw+i0)*4,dd=(j1*dw+i1)*4;
          const count=src[k+3],a=level<soft?0:unit(count*1.75);
          for(let ch=0;ch<3;ch++){
            const avg=mix(mix(dst[aa+ch],dst[bb+ch],dx),mix(dst[cc+ch],dst[dd+ch],dx),dy);
            src[k+ch]=mix(avg,count?src[k+ch]/count:0,a);
          }
        }
      }
    }
    solve(a,w,h,0);return a;
  }

  // Solve straight alpha so that the composited still at rest matches the source.
  function peel(rect,fn,contrast=52,soft=1,grow=0) {
    const [x0,y0,x1,y1]=rect, w=x1-x0,h=y1-y0, m=new Float32Array(w*h);
    const item=blank(x0,y0,w,h),ctx=item.img.getContext('2d');
    const layer=ctx.createImageData(w,h),f=layer.data;
    for(let y=y0,j=0;y<y1;y++)for(let x=x0,k=at(x0,y);x<x1;x++,k+=4,j++){
      m[j]=unit(fn(x+.5,y+.5,data[k],data[k+1],data[k+2]));
    }
    // Cover the antialias fringe as well as the opaque centre of each stroke.
    for(let pass=0;pass<grow;pass++){
      const ref=m.slice();
      for(let j=w+1;j<ref.length-w-1;j++){
        const peak=max(ref[j],ref[j-1],ref[j+1],ref[j-w-1],ref[j-w],ref[j-w+1],ref[j+w-1],ref[j+w],ref[j+w+1]);
        if(peak>.84)m[j]=1;
      }
    }
    if(y1===H&&y0>740){
      for(let y=h-20;y<h;y++)for(let x=0;x<w;x++){
        m[y*w+x]*=smooth(h-1,h-18,y);
      }
    }
    const under=extend(x0,y0,w,h,m,soft);
    for(let y=y0,j=0;y<y1;y++)for(let x=x0,k=at(x0,y);x<x1;x++,k+=4,j+=4) {
      const v=m[j>>2];if(v<.004)continue;

      let a=0;
      for(let c=0;c<3;c++){
        const b=under[j+c],d=(data[k+c]-b)*v;
        a=max(a,abs(d)/contrast,d>0?d/max(1,255-b):(-d)/max(1,b));
      }
      a=min(1,a);
      if(a<1/255)continue;
      for(let c=0;c<3;c++){
        const l=data[k+c],b=mix(l,under[j+c],v);
        f[j+c]=b+(l-b)/a; data[k+c]=b;
      }
      f[j+3]=255*a;
    }
    ctx.putImageData(layer,0,0);return item;
  }
  function cut(rect,mask,radius) {
    const [x,y,w,h]=rect, img=crop(x,y,w,h),c=img.getContext('2d');
    c.globalCompositeOperation='destination-in';c.beginPath();
    if(mask==='circle')c.arc(w/2,h/2,radius,0,TAU);
    else {c.moveTo(radius,0);c.arcTo(w,0,w,h,radius);c.arcTo(w,h,0,h,radius);
      c.arcTo(0,h,0,0,radius);c.arcTo(0,0,w,0,radius)}
    c.fill();c.globalCompositeOperation='source-over';return {x,y,w,h,img};
  }
  // The interface is kept on its own stationary, transparent planes.
  function header(rect,portrait=false) {
    return peel(rect,(x,y,r,g,b)=>max(smooth(105,122,r),
      portrait?smooth(28.5,26,hypot(x-1621.6,y-32.1)):0),158,3,3);
  }
  ui.brand=header([36,5,211,72]);
  ui.home=header([236,5,318,68]);
  ui.profile=header([332,7,440,54]);
  ui.ranks=header([1157,5,1321,54]);
  ui.clans=header([1330,5,1476,52]);
  ui.gear=header([1480,6,1523,54]);
  ui.bell=header([1535,5,1580,55]);
  ui.avatar=header([1586,0,1660,69],true);
  ui.title=peel([561,24,1113,253],(x,y,r,g,b)=>smooth(157,161,r),135,4,5);
  ui.time=peel([149,317,473,441],(x,y,r)=>smooth(172,157,r),202,2,4);
  ui.date=peel([151,446,500,487],(x,y,r)=>smooth(200,195,r),198,2,3);
  for(const el of [ui.time,ui.date]){
    process(el.img,(p,i)=>{
      if(p[i]>185&&p[i+1]>178&&p[i+2]>135)p[i+3]=0;
    });
  }
  ui.music=cut([80,697,531,152],'rect',19);
  ui.play=cut([1243,666,183,183],'circle',91.3);
  // The two shaded areas need extra bleed so boughs can pass behind the UI.
  function bleed(rect,mask,detail) {
    const [l,t,r,b]=rect,w=r-l,h=b-t,m=new Float32Array(w*h);
    for(let y=t,j=0;y<b;y++)for(let x=l;x<r;x++,j++)m[j]=mask(x+.5,y+.5);
    const a=extend(l,t,w,h,m,2);
    for(let y=t,j=0;y<b;y++)for(let x=l,k=at(l,y);x<r;x++,j+=4,k+=4){
      const v=m[j>>2];if(!v)continue;
      const [u,s,d]=detail(x,y);
      for(let c=0;c<3;c++) data[k+c]=mix(data[k+c],mix(a[j+c],data[at(u,s)+c],d),v);
    }
  }
  // Sample the meadow between the bars, preserving the small blades behind them.
  for(let y=856;y<889;y++){
    const row=[];
    for(let x=102;x<=590;x++){
      const p=at(x,y);
      if(data[p]<143&&data[p+1]<143&&data[p+2]<131&&y>=859){
        for(let c=-2;c<=2;c++)row[x+c]=true;
      }
    }
    for(let x=104;x<588;x++){
      if(!row[x])continue;
      let a=x-1,b=x+1;
      while(row[a])a--;
      while(row[b])b++;
      const mixY=smooth(2,15,b-a);
      for(let ch=0;ch<3;ch++){
        const side=mix(data[at(a,y)+ch],data[at(b,y)+ch],(x-a)/(b-a));
        const vertical=mix(data[at(x,856)+ch],data[at(x,891)+ch],(y-856)/35);
        data[at(x,y)+ch]=mix(side,vertical,mixY);
      }
    }
  }
  bleed([52,673,634,875],(x,y)=>smooth(26,20,hypot(max(abs(x-345.5)-246.5,0),max(abs(y-773)-57,0))),
    (x,y)=>[1233-x,Math.min(836,y),.86*smooth(0,52,min(x-80,y-697,611-x,849-y))]);
  bleed([1220,643,1452,874],(x,y)=>smooth(108,91,hypot(x-1334.5,y-757.5)),
    (x,y)=>[2015-x,y-12,.7*smooth(102,40,hypot(x-1334,y-757))]);

  // Each plant swings about a root. Branch pivots are expressed in parent space.
  function plant(group,rect,pivot,power,mask,contrast,soft=1){
    const node=peel(rect,mask,contrast,soft,group===blooms?3:1);
    [node.px,node.py]=pivot;node.power=power;
    node.phase=rand(0,TAU);node.speed=rand(.88,1.16);
    node.a=0;node.dx=0;node.dy=0;
    group.unshift(node);return node;
  }
  function poly(p){
    const bounds=[];
    for(let i=0;i<p.length;i+=2)bounds.push([p[i],p[i+1]]);
    return function(x,y) {
      let hit=false;
      for(let i=0,j=bounds.length-1;i<bounds.length;j=i++){
        const [a,b]=bounds[i],[c,d]=bounds[j];
        if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
      }
      return hit?1:0;
    }
  }
  function petals(box,root,amount,outline,shade=136,lit=208,base=999){
    const inside=poly(outline);
    return plant(blooms,box,root,amount,(x,y,r,g,b)=>inside(x,y)*max(smooth(shade+19,shade,r),smooth(lit-14,lit,r),smooth(15,0,b-g+46)*.7)*smooth(base+12,base-3,y),70,2);
  }
  // Frontmost lantern flowers. The outer leaves have separate stems.
  const darkLeaf=petals([1456,835,1534,910],[1464,905],.102,[1458,907,1464,858,1525,837,1532,847,1511,889],111,255);
  const tower=petals([1424,584,1672,941],[1637,935],.036,
      [1487,629,1539,621,1562,597,1583,624,1585,679,1560,698,1541,696,1568,816,1582,840,1598,862,1609,829,1628,814,1672,808,1672,846,1648,860,1625,869,1614,888,1648,926,1636,941,1599,941,1577,918,1543,883,1497,800,1434,773,1464,762,1479,734,1524,715,1527,696,1496,679],144,213,917);
  // Independently swinging buds and drifting detached leaves.
  const floating=petals([1565,754,1640,841],[1605,855],.078,
       [1567,784,1584,761,1616,766,1637,790,1633,815,1604,835,1567,830],134,212);
  const edge=petals([1596,693,1672,760],[1679,729],.105,[1600,737,1625,716,1657,705,1672,705,1672,753,1614,741],122,255);
  const smallBud=petals([1412,808,1479,890],[1436,885],.078,[1415,828,1447,813,1477,816,1462,856,1442,862,1440,887,1427,884,1427,868,1415,856],140,205);
  const low=petals([1353,837,1438,941],[1401,948],.06,[1356,864,1401,844,1410,862,1402,894,1429,891,1434,932,1409,941,1388,941,1361,931,1365,910,1374,902,1355,879],128,204,926);
  const lowLight=petals([1483,879,1603,941],[1585,955],.063,[1491,896,1555,883,1584,900,1597,941,1529,941,1500,919],113,213,926);
  const cup=petals([1232,878,1356,941],[1325,964],.067,[1236,937,1264,893,1307,880,1355,904,1348,941,1232,941],116,211,930);
  const cutLeaf=petals([29,729,74,776],[56,767],.23,[32,731,59,743,68,770,38,764],116,245);
  const leftBud=petals([0,775,107,919],[27,900],.073,[0,780,46,780,52,795,9,820,37,826,55,837,83,832,101,865,79,888,40,898,29,909,15,903,0,898],126,212,889);
  const lowLeaf=petals([154,896,238,941],[168,944],.068,[159,933,184,910,230,899,234,920,202,937,163,941],121,249,929);
  const shortBud=petals([207,895,323,941],[226,962],.067,[208,939,233,910,264,904,317,917,316,941,209,941],120,220,930);
  const heads=[[tower,1530,651,69],[tower,1507,752,56],[tower,1646,831,48],[floating,1591,801,46],[smallBud,1446,836,41],[low,1383,870,35],[low,1399,920,46],[lowLight,1536,910,57],[cup,1292,918,76],[leftBud,64,861,51],[shortBud,252,931,53]];
  // Wildflower clusters between the stones, and blades of grass.
  function tuft(x,y,w,h,px,py,amount,lo,hi,threshold=49){
    const edge=5;
    return plant(grass,[x,y,x+w,y+h],[px,py],amount,(u,v,r,g,b)=>
        smooth(1,edge,min(u-x,v-y,x+w-u,y+h-v))*smooth(py+3,py-15,v)*
        max(smooth(lo+14,lo,r),smooth(hi-12,hi,r)),threshold);
  }
  tuft(593,841,117,100,632,941,.064,145,226);
  tuft(495,877,109,64,561,941,.092,135,239);
  tuft(365,890,86,51,409,939,.075,125,219);
  tuft(470,899,46,42,497,941,.079,130,219);
  tuft(710,899,97,42,752,939,.056,121,221);
  tuft(1062,828,100,50,1109,866,.064,0,223);
  tuft(939,874,123,67,1014,940,.072,127,218);
  tuft(1171,887,71,54,1213,940,.064,91,210);
  tuft(131,892,47,36,152,920,.063,0,226);
  tuft(1627,744,45,57,1665,797,.091,0,218);

  // Near deciduous trees, then the successively more distant fir ridges.
  // Spring constants and wind response are tuned to the apparent size of each tree.
  const oakMask=poly([0,545,142,547,178,576,176,612,101,623,68,662,41,689,11,763,0,765]);
  const leftCrown=plant(trees,[0,532,195,772],[3,749],.034,
    (x,y,r)=>oakMask(x,y)*smooth(188,171,r)*smooth(759,685,y),65,2);
  const farOak=plant(trees,[55,602,212,736],[143,721],.029,
    (x,y,r)=>smooth(206,188,r)*smooth(603,622,y)*smooth(718,688,y)*smooth(58,89,x)*smooth(209,193,x),52,2);
  const rightMask=poly([1152,728,1160,694,1203,651,1254,643,1293,594,1341,580,1418,607,1441,645,1478,653,1515,699,1495,717,1439,725,1393,776,1332,814,1227,750,1184,737]);
  const rightCrown=plant(trees,[1135,569,1523,820],[1375,801],.032,
    (x,y,r)=>rightMask(x,y)*smooth(197,177,r)*smooth(782,691,y)*smooth(1515,1430,x),74,2);
  const midOak=plant(trees,[675,675,830,814],[722,800],.038,
    (x,y,r)=>smooth(205,181,r)*smooth(682,699,y)*smooth(810,752,y)*smooth(675,706,x)*smooth(826,807,x),51,2);
  const nearOak=plant(trees,[540,635,718,793],[634,780],.035,
    (x,y,r)=>smooth(193,176,r)*smooth(641,663,y)*smooth(783,739,y)*smooth(547,602,x)*smooth(715,694,x),49,2);
  const firs=[];
  function fir(x,y,left,right,foot,shade,amt,softness=12,band=25) {
    const taper=max(x-left,right-x);
    const n=plant(trees,[max(0,left-9),y-11,min(W,right+9),foot+10],[x,foot+6],amt,(u,v,r)=>{
      const s=smooth(0,softness,min(u-left,right-u));
      return s*smooth(foot,foot-band,v)*smooth(shade+14,shade,r)*smooth(y-5,y+1,v)*
             smooth(-7,5,(v-y)*.78+6-abs(u-x));
    },46,2);
    firs.push(n);return n;
  }
  fir(225,595,185,255,699,216,.033);
  fir(285,569,240,324,704,214,.037);
  fir(326,591,294,369,688,214,.033);
  fir(421,637,384,452,701,214,.046);
  fir(482,623,440,519,702,212,.045);
  fir(543,631,507,575,702,211,.049);
  fir(661,601,626,687,660,209,.036);
  fir(689,605,670,712,666,209,.033);
  fir(718,572,677,750,680,208,.038);
  fir(749,580,722,782,679,208,.032);
  fir(782,600,760,811,672,213,.029);
  fir(827,627,799,866,692,210,.034);
  fir(878,655,850,916,702,215,.03);
  fir(1522,580,1476,1563,670,212,.032);
  fir(1611,538,1563,1650,673,212,.038);
  fir(1660,568,1630,1696,666,211,.031);
  fir(988,745,949,1010,811,207,.051);
  fir(1017,730,995,1034,807,208,.042);
  fir(1037,714,1012,1068,804,204,.042);
  fir(1075,703,1046,1100,792,206,.036);
  fir(1104,681,1070,1135,787,207,.043);
  fir(1140,711,1114,1174,780,207,.049);

  // A painted horizon, two long banks of cumulus, and a separate high veil.
  // Overscan on the side boughs prevents a straight cut at either edge in gusts.
  for(const n of trees.concat(blooms)){
    if(n.x===0||n.x+n.w===W){
      const w=24,q=canvas(n.w+w,n.h),ctx=q.getContext('2d');
      if(n.x===0){
        ctx.drawImage(n.img,w,0);ctx.translate(w,0);ctx.scale(-1,1);
        if(n===leftBud)ctx.drawImage(n.img,0,0,2,n.h,0,0,w,n.h);
        else ctx.drawImage(n.img,0,0,w,n.h,0,0,w,n.h);
        n.x-=w;
      }else{
        ctx.drawImage(n.img,0,0);ctx.translate(n.w*2,0);ctx.scale(-1,1);
        ctx.drawImage(n.img,n.w-w,0,w,n.h,n.w-w,0,w,n.h);
      }
      n.img=q;n.w+=w;
    }
  }
  const base=canvas(W,H);base.getContext('2d').putImageData(pixels,0,0);
  function contour(points) {
    const curve=new Float32Array(W);
    for(let i=0;i<points.length-2;i+=2){
      const [a,b,c,d]=points.slice(i,i+4);
      for(let x=a;x<c;x++)curve[x]=mix(b,d,smooth(a,c,x));
    }
    return curve;
  }
  const horizon=contour([0,550,174,554,236,579,323,567,400,619,500,608,599,618,659,568,734,502,817,529,917,554,1012,539,1170,602,1260,609,1333,584,1452,605,1512,563,1620,530,1672,546]);
  const shelf=contour([0,416,160,473,326,459,490,455,612,482,746,506,879,494,971,492,1124,514,1312,519,1461,448,1672,401]);
  const land=copy(base,0,443,W,H-443);
  function process(img,fn){
    const c=img.getContext('2d'),imgData=c.getImageData(0,0,img.width,img.height),p=imgData.data;
    for(let y=0,i=0;y<img.height;y++)for(let x=0;x<img.width;x++,i+=4)fn(p,i,x,y);
    c.putImageData(imgData,0,0);
  }
  process(land,(p,i,x,y)=>{p[i+3]=255*smooth(horizon[x]-46,horizon[x],y+443)});
  const strip=copy(base,0,0,W,690);
  process(strip,(p,i,x,y)=>{
    const lim=floor(horizon[x])-3;if(y<lim)return;
    const u=at(x,lim),v=at(x,lim-2),k=smooth(lim,lim+58,y);
    for(let ch=0;ch<3;ch++)p[i+ch]=mix(.6*data[u+ch]+.4*data[v+ch],[242,239,207][ch],k);
  });
  function padded(src,n){
    const c=canvas(src.width+2*n,src.height),g=c.getContext('2d');
    g.drawImage(src,n,0);
    g.translate(n,0);g.scale(-1,1);g.drawImage(src,0,0,n,src.height,0,0,n,src.height);
    g.drawImage(src,src.width-n,0,n,src.height,-src.width-n,0,n,src.height);
    return c;
  }
  const nearCloud=padded(copy(strip,0,325,W,365),175);
  const high=copy(strip,0,0,W,563);
  process(high,(p,i,x,y)=>{p[i+3]=255*smooth(shelf[x]+33,shelf[x]-30,y)});
  const thin=canvas(167,27);
  thin.getContext('2d').drawImage(high,0,0,W,270,0,0,167,27);
  const bc=high.getContext('2d');
  const blurPlate=canvas(W,270),d=blurPlate.getContext('2d');
  d.drawImage(thin,0,0,W,270);
  const edgeFade=d.createLinearGradient(0,234,0,270);
  edgeFade.addColorStop(0,'#fff');edgeFade.addColorStop(1,'transparent');
  d.globalCompositeOperation='destination-in';d.fillStyle=edgeFade;d.fillRect(0,0,W,270);
  bc.drawImage(blurPlate,0,0);
  const farCloud=padded(high,165);

  // Seamless, octave-summed density fields. Long eddies and small ragged
  // wisps move at different wind speeds through the same scene.
  function field(w,h,nx,ny,falloff=.54,passes=6){
    const buf=new Float32Array(w*h);
    for(let pass=0,amp=1;pass<passes;pass++,nx*=2,ny*=2,amp*=falloff){
      const grid=new Float32Array(nx*(ny+1));
      for(let k=0;k<grid.length;k++)grid[k]=rand(-1,1);
      for(let y=0,p=0;y<h;y++){
        const v=y*ny/h,b=floor(v),fy=smooth(0,1,v-b);
        for(let x=0;x<w;x++,p++){
          const u=x*nx/w,a=floor(u),fx=smooth(0,1,u-a);
          const k=a+b*nx,l=(a+1)%nx+b*nx;
          buf[p]+=amp*mix(mix(grid[k],grid[l],fx),mix(grid[k+nx],grid[l+nx],fx),fy);
        }
      }
    }
    return buf;
  }
  function haze(w,h,nx,ny,light,shade,shaping,detail=.52) {
    const f=field(w,h,nx,ny,detail),g=field(w,h,7,3,.54,4);
    const sheet=canvas(w,h);
    process(sheet,(p,i,x,y)=>{
      const idx=x+w*y,q=g[idx],dy=y/h+q*.084;
      const v=f[idx]*.78+q*.12;
      const a=shaping(dy,v),colour=v>0||!shade?light:shade;
      p[i]=colour[0];p[i+1]=colour[1];p[i+2]=colour[2];
      p[i+3]=255*unit(a)*smooth(0,.11,y/h)*smooth(1,.89,y/h);
    });
    return sheet;
  }
  const mist=[251,249,223],gold=[255,249,208],deep=[51,56,38];
  const upper=haze(808,239,7,4,gold,deep,(y,v)=>pow(abs(v),1.14)*(.68+.32*sin(PI*y)),.54);
  const vapor=haze(865,183,10,4,[255,255,239],null,(y,v)=>smooth(-.24,.72,v)*exp(-13*(y-.51)**2),.56);
  const stratus=haze(862,146,10,4,mist,deep,(y,v)=>abs(v)*exp(-12*(y-.52)**2),.57);
  const valley=haze(894,144,8,4,[255,253,232],null,(y,v)=>smooth(-.31,.9,v)*exp(-14*(y-.47)**2),.61);
  const glade=haze(782,104,9,3,[255,252,212],[87,94,62],(y,v)=>abs(v)*exp(-14*(y-.5)**2),.52);
  // Soft sunlight shafts originate in gaps in the higher overcast.
  const rays=canvas(870,346);
  {
    const c=rays.getContext('2d');c.scale(.5,.5);
    for(const [x,dx,w,a] of [[32,220,287,.16],[216,178,86,.11],[373,198,370,.14],[1220,-360,180,.1],[1369,-352,255,.16],[1603,-300,430,.18],[1544,-288,65,.12]]){
      c.save();c.translate(x,0);c.transform(1,0,dx/690,1,0,0);
      const g=c.createLinearGradient(-w*.5,0,w*.5,0);
      g.addColorStop(0,'rgba(255,250,220,0)');g.addColorStop(.51,'rgba(255,247,200,'+a+')');g.addColorStop(1,'rgba(255,250,220,0)');
      c.fillStyle=g;c.fillRect(-w*.5,0,w,700);c.restore();
    }
    c.globalCompositeOperation='destination-in';
    const g=c.createLinearGradient(0,0,0,690);
    g.addColorStop(0,'transparent');g.addColorStop(.44,'#fff');g.addColorStop(.78,'#eee');g.addColorStop(1,'transparent');
    c.fillStyle=g;c.fillRect(0,0,1740,692);
  }
  function halo(rgb,stops,size=130) {
    const spr=canvas(size,size),q=spr.getContext('2d'),s=size*.5;
    const v=q.createRadialGradient(s,s,0,s,s,s);
    for(const [loc,opacity]of stops)v.addColorStop(loc,'rgba('+rgb+','+opacity+')');
    q.fillStyle=v;q.fillRect(0,0,size,size);return spr;
  }
  const lamp=halo('255,237,150',[[0,.64],[.24,.37],[.55,.14],[.8,.035],[1,0]]);
  const light=halo('255,248,198',[[0,.58],[.35,.29],[.65,.095],[1,0]],256);
  const point=halo('255,252,209',[[0,1],[.19,.97],[.29,.46],[.42,.2],[.74,.053],[1,0]],48);
  const pollen=Array.from({length:94},(_,i)=>{
    const z=rand(.26,1),h=i<60?rand(580,993):rand(288,881);
    return {x:rand(0,1800),y:h,z,v:rand(9,37),r:rand(2.7,7.9)*z,p:rand(0,TAU),s:rand(.8,1.8)};
  });
  const leaves=Array.from({length:14},(_,i)=>({x:rand(-75,1850),y:rand(0,510),z:rand(.39,1),p:rand(0,TAU),v:rand(17,39)}));
  const c=surface.getContext('2d',{alpha:false});
  function resolution(scale){
    scale=max(.55,min(1,scale));
    const w=round(W*scale),h=round(H*scale);
    if(surface.width===w&&surface.height===h)return;
    surface.width=w;surface.height=h;
    c.setTransform(w/W,0,0,h/H,0,0);c.imageSmoothingQuality='low';
  }
  function scroll(img,t,speed,y,width,height,op,offset=0){
    const off=round(((t*speed+offset)%width+width)%width);
    c.globalAlpha=unit(op);
    c.drawImage(img,off-width,y,width,height);
    if(off<W)c.drawImage(img,off,y,width,height);
    c.globalAlpha=1;
  }
  function shine(tex,x,y,w,h,op) {
    c.globalAlpha=unit(op);c.drawImage(tex,x-w,y-h,2*w,2*h);c.globalAlpha=1;
  }
  function specks(t,amount,fore){
    c.save();c.globalCompositeOperation='screen';
    for(const {x,y,z,v,r,p,s} of pollen){
      if(fore!==(z>.76))continue;
      const xt=(x+t*v*z+13*sin(t*.61+p))%1800-55;
      const yt=y+18*sin(.34*t*s+p)+13*sin(.86*t+p)+27*cos(.23*t*s+p)+28*sin(.09*t+p);
      const pulse=.5+.5*sin(t*s*1.5+p);
      shine(point,xt,yt,r,r,smooth(0,1,pulse)*(.13+.82*z)*amount);
    }
    c.restore();
  }
  function falling(t,amt) {
    c.save();
    for(const {x,y,z,p,v}of leaves) {
      const h=(y+t*v*z*.74)%510,px=(x+t*v*1.47+33*sin(t*1.33+p))%1860-92;
      const py=458+h+6*cos(t*1.6+p);
      const s=7*z;c.globalAlpha=unit(.62*z*smooth(30,150,h)*smooth(505,421,h)*amt);
      c.save();c.translate(px,py);c.rotate(.43+.8*sin(2*t*z+p)+.39*sin(3.1*t+p));
      c.scale(s,s*(.16+.84*abs(cos(2.32*t*z+p))));
      c.beginPath();c.moveTo(-1,0);c.bezierCurveTo(-.3,-.63,.36,-.6,1,.13);
      c.bezierCurveTo(.37,.31,-.2,.6,-1,0);c.fillStyle=p>4.4?'#bbad61':'#606235';c.fill();c.restore();
    }
    c.restore();
  }

  // Travelling gusts couple the trees, grasses and buds. Each stem has
  // its own phase lag and high-frequency response; roots stay planted.
  function wind(t,x) {
    const u=t-x*.0024;
    return .59*sin(1.19*u+.4*sin(.48*u))+.23*sin(2.05*u+.5)+.18*sin(.63*u+1.2);
  }
  function sway(nodes,t,amount,inset=0) {
    for(const n of nodes) {
      const k=n.phase,t1=t*n.speed;
      const gust=wind(t,n.px),ripple=.21*sin(t1*2.76+k)+.092*sin(4.1*t1+k)+.062*sin(t1*5.21+3.1*k);
      n.a=n.power*(gust+ripple)*amount;
      n.dx=0;n.dy=0;
      if(n===cutLeaf||n===darkLeaf||n===floating) {
        const drift=n===cutLeaf?16:n===darkLeaf?11:6;
        n.dx=amount*drift*(.72*sin(t1*.9+k)+.28*sin(t1*2.3));
        n.dy=amount*drift*(.9*cos(t1*1.12+k)+.33*sin(t1*2.8));
      }
      const mobileShift=inset===0?0:(n.px<400?inset:-inset);
      if(inset>0&&n.y+n.h>=940)n.dy+=35;
      if(inset>0&&n===leftBud)n.dy+=59;
      n.dx+=mobileShift;
      c.save();c.translate(n.px+n.dx,n.py+n.dy);c.rotate(n.a);
      c.drawImage(n.img,n.x-n.px,n.y-n.py);
      c.restore();
    }
  }
  function atTip(n,x,y){
    const u=x-n.px,v=y-n.py;
    return [n.px+n.dx+u*cos(n.a)-v*sin(n.a),n.py+n.dy+v*cos(n.a)+u*sin(n.a)];
  }
  function draw(t,motion=1,inset=0) {
    const fade=smooth(0,.95,t)*motion;
    const near=motion*(82*sin(.073*t)+22*sin(.124*t)),far=motion*(69*sin(.071*t)+14*sin(.116*t));
    c.globalAlpha=1;
    c.drawImage(nearCloud,near-175,325+motion*(3*sin(.37*t)+1.8*sin(.23*t)));
    c.drawImage(farCloud,far-165,-5+5*cos(.25*t));
    // Dappled shadow on the upper sky, lit steam above the banks.
    scroll(upper,t,33,-121+15*sin(.31*t),2150,575,.195*fade,158);
    scroll(vapor,t,22,-125+33*sin(.176*t),1886,554,.089*fade,1095);
    scroll(stratus,t,14,124+13*sin(.29*t),2005,381,.109*fade,384);
    c.globalAlpha=unit(fade*(.24+.19*sin(.83*t)+.08*cos(.58*t)));
    c.drawImage(rays,-20+45*sin(.32*t),5,1740,670);c.globalAlpha=1;
    c.globalCompositeOperation='screen';
    shine(light,214+54*sin(.3*t),345,425,243,fade*(.16+.101*sin(.64*t)));
    shine(light,1555+38*cos(.25*t),291,355,292,fade*(.19+.12*cos(.71*t)));
    c.globalCompositeOperation='source-over';
    c.drawImage(land,0,443);
    scroll(stratus,t,12.5,445+10*sin(t*.32),2001,239,.108*fade,909);
    scroll(valley,t,20,498+7*cos(.53*t),1860,257,.44*fade,523);
    scroll(glade,t,26,622+13*sin(.39*t),1930,265,.18*fade,394);
    sway(trees,t,fade);
    scroll(valley,t,31,618+14*sin(.27*t),1720,247,.305*fade,1194);
    scroll(stratus,t,18,714+12*cos(t*.4),1778,155,.118*fade,315);
    scroll(vapor,t,26,784+6*sin(.62*t),1931,124,.23*fade,134);
    c.globalCompositeOperation='screen';
    shine(light,855+104*sin(.34*t),765+24*sin(.29*t),465,136,fade*(.27+.12*sin(.82*t)));
    c.globalCompositeOperation='source-over';
    specks(t,fade,false);
    sway(grass,t,fade);
    falling(t,fade);
    sway(blooms,t,fade,inset);
    c.globalCompositeOperation='screen';
    for(let i=0;i<heads.length;i++){
      const [n,x,y,r]=heads[i],p=atTip(n,x,y);
      const amp=fade*(.41+.22*cos(1.4*t+i*1.36)+.084*sin(2.5*t+i*1.8));
      shine(lamp,p[0],p[1],r,r,amp);
      shine(light,p[0],p[1],r*1.6,r*1.4,amp*.4);
    }
    c.globalCompositeOperation='source-over';
    specks(t,fade,true);
  }
  return {draw,ui,resolution};
}

(function(){
  'use strict';
  const $=id=>document.getElementById(id),root=document.body,poster=$('cover'),world=$('world'),view=$('view'),hud=$('hud');
  const {min,max,sin,cos,PI}=Math;
  const els={}, settings=$('settings');
  let loading=true,engine,t=0,prev=0,paused=false,frameHandle=0,hidden=false,tipTimer,visibleWidth=1672;
  let clockStamp='',eqActive=true,lastMeter=-1,phase=0;
  let windStrength=1,motionSpeed=1,resizeFrame=0,lastVisual=0,frameDue=0;
  let renderQuality=1,qualityCeiling=1,renderCost=0,renderSamples=0,qualityAt=0;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const weekdayFormat=new Intl.DateTimeFormat('en-GB',{weekday:'long'}),dayFormat=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long'});
  const W=1672,H=941;
  const controls={gear:'Friends',play:'Choose a game mode',time:'Toggle local time',home:'Home',profile:'Profile',ranks:'Leaderboards',clans:'Clans',bell:'Notifications',avatar:'User profile'};
  const labels={brand:'Medvale',profile:'Profile',ranks:'Leaderboards',clans:'Clans',bell:'Notifications',avatar:'User avatar',title:'Medvale, Clinical Conquest',date:'Sunday, 13 December'};
  function message(text,ms=2100) {
    clearTimeout(tipTimer);$('tip').textContent=text;$('tip').classList.add('visible');
    tipTimer=setTimeout(()=>$('tip').classList.remove('visible'),ms);
  }
  function createUI() {
    const ui=engine.ui;
    const meter=document.createElement('canvas');meter.width=493;meter.height=45;
    ui.meter={img:meter,x:100,y:849,w:493,h:45};
    for(const [key,piece] of Object.entries(ui)){
      const el=document.createElement(controls[key]?'button':'div');els[key]=el;
      el.id=key;el.className='piece'+(controls[key]?' click':'');
      if(controls[key]){
        el.title=controls[key];el.setAttribute('aria-label',controls[key]);
      }else if(labels[key]){el.setAttribute('role','img');el.setAttribute('aria-label',labels[key])}
      el.append(piece.img);hud.append(el);
    }

    const navArt={brand:['Medvale','<path d="M12 3v19M12 5C8 1 5 5 1 4c1 4 5 5 9 4m2-3c4-4 7 0 11-1-1 4-5 5-9 4M12 9c-8-4-9 4-2 5s7 6 2 7m0-12c8-4 9 4 2 5s-7 6-2 7"/><circle cx="12" cy="2" r="1" fill="currentColor"/>'],home:['Home','<path d="m2 11 10-9 10 9-3 0v10h-5v-7h-4v7H5V11Z" fill="currentColor" stroke="none"/>'],profile:['Profile','<circle cx="12" cy="6.5" r="3.5"/><path d="M4 21v-3a8 8 0 0 1 16 0v3Z"/>'],ranks:['Leaderboards','<path d="M8 21h8m-4-4v4M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4"/>'],clans:['Clans','<circle cx="10" cy="7" r="3.5"/><path d="M3 21v-3a7 7 0 0 1 14 0v3ZM17 4a4 4 0 0 1 0 8m2 2a5 5 0 0 1 3 5v2h-3"/>'],gear:['','<circle cx="8.5" cy="6.5" r="3.2"/><path d="M2 21v-3a6.5 6.5 0 0 1 13 0v3ZM16 3.5a3.2 3.2 0 0 1 0 6.4m1 4a5.5 5.5 0 0 1 5 5.5V21h-4"/>'],bell:['','<path d="M18 8a6 6 0 0 0-12 0v5l-2 4h16l-2-4ZM10 20a2 2 0 0 0 4 0M12 2V1"/>']};
    for(const [key,[label,path]] of Object.entries(navArt)){const e=els[key];e.classList.add('nav-live');e.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>${label?`<span>${label}</span>`:''}`;}
    const titleCanvas=els.title.querySelector('canvas');
    if(titleCanvas){const cutY=Math.round(titleCanvas.height*0.79);titleCanvas.getContext('2d').clearRect(0,cutY,titleCanvas.width,titleCanvas.height-cutY);}
    const subtitle=document.createElement('span');subtitle.className='clinical-subtitle';subtitle.setAttribute('aria-hidden','true');subtitle.textContent='Clinical Conquest.';els.title.append(subtitle);
    $('close').onclick=()=>toggleSettings(false);
    $('home').onclick=()=>{
      t=0;phase=0;$('speed').value=100;$('wind').value=100;$('local').checked=true;
      setHidden(false);toggleSettings(false);setPaused(false);paint();
    };
    $('play').innerHTML='<svg viewBox="0 0 342 152" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>\n<linearGradient id="playFace" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffad3"/><stop offset=".55" stop-color="#fff6c5"/><stop offset="1" stop-color="#e5d9a2"/></linearGradient>\n<linearGradient id="playRim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffffdf"/><stop offset=".38" stop-color="#b0b37c"/><stop offset=".68" stop-color="#ffffd2"/><stop offset="1" stop-color="#777e50"/></linearGradient>\n<linearGradient id="playLeaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c6ca89"/><stop offset=".45" stop-color="#7f8c50"/><stop offset="1" stop-color="#4a5730"/></linearGradient>\n<filter id="playGlow" x="-30%" y="-50%" width="160%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#4c5532" flood-opacity=".6"/><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#fffbc4" flood-opacity=".8"/></filter>\n<g id="playSprig" fill="url(#playLeaf)" stroke="#f0efbf" stroke-width=".8"><path d="M18 82Q34 115 77 121" fill="none" stroke="#6c7949" stroke-width="2"/><path d="M30 101Q6 104 5 88Q22 82 30 101Z M41 109Q21 87 33 75Q45 88 41 109Z M48 113Q28 111 21 101Q38 98 48 113Z M59 118Q46 100 55 91Q68 104 59 118Z M71 121Q50 125 42 115Q58 110 71 121Z"/></g>\n<g id="playFinial" fill="url(#playLeaf)" stroke="#fffbd7" stroke-width="1.4"><path d="M0-21Q-15-7 0 3Q15-7 0-21Z M-24-4Q-11-13 0 3Q-14 10-24-4Z M24-4Q11-13 0 3Q14 10 24-4Z M0 3Q-10 10 0 21Q10 10 0 3Z"/></g></defs>\n<g filter="url(#playGlow)"><rect x="34" y="27" width="274" height="101" rx="50" fill="url(#playRim)" stroke="#ffffdc" stroke-width="2"/><rect x="40" y="33" width="262" height="88" rx="44" fill="url(#playFace)" stroke="#77805a" stroke-width="2"/><path d="M60 53Q66 41 86 41H144M198 41H256Q276 41 282 53M60 104Q66 114 86 114H144M198 114H256Q276 114 282 104" fill="none" stroke="#a2a276" stroke-width="1.3"/><path d="M101 63Q101 60 104 62L131 77Q134 79 131 81L104 97Q101 99 101 95Z" fill="url(#playLeaf)"/><text x="145" y="91" font-family="Georgia, Times New Roman, serif" font-weight="600" font-size="35" letter-spacing="3.4" fill="#393d27">PLAY</text><use href="#playSprig" transform="translate(20 1)"/><use href="#playSprig" transform="translate(322 1) scale(-1 1)"/><use href="#playFinial" transform="translate(171 26) scale(.75)"/><use href="#playFinial" transform="translate(171 127) rotate(180) scale(.75)"/></g></svg>';
    const quote=document.createElement('div');quote.id='clockQuote';quote.textContent='“Dream big. Build more.”';hud.append(quote);

    $('avatar').onclick=()=>openPopup('profilePopup',$('avatar'));
    $('avatar').setAttribute('aria-controls','profilePopup');
    $('avatar').setAttribute('aria-expanded','false');
    const reset=$('home').onclick;
    $('home').onclick=()=>currentPage==='home'?reset():routePage('home');
    $('home').setAttribute('aria-current','page');
    const card=$('dashboard').querySelector('.player-card');
    card.setAttribute('role','button');
    card.tabIndex=0;
    card.style.cursor='pointer';
    card.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){ e.preventDefault(); card.click(); }
    };
    document.querySelector('[data-panel="motion"]').onclick=()=>toggleSettings(true);
    // Keep the three hidden illustrations off the initial loading path.
    // Start them on intent so they can load during the wind transition.
    function warmModeArt() {
      for (const image of $('modePage').querySelectorAll('img[loading="lazy"]')) {
        image.loading = 'eager';
      }
    }
    $('play').addEventListener('pointerenter', warmModeArt, { once: true });
    $('play').addEventListener('focus', warmModeArt, { once: true });
    $('play').onclick=()=>{ warmModeArt(); routePage('modes'); };
    $('play').setAttribute('aria-controls','modePage');
    bindNewsCarousel();
    $('time').onclick=()=>{$('local').checked=!$('local').checked;syncClock()};
    $('local').onchange=syncClock;
    $('pause').onclick=()=>setPaused(!paused);
    $('full').onclick=fullScreen;
    $('wind').oninput=()=>{windStrength=+$('wind').value/100;paint()};
    $('speed').oninput=()=>{motionSpeed=+$('speed').value/100};
    $('gear').title='Friends';$('gear').setAttribute('aria-label','Friends');
    bindAudio();
    syncClock();
  }

  function layout() {
    const w=world.clientWidth,h=world.clientHeight,ratio=w/h;
    const sx=w/W,sy=h/H;
    const compact=ratio<1.15;
    const worldWidth=max(w,h*1.32);
    view.style.width=worldWidth+'px';visibleWidth=w/worldWidth*W;
    qualityCeiling=max(.65,min(1,Math.max(worldWidth/W,h/H)*Math.min(devicePixelRatio||1,1.35)));
    renderQuality=min(renderQuality,qualityCeiling);engine.resolution(renderQuality);
    function place(k,scale,left,top,display=true){
      const v=engine.ui[k],el=els[k];
      const l=left==null?scale*v.x:left,b=top==null?scale*v.y:top;
      Object.assign(el.style,{width:v.w*scale+'px',height:v.h*scale+'px',left:l+'px',top:b+'px',display:display?'block':'none'});
    }
    const navSize=compact?min(w/610,h/1010):min(sy*1.07,sx*1.19,max(sx,sy));
    for(const key of ['brand','home','profile','ranks','clans','gear','bell','avatar']){
      const part=engine.ui[key];
      const x=part.x<800?part.x*navSize:w-(W-part.x)*navSize;
      place(key,navSize,x,part.y*navSize+(compact?h*.014:0),!compact||!['profile','ranks','clans'].includes(key));
       if(els[key].classList.contains('nav-live'))els[key].style.fontSize=(key==='brand'?25:19)*navSize+'px';
    }
    // Align every navigation control to the Medvale brand's vertical centre.
    const navMid=(engine.ui.brand.y+engine.ui.brand.h/2)*navSize+(compact?h*.014:0);
    for(const key of ['home','profile','ranks','clans','gear','bell','avatar']){
      els[key].style.top=(navMid-engine.ui[key].h*navSize/2)+'px';
    }
    const dash=$('dashboard'),quote=$('clockQuote');
    function playAt(width,y){Object.assign(els.play.style,{left:(w-width)/2+'px',top:y-width*152/342/2+'px',width:width+'px',height:width*152/342+'px',display:'block'})}
    function quoteAt(left,top,width,scale){Object.assign(quote.style,{left:left+'px',top:top+'px',width:width+'px',fontSize:21*scale+'px'})}
    if(compact){
      const a=min(w/800,h/1450);place('title',a,(w-552*a)/2,h*.065);
      const ct=min(w/540,h/1360);place('time',ct,(w-324*ct)/2,h*.255-62*ct);place('date',ct,(w-349*ct)/2,h*.255+62*ct);quoteAt((w-349*ct)/2,h*.255+100*ct,349*ct,ct);
      playAt(min(w*.65,h*.31),h*.453);
      const u=min(w/615,h/1200),mx=(w-531*u)/2;place('music',u,mx,h*.985-197*u);place('meter',u,mx+20*u,h*.985-91*u);
      const d=min(w*.90/396,1);Object.assign(dash.style,{left:(w-396*d)/2+'px',top:h*.53+'px',transform:'scale('+d+')',maxHeight:(h*.295/d)+'px',overflowY:'auto'});
    } else {
      const a=min(sy,sx*1.1);place('title',a,w/2-275*a,24*a);
      const ct=min(sx*1.12,sy);const clockX=w*.085;place('time',ct,clockX,381*sy-64*ct);place('date',ct,clockX+(324-349)*ct/2,381*sy+65*ct);quoteAt(clockX+(324-349)*ct/2,381*sy+106*ct,349*ct,ct);
      playAt(min(w*.30,h*.48),h*.615);
      const ds=min(sy,sx*1.16);place('music',ds,80*sx,h-244*ds);place('meter',ds,80*sx+20*ds,h-138*ds);
      Object.assign(dash.style,{maxHeight:'none',overflowY:'visible'});const d=min(w*.265/396,h*.755/max(1,dash.offsetHeight));Object.assign(dash.style,{left:w-396*d-w*.035+'px',top:h*.205+'px',transform:'scale('+d+')'});
    }
    els.music.style.setProperty('--music-font',(22*parseFloat(els.music.style.width)/531)+'px');
    els.title.style.setProperty('--subtitle-size',(26*parseFloat(els.title.style.width)/552)+'px');
    if(els.date)els.date.style.fontSize=(19*(parseFloat(els.date.style.width)/349))+'px';
    positionOpenPopup();positionLibrary();
    if(!loading)paint();
  }

  // Use the original clock unless the viewer chooses the device's time.
  const digit=[
    'M30 4C-4 4 -5 90 30 90C65 90 64 4 30 4Z',
    'M9 21L35 4L35 89',
    'M5 22C10 -6 54 -2 54 23C54 45 23 64 4 89L56 89',
    'M4 20C9 -5 52 -1 52 22C52 39 39 45 23 45C40 44 56 51 56 68C56 96 8 99 4 74',
    'M44 90V4L3 63H57',
    'M53 5H12L7 44C27 26 56 38 56 62C56 96 11 100 4 75',
    'M51 13C39 -4 9 0 5 40C-1 95 34 97 49 82C65 66 53 34 30 37C15 38 6 47 6 61',
    'M3 5H56L18 89',
    'M30 45C0 45 0 4 30 4C60 4 60 45 30 45C-5 45 -5 90 30 90C65 90 65 45 30 45Z',
    'M8 80C19 96 48 95 54 55C60 -2 25 -2 10 12C-5 31 6 58 29 57C44 56 54 48 54 32'
  ];
  let face,calendar;
  function syncClock(){
    const d=new Date(),local=$('local').checked,ns=local?d.toTimeString().slice(0,5):'13:58';
    const label=local?(weekdayFormat.format(d)+', '+dayFormat.format(d)).toUpperCase():'SUNDAY, 13 DECEMBER';
    const stamp=ns+label;if(clockStamp===stamp)return;clockStamp=stamp;
    $('time').innerHTML=`<svg viewBox="0 0 324 124" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block" aria-hidden="true"><g fill="none" stroke="#292f2f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${[[0,8],[1,76],[3,178],[4,250]].map(([i,x])=>`<path transform="translate(${x} 15) scale(1.02 1.07)" d="${digit[ns[i]]}"/>`).join('')}</g><g fill="#292f2f"><circle cx="154" cy="42" r="5.5"/><circle cx="154" cy="87" r="5.5"/></g></svg>`;
    $('date').textContent=label;
    $('time').setAttribute('aria-label',ns+'. Toggle local time');$('time').title=local?'Show the original clock':'Use local time';$('date').setAttribute('aria-label',label);
  }
  const xs=[10.5,20.5,30,39,48.5,58,67,76.5,85.5,94.5,102.5,112,121.5,130.5,139.5,148.5,158.5,167.5,176.5,186.5,195.5,205.5,214.5,223.5,233,242.5,251.5,261.5,271.5,280.5,290,299.5,309,318.5,327.5,336.5,344.5,353.5,362.5,372,381.5,390.5,400.5,409.5,419.5,429.5,438.5,448,456.5,465.5,473,481.5];
  const heights=[17,22,28,25,20,18,20,16,12,10,8,8,9,9,15,19,27,26,16,17,22,21,19,17,12,13,18,19,24,19,14,11,10,9,7,6,6,8,14,18,25,28,18,15,21,17,17,22,19,15,12,13];
  function meter(){
    if(hidden||lastMeter===phase)return;
    lastMeter=phase;
    const c=engine.ui.meter.img.getContext('2d');
    c.clearRect(0,0,493,45);c.strokeStyle='#242c31';c.lineWidth=4.65;c.lineCap='round';
    const blend=min(1,t*1.72);
    if(analyser&&!audio.paused)analyser.getByteFrequencyData(spectrum);
    c.beginPath();
    for(let i=0;i<xs.length;i++){
      const v=phase,k=xs[i],wave=.52+.23*cos(i*.33-3.07*v-.84)+.18*sin(.63*i-3.75*v)+.13*sin(.87*i+4.2*v)+.09*cos(i*1.95+6.15*v);
      const live=analyser&&!audio.paused;
      const h=live?6+29*spectrum[1+Math.floor(2.5*i)]/255:5.9+24*max(0,wave)+sin(v*9+i)*1.7;
      const hh=max(5.5,heights[i]+(h-heights[i])*blend);
      c.moveTo(k,36.8);c.lineTo(k,41.2-hh);
    }
    c.stroke();
  }

  // Local music library. Audio is stored only in this browser, when IndexedDB is available.
  const audio=new Audio();
  let tracks=[],current=0,loop=false,shuffle=false,analyser,spectrum,ac,srcURL;
  let musicCopy, libraryDB=null, libraryDirty=false, libraryReady=false;
  let playlists=[{id:'main',name:'My playlist',songs:[]}], selectedPlaylist='main', activePlaylist=null;
  function videoId(value) {
    try {
      const input = value.trim();
      const url = new URL(/^https?:\/\//i.test(input) ? input : 'https://' + input);
      if (url.username || url.password || url.port) return null;
      const host = url.hostname.replace(/^www\./, '');
      const path = url.pathname.replace(/\/$/, '');
      let id;
      if (host === 'youtu.be') id = path.slice(1);
      else if (['youtube.com', 'music.youtube.com', 'm.youtube.com'].includes(host)) {
        id = path === '/watch' ? url.searchParams.get('v') : path.match(/^\/(?:shorts|live|embed)\/([^/]+)$/)?.[1];
      }
      return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    } catch { return null; }
  }
  let youtubeAPI, player, generation = 0, playing = false;
  function loadYouTube() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (!youtubeAPI) youtubeAPI = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const timer = setTimeout(() => { script.remove(); reject(); }, 15000);
      window.onYouTubeIframeAPIReady = () => { clearTimeout(timer); resolve(window.YT); };
      script.onerror = () => { clearTimeout(timer); script.remove(); reject(); };
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.append(script);
    }).catch(() => { youtubeAPI = null; throw new Error('YouTube unavailable'); });
    return youtubeAPI;
  }
  function stopMedia() {
    generation++;
    player?.destroy();
    player = null;
    $('videoPanel').hidden = true;
    $('videoMount').replaceChildren();
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    if (srcURL) URL.revokeObjectURL(srcURL);
    srcURL = null;
  }
  function clearSelection() {
    stopMedia();
    activePlaylist = null;
    tracks = [];
    current = 0;
    transport(false);
  }
  async function playVideo(id) {
    const ticket = generation;
    closeLibrary();
    $('videoPanel').hidden = false;
    $('videoLink').href = 'https://www.youtube.com/watch?v=' + id;
    $('videoMount').textContent = 'Loading YouTube…';
    const fail = () => {
      if (generation !== ticket) return;
      player?.destroy();
      player = null;
      transport(false);
      $('videoMount').textContent = 'Cannot play this video here. Try opening it on YouTube.';
    };
    try {
      const yt = await loadYouTube();
      if (generation !== ticket) return;
      const mount = document.createElement('div');
      $('videoMount').replaceChildren(mount);
      player = new yt.Player(mount, {
        width: '100%', height: '100%', videoId: id,
        playerVars: { playsinline: 1, origin: window.origin },
        events: {
          onReady({ target }) {
            if (generation !== ticket) return;
            const song = tracks[current];
            const title = target.getVideoData?.().title;
            if (!song.name && title) { song.name = title; saveLibrary(); transport(false); }
            target.playVideo();
          },
          onStateChange({ data, target }) {
            if (generation !== ticket) return;
            if (data === yt.PlayerState.PLAYING) transport(true);
            if (data === yt.PlayerState.PAUSED) transport(false);
            if (data === yt.PlayerState.ENDED) {
              if (loop) target.playVideo();
              else if (!shuffle && current === tracks.length - 1) transport(false);
              else step(1);
            }
          },
          onError: fail,
        },
      });
    } catch { fail(); }
  }
  function addVideo(event) {
    event.preventDefault();
    const id = videoId($('youtubeLink').value);
    const list = selectedList();
    const error = $('youtubeError');
    if (!id) { error.textContent = 'Paste a link to a single YouTube video.'; return; }
    if (list.songs.some(s => s.youtube === id)) { error.textContent = 'Already in this playlist.'; return; }
    list.songs.push({ youtube: id, name: $('youtubeTitle').value.trim() });
    error.textContent = '';
    event.currentTarget.reset();
    $('youtubeAdd').open = false;
    renderLibrary();
    saveLibrary();
  }
  const trackName=f=>f?.youtube ? (f.name || "YouTube · " + f.youtube) : f?.name?.replace(/\.[^.]+$/,'')||'Untitled audio';
  const selectedList=()=>playlists.find(p=>p.id===selectedPlaylist)||playlists[0];
  const activeList=()=>playlists.find(p=>p.id===activePlaylist);
  function button(key,text,action){
    const b=document.createElement('button');b.id=key;b.className='hit';b.type='button';
    b.title=text;b.setAttribute('aria-label',text);b.onclick=e=>{e.stopPropagation();action()};$('music').append(b);return b;
  }
  function transport(active){
    playing=active;
    eqActive=active||!tracks.length;
    const g=engine.ui.music.img.getContext('2d');
    g.globalCompositeOperation='source-over';g.clearRect(0,0,531,152);g.drawImage(musicCopy,0,0);
    // Remove the rasterized sample song title and draw the current title as live text.
    g.drawImage(musicCopy,380,9,91,67,169,9,350,67);
    $('musicTrackName').textContent=tracks.length?trackName(tracks[current]):'Choose a playlist';
    $('musicTrackInfo').textContent=tracks.length?(activeList()?.name||'Local audio')+' · '+(current+1)+' / '+tracks.length:'Music library · Add songs';
    if(!active){
      g.drawImage(musicCopy,360,84,22,38,331,84,29,38);
      g.beginPath();g.moveTo(338,93);g.lineTo(355,104);g.lineTo(338,115);g.closePath();g.fillStyle='#ffffe8';g.fill();
    }
    const label=tracks.length?(active?'Pause audio':'Resume audio'):'Choose music';
    $('toggleMeter').title=label;$('toggleMeter').setAttribute('aria-label',label);
    if(libraryOpen)renderLibrary();
  }
  function playAudio(){
    if(!ac&&window.AudioContext){try{ac=new AudioContext();analyser=ac.createAnalyser();analyser.fftSize=512;spectrum=new Uint8Array(analyser.frequencyBinCount);const source=ac.createMediaElementSource(audio);source.connect(analyser);analyser.connect(ac.destination)}catch(e){analyser=null}}
    if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});
    const ticket = generation;
    audio.play().then(()=>{ if(ticket===generation) transport(true); }).catch(err=>{if(ticket===generation && err.name!=='AbortError'){transport(false);$('libraryStatus').textContent='This audio file could not be played.';message('Please choose a supported audio file.')}});
  }
  function choose(index){
    if(!tracks.length){openLibrary();return}
    current=(index+tracks.length)%tracks.length;
    stopMedia();
    transport(false);
    if (tracks[current].youtube) { playVideo(tracks[current].youtube); return; }
    srcURL=URL.createObjectURL(tracks[current]);audio.src=srcURL;playAudio();
  }
  function step(direction){
    if(!tracks.length){openLibrary();return}
    const next=shuffle&&tracks.length>1?1+Math.floor(Math.random()*(tracks.length-1)):1;choose(current+direction*next);
  }
  function playList(p,index=0){if(!p.songs.length)return;activePlaylist=p.id;tracks=p.songs;choose(index);renderLibrary()}
  let libraryOpen=false,drawerTimer=0;
  function animateDrawer(open){
    const drawer=$('musicDrawer');clearTimeout(drawerTimer);
    drawer.classList.add('moving');drawer.classList.toggle('is-open',open);
    drawerTimer=setTimeout(()=>drawer.classList.remove('moving'),400);
  }
  function positionLibrary(){
    if(!libraryOpen)return;
    const player=$('music'), panel=$('musicDrawer'), box=player.getBoundingClientRect(), bounds=world.getBoundingClientRect();
    const available=Math.max(0,box.top-bounds.top-64);
    Object.assign(panel.style,{left:(box.left-bounds.left)+'px',width:box.width+'px',bottom:(bounds.bottom-box.top-1)+'px',maxHeight:available+'px'});
  }
  function closeLibrary(restoreFocus=false){
    if(!libraryOpen)return;
    libraryOpen=false;const panel=$('musicLibrary');panel.classList.remove('is-open');animateDrawer(false);panel.inert=true;panel.setAttribute('aria-hidden','true');$('music').classList.remove('library-expanded');$('selectTrack').setAttribute('aria-expanded','false');$('music').title='Expand music library';if(restoreFocus)$('selectTrack').focus({preventScroll:true});
  }
  function openLibrary(){
    if(libraryOpen)return;
    closePopups();toggleSettings(false);if(activePlaylist)selectedPlaylist=activePlaylist;renderLibrary();libraryOpen=true;positionLibrary();const panel=$('musicLibrary');panel.inert=false;panel.setAttribute('aria-hidden','false');panel.classList.add('is-open');animateDrawer(true);$('music').classList.add('library-expanded');$('selectTrack').setAttribute('aria-expanded','true');$('music').title='Collapse music library';
  }
  function toggleLibrary(){if(libraryOpen)closeLibrary();else openLibrary()}
  function saveLibrary(){
    libraryDirty=true;if(!libraryDB)return;
    try{const tx=libraryDB.transaction('library','readwrite');tx.objectStore('library').put({playlists,selectedPlaylist},'state');tx.oncomplete=()=>{$('libraryStatus').textContent='Playlists saved on this device.'};tx.onerror=()=>{$('libraryStatus').textContent='Storage unavailable. Songs remain available in this tab.'};tx.onabort=tx.onerror}catch(e){$('libraryStatus').textContent='Storage unavailable. Songs remain available in this tab.'}
  }
  function loadLibrary(){
    if(!window.indexedDB){libraryReady=true;$('libraryStatus').textContent='Songs stay in this tab only.';return}
    try{const request=indexedDB.open('medvale-music-library',1);request.onupgradeneeded=()=>request.result.createObjectStore('library');request.onerror=()=>{libraryReady=true;$('libraryStatus').textContent='Local storage unavailable. Songs stay in this tab.'};request.onsuccess=()=>{libraryDB=request.result;const q=libraryDB.transaction('library').objectStore('library').get('state');q.onsuccess=()=>{if(!libraryDirty&&q.result?.playlists?.length){playlists=q.result.playlists;selectedPlaylist=q.result.selectedPlaylist||playlists[0].id}else if(libraryDirty)saveLibrary();libraryReady=true;renderLibrary()};q.onerror=()=>{libraryReady=true}}}catch(e){libraryReady=true}
  }
  function renderLibrary(){
    const p=selectedList(),side=$('libraryPlaylists'),songs=$('librarySongs');if(!p)return;
    side.replaceChildren();for(const item of playlists){const b=document.createElement('button');b.type='button';b.className='library-playlist';b.setAttribute('aria-pressed',String(item.id===p.id));const icon=document.createElement('span');icon.textContent='♫';icon.style.flex='none';const name=document.createElement('span');name.textContent=item.name;const count=document.createElement('small');count.textContent=item.songs.length;b.append(icon,name,count);b.onclick=()=>{selectedPlaylist=item.id;renderLibrary();saveLibrary()};side.append(b)}
    $('libraryHeading').textContent=p.name;$('playPlaylist').disabled=!p.songs.length;songs.replaceChildren();
    if(!p.songs.length){const empty=document.createElement('div');empty.className='library-empty';empty.textContent='No songs yet. Add an audio file or a YouTube link.';songs.append(empty)}
    p.songs.forEach((file,i)=>{const row=document.createElement('div');row.className='library-song';const on=activePlaylist===p.id&&current===i;row.setAttribute('aria-current',String(on));const play=document.createElement('button');play.type='button';play.className='library-song-play';play.setAttribute('aria-label','Play '+trackName(file));const icon=document.createElement('span');icon.textContent=on&&playing?'♫':'▶';const name=document.createElement('span');name.textContent=trackName(file);play.append(icon,name);play.onclick=()=>playList(p,i);const remove=document.createElement('button');remove.type='button';remove.className='library-song-remove';remove.textContent='×';remove.setAttribute('aria-label','Remove '+trackName(file));remove.onclick=()=>{if(activePlaylist===p.id){if(i===current){clearSelection()}else if(i<current)current--}p.songs.splice(i,1);renderLibrary();saveLibrary()};row.append(play,remove);songs.append(row)});
    $('libraryNowPlaying').textContent=tracks.length?(!playing?'Selected: ':'Playing: ')+trackName(tracks[current]):'Nothing playing';
  }
  function bindAudio(){
    musicCopy=document.createElement('canvas');musicCopy.width=531;musicCopy.height=152;musicCopy.getContext('2d').drawImage(engine.ui.music.img,0,0);
    const label=document.createElement('div');label.className='music-label';label.innerHTML='<strong id="musicTrackName"></strong><small id="musicTrackInfo"></small>';$('music').append(label);
    $('music').onclick=toggleLibrary;$('music').title='Expand music library';
    const select=button('selectTrack','Expand or collapse playlists',toggleLibrary);select.setAttribute('aria-expanded','false');select.setAttribute('aria-controls','musicLibrary');
    button('shuffle','Shuffle playlist',()=>{shuffle=!shuffle;$('shuffle').classList.toggle('engaged',shuffle);$('shuffle').setAttribute('aria-pressed',String(shuffle))});
    button('prev','Previous track',()=>step(-1));
    button('toggleMeter','Choose music',()=>{if(!tracks.length)openLibrary();else if(tracks[current].youtube){
      if (!player?.playVideo) choose(current);
      else if (playing) player.pauseVideo();
      else player.playVideo();
    }else if(audio.paused)playAudio();else{audio.pause();transport(false)}});
    button('next','Next track',()=>step(1));
    button('repeat','Repeat track',()=>{loop=!loop;audio.loop=loop;$('repeat').classList.toggle('engaged',loop);$('repeat').setAttribute('aria-pressed',String(loop))});
    $('libraryClose').onclick=()=>closeLibrary(true);document.addEventListener('click',e=>{if(libraryOpen&&!e.composedPath().includes($('musicLibrary'))&&!e.composedPath().includes($('music'))&&e.target!==$('files'))closeLibrary()});
    $('playlistForm').onsubmit=e=>{e.preventDefault();const name=$('playlistName').value.trim();if(!name)return;const id='playlist-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);playlists.push({id,name,songs:[]});selectedPlaylist=id;$('playlistName').value='';renderLibrary();saveLibrary()};
    $('youtubeForm').onsubmit = addVideo;
    $('videoClose').onclick = clearSelection;
    $('youtubeLink').oninput = () => { $('youtubeError').textContent = ''; };
    $('addSongs').onclick=()=>$('files').click();$('playPlaylist').onclick=()=>playList(selectedList());
    $('files').onchange=()=>{const files=Array.from($('files').files).filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|ogg|m4a|aac|flac|opus|webm)$/i.test(f.name));if(files.length){selectedList().songs.push(...files);renderLibrary();saveLibrary()}$('files').value=''};
    audio.onended=()=>{if(!shuffle&&current===tracks.length-1)transport(false);else step(1)};
    transport(false);loadLibrary();
    $('logoutAction').onclick=()=>{closeLibrary();closePopups();toggleSettings(false);$('logoutDialog').showModal()};
    $('logoutClose').onclick=$('logoutCancel').onclick=()=>$('logoutDialog').close();
  }
  let activePopup=null,activeAnchor=null;

  const popupIds=['profilePopup'];
  function closePopups(){for(const id of popupIds)$(id).hidden=true;for(const id of ['bell','avatar','profile','ranks','clans','gear'])$(id)?.setAttribute('aria-expanded','false');activePopup=null;activeAnchor=null}
  function positionOpenPopup(){
    if(!activePopup)return;const panel=$(activePopup),w=world.clientWidth,h=world.clientHeight;
    const anchor=activeAnchor?.getBoundingClientRect(),width=min(w-24,activePopup==='notificationsPopup'?360:activePopup==='profilePopup'?345:382);
    const right=activePopup==='detailPopup'?w-20:anchor?anchor.right:w-20,left=max(12,min(w-width-12,right-width+18));
    const top=activePopup==='detailPopup'?max(70,min(h*.20,h-200)):max(54,(anchor?.bottom||45)+13);
    Object.assign(panel.style,{width:width+'px',left:left+'px',top:top+'px',maxHeight:(h-top-12)+'px'});
    panel.style.setProperty('--arrow',max(19,min(width-19,(anchor?(anchor.left+anchor.right)/2:right)-left))+'px');
  }
  function openPopup(id,anchor){
    const same=activePopup===id&&activeAnchor===anchor;closePopups();toggleSettings(false);if(same)return;
    activePopup=id;activeAnchor=anchor;$(id).hidden=false;anchor?.setAttribute('aria-expanded','true');positionOpenPopup();
  }
  let windTimer=0,windEnd=0,windRunning=false,windTarget=null;
  let currentPage='home';
  function routePage(next,update=true,animate=true){
    if(!['home','modes','profile','leaderboard'].includes(next))next='home';
    if(windRunning){if(next===windTarget||update)return;clearTimeout(windTimer);clearTimeout(windEnd);windRunning=false;windTarget=null;$('windTransition')?.classList.remove('active')}
    if(next===currentPage)return;
    closeLibrary();
    if(!animate||paused||matchMedia('(prefers-reduced-motion: reduce)').matches){commitPage(next,update);return}
    closePopups();toggleSettings(false);
    let veil=$('windTransition');if(!veil){veil=document.createElement('div');veil.id='windTransition';veil.setAttribute('aria-hidden','true');veil.innerHTML='<div class="wind-veil"></div>'+Array.from({length:8},(_,i)=>`<i class="wind-ribbon" style="--y:${i*10-8}%;--delay:${(i%4)*.025}s"></i>`).join('')+Array.from({length:22},(_,i)=>`<i class="wind-leaf" style="--y:${(i*37)%100}%;--size:${11+(i*13)%27}px;--delay:${(i%9)*.021}s;--rot:${i*43%360}deg;--drift:${(i%7-3)*34}px"></i>`).join('');world.append(veil)}
    windRunning=true;windTarget=next;veil.classList.toggle('reverse',next==='home');void veil.offsetWidth;veil.classList.add('active');
    windTimer=setTimeout(()=>commitPage(next,update),430);
    windEnd=setTimeout(()=>{veil.classList.remove('active');windRunning=false;windTarget=null},1280);
  }

  function commitPage(next){
    closePopups();toggleSettings(false);setHidden(false);
    currentPage=next;
    root.classList.toggle('mode-route',next==='modes');
    $('modePage').hidden=next!=='modes';
    for (const [page,id,nav,cls] of [['profile','profilePage','profile','profile-route'],['leaderboard','rankPage','ranks','rank-route']]) {
      const active = page === next;
      root.classList.toggle(cls, active);
      $(id).hidden = !active;
      if (active) { $(id).scrollTop=0; $(nav).setAttribute('aria-current','page'); }
      else $(nav).removeAttribute('aria-current');
    }
    if (next==='home'||next==='modes') $('home').setAttribute('aria-current','page');
    else $('home').removeAttribute('aria-current');
  }
  function bindNewsCarousel(){
    const carousel=$('newsCarousel'),dots=$('newsDots'),rows=[...carousel.querySelectorAll('.news-row')],buttons=[...dots.querySelectorAll('button')];
    let current=0,timer=0;
    function schedule(){clearTimeout(timer);timer=setTimeout(()=>{if(!document.hidden&&currentPage==='home'&&!hidden&&!paused&&!carousel.matches(':hover')&&!carousel.contains(document.activeElement)&&!activePopup)select(current+1);else schedule()},5000)}
    function select(index){
      const count=buttons.filter(button=>!button.hidden).length;
      current=(index+count)%count;rows.forEach((row,i)=>{row.hidden=i!==current});buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));schedule()}
    buttons.forEach((button,i)=>button.addEventListener('click',()=>select(i)));
    dots.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1));buttons[current].focus()}});
    dots.addEventListener('refresh',()=>select(0));
    document.addEventListener('visibilitychange',schedule);schedule();
  }
  function toggleSettings(state){
    if(state){closeLibrary();closePopups();}
    settings.hidden=!state;
    if(state)$('close').focus({preventScroll:true});
  }
  function setHidden(state){
    const changed=state!==hidden;
    hidden=state;root.classList.toggle('landscape',hidden);hud.inert=hidden;
    if(hidden){closeLibrary();closePopups();toggleSettings(false);document.activeElement?.blur()}
    if(changed&&!hidden)$('tip').classList.remove('visible');
  }
  function setPaused(value){
    paused=value;root.classList.toggle('still',value);
    $('pause').textContent=value?'Resume motion':'Pause motion';
    if(value){cancelAnimationFrame(frameHandle);frameHandle=0}
    else request();
    prev=0;frameDue=0;
  }
  async function fullScreen(){
    try {
      if(document.fullscreenElement)await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    }catch(e){message('Full screen is unavailable in this viewer.')}
  }
  document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'Exit full screen':'Full screen'});
  function paint(){
    const inset=visibleWidth<1040?(W-visibleWidth)*.5:0;
    engine.draw(t,windStrength,inset);meter();
  }
  function tick(now){
    frameHandle=0;
    if(paused||document.hidden)return;
    const dt=prev?min(.12,(now-prev)*.001):0;prev=now;
    t+=dt*motionSpeed;if(eqActive)phase+=dt;
    // Reserve rendering time for navigation and the music drawer. Dashboards need less background motion.
    const busy=currentPage==='profile'||currentPage==='leaderboard'||windRunning||$('musicDrawer').classList.contains('moving');
    const fps=reduceMotion.matches?12:busy?30:renderQuality<.7?30:60;
    const step=1000/fps;
    if(!frameDue||now>=frameDue-1){
      frameDue=frameDue?Math.max(now,frameDue+step):now+step; // keep cadence across refresh rates without catching up in a burst
      const start=performance.now();
      const inset=visibleWidth<1040?(W-visibleWidth)*.5:0;
      engine.draw(t,windStrength,inset);
      renderCost+=performance.now()-start;renderSamples++;
    }
    if(now-lastVisual>=30){meter();lastVisual=now}
    if(!busy&&now-qualityAt>2000&&renderSamples>=12){
      const avg=renderCost/renderSamples;qualityAt=now;renderCost=0;renderSamples=0;
      let next=renderQuality;
      if(avg>12)next=max(.55,renderQuality-.10);
      else if(avg<5)next=min(qualityCeiling,renderQuality+.05);
      if(Math.abs(next-renderQuality)>.01){renderQuality=next;engine.resolution(next);frameDue=0;paint()}
      root.classList.toggle('economy-render',renderQuality<.75);
    }
    request();
  }
  function request(){
    if(!paused&&!frameHandle&&!document.hidden)frameHandle=requestAnimationFrame(tick);
  }
  function init(){
    if(!loading)return;
    engine=createVale(poster,view);
    createUI();layout();paint();loading=false;
    document.addEventListener('forest-page', e=>routePage(e.detail.page,false,e.detail.animate));
    root.classList.add('ready');
    if(reduceMotion.matches)setPaused(true);
    world.addEventListener('click',e=>{
      if(hidden){setHidden(false);return}
      if(activePopup&&!$(activePopup).contains(e.target)&&!e.target.closest('[data-panel],[data-news]')&&!['bell','avatar','profile','ranks','clans','gear'].some(id=>$(id).contains(e.target)))closePopups();
      if(!settings.hidden&&!settings.contains(e.target)&&!$('gear').contains(e.target)&&!e.target.closest('[data-panel="motion"]'))toggleSettings(false);
    });
    window.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||document.querySelector('dialog[open]'))return;
      if(e.key==='Escape'){if(libraryOpen){closeLibrary(true);return}closePopups();toggleSettings(false);setHidden(false);return}
      if(e.target.tagName==='INPUT'||$('musicLibrary').contains(e.target)||(e.target.tagName==='BUTTON'&&e.code==='Space'&&e.target.matches(':focus-visible')))return;
      if(e.code==='Space'){e.preventDefault();setPaused(!paused)}
      if(e.code==='KeyH'&&currentPage==='home')setHidden(!hidden);
      if(e.code==='KeyF')fullScreen();
    });
    window.addEventListener('resize',()=>{if(resizeFrame)return;resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;layout()})},{passive:true});
    document.addEventListener('visibilitychange',()=>{
      prev=0;frameDue=0;renderSamples=0;renderCost=0;
      if(document.hidden){cancelAnimationFrame(frameHandle);frameHandle=0}
      else{syncClock();request()}
    });
    setInterval(()=>{if(!document.hidden&&$('local').checked)syncClock()},1000);
    request();
  }
  if(poster.complete&&poster.naturalWidth)init();
  else poster.addEventListener('load',init,{once:true});
})();
