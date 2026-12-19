// @FrameNest 2
const FN_ELEMENTS = [
  {"id":"sun","name":"太阳",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#fff2b1"},
  {"id":"speed","name":"速度线",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part"},
  {"id":"rear","name":"后轮",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part"},
  {"id":"front","name":"前轮",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part"},
  {"id":"basket","name":"车篮",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#d9984f"},
  {"id":"flowers","name":"一束花",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","group":"basket"},
  {"id":"bell","name":"车铃",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#ffce39"},
  {"id":"body","name":"大鹅",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part"},
  {"id":"scarf","name":"围巾",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#eb5240","group":"body"},
  {"id":"wing","name":"翅膀",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#fffef6","group":"body"},
  {"id":"head","name":"头部饰件",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","group":"body"},
  {"id":"beak","name":"鹅嘴",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#ffa52f","group":"head"},
  {"id":"eye","name":"眼睛",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","group":"head"},
  {"id":"cheek","name":"腮红",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#ffb499","group":"head"},
  {"id":"hat","name":"黄色草帽",
   "x":0,"y":0,
   "scale":100,"rot":0,
   "type":"part","color":"#ffce39","group":"head",
   "keys":[
    {"t":1.6666666666666667,"x":0,"y":0,"scale":100,"rot":0},
    {"t":2.6666666666666665,"x":0,"y":-20,"scale":100,"rot":-9},
    {"t":3.1,"x":0,"y":0,"scale":100,"rot":0}
   ]},
  {"id":"obj1","name":"墨镜",
   "x":28,"y":-1,
   "scale":100,"rot":0,
   "type":"glasses","w":119,"h":37,"color":"#242338","parent":"head",
   "keys":[
    {"t":0,"x":28,"y":-286,"scale":100,"rot":-30},
    {"t":0.7,"x":28,"y":-238,"scale":100,"rot":-30},
    {"t":1.3,"x":28,"y":5,"scale":100,"rot":3},
    {"t":1.4666666666666666,"x":28,"y":-4,"scale":100,"rot":-1},
    {"t":1.6666666666666667,"x":28,"y":-1,"scale":100,"rot":0}
   ]}
]; // @endFrameNest
// 麦风里的骑行 · 帧巢 2.2 可编辑示例
// 选取画面部件，或修改上方元素数据。每个 p.part 定义一个可选部件。
function draw(g, t, p) {
  const speed = 365;             // 车速，像素 / 秒
  const bike = p.color || '#168b88'; // 右侧「主题色」调整车架
  const sky = p.bg || '#90d6eb';    // 右侧「背景色」调整天空
  const straw = '#ffce39';
  const flowers = true;         // 前车筐的小花
  const {w,h} = p;
  const PI=Math.PI, TAU=PI*2, sin=Math.sin, cos=Math.cos;
  const ink='#34333c', white='#fffef6', shade='#e0e6e7';
  const red='#eb5240', orange='#ffa52f', edge='#653e2e';
  const wrap=(x,n)=>x-n*Math.floor(x/n);
  const frac=x=>x-Math.floor(x);
  const rand=i=>frac(sin(987.51*i+1.3)*43127.14);
  const R=88, road=618, dist=t*speed;
  const roll=dist/R, spin=roll/1.56;
  const nod=sin(spin*2-.4), flap=sin(t*6.4), bob=3.4*nod;

  function finish(fill,stroke,width=3){
    if(fill){g.fillStyle=fill;g.fill()}
    if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
  }
  function path(a,fill,stroke,width){
    g.beginPath();g.moveTo(...a[0]);
    for(let i=1;i<a.length;i++){
      let v=a[i];
      if(v.length===2)g.lineTo(...v);
      else if(v.length===4)g.quadraticCurveTo(...v);
      else g.bezierCurveTo(...v);
    }
    if(fill)g.closePath();
    finish(fill,stroke,width);
  }
  function line(c,d,...a){path(a,null,c,d)}
  function oval(x,y,rx,ry,c,s,d,r=0){
    g.beginPath();g.ellipse(x,y,rx,ry,r,0,TAU);finish(c,s,d);
  }
  function dot(x,y,r,c,s,d){oval(x,y,r,r,c,s,d)}
  function box(x,y,a,b,r,c,s,d){
    g.beginPath();g.roundRect(x,y,a,b,r);finish(c,s,d)
  }
  function local(x,y,angle,fn,k=1){
    g.save();g.translate(x,y);g.rotate(angle);g.scale(k,k);fn();g.restore()
  }
  function grad(y1,y2,c1,c2){
    const m=g.createLinearGradient(0,y1,0,y2);
    m.addColorStop(0,c1);m.addColorStop(1,c2);return m;
  }
  function bloom(x,y,r,c,phase=0){
    for(let j=0;j<6;j++){
      const a=j*PI/3+phase;
      oval(x+.65*r*cos(a),y+.65*r*sin(a),.57*r,.33*r,c,null,0,a);
    }
    dot(x,y,.43*r,'#ec982c')
  }
  // 按画幅自动取景。车轮相对于路面滚动的距离等于半径乘以转角。
  g.save();g.lineCap='round';g.lineJoin='round';
  const unit=Math.min(h/720,w/670),W=w/unit,H=h/unit;
  const x=(W-10)*.5 + Math.max(24,W*.5-308)*(2*Math.min(1,t/10)-1);
  const ground=road+(H-720)*.5;
  const cam=dist-(x-W/2);
  g.scale(unit,unit);g.translate(0,ground-road);
  const top=road-ground;
  box(-10,top-5,W+20,H+10,0,grad(top,345,sky,'#fff6d2'));
  // 远处的云、山脊、波光
  // @part:sun
  p.part('sun',[.78*W-.027*cam,112,142,142],obj=>{
  dot(.78*W-.027*cam,112,57,obj.color);
  dot(.78*W-.027*cam,112,69,null,'#fff5ce80',3);
  })
  // @finish:sun
  for(let i=0;i<6;i++){
    const cx=wrap(i*323-cam*.058-12*t+126,1938)-142;
    local(cx,80+rand(i)*142,0,()=>{
      path([[-126,19],[-129,3,-107,-10,-79,-5],[-75,-31,-53,-38,-28,-30],[-5,-90,73,-59,71,-12],[98,-22,125,1,120,19]],'#fffdf0');
      box(-91,28,64,5,3,'#fffdf0');box(83,28,65,4,2,'#fffdf0');
    },.48+rand(i+4)*.69)
  }
  for(let i=0;i<3;i++){
    const a=wrap(823-cam*.12+34*i+17*t,W+350)-100;
    const b=138+19*sin(t*.6+i)+i*5;
    let lift=5+4*sin(t*4+i);
    line('#607e86',2,[a-10,b-lift],[a-3,b-lift,a,b],[a+4,b-lift,a+10,b-lift])
  }
  function hills(k,y,amp,c){
    let points=[[-20,450]];
    for(let i=-20;i<=W+30;i+=10){
      const u=(i+k*cam)*.009+k*59;
      points.push([i,y+amp*(sin(u)*.65+sin(2.2*u+.5)*.35)])
    }
    points.push([W+30,470]);path(points,c)
  }
  hills(.13,305,62,'#9cc5c4');hills(.22,350,40,'#78af9c');
  box(-8,368,W+16,144,0,grad(368,505,'#8ccdd0','#b3e4cf'));
  for(let i=0;i<80;i++){
    const a=wrap(rand(i)*1800-cam*.32+4*sin(t+i),1800)-60;
    box(a,373+rand(i+66)*104,6+rand(i+91)*42,2.7,2,'#ffffdfad')
  }
  // 草坡和路边植物
  box(-5,474,W+10,112,0,'#b4ce78');
  for(let i=0;i<15;i++){
    const a=wrap(i*125-cam*.54,1875)-102;
    const y=478-46*rand(i+11);
    const c=i%2?'#78b478':'#67a873';
    oval(a,y+14,84,32,c);dot(a-24,y,29,c);dot(a+8,y-6,34,c);
    oval(a-32,y-19,11,5,'#b6d275',null,0,-.52);
    oval(a-16,y-10,8,4,'#b6d275',null,0,.45)
  }
  path([[-5,520],[W*.42,488,W+7,507],[W+7,590],[-5,590]],'#d7df84');
  for(let i=0;i<118;i++){
    const a=wrap(i*14.5-cam*.78,1711)-15;
    const y=492+rand(i+80)*58;
    line('#94bd5b',2,[a-3,y-5],[a,y],[a+4,y-8]);
    if(i%4===0)bloom(a+3,y-9,4.2,i%3?'#fffdeb':'#ffe26b')
  }
  box(-4,556,W+8,112,0,grad(556,667,'#efd09a','#ffe7b6'));
  box(-4,560,W+8,6,0,'#ffecbe');
  for(let i=0;i<94;i++){
    let a=wrap(i*21-cam,1974)-60;
    box(a,575+rand(i+134)*78,5+rand(i+63)*31,2.5+rand(i)*2,2,i%3?'#dea76965':'#fff9d9')
  }
  box(-4,664,W+8,H+5,0,'#9fbd5d');
  for(let i=0;i<66;i++){
    let a=wrap(i*29-cam*1.24,1914)-60;
    let b=685+rand(i)*35;
    const c=i%2?'#649b5b':'#86ae53';
    oval(a,b,49,25,c);
    for(let j=-1;j<=1;j++)oval(a+j*9,b-11,7,18+9*rand(i),c,null,0,j*.7+sin(t*3+i)*.1)
    if(i%4===2)bloom(a+2,b-33,8+rand(i)*3,i%3?'#fff9d7':'#ffbf43',i)
  }
  function ride(){
    local(x,road-R,0,()=>{
      oval(5,91,272,14,'#92562524');
      for(const cx of [-152,160])oval(cx,89,62,5,'#77432938')
      // 速度线
      // @part:speed
      p.part('speed',[-267,-197,86,63],obj=>{
      for(let i=0;i<3;i++){
        const a=-248-17*cos(i*4+t*5), b=-174-i*23;
        line('#fffdeb',4,[a,b],[a-24-15*sin(i+t*5),b])
      }
      })
      // @finish:speed
      function wheel(cx){
        local(cx,0,roll,()=>{
          dot(0,0,83,null,ink,10);
          dot(0,0,76,null,'#fff4ca',5);
          dot(0,0,72,null,'#545763',2.8);
          for(let j=0;j<16;j++){
            let a=j*PI/8;
            line('#46545baf',1.55,[0,0],[72*cos(a),72*sin(a)])
          }
          box(-4,-75,8,15,3,'#ffb243',ink,1.4)
          dot(0,0,11,'#ede7d7',ink,3);dot(0,0,5,ink)
        })
        local(cx,0,0,()=>{
          for(let [c,d] of [[ink,10],[bike,5]]){
            g.beginPath();g.arc(0,0,95,PI*1.10,PI*1.84);finish(null,c,d)
          }
        })
      }
      function tube(...a){line(ink,13,...a);line(bike,7.2,...a)}
      function crank(a,back){
        const px=43*cos(a),py=7+43*sin(a);
        line(ink,9,[0,7],[px,py]);line('#adb8b6',3,[0,7],[px,py]);
        const ax=px-13,ay=py-17;
        const hipX=back?-55:-38,hipY=-151+bob;
        // 两段腿用几何约束跟随踏板，脚掌始终贴在踏板上。
        const dx=ax-hipX,dy=ay-hipY,d=Math.hypot(dx,dy);
        const reach=Math.sqrt(Math.max(0,92*92-d*d*.25));
        const knee=[hipX+dx/2+dy/d*reach,hipY+dy/2-dx/d*reach];
        const hue=back?'#dc7626':orange;
        line(ink,20,[hipX,hipY],knee,[ax,ay]);
        line(hue,13,[hipX,hipY],knee,[ax,ay]);
        box(px-24,py-2,49,9,3,'#66473c',ink,3);
        path([[ax-7,ay-6],[ax-13,ay+9,ax+1,ay+13],[ax+35,ay+13],[ax+46,ay+10,ax+34,ay+5],[ax+44,ay-3,ax+23,ay-1],[ax+8,ay-7]],hue,ink,3.2)
        line('#b45a23',2,[ax+24,ay+4],[ax+32,ay+5])
      }
      crank(spin+PI,true)
      // @part:rear
      p.part('rear',[-152,0,190,190],obj=>{
      wheel(-152)
      })
      // @finish:rear
      // @part:front
      p.part('front',[160,0,190,190],obj=>{
      wheel(160)
      })
      // @finish:front
      dot(-152,0,12,'#a1aaa5',ink,3);
      line(ink,4,[-152,-12],[0,-17]);line(ink,4,[-152,12],[0,30]);
      tube([-152,0],[-49,-104],[0,7],[-152,0]);
      tube([0,7],[69,-18,130,-93]);tube([-42,-86],[50,-53,120,-116]);
      tube([160,0],[113,-138]);
      line(ink,10,[113,-138],[103,-182],[85,-189]);
      line('#bdc9bb',5,[113,-138],[103,-182],[85,-189]);
      line(ink,10,[-53,-104],[-64,-139]);
      path([[-109,-143],[-99,-151,-69,-146,-48,-144],[-18,-141,-13,-130,-38,-129],[-66,-130,-99,-118,-109,-132],[-113,-137,-109,-143]],'#ac613c',ink,4);
      line('#f1aa61',3,[-102,-139],[-80,-137,-56,-139])
      local(0,7,spin,()=>{
        dot(0,0,24,'#eff1dd',ink,4);dot(0,0,16,bike,ink,2)
        for(let j=0;j<5;j++)dot(11*cos(j*TAU/5),11*sin(j*TAU/5),3.3,'#ffffeb')
      })
      crank(spin,false);dot(0,7,6,'#fdf2cb',ink,3)
      // 车篮和小花
      // @part:basket
      p.part('basket',[188,-139,116,69],obj=>{
      line(ink,4,[123,-129],[194,-114],[161,-5])
      // @part:flowers
      p.part('flowers',[192,-191,99,58],obj=>{
      if(flowers)local(192,-120,.03*sin(spin*2),()=>{
        for(let i=0;i<6;i++){
          let xx=-33+i*13,yy=-55-19*sin(PI*i/6)+6*cos(i*7);
          line('#54804c',3,[xx*.4,0],[xx,yy]);
          oval(xx,yy+20,7,15,'#5f9b57',null,0,1.05*(i%2?-1:1));
          bloom(xx,yy,10+3*(i%2),i%3?'#fffce7':'#ff9775',i)
        }
      })
      })
      // @finish:flowers
      path([[136,-165],[241,-165],[228,-109],[151,-109]],obj.color,edge,3.4);
      for(let i=0;i<6;i++)line('#f6c573',4,[147+i*16,-160],[155+i*14,-114]);
      for(let i=0;i<4;i++)line('#ad6639',2,[141+i*3,-155+i*12],[236-i*3,-155+i*12])
      box(132,-170,113,11,5,'#ffcd76',edge,3)
      })
      // @finish:basket
      box(69,-196,47,14,7,'#b97444',ink,3)
      // @part:bell
      p.part('bell',[121,-194,24,24],obj=>{
      dot(121,-194,10,obj.color,ink,3);dot(118,-197,3,white)
      })
      // @finish:bell

      // 大白鹅：尾羽、长脖子和扶住车把的翅膀
      const sway=3*sin(spin-.4);
      local(0,bob,0,()=>{
        // @part:body
        p.part('body',[-49,-292,347,314],obj=>{
        const angle=.043*sin(spin*2-.9);
        const head=(u,v)=>[52+sway+u*cos(angle)-v*sin(angle),-382+u*sin(angle)+v*cos(angle)];
        const body=[[-43,-249],[-10,-276,-26,-338,...head(-57,-5)],
          [...head(-49,-52),...head(-25,-64),...head(12,-60)],
          [...head(60,-57),...head(72,-23),...head(67,4)],
          [...head(63,42),...head(38,55),...head(12,58)],
          [56,-288,92,-251,58,-187],
          [30,-127,-75,-118,-140,-165],[-169,-185,-191,-202,-222,-211],
          [-220,-220,-206,-226,-188,-224],[-205,-236,-212,-249,-211,-259],
          [-181,-239,-148,-245,-119,-253],[-92,-263,-66,-256,-43,-249]];
        g.save();path(body,white);g.clip();
        path([[-215,-211],[-198,-211,-170,-218,-147,-214],[-132,-169,-66,-129,30,-162],[-19,-119,-113,-141,-147,-174],[-176,-196,-196,-206,-215,-211]],shade);
        path([[47,-287],[47,-260,57,-229,70,-214],[71,-182,47,-154,34,-151],[12,-195,15,-236,47,-287]],'#e6eeee')
        g.restore();path(body,null,ink,4.4);
        // 随风飘动的红领巾
        // @part:scarf
        p.part('scarf',[-38,-288,226,54],obj=>{
        const tail=9*sin(6*t);
        path([[1,-292],[-42,-284,-65,-321+tail,-106,-298+tail],[-124,-290+tail,-135,-293+tail,-148,-295+tail],
          [-128,-280+tail],[-136,-266+tail],[-104,-262+tail,-78,-294+tail,-48,-275],[-28,-266,1,-265,12,-278]],obj.color,ink,3.6)
        line('#ffa574',3,[-21,-278],[-63,-287,-68,-306+tail,-112,-283+tail])
        path([[-17,-296],[2,-292,36,-288,60,-309],[66,-312,74,-289,64,-282],[38,-262,10,-262,-18,-273],[-26,-279,-24,-289,-17,-296]],obj.color,ink,3.6)
        oval(-15,-281,14,13,'#ff7150',ink,3.2);
        line('#ffbb80',3,[6,-284],[32,-282,56,-297])
        })
        // @finish:scarf
        // 翅尖在踏板起伏时保持与把手接触
        // @part:wing
        p.part('wing',[-11,-207,223,93],obj=>{
        const hand=-190-bob;
        path([[-119,-222],[-98,-263,-50,-247,-18,-228],[9,-212,47,hand-18,75,hand-19],
          [92,hand-23,103,hand-8,96,hand+4],[91,hand+13,81,hand+9,77,hand+7],
          [76,hand+18,59,hand+15,54,hand+10],[30,-161,-48,-150,-90,-174],
          [-111,-186,-126,-206,-119,-222]],obj.color,ink,4);
        path([[-114,-205],[-83,-164,-38,-163,49,hand+8],[-9,-151,-91,-152,-114,-205]],shade);
        line('#b2c2c4',3,[54,hand+9],[48,hand+2,48,hand-3]);
        line('#b2c2c4',3,[77,hand+8],[70,hand+1,71,hand-4])
        line('#c5d4d5',3,[-95,-223],[-89,-205,-77,-216],[-68,-204,-59,-215])
        })
        // @finish:wing
        // 头部的转动围绕脖子上端
        local(52+sway,-382,angle,()=>{
          // @part:head
          p.part('head',[2,-1,132,123],obj=>{
          // 橘色扁嘴
          // @part:beak
          p.part('beak',[94,15,87,48],obj=>{
          const chirp=Math.pow(Math.max(0,cos(2.3*t)),16)*5;
          path([[54,7],[80,9,123,14,132,20],[124,33+chirp,79,43+chirp,55,21]],'#f07b25',ink,3.5)
          path([[53,9],[68,-11,75,-7,92,2],[111,9,126,2,137,13],[151,27,72,29,53,14]],obj.color,ink,3.5)
          oval(82,6,4,2.5,edge);line('#ffc65a',3,[99,10],[113,14,126,12]);
          })
          // @finish:beak
          // @part:eye
          p.part('eye',[25,-8,30,43],obj=>{
          const blink=Math.pow(Math.max(0,cos(2.18*t-1.9)),190);
          if(blink<.74){
            oval(25,-2,8.5,12*(1-blink),ink);
            oval(27,-6,2.8,3.4*(1-blink),white)
          }else line(ink,3.8,[17,-1],[25,-9,34,-1])
          line(ink,3.2,[15,-24],[22,-29,30,-25])
          })
          // @finish:eye
          // @part:cheek
          p.part('cheek',[-2,15,32,18],obj=>{
          oval(-2,15,16,8,obj.color);
          for(let j=0;j<3;j++)line('#eb896f',1.8,[-10+j*7,17],[-7+j*7,12])
          })
          // @finish:cheek
          // 草帽：编织纹、帽檐、帽带和小雏菊
          local(-4,-46,-.098+.025*sin(2*spin-.2),()=>{
            // @part:hat
            p.part('hat',[0,-22,213,84],obj=>{
            oval(0,0,104,17,'#ca8622',ink,4)
            path([[-64,-3],[-60,-53,-50,-62,-3,-61],[44,-61,56,-58,63,-4]],obj.color,ink,4);
            for(let j=0;j<4;j++){
              let y=-50+j*9,span=47+j*3;
              line('#d59127',1.9,[-span,y],[0,y+6,span,y]);
              for(let i=-4;i<=4;i++){
                const xx=i*10+4*(j%2);
                line('#ffe887',2,[xx-2,y-2],[xx+1,y+1])
              }
            }
            path([[-62,-19],[-20,-13,26,-13,61,-19],[64,-1],[1,7,-64,-1]],red,edge,2.7)
            path([[-103,-4],[-85,-18,80,-17,104,-4],[104,14,-97,13,-103,-4]],obj.color,ink,3.5)
            line('#fff18b',3,[-84,-5],[-14,-11,73,-6]);
            for(let i=-9;i<=9;i++)line('#cb8425',1.8,[i*10-2,2-i*i*.048],[i*10+2,-2-i*i*.048])
            bloom(-45,-20,13,white,.3)
            })
            // @finish:hat
          })
          })
          // @finish:head
        })
        })
        // @finish:body
      })
    })
  }
  // 角色图层可在帧巢中使用鼠标拖动、缩放、设置关键帧。
  if(typeof p.layer==='function')p.layer(x,road-282,ride);
  else ride();
  g.restore();
}