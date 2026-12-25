import{$ as im,$a as NI,A as em,Aa as iI,Ab as o$,B as vm,Ba as II,Bb as w$,C as ym,Ca as lI,Cb as y$,D as Ei,Da as HI,Db as e$,E as fi,Eb as T$,F as Ri,Fa as ZI,Fb as Y$,G as Wi,Ga as RI,Gb as Zm,H as Ji,Ha as JI,Hb as ei,I as Oi,Ia as jI,Ib as fI,J as Ui,Ja as KI,Jb as WI,K as gi,Ka as BI,Kb as ai,L as vi,La as cI,Lb as OI,M as yi,Ma as Z$,Mb as UI,N as rm,Na as b$,Nb as gI,O as nm,Oa as f$,Ob as vI,P as ji,Pa as Nm,Q as hi,Qa as pm,R as Gi,Ra as kI,S as Ai,Sa as eI,T as Sm,Ta as _m,U as am,V as L$,W as Pi,Wa as Ym,X as cm,Y as Di,Ya as aI,Z as Xm,_ as mm,_a as sm,aa as C$,ab as Bi,ba as hm,bb as uI,c as si,ca as Gm,cb as FI,da as Am,db as MI,e as v,ea as lm,eb as xI,f as m$,fa as Li,fb as tI,g as Qi,ga as wi,gb as qI,h as ri,ha as pi,hb as VI,i as p,ia as _i,ib as bm,j as u$,ja as bi,jb as nI,k as n$,ka as Pm,kb as SI,l as D$,lb as oI,ma as om,mb as zm,na as Hm,nb as dI,oa as Dm,ob as ci,pa as zi,pb as sI,qa as Ki,qb as QI,ra as Ci,rb as rI,sa as $I,sb as XI,t as Vm,ta as Tm,tb as Em,u as Xi,ua as mI,ub as ki,va as Lm,vb as TI,w as Im,wb as YI,x as Ti,xa as U$,xb as EI,y as Yi,ya as dm,yb as W$,z as $m,za as wm,zb as O}from"./module-chunk-U5NIUP3W.js";var li=[-.33,.44],ui=Z=>1.59*Math.sin(Math.PI*Z)**2,Cm=(Z,c)=>ui(Math.min(1,Z%c/1.32)),Ii=5184,yI=.016,fm=144,ql=74,Fm=1/60,$i=-1.38,mi=-.36,hI=2.24,GI=1.12,Ni=Z=>Math.min(1,Math.max(0,Z)),ii=Z=>Z*Z*Z;function AI(Z,c,R,e){return{x:Z,y:c,r:R,life:e,vx:0,vy:0,blade:-1,station:0,tail:0,trail:0}}function Vl(){let Z=new Int32Array(fm*ql),c=new Int32Array(Ii),R=[],e=1,r=-1,x=-1,M=0,k=0,a=0,q=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function J(){let j=q(),i=.00118+.0042*j**4;R.push(AI($i+q()*hI,mi+q()*GI,i,1.35+6*q()+j*2))}function K(j,i,m,S,Q){let F=Math.cos(j),l=Math.sin(j),V=Math.cos(i),u=Math.sin(i);for(M+=m*(635+390*S)*Fm;M>=1;)R.length<Ii-10&&J(),M--;let s=R.length;Z.fill(-1);let U=0;for(let f=0;f<s;f++){let H=R[f];if(H.life-=Fm,H.life<=0)continue;if(j!==i&&H.blade<0&&H.y>-.264&&H.y<.389)for(let g=0;g<2;g++){let A=li[g]-H.x,W=H.y+.241;if(A>.63||A<-.114)continue;let i$=F*A+l*W,z=V*A+u*W;if(z<.155-H.r||z>.615+H.r)continue;let h=F*W-l*A-.034-.068*i$,D=V*W-u*A-.034-.068*z;if(Math.min(h,D)<.005+H.r&&Math.max(h,D)>-.005-H.r){H.blade=g,H.station=z,H.vx=H.vy=H.tail=0;break}}if(H.blade>=0){H.station+=Math.abs(i-j)*(.038+3*H.r);let g=H.station,A=.034+.068*g+Math.sign(i-j)*(.007+H.r);if(H.x=li[H.blade]-g*V+A*u,H.y=-.241+g*u+A*V,(g>.622||i>1.586||i<.003||j===i)&&(H.blade=-1,H.vx=-V*.069,H.vy=u*.12-.03,H.life=Math.min(H.life,1.8),i<.003||q()<.46))continue}else{let g=Ni((H.r-.00295+S*46e-5)*370),A=H.x>.476||H.x<-.993,W=A?Math.sign(H.x)*S*.31:H.x*.105*S;if(H.vx+=(g*(W-.006*Q)-H.vx)*.125,H.vy+=(g*((A?.062:.315)*S-.124)-H.vy)*.103,H.x+=H.vx*Fm,H.y+=H.vy*Fm,H.tail=Math.min(.025,Math.abs(H.vy)*.138),H.trail+=Math.abs(H.vy)*Fm,H.r>.0021&&H.trail>.009&&R.length<Ii){H.trail=0;let i$=87e-5+q()*92e-5;R.push(AI(H.x+(q()-.5)*.001,H.y-Math.sign(H.vy)*.009,i$,.22+q()*.59)),H.r=Math.cbrt(Math.max(0,ii(H.r)-ii(i$)))}}if(H.y<mi||H.y>=mi+GI||H.x<$i||H.x>=$i+hI)continue;let X=1+Math.floor((H.x-$i)/yI)+(1+Math.floor((H.y-mi)/yI))*fm,T=!1;for(let g=X-fm;g<=X+fm&&!T;g+=fm)for(let A=g-1;A<=g+1&&!T;A++)for(let W=Z[A];W>=0;W=c[W]){let i$=R[W],z=H.x-i$.x,h=H.y-i$.y;if(i$.blade!==H.blade||z*z+h*h>(H.r+i$.r)**2)continue;let D=ii(H.r),R$=D+ii(i$.r),K$=D/R$;i$.x+=K$*z,i$.y+=K$*h,i$.station+=(H.station-i$.station)*K$,i$.vx+=K$*(H.vx-i$.vx),i$.vy+=K$*(H.vy-i$.vy),i$.r=Math.min(.0078,Math.cbrt(R$)),i$.life=Math.max(i$.life,H.life),T=!0;break}T||(c[U]=Z[X],Z[X]=U,R[U++]=H)}for(let f=s;f<R.length;f++)R[U++]=R[f];R.length=U}function I(j,i,m,S,Q,F){let l=Ni(Q/43)**1.37;if(x<0||j<x||j-x>.36||k!==m){R.length=0,M=0,a=0,e=539331,k=m;for(let s=0;s<Math.floor(2630*S);s++)J();let V=i%m,u=V<1.38?Math.ceil(V*28):4;for(let s=0;s<u;s++){let U=V<1.38?V/u:0;K(Cm(s*U,m),Cm((s+1)*U,m),S,l,F)}x=j,r=i}for(i<r&&(r=i),a+=j-x;a>=Fm-1e-8;){a-=Fm;let V=Math.max(r,i-a);K(Cm(r,m),Cm(V,m),S,l,F),r=V}return x=j,R}return{run:I,get active(){return x>=0},reset(){x=-1,R.length=0},snapshot:()=>({beads:R.map(j=>({...j})),rng:e,clock:r,last:x,rate:M,period:k,acc:a}),restore(j){if(!j){this.reset();return}({rng:e,clock:r,last:x,rate:M,period:k,acc:a}=j),R=j.beads.map(i=>({...i}))}}}function PI(Z,c){let R=Vl(),e=Math.min(c,[1280,2048,2560,3072][Z]),r=new am(e,e/2,{format:Ui,depthBuffer:!1});r.texture.name="GlassWater";let x=new iI;x.setIndex([0,1,2,2,3,0]),x.setAttribute("position",new im([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));let M=new wi(new Float32Array(4*Ii),4).setUsage(rm);x.setAttribute("drop",M);let k=new U$({depthWrite:!1,depthTest:!1,transparent:!0,blending:em,vertexShader:`
  attribute vec4 drop;
  varying vec2 coord;varying float height;
  void main(){
   vec2 local=position.xy;float r=drop.z;
   vec2 offset=vec2(local.x*r,local.y*(r*1.12+abs(drop.w)*.5)-drop.w*.5);
   coord=local;height=min(1.,.17+r*147.);
   gl_Position=vec4((drop.xy+offset+vec2(1.38,.36))/vec2(1.12,.56)-1.,0.,1.);
  }`,fragmentShader:`
  varying vec2 coord;varying float height;
  void main(){
   vec2 q=coord;q.x*=1.+.139*q.y;
   float t=max(0.,1.-dot(q,q));
   gl_FragColor=vec4(height*t*(1.55-.55*t),0.,0.,1.);
  }`}),a=new lm(x,k),q=new Xm,J=new wm(-1,1,1,-1,0,1);a.frustumCulled=!1,q.add(a);let K=new Di;return{sim:R,map:r.texture,render(I,j,i,m,S){let Q=R.run(j.time,i,m,S,j.u,j.ay),F=0;for(let u of Q)M.setXYZW(F++,u.x,u.y,u.r*Ni(u.life*4),u.tail*Math.sign(u.vy));x.instanceCount=F,M.clearUpdateRanges(),F&&(M.addUpdateRange(0,4*F),M.needsUpdate=!0);let l=I.getClearAlpha(),V=I.getRenderTarget();I.getClearColor(K),I.setClearColor(0,0),I.setRenderTarget(r),I.render(q,J),I.setRenderTarget(V),I.setClearColor(K,l)},dispose(){r.dispose(),x.dispose(),k.dispose()}}}function DI(Z,c){let R=[144,256,384,512][c.particles],e=D$(786),r=new Float32Array(R*3),x=new Float32Array(R*3),M=new Float32Array(R*3),k=new C$;k.setAttribute("position",new mm(r,3).setUsage(rm)),k.setAttribute("params",new mm(M,3).setUsage(rm));let a=new U$({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 params; varying vec3 v;
 void main(){v=params;vec4 p=modelViewMatrix*vec4(position,1.);
 gl_PointSize=clamp(params.y*22./max(.4,-p.z),1.,12.);
 gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v;void main(){
 float d=length(gl_PointCoord-.5);
 float a=(1.-smoothstep(.12,.5,d))*v.x;
 gl_FragColor=vec4(mix(vec3(.69,.79,.87),vec3(.41,.31,.213),v.z),a);}`}),q=new bi(k,a);q.frustumCulled=!1,Z.add(q);let J=0;function K(I,j,i,m,S,Q,F,l){if(!m)return;let V=Math.abs(I.u),u=Math.cos(i),s=Math.sin(i),U=Math.abs(I.d)>S.width-.98,f=Math.min(R/3,Math.floor(R*m*Math.min(1,V/18)*(U?2:l*2.6)));for(let X=0;X<f;X++){let T=3*(J++%R),g=X%2?1:-1,A=F+.19*(e()-.5);r[T]=j.x+A*g*u-Q*s,r[T+1]=j.y+.086,r[T+2]=j.z+A*g*s+Q*u;let W=e()*V*.16;x[T]=g*u*e()*1.67-W*s,x[T+1]=.65+e()*Math.min(4.1,.11*V),x[T+2]=g*s*e()*1.67+W*u,M[T]=U?.71:.36,M[T+1]=e()*.81+.33,M[T+2]=U?1:0}let H=!1;for(let X=0;X<r.length;X+=3)if(M[X]>0){H=!0,x[X+1]-=9.81*m;for(let T=0;T<3;T++)r[X+T]+=m*x[X+T];M[X]=r[X+1]<j.y?0:Math.max(0,M[X]-m*.65)}q.visible=H,H&&(k.attributes.position.needsUpdate=k.attributes.params.needsUpdate=!0)}return{step:K,points:q,reset(){M.fill(0),q.visible=!1}}}function*LI(Z,c,R,e,r){let x=D$(241+c*911),M=80*c,k=Z.width,a=Vm[+Z.city].some(([Q,F])=>M>=Q&&M<F);function q(Q,F,l){let V=Z.at(Q,F,l);return Z$(V.x,V.y,V.z)}function J(Q,F,l,V,u,s,U,f=1){R.quad(q(Q,l,u),q(F,l,u),q(F,V,s),q(Q,V,s),U,null,f)}function K(Q,F,l,V,u,s,U){let f=Q-u/2,H=Q+u/2,X=F-V/2,T=F+V/2;J(f,H,X,X,l,l+s,U,.82),J(f,H,T,T,l,l+s,U,.81),J(f,H,X,T,l+s,l+s,U);for(let g of[f,H])R.quad(q(g,X,l),q(g,T,l),q(g,T,l+s),q(g,X,l+s),U,null,.67)}function I(Q,F,l,V,u,s){s=Math.round(s*[.42,1,1.4,1.96][r.green]);let U=q(Q,F,l);for(let f=0;f<s;f++){let H=x()*6.283,X=V*(.32+.52*x()),T=m$(H),g=v(H),A=X*(.38+.78*x()),W=U.clone().add(Z$(T*X*.16,0,g*X*.16)),i$=W.clone().add(Z$(T*X*.15,A*.75,g*X*.15)),z=W.clone().add(Z$(T*X*.41,A,g*X*.41)),h=Z$(-g,0,T).multiplyScalar(X*(.007+x()*.024)),D=i$.clone().sub(h),R$=i$.clone().add(h);R.quad(W.clone().sub(h),W.clone().add(h),R$,D,u,null,.62),R.quad(D,R$,z,z,u,null,.67+x()*.58),R.uv.splice(-16,16,-2,0,-2,0,-2,.52,-2,.52,-2,.52,-2,.52,-2,1,-2,1)}}let j=[6512693,2374432,4674603,6977093,7958596],i=D$(1709+c*78);function m(Q,F,l,V){let u=q(Q,F,l),s=F<0?-1:1;for(let U=0;U<6;U++){let f=6.28*(U+i()*.52)/6,H=V*(.45+.49*i()),X=Z$(m$(f)*H,0,v(f)*H),T=Z$(-v(f),0,m$(f)),g=[4744249,6584373,2969899,4610356][i()*4|0],A=i$=>u.clone().addScaledVector(X,i$).add(Z$(0,H*(1.49*i$-1.11*i$*i$),0)),W=A(0);for(let i$=1;i$<=7;i$++){let z=i$/7,h=A(z);if(R.quad(W,W.clone().addScaledVector(T,.009),h.clone().addScaledVector(T,.006),h,5464624),i$>1)for(let D of[-1,1]){let R$=H*(.173-.114*z)*D,K$=h.clone().addScaledVector(X,.145-.071*z).addScaledVector(T,R$).add(Z$(0,.026*s*D,0)),c$=h.clone().lerp(K$,.42).add(Z$(0,.018,0));R.quad(h,c$.clone().addScaledVector(X,-.048),K$,c$.clone().addScaledVector(X,.047),g,null,.56+z*.61)}W=h}}}for(let Q of[-1,1]){let F=l=>Q*(k+l);for(let l=M;l<M+80;l+=2){if((l-M)%10===0&&(yield),a||!Z.city||l%40<27){let V=[[.014,.415],[-.056,.435],[-.108,.489],[-.107,.522],[-.065,.575],[-.109,.637],[-.108,.669],[-.047,.729],[.025,.749]];for(let u=1;u<V.length;u++){let[s,U]=V[u-1],[f,H]=V[u];J(l,l+2,F(s),F(f),U,H,[0,3422521,7041398,9607582,12962507,4409940,9804444,13291984,9474958][u])}if(l%4===0){if(K(l,F(.11),-.04,.109,.148,.885,9737875),K(l,F(.11),.085,.211,.242,.067,5066832),l%8===0){K(l,F(-.111),.46,.008,.024,.227,6119780);for(let u of[.491,.655])for(let s of[-1,1])K(l+s*.061,F(-.114),u,.021,.022,.021,13947850)}if(l%12===4){let u=.08+.51*Math.abs(v(l*1.73));J(l+.047,l+u,F(-.112),F(-.111),.628,.636,6578787),J(l+u*.7,l+u+.31,F(-.112),F(-.111),.646,.65,14932942)}K(l,F(-.067),.538,.045,.142,.08,6710629);for(let u of[-.042,.042])K(l+u,F(-.105),.567,.035,.021,.019,14802901);l%12===0&&(K(l,F(.029),.73,.046,.049,.331,13420725),K(l,F(.029),.942,.11,.051,.14,3422522),K(l-.032,F(.029),.963,.086,.02,.102,Q>0?16773068:16736270))}}if(J(l,l+2,F(-.015),F(-.017),.013,.135,5395800),J(l,l+2,F(-.019),F(.079),.137,.158,10789788),J(l,l+.017,F(-.023),F(-.024),.012,.14,2368542),l%12===0){J(l,l+.68,F(-.36),F(-.025),.011,.011,2632496);for(let V=0;V<11;V++)J(l+V*.061,l+V*.061+.021,F(-.344),F(-.032),.018,.018,7632755)}if(a){for(let V of[1.94,2.08,3.21])J(l,l+2,F(.01),F(.042),V,V+.054,4805219),J(l,l+2,F(.042),F(.11),V+.054,V+.061,9081756);l%16===0&&K(l,F(.055),1.37,.139,.43,.474,9060658);continue}if(Z.city){for(let V=0;V<3;V++)J(l,l+1.972,F(.41+V*.71),F(1.1+V*.71),.042,.042,7039345,.74+.09*x());l%4===0&&(K(l,F(.71),.03,.125,.121,.72,5329756),K(l,F(.71),.611,.13,.13,.044,15381584));continue}J(l,l+2,F(.14),F(.87),.094,.086,3226402),Q<0&&(J(l,l+2,F(.87),F(2.98),.086,-1.32,2897689),J(l,l+2,F(2.98),F(5.1),-1.32,-6.8,1384985));for(let V=0;V<5;V++)I(l+2*x(),F(.31+x()*.29),.083,.18+.42*x(),j[x()*5|0],6);if(r.green>0&&x()<.63)for(let V=0;V<=r.green;V++){let u=l+2*x(),s=F(x()*.16-.025),U=.025+.04*x();J(u,u+U*1.6,s,s+U,.006,.016,x()<.5?7558976:9930356)}if(Q>0){let V=s=>2.22+1.04*v(s*.038),u=V(l);for(let s=0;s<4;s++){let U=l+.5*s;I(U,F(1.37),V(U)-.05,.32+x()*1.12,j[x()*5|0],7),x()<.5&&I(U,F(1.82),V(U)+.13,.78+x()*.53,3822110,9)}if(l%26<14){K(l,F(1.2),u,.047,.048,1.32,7172451);for(let s=0;s<4;s++)J(l,l+2,F(1.2),F(1.2),u+.29+s*.32,u+.31+s*.32+V(l+2)-u,4803905)}}}if(!a)for(let l=M;l<M+80;l+=20){let V=l+((l/20&1?-1:1)===Q?9:Z.city?12:-1);if(!(V<l)){K(V,F(.25),.129,.264,.266,1.12,5462377);for(let u=0;u<3;u++)K(V,F(.25),.24+u*.225,.267,.269,.098,u%2?2895922:14463022);K(V,F(-1.73),6.481,1.19,.302,.116,4738642),K(V,F(-1.73),6.426,1.06,.26,.065,16771268)}}}if(!a&&!Z.city)for(let Q=M;Q<M+80;Q+=4){yield;for(let F=0;F<2;F++)I(Q+4*x(),-k-1.45,-.4,1.16+x()*1.21,j[x()*3|0],12);if(r.green>0){let F=Q+i()*3;m(F,k+1.66,2.095+1.04*v(F*.038),.56+i()*.36),m(F,-k-1.53,-.115,.5+i()*.49)}for(let F=0;F<8;F++){let l=Q+F*.5,V=.72+.32*v(l*.39)+x()*.59,u=x()*1.75,s=2.22+1.04*v(l*.038);if(I(l,k+1.23+u,s+.5*u-.16,V,j[x()*4|0],9),v(.53*l)+x()>.52){let U=.21+x()*.788,f=q(l,k+1.18,s+.06);for(let H=0;H<11;H++){let X=H/10,T=-.109-.36*U*X,g=-U*X,A=q(l+.081*v(H*1.77),k+1.18+T,s+g),W=.041+x()*.053,i$=H%2?-1:1,z=A.clone().add(Z$(-.027,-.016,i$*W*.57)),h=A.clone().add(Z$(-.058,-.068,i$*W));R.quad(A,z.clone().add(Z$(.011,.026,.008)),h,z.clone().add(Z$(-.012,-.043,0)),j[H%3],null,.71+H*.035),R.quad(f,f.clone().add(Z$(.008,0,.006)),A.clone().add(Z$(.008,0,.006)),A,3487781),f=A}}}Q%12===0&&K(Q,k+.82,.93,.235,.072,.195,10000259)}yield;let S=R.mesh(e);return S.geometry.computeBoundingSphere(),S}function wI(Z,c,R,e,r,x){let M=(K,I,j,i,m,S)=>{Z.quad(c(K,I,j),c(K,I,i),c(K,I+m,i),c(K,I+m,j),S)};for(let K=3.4;K<e;K+=3.4)M(-R*.063,K-.12,-7,7,.158,4343120),Z.quad(c(0,K,-7),c(-R*.132,K,-7),c(-R*.132,K,7),c(0,K,7),6842488);let k=D$(Math.floor(e*5173)+r*211),a=(K,I,j,i,m,S,Q)=>{let F=K-R*S;for(let l of[j,j+i])Z.quad(c(K,I,l),c(F,I,l),c(F,I+m,l),c(K,I+m,l),Q);for(let l of[I,I+m])Z.quad(c(K,l,j),c(F,l,j),c(F,l,j+i),c(K,l,j+i),Q)},q=(K,I,j,i,m,S)=>{M(K,I,j,i,m,S),Z.uv.splice(-8,8,-1,2,-1,2,-1,2,-1,2)};for(let K=0;K<2;K++){let I=-6.93+K*6.96,j=(x+3*K)%8,i=-R*.091;a(0,.27,I,6.83,3.04,.265,3488066);let m=2048+j%2*1024,S=(j>>1)*512;Z.quad(c(i,.28,I),c(i,.28,I+6.83),c(i,3.29,I+6.83),c(i,3.29,I),16777215,[m+(R>0?1024:0),S,-R*1024,512]);for(let F=0;F<=6;F++){let l=I+6.83*F/6,V=F%2?.039:.078;M(-R*.215,.26,l-V*.5,l+V*.5,2.38,2699834),Z.quad(c(i,.26,l),c(-R*.216,.26,l),c(-R*.216,2.66,l),c(i,2.66,l),1119516)}for(let F of[.33,2.63,3.29])M(-R*.24,F,I,I+6.82,.043,6974060);for(let F of[-1,1])M(-R*.231,1.17,I+3.41+F*.145,I+3.445+F*.145,.44,12037788);if(j%2){let F=[6824999,3428418,2631469,4080992][j>>1],l=-R*(.91+.46*k());Z.quad(c(i,2.68,I),c(i,2.68,I+6.83),c(l,2.47,I+6.83),c(l,2.47,I),F),M(l,2.26,I,I+6.83,.21,F),M(l-R*.004,2.31,I,I+6.83,.028,14669249);for(let V of[I,I+6.83])Z.quad(c(i,2.68,V),c(l,2.47,V),c(l,2.26,V),c(i,2.26,V),F)}else q(-R*.224,2.64,I+.1,I+6.76,.036,15131089);let Q=-R*.53;M(Q,.1,I,I+6.87,.21,4539473),Z.quad(c(0,.31,I),c(0,.31,I+6.87),c(Q,.31,I+6.87),c(Q,.31,I),9998742)}for(let K=3.54;K<Math.min(e-2,18);K+=3.4){let I=[6,8,5,4][r],j=(r===3||r===0)&&K<e-4;for(let i=0;i<I;i++){let m=14/I,S=-7+i*m;if(a(0,K+.33,S+.088,m-.176,2.47,.167,4409940),M(-R*.17,K+.26,S+.046,S+m-.046,.108,6711400),j&&i%2===0){let Q=S+m*2-.094,F=-R*.99;a(0,K,S,m*2-.094,.158,.996,4277323),M(F,K,S,Q,.239,4540756);for(let l of[.48,1.05])M(F,K+l,S,Q,.044,2632240);for(let l=0;l<13;l++){let V=S+(Q-S)*l/12;M(F,K+.18,V,V+.029,.89,3355706)}}if((i===I-1||i===0)&&k()<.58){let Q=-R*.49;a(0,K+.32,S+.16,.91,.66,.48,5657690),M(Q,K+.32,S+.16,S+1.07,.66,7566708);for(let F=0;F<8;F++)M(Q-R*.01,K+.42+.056*F,S+.29,S+.83,.032,2368809)}}}for(let K=0;K<2;K++){let I=-R*(.42+.18*K),j=i=>4.02+.26*K-.38*(1-i*i);for(let i=-5;i<5;i++){let m=i/5,S=(i+1)/5;Z.quad(c(I,j(m),7*m),c(I,j(S),7*S),c(I,j(S)+.028,7*S),c(I,j(m)+.028,7*m),1119516)}}let J=3.2+k()*3.24;M(-R*.049,e-.11,-7,7,.55,3488066),a(R*1.22,e,-5.7,J,1.99,.91,4146252),M(R*.31,e,-5.7,-5.7+J,1.99,6580341),r%2&&M(R*.35,e+1.37,-4.65,-4.51,3.8,8489107);for(let K of[-6.91,6.91]){a(0,.14,K-.064,.128,e,.213,4146506),M(-R*.214,.14,K-.064,K+.064,e,6579818);for(let I=1;I<e;I+=2.4)M(-R*.217,I,K-.084,K+.084,.052,2501425)}for(let K of[-5.4,-2.61,2.12]){M(R*1.4,e,K,K+2,1.4,5462374);for(let I of[K,K+2])Z.quad(c(R*1.4,e,I),c(R*4,e,I),c(R*4,e+1.4,I),c(R*1.4,e+1.4,I),4212302)}}function pI(){let Z=D$(591346),c=[["白波","SHIRANAMI   •   24 H","#168a82","#faf6ce","#cdf8ef"],["焼肉 竜","RYU    YAKINIKU","#942725","#ffd999","#ef9148"],["青霧自動車","AOKIRI   MOTOR   SERVICE","#152031","#f9b425","#cbd7dc"],["港地区","MINATO   COFFEE   ROASTERS","#243339","#ead5ac","#edb675"],["電気街","DENKI     RADIO & TV","#2056a9","#ebf6f7","#cfdbff"],["夜風 酒場","Y O K A Z E","#341a15","#ffe5cf","#ffab5d"],["中央銀行","CHUO    BANK     ATM","#e6e5dc","#305956","#b1e6e9"],["山田 豆腐屋","YAMADA   1948","#25252a","#fff3d4","#ffcb92"]];return Nm(f$(2048,2048,R=>{let e=(a,q,J,K,I)=>{R.fillStyle=I,R.fillRect(a,q,J,K)},r=(a,q,J,K,I,j=720)=>{R.fillStyle=I,R.font="bold "+K+"px JP,Arial",R.fillText(J,a,q,j)},x=(a,q,J,K,I)=>{R.strokeStyle=I,R.lineWidth=3,R.strokeRect(a,q,J,K)},M=(a,q,J,K,I,j)=>{let i=R.createLinearGradient(a,q,a,q+K);i.addColorStop(0,I),i.addColorStop(1,j),e(a,q,J,K,i)},k=["#cd6e38","#d3c479","#b84a23","#527161","#d5d9bb","#6e6c6d"];for(let[a,[q,J,K,I,j]]of c.entries()){R.save(),R.translate(a%2*1024,(a>>1)*512),R.beginPath(),R.rect(0,0,1024,512),R.clip(),e(0,0,1024,512,"#15141c"),M(8,104,1008,388,"#16161a",j),e(0,154,1024,238,"#1f1b1b8c");for(let i=0;i<4;i++)e(68+i*247,137,156,6,j),e(92+i*247,158,115,3,j),e(14+i*247,185,235,166,"#181619ae");for(let i=0;i<6;i++){let m=11+i*167;if(a===2&&i<5){M(m,110,168,380,"#383f46","#131921");for(let S=0;S<43;S++)e(m,114+S*9,168,2,"#090d1388");continue}if(a===0||a===4||a===7)for(let S=0;S<5;S++){let Q=243+S*41;for(let F=0;F<12;F++){let l=Z()*20+11,V=k[Z()*6|0],u=m+13*F;e(u,Q-l,11,l,V),e(u+3,Q-l-4,5,4,V),e(u,Q-l*.79,11,6,I),e(u,Q-l,2,l,"#fff6bb75")}e(m-1,Q,169,8,"#201e22"),e(m,Q,162,2,j);for(let F=0;F<4;F++)e(m+42*F,Q+1,19,4,"#e1ddc2")}else if(a===6){e(m,117,166,382,"#365462");for(let S=0;S<44;S++)e(m,117+S*8,165,2,"#4c6a73");i%2===0&&(e(m+13,236,133,227,"#848785"),e(m+29,281,100,60,"#1b2f3b"),r(m+34,319,"ATM",24,"#9bfae5"),e(m+56,368,56,6,"#11192a"))}else{e(m,362,157,120,"#281911"),e(m,355,157,8,"#8e6243");for(let Q=0;Q<8;Q++)e(m+Q*21,366,4,125,"#58382c"),e(m+15*Q,233+Z()*38,11,31,"#af7644");e(m+71,106,2,83,"#080806");let S=R.createRadialGradient(m+72,209,5,m+72,209,47);if(S.addColorStop(0,"#fff0c1"),S.addColorStop(.58,j),S.addColorStop(1,"#99372600"),e(m+19,163,105,95,S),a!==3){let Q=142+35*Math.sin(i+a);e(m+2,112,159,Q,K+"d8"),r(m+48,213,q[i%q.length],61,I),e(m+15,125,133,2,I)}}if(i===2||i===3)e(m,121,164,361,"#10172287"),x(m,118,167,375,"#788182"),e(m+(i===2?149:11),305,5,68,"#b1ac9e"),e(m+7,293,151,7,I),i===3&&(e(m+67,225,78,43,K),r(m+70,254,"営業中",22,I));else if((i+a)%3===0){e(m+38,254,100,121,I),e(m+42,258,92,42,K),r(m+46,287,q,25,I,84);for(let S=0;S<5;S++)e(m+52,309+11*S,45+29*Z(),5,K)}e(m-4,110,8,388,"#121519"),e(m+4,111,2,380,"#626267")}if(M(9,438,1006,67,"#12111122","#06080b"),e(7,8,1010,94,K),e(12,13,1e3,4,I),e(12,91,1e3,3,I),r(59,76,q,57,I,405),r(509,66,J,25,I,441),a===0||a===4)for(let i of[106,429])e(10,i,1004,14,K);a===2&&r(140,310,"A O K I R I    /    0 3",47,"#97958e"),R.restore()}}))}function _I(){let Z=D$(6289),c=Nm(f$(768,768,R=>{R.lineCap="round";function e(x,M,k,a,q,J){R.beginPath(),R.moveTo(x,M),R.lineTo(k,a),R.lineWidth=q,R.strokeStyle=J,R.stroke()}function r(x,M,k,a,q){let J=Math.sin(k),K=-Math.cos(k);e(x,M,x+a*J,M+a*K,4,"#384429");for(let I=0;I<20;I++){let j=k+(I%2?1:-1)*(.35+Z()*.82)*(1-I*.028),i=x+a*J*I*.049,m=M+a*K*I*.049,S=(.38+.23*Z())*a*(1-I*.032);e(i,m,i+Math.sin(j)*S,m-Math.cos(j)*S,3+Z()*3,"hsl("+(89+Z()*35)+",32%,"+(q+10*Z())+"%)")}}e(380,769,385,68,10,"#473924");for(let x=0;x<34;x++){let M=x/34,k=x%2?1:-1,a=k*(196+145*Z())*(1-.88*M),q={x:383+8*Math.sin(x),y:721-M*626},J=(86+138*Z())*(1-M*.62),K={x:q.x+a,y:q.y-J};e(q.x,q.y,K.x,K.y,4,"#51442f");for(let I=0;I<21;I++){let j=I/21,i=q.x+j*a,m=q.y-J*j;r(i,m,k*((I%2?.04:1.28)+Z()*.59),23+Z()*48,13+j*10+7*M)}}for(let x=0;x<22;x++)r(384,75+28*x,Z()-.5,62,18+Z()*8)}));return c.anisotropy=2,c}function bI(Z,c){Z.sprig={value:_I()};let R=[],e=[],r=[],x=D$(754);function M(m,S,Q,F,l,V){let u=R.length/3;R.push(...m,...S,...Q,...F),e.push(0,l,1,l,1,V,0,V),r.push(u,u+1,u+2,u,u+2,u+3)}let k=(m,S,Q)=>[Math.sin(m)*S,Q,Math.cos(m)*S],a=[7,9,11,14][c],q=[[-.16,.093],[.007,.064],[.05,.05],[.21,.041],[.6,.026],[.95,.007]];for(let m=0;m<a;m++){let S=m*6.283/a,Q=(m+1)*6.283/a,F=(l,V)=>k(l,q[V][1]*(1+Math.cos(l*5.2)*.36/(1+V*V)),q[V][0]);for(let l=1;l<q.length;l++)M(F(S,l-1),F(Q,l-1),F(Q,l),F(S,l),-2,-1)}let J=[56,82,102,126][c];for(let m=0;m<J;m++){let H=function(X,T,g,A,W,i$,z){let h=Math.hypot(g,A),D=i$*A/h,R$=-i$*g/h,K$=(c$,S$)=>[X+D*c$+(S$?g:0),F+z*c$+W*S$,T+R$*c$+(S$?A:0)];M(K$(-1,0),K$(1,0),K$(1,1),K$(-1,1),0,1)},S=m*2.3999+x()*.42,Q=m/J,F=.106+.86*Q,l=(.68+.21*x())*Math.pow(1-Q,.43),V=-.043+.098*Q-x()*.064,u=k(S,l,Math.min(.997,F+V)),s=.345*l,U=[Math.cos(S),0,-Math.sin(S)],f=(X,T,g)=>[u[0]*X+U[0]*g,F+V*X+T,u[2]*X+U[2]*g];M(f(.01,-.004,0),f(.01,.004,0),f(.74,9e-4,0),f(.74,-9e-4,0),-2,-1),M(f(.01,0,-.013),f(.01,0,.013),f(.74,0,.002),f(.74,0,-.002),-2,-1),H(0,0,u[0],u[2],u[1]-F,s,(x()-.5)*.064),c>0&&H(0,0,u[0]*.97,u[2]*.97,(u[1]-F)*.8,s*.42,.046*(1-Q*.56));for(let X=0;X<c+2;X++){let T=.14+X*.13,g=S+(X%2?1:-1)*(.46+x()*.36),A=l*(.86-T)*(.68+x()*.29),W=k(S,l*T,F);H(W[0],W[2],A*Math.sin(g),A*Math.cos(g),V-.029+x()*.061,s*.61,.023*(X%2?1:-1))}}let K=new C$;K.setAttribute("position",new im(R,3)),K.setAttribute("uv",new im(e,2)),K.setIndex(r);let I=new U$({uniforms:Z,side:$m,vertexShader:`varying vec2 st; varying vec3 p;uniform float time; varying vec2 crown;
 ${bm}
 void main(){
  st=uv;p=bending(position,uv);
  crown=vec2(fract(instanceMatrix[1].y*7.418),length(position.xz));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:`uniform sampler2D bark,barkN,barkArm;
 ${nI}
 uniform float daylight,time,rain,snow;
 ${zm}
 varying vec2 st;varying vec3 p;varying vec2 crown;
 void main(){
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  vec3 c;
  if(st.y<0.){
   vec2 tick=vec2(dot(p.xz,vec2(.89,.46)),p.y);
   vec3 wood=texture2D(bark,tick).rgb;
   vec2 arm=texture2D(barkArm,tick).rg;
   n=normalize(n+(texture2D(barkN,tick).xzy*2.-1.)*.53);
   c=wood*vec3(.69,.78,.62)*arm.r*(1.-moisture*.41*arm.g);
  }else{
   vec4 needles=texture2D(sprig,st);
   if(needles.a<.32)discard;
   vec3 tint=mix(vec3(.69,.75,.79),vec3(.96,.88,.68),crown.x);
   float tips=smoothstep(.04,.77,crown.y);
   c=needles.rgb*tint*(.29+.48*st.y+.46*tips);
   c=mix(c,vec3(dot(c,vec3(.27,.58,.15))),.255);
   c=mix(c,vec3(.68,.75,.80)*(.53+.65*needles.g),snow*tips*smoothstep(.07,.38,needles.g));
   c*=1.+.54*max(.0,dot(normalize(p-cameraPosition),solar));
   c+=vec3(.029,.033,.019)*pow(max(.0,dot(n,solar)),6.)*moisture*daylight*tips;
  }
  vec3 scatter=vec3(.12,.184,.236)+daylight*vec3(.38,.47,.51)+sunRGB*sunlit(p,n)*(.26+.69*abs(dot(n,solar)));
  c*=scatter*(1.-moisture*.24);
  float range=length(cameraPosition-p)*(320./farLimit);
  float fog=1.-exp(-pow(max(.0,range-2.)*(.0063+.0068*rain+.021*haze),1.28));
  vec3 air=mix(vec3(.009,.019,.027),mix(vec3(.386,.484,.544),vec3(.322,.381,.423),rain),daylight);
  gl_FragColor=vec4(mix(c,air,fog*.92),1.);
 }`}),j=(m,S)=>S.under>0||Math.abs(S.d)<m.width+[6.3,8.5,11,14][c];function i(m,S){let Q=_m(m,S).filter(V=>j(m,V));if(!Q.length)return;let F=new pi(K,I,Q.length),l=new Pi;return Q.forEach(({s:V,d:u,base:s,a:U,h:f,width:H},X)=>{let T=m.at(V,u,s);l.position.set(T.x,T.y,T.z),l.rotation.y=U,l.scale.set(H*(.463+.026*Math.cos(U*16)),f,H*(.464+.025*Math.sin(U*7))),l.updateMatrix(),F.setMatrixAt(X,l.matrix)}),F.computeBoundingSphere(),F}return{sector:i,detailed:j,dispose(){K.dispose(),I.dispose(),Z.sprig.value.dispose()}}}var zI=`
uniform vec3 car;
uniform vec2 dir;
uniform float time,braking,city,rain,snow,shelter,grade,realism,daylight;
uniform vec3 lamps[8];
uniform vec3 neon[8];
${zm}
${uI}
${Bi}
vec3 fog(vec3 col,float d){
 d*=320./farLimit;
 if(haze>.0)col=mix(col,decode(mix(vec3(.146,.18,.212),vec3(.649,.68,.699),daylight)),1.-exp(-.032*d*haze*(1.-.74*shelter)));
 if(realism>.5){
  if(daylight>.05){
   vec3 fogColor=mix(vec3(.655,.727,.765),vec3(.609,.65,.679),rain);
   float mist=1.-exp(-pow(max(.0,d-2.)*(.0063+.0068*rain),1.28));
   fogColor=mix(vec3(.095,.124,.165),fogColor*mix(vec3(1.),vec3(1.22,.68,.49),dusk),daylight);
   return mix(col,decode(fogColor),max(mist*(.94-.64*shelter),smoothstep(232.,306.,d)));
  }
  float k=(.0039+.0064*rain)*(1.-.49*shelter);
  float density=1.-exp(-pow(max(.0,d-3.)*k,1.24));
  vec3 horizon=mix(vec3(.044,.087,.124),vec3(.119,.18,.217),rain);
  horizon=mix(horizon,vec3(.092,.129,.176)+vec3(.05,.022,.018)*rain,city);
  return mix(col,decode(horizon),max(.89*density,smoothstep(198.,304.,d)));
 }
 float k=.0033+.0048*rain;
 float amt=1.-exp(-pow(max(0.,d-4.)*k,1.35));
 vec3 haze=mix(vec3(.107,.145,.222),vec3(.201,.239,.315),rain);
 return mix(col,haze,max(.94*amt,smoothstep(205.,305.,d)));
}
vec3 beam(vec3 p){
 vec2 v=p.xz-car.xz;
 float f=dot(v,dir), r=dot(v,vec2(-dir.y,dir.x));
 float z=max(0.,f-1.6);
 vec2 slope=(r+vec2(.72,-.72))/(.84+z*.39);
 vec2 beams=exp(-slope*slope*1.52);
 float dy=p.y-car.y-.68-grade*f;
 float cutoff=1.-smoothstep(.1-.008*z,.42+.024*z,dy+.12*smoothstep(-1.,1.,r));
 float hotspot=dot(beams,vec2(.57,.53))*cutoff;
 float light=smoothstep(1.35,3.8,f)*(1.-smoothstep(10.,68.,z));
 float spill=exp(-abs(r)/(.85+z*.49)-abs(dy)*.8)*.46;
 if(realism>.5){
  float left=smoothstep(-1.3,.38,r);
  float rise=.21-.18*left+.007*z;
  float low=1.-smoothstep(rise-.24,rise+.05,dy);
  vec2 narrow=(r+vec2(.64,-.64))/(.72+z*.203);
  float center=dot(exp(-narrow*narrow),vec2(.79,.76))*(.94-.31*left);
  float reach=smoothstep(1.45,3.2,f)*(1.-smoothstep(11.,89.+68.*longBeam,z));
  float combined=(center+.32*dot(beams,vec2(1.)))*mix(low,1.,longBeam)+.58*spill+longBeam*center*.9;
  return vec3(1.,.952,.846)*reach*combined*(1.-daylight*(1.-shelter));
 }
 return vec3(.87,.914,1.)*(hotspot+spill)*light;
}
`,CI=`
varying vec3 P,C;
varying vec2 U;
attribute vec3 tint;uniform float time;
${bm}
void main(){
 P=bending(position,uv);U=uv;C=tint;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Mm=class{constructor(){this.pos=[],this.uv=[],this.col=[],this.ind=[],this.palette=new Map}quad(c,R,e,r,x,M,k=1){let a=this.pos.length/3,q=this.palette.get(x);q||(q=b$(x),this.palette.set(x,q)),this.ind.push(a,a+1,a+2,a,a+2,a+3),this.pos.push(c.x,c.y,c.z,R.x,R.y,R.z,e.x,e.y,e.z,r.x,r.y,r.z);let J=q.r*k,K=q.g*k,I=q.b*k;if(this.col.push(J,K,I,J,K,I,J,K,I,J,K,I),M){let[j,i,m,S]=M;j=(j+Math.sign(m)*2)/2048,i=1-(i+2)/2048,m=(m-Math.sign(m)*4)/2048,S=(S-4)/2048,this.uv.push(j,i-S,j+m,i-S,j+m,i,j,i)}else this.uv.push(-1,0,-1,0,-1,0,-1,0)}mesh(c){let R=new C$;for(let[e,r,x]of[["position",this.pos,3],["uv",this.uv,2],["tint",this.col,3]])R.setAttribute(e,new im(r,x));return R.setIndex(this.ind),new lm(R,c)}};function $l(Z,c,R,e){let r=SI(c,R),x=kI(),M=pI(),k=eI(),a=new am(512,256,{type:R.hdr?Ji:Ri});a.texture.name="RoadMirror",a.depthTexture=new Pm(512,256,Wi);let q=Array.from({length:8},()=>Z$()),J=q.map(()=>Z$()),K=new am(288,288),I=()=>({value:[Z$(),Z$(),Z$(),Z$()]}),j={...e,retail:{value:M},mirrorDepth:{value:a.depthTexture},invMirror:{value:new L$},probeCentre:{value:Z$()},receivesMirror:{value:1},stripes:{value:+!!c.stripes},wheelPatch:I(),tailPatch:{value:[Z$(),Z$()]},signs:I(),signRGB:I(),stripExtent:I(),corridor:{value:new nm},...r.U,realism:{value:0},daylight:{value:0},surround:{value:null},tunnelRanges:{value:new Sm},probeMap:{value:K.texture},probePV:{value:new L$},grade:{value:0},snow:{value:0},rain:{value:.58},shelter:{value:0},time:{value:0},car:{value:Z$()},dir:{value:new nm},braking:{value:0},lamps:{value:q},neon:{value:J},city:{value:0},atlas:{value:k},asphalt:{value:x},mirrorMap:{value:a.texture},refl:{value:new L$},width:{value:5},finish:{value:0}},i=bI(j,c.green),m=oI(c,R,j),S=new lm(new mI(540,44,26),new U$({uniforms:j,side:Yi,depthWrite:!1,vertexShader:`
   varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:`
   varying vec3 v; uniform sampler2D sky,overcast;uniform float rain,time,realism,city,daylight;
   ${Bi}
   ${dI}
   void main(){
    vec3 n=normalize(v);
    float h=asin(n.y),a=atan(n.x,-n.z)*.31831+.35;
    vec2 st=vec2(fract(a+.00038*time*smoothstep(.04,.44,h)),.319+h*.872);
    vec3 col=texture2D(sky,st).rgb;
    if(st.x<.025||st.x>.975){
     float k=st.x<.5?st.x:st.x-1.;
     col=mix(texture2D(sky,vec2(1.-abs(k),st.y)).rgb,texture2D(sky,vec2(abs(k),st.y)).rgb,smoothstep(-.025,.025,k));
    }
    col*=1.23-.26*rain;
    col=mix(col,vec3(.012,.021,.045),rain*.27);
    if(realism>.5){
     float haze=(1.-smoothstep(.0,.27,abs(h)))*(.11+.23*rain);
     vec3 horizon=mix(vec3(.014,.028,.044),vec3(.041,.025,.027),city);
     col=mix(col*vec3(.61,.76,.79),horizon,haze);
     col+=vec3(.082,.024,.004)*city*exp(-abs(h-.04)*6.)*.19;
    }
    vec3 moon=normalize(vec3(-.45,.46,.74));
    float md=dot(moon,n);
    col+=vec3(.74,.794,.856)*(smoothstep(.99977,.99986,md)+.056*pow(max(md,.0),94.))*(1.-cloudiness);
    if(daylight>.0){
     vec3 night=col;
     vec2 cloud=vec2(st.x,clamp(.408+h*.97,.015,.984));
     vec3 valley=texture2D(overcast,cloud).rgb;
     if(st.x<.037||st.x>.963){
      float edge=st.x<.5?st.x:st.x-1.;
      valley=mix(texture2D(overcast,vec2(1.-abs(edge),cloud.y)).rgb,texture2D(overcast,vec2(abs(edge),cloud.y)).rgb,smoothstep(-.037,.037,edge));
     }
     col=mix(valley,vec3(.547,.636,.719),smoothstep(.34,.77,h))*(1.06-.147*rain);
     col=mix(col,vec3(.19,.254,.258),.18*(1.-smoothstep(.0,.18,h)));
     col=mix(night,atmosphere(n,col),daylight);
    }
    gl_FragColor=vec4(mix(col,vec3(.155+.51*daylight),.85*haze),1.);
   }`}));S.layers.enable(3),S.renderOrder=10,S.frustumCulled=!1,Z.add(S);let Q=new U$({uniforms:j,side:$m,vertexShader:CI,fragmentShader:zI+`
 varying vec2 U;varying vec3 C,P;
 uniform sampler2D atlas,retail,cedars,wall,wallN,wallArm,litter,litterN,litterArm;
 void main(){
  bool forest=U.x>=2.;
  float plant=forest?1.:0.;
  bool concrete=U.x>=0.&&U.x<.63&&U.y<.25;
  float d=distance(P,cameraPosition);
  vec3 gn=normalize(cross(dFdx(P),dFdy(P))+vec3(0.,.0000001,0.)),n=gn;
  vec3 v=normalize(cameraPosition-P);
  vec3 base=C,emission=vec3(0.);
  float rough=.86,specular=.014;
  float day=daylight*(1.-shelter);
  if(forest){
   vec4 t=texture2D(cedars,vec2(U.x-2.,U.y));if(t.a<.32)discard;
   vec3 moss=mix(vec3(.86,.95,1.),vec3(1.,.925,.66),smoothstep(.006,.36,C.r));
   float near=1.-smoothstep(20.,83.,d);
   float boughs=.76+.24*smoothstep(.04,.33,t.g);
   base=(t.rgb*vec3(.78,.89,.76)*moss*C+vec3(.001,.0035,.003))*(.34+.87*smoothstep(.02,.71,U.y));
   base*=mix(1.,boughs,near);
   base=mix(base,vec3(.57,.64,.69)*(.71+.53*t.g),snow*smoothstep(.11,.44,t.g));
  }else if(concrete){
   vec3 tangent=normalize(cross(vec3(.00001,1.,0.),gn));
   vec2 st=vec2(U.x*4.,P.y*.25);
   vec3 bump=texture2D(wallN,st).xyz*2.-1.;
   vec2 arm=texture2D(wallArm,st).rg;
   n=normalize(gn+(tangent*bump.x+vec3(0.,1.,0.)*bump.y)*1.12);
   float runoff=texture2D(wallArm,st*vec2(4.2,.26)).g;
   float gap=abs(fract(P.y*.669+.05)-.5);
   float moss=smoothstep(.33,.63,runoff+.17*bump.y+.07*arm.g);
   base*=texture2D(wall,st).rgb*vec3(.954,.962,.88)*arm.r;
   base*=mix(vec3(1.),vec3(.39,.54,.32),moss*(.45+.51*moisture));
   base*=(.55+.45*smoothstep(.001,.012,gap))*(.61+.62*arm.x);
   rough=clamp(arm.g-.27*moisture*moss,.29,.85);
   specular=.02+.14*moisture;
  }else if(U.x>1.){
   vec3 s=texture2D(retail,U-vec2(1.,0.)).rgb;
   float fres=pow(1.-clamp(dot(n,v),.0,1.),3.);
   float glass=step(.02,fract(U.y*4.))*(1.-step(.79,fract(U.y*4.)));
   vec3 sky=mix(vec3(.015,.023,.04),vec3(.22,.32,.41),day)*(.36+.52*abs(v.y));
   float bay=fract(U.x*12.);
   float kick=smoothstep(.0,.11,fract(U.y*4.));
   float shade=.66+.34*smoothstep(.0,.16,min(bay,1.-bay));
   vec3 ray=reflect(-v,n);
   float paneLight=pow(max(.0,cos(34.*ray.x+17.*ray.z+.7*sin(47.*ray.y))),14.);
   vec3 strip=mix(vec3(.066,.145,.186),vec3(.28,.155,.095),.5+.5*sin(P.z*.38));
   sky+=strip*paneLight*(1.-day);
   emission=s*(.38+1.85*(1.-day))*(1.-.49*fres*glass)+sky*(.16+.84*fres)*glass;
   emission*=mix(1.,shade*kick,glass);
   base=.51*s;rough=.168;specular=.19;
  }else if(U.x>=0.){
   vec4 t=texture2D(atlas,U);if(t.a<.45)discard;
   base*=t.rgb;
   if(U.y>.75){
    float pane=smoothstep(.078,.28,t.r+t.g);
    float glass=1.-smoothstep(.069,.17,abs(t.b-t.r)+.54*t.r);
    float facade=fract(U.y*20.);
    float wall=max(step(.835,facade),1.-step(.15,facade));
    float refl=clamp(.15+.79*pow(1.-abs(dot(v,n)),3.),0.,1.);
    // Pane-by-pane light variation, a recessed blind and a vertical
    // shadow against the frame, projected in the facade's own coordinates.
    float model=floor(4.*U.x);
    float bays=model<.5?6.:model<1.5?8.:model<2.5?5.:4.;
    vec2 grid=vec2(fract(U.x*4.)*bays,U.y*20.);
    vec2 cell=floor(grid);
    float seed=fract(sin(dot(cell,vec2(12.81,31.72))+model*73.71)*833.56);
    vec2 part=fract(grid);
    float room=1.-wall;
    float blind=smoothstep(seed*.62+.31,seed*.62+.35,part.y)*room;
    float slats=.5+.5*cos(part.y*139.);
    blind*=.5+.26*slats*(1.-smoothstep(.02,.093,fwidth(grid.y)));
    float frame=smoothstep(.002,.127,min(part.x,1.-part.x));
    float glow=step(.49,seed);
    vec3 temp=mix(vec3(.57,.84,1.14),vec3(1.33,.81,.39),fract(seed*7.9));
    emission=base*(.23+1.36*pane)*mix(.19,1.51,glow)*temp*(1.-day);
    vec3 offices=mix(vec3(.023,.037,.063),vec3(.194,.264,.321),pane);
    offices=mix(offices,vec3(.25,.377,.53),refl*glass);
    offices*=mix(.54,1.,frame)*(1.-.61*blind);
    base=mix(offices,vec3(.082,.074,.067)+base*.94,wall)+base*.091;
    emission*=mix(.9,.08,wall)*(.51+.49*frame)*(1.-blind);
    specular=.089+.039*glass;rough=.29;
   }else if(U.y>.5){
    emission=base*1.93*(1.-day);
    specular=.06;rough=.58;
   }
  }else if(U.x<0.&&U.y>1.5){
   emission=base*2.7*(1.-day);
  }else if(U.x< -1.5){
   plant=1.;
   base*=vec3(.84,.93,.72)*(.32+.79*U.y);
   base+=vec3(.017,.028,.009)*pow(max(.0,dot(-v,solar)),3.)*day*U.y;
  }else if(city<.5&&C.g<.079&&C.g>C.r&&abs(gn.y)>.39){
   // Forest Floor is 2.13 m across at 1K.
   vec2 st=(P.xz+P.yy*.35)/2.13;
   vec2 packedRG=texture2D(litterArm,st).rg;
   n=normalize(gn+(texture2D(litterN,st).xzy*2.-1.)*.53);
   base=texture2D(litter,st).rgb*mix(vec3(.055,.105,.087),vec3(.157,.256,.14),smoothstep(.42,.91,packedRG.g))*packedRG.r;
   rough=packedRG.g*(1.-moisture*.31);
  }else if(C.g<.038){
   base*=.69+1.24*texture2D(wall,vec2(P.x+P.z,P.y)*.24).rgb;
  }else{
   rough=.52-.25*moisture;
   specular=.105+.116*moisture;
  }
  vec3 R=reflect(-v,n);
  float facing=forest?.25+.42*U.y+.23*max(.0,dot(-v,solar)):max(.0,dot(n,solar));
  float vis=sunlit(P,n);
  vec3 diffuse=mix(vec3(.129,.182,.264),vec3(.49,.519,.567)*(.83+.38*n.y)+sunRGB*(.21+.89*facing)*vis,day);
  vec3 glint=sunRGB*vis*pow(max(0.,dot(R,solar)),mix(156.,12.,rough))*2.;
  if(d<96.)for(int i=0;i<8;i++){
   vec3 D=lamps[i]-P;
   vec3 lamp=neon[i]*(32./(12.+dot(D,D)));
   diffuse+=lamp*(.22+.68*max(.0,dot(n,normalize(D))));
   glint+=lamp*pow(max(0.,dot(normalize(D),R)),mix(119.,11.,rough));
  }
  if(city>.5&&d<93.&&day<.98){
   vec3 strip;
   diffuse+=signsLight(P,n,R,rough,strip)*.37;
   glint+=strip;
  }
  diffuse+=beam(P)*mix(1.82,.81,plant);
  vec3 c=base*diffuse+emission+specular*(glint+ambient(R,rough)*.31);
  c*=mix(1.,.72+.24*day,plant);
  gl_FragColor=vec4(fog(c,d),1.);
 }`}),F=new U$({uniforms:j,transparent:!0,side:$m,depthWrite:!1,blending:em,vertexShader:CI,fragmentShader:`
 varying vec2 U;varying vec3 C,P;
 uniform float rain,shelter,realism,daylight;
 void main(){vec2 q=(U-.5)*2.;float a=max(0.,1.-length(q));
 float v=pow(a,3.)*.45+pow(a,12.)*.55+.22*pow(max(0.,1.-abs(q.y)),65.)*a;
 if(realism>.5)v=pow(a,4.)*.34+pow(a,19.)*1.4;
 gl_FragColor=vec4(C*.46,v*(1.-.997*daylight*(1.-shelter))*(.79+.41*rain)*(1.-smoothstep(26.,220.,distance(P,cameraPosition))));}`}),l=new U$({side:$m,uniforms:j,vertexShader:"varying vec3 P,C;varying vec2 U;void main(){P=position;U=uv;C=vec3(1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:zI+`
 varying vec2 U;varying vec3 C,P;
 uniform mat4 invMirror;
 uniform sampler2D asphalt,mirrorMap,mirrorDepth,pavement,paveN,paveArm;
 ${xI}
 uniform vec3 wheelPatch[4],tailPatch[2];
 uniform float width,finish,receivesMirror; uniform mat4 refl;uniform vec4 tunnelRanges;
 void main(){
  float x=U.x,s=U.y,d=distance(cameraPosition,P);
  vec2 tex=vec2(x+.95,s);
  vec2 st=tex*.273;
  vec3 n=texture2D(asphalt,tex*.086).rgb;
  vec3 patches=texture2D(asphalt,tex*.0078).rgb;
  vec3 grain=texture2D(pavement,st).rgb;
  vec3 relief=texture2D(paveN,st).rgb*2.-1.;
  vec2 arm=texture2D(paveArm,st).rg;
  // Same depressions that change each wheel's friction in physics.mjs.
  float film=clamp(.65*sin(s*.228+x*.90)+.48*cos(s*.54-x*1.3)+.21,0.,1.);
  vec2 shade=min(vec2(s)-tunnelRanges.xz,tunnelRanges.yw-vec2(s));
  float wet=moisture*(1.-.82*clamp(max(shade.x,shade.y)/11.,0.,1.));
  float poolDepth=film*.61+patches.g*.45+.17*n.r-.14*arm.g;
  float water=smoothstep(.5,.85,poolDepth+wet*.28)*wet;
  float edge=abs(abs(x)-width+.52);
  float mask=1.-smoothstep(.084,.131,edge);
  vec3 paint=vec3(.86,.882,.92)*mask;
  if(city>.5){
   float dash=1.-smoothstep(2.7,2.95,mod(s+1.,7.));
   paint+=vec3(.88,.9,.95)*dash*(1.-smoothstep(.055,.105,abs(abs(x)-3.4)));
  }
  paint+=vec3(.99,.50,.078)*(1.-smoothstep(.046,.089,abs(abs(x)-.137)));
  float finishStripe=step(finish-1.6,s)*step(s,finish);
  paint=mix(paint,vec3(mod(floor(x*2.5)+floor(s*2.5),2.)),finishStripe);
  float wear=smoothstep(.26,.67,n.g+patches.b*.34+relief.x*.41);
  paint*=.48+.52*wear;
  float rut=abs(abs(abs(x)-width*.49)-.765);
  ${BI}
  float burn=(1.-smoothstep(.06,.38,rut))*(.045+wet*.095);
  vec4 reflectP=refl*vec4(P,1.);
  vec2 f=reflectP.xy/max(.001,reflectP.w)*.5+.5;
  float fall=clamp(1.3-abs(f.x-.5)*2.,0.,1.)*clamp(1.3-abs(f.y-.5)*2.,0.,1.)*step(0.,reflectP.w);
  vec3 gn=normalize(cross(dFdx(P),dFdy(P)));
  if(gn.y<0.)gn=-gn;
  vec3 view=normalize(cameraPosition-P);
  float rough=clamp(.47+arm.g*.6-.33*wet-.31*water,.07,1.);
  vec2 q=P.xz-car.xz;
  float side=abs(dot(q,vec2(-dir.y,dir.x))),forward=dot(q,dir);
  vec3 col=vec3(0.);
  ${tI}
  gl_FragColor=vec4(fog(col,d),1.);
 }`}),V=[],u,s=[],U=[],f=new Float64Array(9);function H(C,F$,J$,t$,M$){let k$=0;for(let V$=0;V$<V.length;V$++){let x$=V[V$][F$];for(let L=0;L<x$.length;L++){let j$=x$[L],y=Math.abs(j$.s-J$-t$);if(k$===M$&&y>=f[k$-1])continue;let b=Math.min(k$,M$-1);for(;b>0&&y<f[b-1];)f[b]=f[b-1],C[b]=C[b-1],b--;C[b]=j$,f[b]=y,k$<M$&&k$++}}C.length=k$}function X(C){let F$=new Mm,J$=C*80,t$=J$+80,M$=D$(8146+C),k$=new Mm,V$=new Mm,x$=new Mm,L=16777215,j$=u.width,y=($,B,N)=>{let d=u.at($,B,N);return Z$(d.x,d.y,d.z)},b=[],d$=[],G$=[],g$=Vm[+u.city].some(([$,B])=>J$>=$&&J$<B);function s$($,B,N,d,w,_,Y=!1,G=1,l$=k$){let q$=Z$(m$(B),0,v(B)).multiplyScalar(N/2),H$=Z$(0,d/2,0),B$=(N$,Q$)=>$.clone().addScaledVector(q$,N$).addScaledVector(H$,Q$);(Y?V$:l$).quad(B$(-1,-1),B$(1,-1),B$(1,1),B$(-1,1),w,Y?[0,0,2048,2048]:_,G)}function t($,B,N,d){let w=B.clone().sub($).normalize(),_=Z$(1,0,0).cross(w);_.lengthSq()<.05&&(_=Z$(0,0,1).cross(w)),_.normalize().multiplyScalar(d*.5);let Y=_.clone().cross(w);for(let G of[_,Y])k$.quad($.clone().sub(G),$.clone().add(G),B.clone().add(G),B.clone().sub(G),N)}function o($,B,N,d,w,_,Y,G){k$.quad(y($,N,w),y(B,N,w),y(B,d,_),y($,d,_),Y,G)}for(let $=J$;$<t$;$+=2){x$.quad(y($,-j$,0),y($,j$,0),y($+2,j$,0),y($+2,-j$,0),L),x$.uv.splice(-8,8,-j$,$,j$,$,j$,$+2,-j$,$+2);for(let B of[-1,1]){let N=j$*B;if(o($,$+2,N,N+B*.6,-.012,-.012,2699338),o($,$+2,N,N,.01,.14,6646138),o($,$+2,N,N+.17*B,.14,.14,8751509),g$){let w=B*(j$+.15),_=B*(j$-.92);if(o($,$+2,w,w,0,4.52,11975371,[0,1536,256,512]),o($,$+2,w,_,4.5,5.67,3752795),o($,$+2,_,0,5.65,5.65,1645616),o($,$+2,N,N,1.08,1.21,16738588),o($,$+2,N,N,1.21,1.29,16763281),o($,$+2,N,N,2.52,2.59,1448748),o($,$+2,N,N,3.8,3.94,1120304),o($,$+2,B*1.67,B*1.97,5.59,5.61,6514552),$%8===0){let Y=y($+1,B*(j$-1.42),5.41),G=u.city?5765611:16744755;o($,$+2,B*(j$-.96),B*(j$-1.84),5.44,5.44,u.city?12779519:16768911),s$(Y,u.at($).a,5,4,G,null,!0,.98),b.push({s:$,pos:Y,c:b$(G)}),t(y($,w-.06*B,.02),y($,w-.06*B,4.46),6976139,.105),t(y($,_,5.52),y($,0,5.52),4212058,.14)}$%40===0&&(s$(y($,N-B*.08,2.14),u.at($).a+B*1.2,.78,.85,15882800),s$(y($-.04,N-B*.12,2.14),u.at($).a+B*1.2,.58,.66,16767690))}else if(!u.city&&B===-1){let w=_=>y(_,-j$-7,-3.6+1.24*v(_*.13));k$.quad(y($,-j$-.48,-.01),y($+2,-j$-.48,-.01),w($+2),w($),2241830),k$.quad(w($),w($+2),y($+2,-j$-19,-7.8),y($,-j$-19,-7.8),1583648)}else if(!u.city&&B===1){let w=l$=>2.22+1.04*v(l$*.038),_=l$=>y(l$,N+1.2,w(l$));k$.quad(y($,N+.34,-.12),y($+2,N+.34,-.12),_($+2),_($),14605804,[0,1536,512,512]),k$.quad(_($),_($+2),y($+2,N+4,w($+2)+1.4),y($,N+4,w($)+1.4),1122080);let Y=l$=>y(l$,N+15,w(l$)+2.4+v(l$*.117)*1.3);k$.quad(y($,N+4,w($)+1.4),y($+2,N+4,w($+2)+1.4),Y($+2),Y($),1780509);let G=l$=>y(l$,N+23,w(l$)+3.42+v(l$*.071)*1.26);k$.quad(Y($),Y($+2),G($+2),G($),1780509),t(_($),_($+2),3423044,.075)}let d=B*(j$+.025);(g$||!u.city||$%40<27)&&(o($,$+2,d,d,.42,.71,6054769),o($,$+2,d,d-.061*B,.53,.59,4343398),o($,$+2,d,d+.09*B,.71,.76,10660540),$%4===0&&(t(y($,d+.06*B,.08),y($,d+.06*B,.83),6976129,.122),s$(y($,d-.05*B,.75),u.at($).a,.095,.15,B<0?16734500:16770758)))}}function E($,B){let N=B*(j$+.25),d=u.at($).a,w=y($,N-1.95*B,6.42),_=Math.floor($/20)%3===1?10214655:16756841;t(y($,N,0),y($,N,6.14),4608362,.116),t(y($,N,5.91),y($,N-B,6.55),7108498,.086),t(y($,N-B,6.55),y($,N-B*2.42,6.55),5332597,.12),t(y($,N-B*1.56,6.43),y($,N-B*2.38,6.43),16774087,.142),s$(w,d,6.6,6.6,_,null,!0,1.33),s$(w,d,12,1.2,_,null,!0,.45),s$(w,d,1.6,1.6,16776414,null,!0,1.6),b.push({s:$,pos:w,c:b$(_)})}if(!g$)for(let $=J$;$<t$;$+=20)E($+9,$/20&1?-1:1),u.city&&E($+12,$/20&1?1:-1);if(!g$)for(let $=J$;$<t$;$+=40){let B=-j$-.72;t(y($,B,-.4),y($,B,9),1513252,.18);for(let N of[6.9,8.52]){t(y($,B-.86,N),y($,B+.86,N),1185835,.096);for(let d of[-.72,0,.72]){let w=y($,B+d,N+.17),_=y($+40,B+d,N+.17);t(w,y($,B+d,N),1513252,.08);let Y=w;for(let G=1;G<=8;G++){let l$=w.clone().lerp(_,G/8);l$.y-=v(p*G/8)*(.74+d*.29),t(Y,l$,1053476,.023),Y=l$}}}}if(g$){if(Vm[+u.city].some(([$])=>J$===$)){let $=J$;for(let B of[-1,1]){let N=B*(j$+.14);k$.quad(y($,N,-2),y($,N+B*7,-2),y($,N+B*7,8.2),y($,N,8.2),10266807,[0,1536,720,512]),t(y($,N,.12),y($,N,5.9),16764776,.13)}k$.quad(y($,-j$-.16,5.54),y($,j$+.16,5.54),y($,j$+.16,8.2),y($,-j$-.16,8.2),8228257,[0,1536,1100,256]),s$(y($-.1,0,6.83),u.at($).a,4.4,1.94,16777215,[768,1280,512,256])}}else if(u.city)for(let $ of[-1,1])for(let B=J$;B<t$;B+=16){let Y=function(H$,B$,N$){return _.clone().add(Z$(H$*m$(d)+N$*v(d),B$,H$*v(d)-N$*m$(d)))},N=11+M$()**1.5*55,d=u.at(B).a,w=$*(j$+3.4+M$()*3),_=y(B,w,-.28),G=Math.floor(B/16)+1024+($>0?5:0),l$=(G*3+Math.floor(G*.35))%4,q$=(G*5+Math.floor(G/6))%8;G$.push([Y,$,N,l$,q$]);for(let H$ of[0,1]){let B$=[10747114,16549962,7765381,16170617,11849215,16482889,9882320,16759673][(q$+H$*3)%8],N$=H$?3.44:-3.44;d$.push({s:B+N$,pos:Y(-$*.245,2.14,N$),c:b$(B$).multiplyScalar(.46),axis:Z$(v(d)*3.02,0,-m$(d)*3.02)})}for(let H$=0;H$<N;H$+=17){let B$=Math.min(H$+17,N),N$=[512*l$,512*(1-(B$-H$)/17),512,512*(B$-H$)/17];k$.quad(Y(0,H$,-7),Y(0,H$,7),Y(0,B$,7),Y(0,B$,-7),13093096,N$);for(let Q$ of[-7,7])k$.quad(Y(0,H$,Q$),Y($*15,H$,Q$),Y($*15,B$,Q$),Y(0,B$,Q$),9868985,N$)}s$(Y(6*$,N+.24,-5),d,.27,.25,16724566),s$(Y(6*$,N+.24,-5),d,4,4,16718136,null,!0);for(let H$ of G%7===1?[-5,4]:G%5===1?[]:[G%2?-4:5]){let B$=(G*7+(H$<0?3:6)+Math.floor(G/8))%16,N$=.89+M$()*.65,Q$=3.46+N$*2+M$()*1.77,v$=Y(-$*1.76,Q$,H$),h$=[16718419,3135231,16733749,1695167,16522375,16770192][B$%6];for(let A$ of[-1.46,1.46])t(Y(0,Q$+N$*A$,H$),Y(-1.76*$,Q$+N$*A$,H$),2961730,.106);s$(v$,d+$*.41,N$,N$*4,L,[128*B$,512,128,512]),s$(v$,d+$*.41,N$*2.7,N$*6,h$,null,!0,.29),d$.push({s:B+H$,pos:v$,c:b$(h$),axis:Z$(0,N$*1.94,0)})}o(B,B+16,j$*$,(j$+14)*$,.029,.03,2105909)}else{for(let $ of _m(u,C)){let{i:B,s:N,d,side:w,h:_,base:Y,a:G,width:l$,tint:q$,under:H$}=$,B$=y(N,d,_/2+Y),N$=[4096+B%2*1024,0,1024,2048],Q$=l$*(H$&&c.green>0?.81:.89+.109*m$(B*27)),v$=i.detailed(u,$)?F$:k$;s$(B$,G,Q$,_,14477770,N$,!1,q$,v$),s$(B$,G-1.57,Q$,_,11322550,N$,!1,q$,v$),(w>0||H$)&&t(y(N,d,Math.min(Y-1.7,w>0?.25:-8.1)),y(N,d,Y+_*.43),2432793,.18)}for(let $=J$;$<t$;$+=8){let B=u.at($);if(Math.abs(B.k)<.008)continue;let N=B.k>0?-1:1,d=N*(j$+.07);t(y($+.058,d,.4),y($+.058,d,1.63),10265513,.05),s$(y($,d,1.58),B.a+N*.47,.93,.95,16768956,N<0?[512,1024,256,256]:[768,1024,-256,256])}}if(!g$&&C>=0&&C%3===0){let $=J$+31,B=u.at($).a,N=j$-.18;t(y($,N,0),y($,N,6.6),6583435,.18),t(y($,N,5.96),y($,-1.8,5.96),8226201,.14),s$(y($-.16,.86,5.52),B,5.1,2.55,L,[0,u.city?1280:1024,512,256]),s$(y($,-j$+.03,1.82),B-.27,.93,.93,L,[512,1280,256,256]),t(y($,-j$+.03,.3),y($,-j$+.03,1.69),11383741,.052)}if(!g$&&(J$===0||J$%400===0))for(let $ of[-1,1]){let B=J$+($<0?17:6.4),N=u.at(B).a,d=$*(j$+.04),w=y(B,d,2.64);t(y(B,d,.08),y(B,d,1.39),6976129,.11),s$(w,N+$*.52,.91,3.64,L,[$<0?768:0,512,128,512]);let _=$<0?16737096:16718157;s$(w,N+$*.52,3.5,6,_,null,!0,.52),b.push({s:B,pos:w,c:b$(_)})}if(J$===u.len||J$<u.len&&t$>u.len){let $=u.len;for(let B of[-1,1])t(y($,B*j$,0),y($,B*j$,6),16337518,.33);s$(y($,0,5),u.at($).a,2*j$,2.2,L,[768,1024,512,256])}let $$=k$.mesh(Q),I$=V$.mesh(F),P=x$.mesh(l);$$.layers.enable(2),$$.layers.enable(3),I$.layers.enable(3),I$.renderOrder=2,Z.add($$,I$,P);let n=F$.ind.length?F$.mesh(Q):null;return n&&(n.layers.enable(2),n.layers.enable(3),Z.add(n)),{idx:C,building:$$,halo:I$,road:P,lampList:b,blocks:G$,signList:d$,proxies:n}}function T(C){S$=!0;for(let t$ of V)g(t$);let[F$,J$=F$]=Vm[+C.city];j.tunnelRanges.value.set(...F$,...J$),V=[],u=C,j.width.value=u.width,j.finish.value=u.len,j.city.value=+u.city}function g(C){C.pines&&(Z.remove(C.pines),C.pines.dispose());for(let F$ of[C.building,C.halo,C.road,C.extra,C.proxies])F$&&(Z.remove(F$),F$.geometry.dispose())}function*A(C){let F$=new Mm;for(let J$ of C.blocks)wI(F$,...J$),yield;return yield*LI(u,C.idx,F$,Q,c)}function W(C,F$,J$,t$,M$,k$,V$){j.daylight.value=r.update(t$,k$,M$,V$),j.snow.value=M$.snow,j.rain.value=M$.rain,j.shelter.value=Xi(C.s,u.city),j.grade.value=u.at(C.s).g*m$(C.psi);let x$=Math.floor(C.s/80),L=C.s-x$*80,j$=3+c.distance+(L>23?1:0);for(let b=V.length-1;b>=0;b--)(V[b].idx<x$-1||V[b].idx>x$+j$)&&g(V.splice(b,1)[0]);for(let b=x$-1;b<=x$+j$;b++)V.some(d$=>d$.idx===b)||V.push(X(b));for(let b of V){let d$=j.realism.value>0&&b.idx<=x$+c.environment+1+(L>47?1:0),G$=j.realism.value>0&&b.idx===x$+c.environment+2&&L>6;if(!b.extra&&(G$||d$)){let s$=b.builder??=A(b),t=s$.next();if(d$)for(;!t.done;)t=s$.next();t.done&&(b.builder=null,b.extra=t.value,b.extra.layers.enable(2),b.extra.layers.enable(3),Z.add(b.extra))}b.extra&&(b.extra.visible=d$);let g$=b.idx<=x$+1+(L>65?1:0);g$&&b.pines===void 0&&(b.pines=i.sector(u,b.idx)||null,b.pines&&(Z.add(b.pines),b.pines.layers.enable(2))),b.pines&&(b.pines.visible=g$),b.proxies&&(b.proxies.layers.set(3),b.pines?.visible||(b.proxies.layers.enable(0),b.proxies.layers.enable(2)))}j.time.value=t$,j.braking.value=C.brake,j.dir.value.set(v(J$),-m$(J$)),j.car.value.copy(F$);let y=u.at(C.s).a;j.corridor.value.set(v(y),-m$(y)),H(U,"signList",C.s,0,5);for(let b=0;b<4;b++){let d$=U[b],G$=j.signRGB.value[b];if(G$.set(0,0,0),!d$)continue;j.signs.value[b].copy(d$.pos),j.stripExtent.value[b].copy(d$.axis);let g$=u$((Math.abs((U[4]?.s??1e5)-C.s)-Math.abs(d$.s-C.s))*.26);G$.set(d$.c.r,d$.c.g,d$.c.b).multiplyScalar(g$*(1-j.daylight.value)*(1-j.shelter.value))}H(s,"lampList",C.s,9,9);for(let b=0;b<8;b++){let d$=s[b];q[b].copy(d$.pos),J[b].set(d$.c.r,d$.c.g,d$.c.b).multiplyScalar((1-.93*j.daylight.value*(1-j.shelter.value))*u$((Math.abs(s[8].s-C.s-9)-Math.abs(d$.s-C.s-9))*.23))}}function i$(C,F$){let J$=j.car.value,t$=u.at(F$.s).a;C.wheels.forEach(({pivot:M$},k$)=>{let V$=j.wheelPatch.value[k$].copy(M$.position);V$.y=0,V$.applyMatrix4(C.root.matrixWorld);let x$=v(t$)*(V$.x-J$.x)-m$(t$)*(V$.z-J$.z);V$.y=u.at(F$.s+x$,F$.d+(V$.x-J$.x)*m$(t$)+(V$.z-J$.z)*v(t$)).y});for(let M$=0;M$<2;M$++){let k$=j.tailPatch.value[M$].set(0,0,0),V$=0;for(let x$ of C.tails)x$.position.x>0==!!M$&&(k$.add(x$.position),V$++);k$.multiplyScalar(1/Math.max(1,V$)).applyMatrix4(C.body.matrixWorld)}}let z=new dm;function h(C,F$,J$,t$,M$=0,k$=0){z.copy(F$),z.layers.disable(0),z.layers.enable(3);let V$=Z$(-M$*v(k$),1,M$*m$(k$)).normalize(),x$=V$.dot(F$.position.clone().sub(j.car.value));z.position.addScaledVector(V$,-2*x$);let L=F$.getWorldDirection(Z$()).reflect(V$);j.realism.value?z.up.set(0,1,0).applyQuaternion(F$.quaternion).reflect(V$):z.up.set(0,-1,0),z.lookAt(L.add(z.position)),z.updateMatrixWorld(),j.refl.value.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.invMirror.value.copy(j.refl.value).invert();for(let j$ of V)j$.road.visible=!1;a.setSize(t$,Math.ceil(t$/F$.aspect)),C.setRenderTarget(a),C.render(Z,z);for(let j$ of V)j$.road.visible=!0}let D=new dm(147,1,.28,640);D.rotation.x=Math.PI*.5;function R$(C,F$){D.position.copy(F$),D.position.y+=1.36,D.updateMatrixWorld(),j.probePV.value.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse);for(let J$ of V)J$.road.visible=!1;C.setRenderTarget(K),C.render(Z,D);for(let J$ of V)J$.road.visible=!0}let K$,c$,S$=!0;function a$(C){j.realism.value=+C,S$=!0,!C&&K$&&(K$.dispose(),K$=c$=null,j.surround.value=null)}function r$(C,F$,J$,t$,M$,k$){let V$=Math.min(R.cubeSize,[128,320,448,640][c.reflections]);if(!K$||K$.width!==V$){K$?.dispose(),K$=new HI(V$,{type:R.hdr&&c.reflections>0?Ji:Ri,generateMipmaps:!0,minFilter:Ei}),c$=new II(.18,320,K$);for(let L of c$.children)L.far=640,L.updateProjectionMatrix();S$=!0,j.surround.value=K$.texture}let x$=[3,1,1,1][c.reflections]*(k$?3:1);if(!(!S$&&!t$&&J$%x$)){j.moisture.value<=.001&&j.refl.value.identity(),c$.position.copy(F$),c$.position.y+=1.04,j.probeCentre.value.copy(c$.position),j.receivesMirror.value=0;for(let L of V)L.pines?.visible&&(L.restoreCrown=!0,L.pines.visible=!1,L.proxies.layers.enable(0));try{if(S$||t$)c$.update(C,Z),S$=!1;else{c$.updateMatrixWorld();let L=c.reflections===0?[Math.floor(J$/x$)%6]:c.reflections===3?[0,1,2,3,4,5]:[[0,1],[4,5],[2,3],[0,1],[4,5]][J$%5];for(let j$=0;j$<L.length;j$++){let y=L[j$];K$.texture.generateMipmaps=j$===L.length-1,C.setRenderTarget(K$,y),C.render(Z,c$.children[y])}C.setRenderTarget(null)}}finally{for(let L of V)L.restoreCrown&&(L.proxies.layers.disable(0),L.pines.visible=!0,L.restoreCrown=!1);j.receivesMirror.value=1}}}return{U:j,footprint:i$,weather:r,route:T,update:W,reflect:h,environment:R$,setRealism:a$,capture:r$,shadows:m,dispose(){for(let C of V)g(C);V.length=0;for(let C of[Q,l,F,x,M,k,a,K,K$,m,i])C?.dispose()}}}var nl={shogun:{coat:2969968,accent:8753303,glass:[-1.01,-.256,.954,1.754,.683],plate:"37-26",stations:[[0,.749,.887],[.07,.792,.96],[.21,.858,.995],[.305,.89,.983],[.56,.926,.98],[.76,.96,1],[.91,.942,.98],[1,.907,.933]]},akuma:{coat:16749351,accent:1644576,glass:[-.966,-.058,.55,1.737,.562],plate:"07-28",stations:[[0,.524,.814],[.055,.627,.891],[.178,.72,1],[.288,.759,.97],[.48,.774,.913],[.62,.801,.966],[.766,.841,1],[.906,.843,.988],[.966,.802,.966],[1,.767,.928]]},kage:{coat:15656398,accent:1514789,glass:[-.822,-.196,.61,1.842,.648],plate:"86-14",stations:[[0,.67,.918],[.08,.723,.964],[.22,.781,.999],[.34,.829,.969],[.59,.878,.975],[.787,.908,1],[1,.849,.95]]}},ml=new WeakMap;function il(Z,c,R){let e=ml.get(Z);if(e||(e=[],ml.set(Z,e)),!e[R]){let K=Z.length,I=Array(K).fill(0),j=Array(K).fill(0);for(let i=1;i<K-1;i++){let m=Z[i][0]-Z[i-1][0],S=Z[i+1][0]-Z[i][0],Q=2*(m+S)-m*I[i-1];I[i]=S/Q,j[i]=(6*((Z[i+1][R]-Z[i][R])/S-(Z[i][R]-Z[i-1][R])/m)-m*j[i-1])/Q}for(let i=K-2;i>0;i--)j[i]-=I[i]*j[i+1];e[R]=j}let r=0;for(;r+2<Z.length&&Z[r+1][0]<c;)r++;let x=Z[r],M=Z[r+1],k=M[0]-x[0],a=u$((c-x[0])/k),q=1-a,J=e[R];return x[R]*q+M[R]*a+((q*q*q-q)*J[r]+(a*a*a-a)*J[r+1])*k*k/6}var Qm=(Z,c)=>Array.from({length:Z+1},(R,e)=>c(e/Z));function Fi(Z,c,R=!1){let e=Im[c],{family:r,panelHalf:x,wb:M,track:k,radius:a}=e,q=nl[r],J=r==="shogun",K=r==="akuma",I=r==="kage",j=new cm,i=new cm,m=o$(j),S=[],Q=[],F=Zm(Z,q.coat,.82,0,1),l=Zm(Z,1053467,.33),V=Zm(Z,q.accent,.5),u=Zm(Z,527641,.64,1),s=Zm(Z,12896199,.87),U=Zm(Z,K?9728072:I?6710635:12041924,.69),f=Zm(Z,1118487,.04),H=Zm(Z,4671056,.37),X=w$(329226),T=w$(1185054),g=w$(13371420),A=w$(16725316),W=w$(16741413),i$=w$(I?16772032:14875391),z=w$(15281945),{front:h,end:D,axles:R$}=Ti(e),K$=D-h,c$=n=>x*il(q.stations,(n-h)/K$,2),S$=n=>il(q.stations,(n-h)/K$,1);K&&R&&(F.uniforms.nose={value:h+.005},F.fragmentShader=`uniform float nose;
`+F.fragmentShader.replace("vec3 q=localP;",`
   vec3 q=localP;
   if(q.z<nose+.27){
    vec3 dp=vec3(abs(q.x)-.489,q.y-.548,q.z-nose);
    vec3 p=vec3(.98294*dp.x-.18395*dp.z,dp.y,.18395*dp.x+.98294*dp.z);
    p.yz=mat2(.6837,-.7298,.7298,.6837)*p.yz;
    p.xy=mat2(.9953,-.09685,.09685,.9953)*p.xy;
    vec2 k=abs(p.xy/vec2(.205,.135*(1.-.17*p.x/.205)));
    if(p.z<.076&&pow(k.x,2.073)+pow(k.y,2.26)<.963)discard;
   }`));let a$=a+(K?.067:.062),r$=I?.139:K?.098:.127,C=(n,$)=>Math.exp(-(((n-R$[$])/.468)**2));function F$(n){let $=Math.min(...R$.map(B=>Qi(n-B)));return $>a$+.04?r$:$>a$?n$(a,r$,($-a$)/.04):a+Math.sqrt(Math.max(0,a$*a$-$*$))}function J$(n,$,B){let N=C(n,0),d=C(n,1),w=S$(n),_=c$(n),Y=F$(n),G=(N+(K?1.04:.91)*d)*(K?.058:I?.014:.02),l$=[0,.5,.73,.853,.934,.98,1,.998,.967,.942],q$=[.016,.013,.005,.002+G,-.012+G,-.037+G*.81,-.068+G*.66,-.107,-.236,-.314],H$=Math.floor($),B$=$-H$,N$=Q$=>Q$===9?Y:Math.max(w+q$[Q$],Y+(9-Q$)*.003);if(R){let Q$=Math.max(H$-1,0),v$=Math.min(H$+1,9),h$=Math.min(H$+2,9),A$=_*ki(l$[Q$],l$[H$],l$[v$],l$[h$],B$),p$=ki(N$(Q$),N$(H$),N$(v$),N$(h$),B$),xm=Math.exp(-((($-7.34)/.38)**2)),Wm=Math.exp(-((($-8.29)/.28)**2));if(A$+=.009*xm-.009*Wm,p$+=.008*N*Math.exp(-((($-1.2)/.53)**2)),p$-=.39*u$((n-q.glass[0]-.078)*10)*u$((q.glass[3]-.1-n)*10)*u$((x*.85-A$)*17),Y>r$&&A$>x*.56&&(p$=Math.max(p$,Y+.014*u$((8.8-$)*1.3))),!K||n>0){let Jm=n<0?.577:K?.567:.637,O$=u$((Jm-p$)*9),z$=u$((.49-Math.min(n-h,D-n))*6);A$-=.077*O$*O$*(3-2*O$)*z$*z$*(3-2*z$)}if(K){let Jm=u$(1-(n-h)/.48),O$=Jm*Jm*(3-2*Jm);p$+=.018*O$*(1-(A$/_)**2)-.024*O$*(A$/_)**4;let z$=.161*(A$/_)**3;return A$-=.037*O$**.46*u$((.413-p$)*3.36)*u$((A$/_-.73)*4),p$+=.044*O$*u$((.281-p$)*5.8),[B*A$,p$,n+(-.112+z$)*O$]}return[B*A$,p$,n]}return[B*_*n$(l$[H$],l$[Math.min(H$+1,9)],B$),n$(N$(H$),N$(Math.min(H$+1,9)),B$),n]}for(let n of[-1,1]){T$(i,F,R?132:65,R?48:18,(Y,G)=>J$(n$(h,q.glass[0],Y),G*6,n)),e$(i,T,Qm(28,Y=>{let[G,l$,q$]=J$(n$(h,q.glass[0]-.023,Y),n$(1.86,2.42,Y),n);return[G,l$+.002,q$]}),.0033),T$(m,F,R?[232,322,398,472][Z.detail.value]:188,R?[45,63,81,99][Z.detail.value]:27,(Y,G)=>J$(n$(h,D,Y),9*G,n));for(let Y of[h,D]){if(K&&Y===h)continue;let G=Y===D?1:-1;T$(m,F,R?72:27,R?12:6,(l$,q$)=>{let[H$,B$]=J$(Y,9*l$,n);return[H$*(1-.054*q$),n$(B$,r$+.025,q$),Y+G*(.017*v(q$*p)+.018*q$)]}),e$(m,T,Qm(18,l$=>{let[q$,H$]=J$(Y,6*l$,n);return[q$,H$+.001,Y+G*.001]}),.0025)}R&&ci(m,(Y,G,l$)=>{let q$=J$(n$(h+(K?.32:.015),q.glass[0]-.023,Y),n$(1.86,2.42,Y)+G*5.8,n);return q$[1]+=l$,q$},F,l,.0034,64);for(let Y=0;Y<2;Y++){let G=R$[Y];R&&fI(m,c,n,G,a,a$,c$,I?l:F,f);let l$=k[Y]/2,q$=I?.193:K?Y?.255:.235:Y?.225:.205,H$=o$(j,n*l$,a,G),B$=o$(H$);S.push({pivot:H$,wheel:B$,k:Y,i:Y*2+(n>0?1:0)});let N$=I?.182:K?.222:.215,Q$=q$/2;R&&VI(H$,a,q$,f),R?TI(B$,H$,Z,c,n,a,N$,Q$,U,s,f):W$(B$,new Hm(a,a,q$,16),f).rotation.z=p/2,Y$(B$)}R&&(WI(m,c,n,R$[0]+a$+.031,R$[1]-a$-.031,r$+.008,c$,I?l:F,l),K||ai(m,c,n,!0,h,c$,I?l:F,l),ai(m,c,n,!1,D,c$,I?l:F,l)),I&&T$(m,l,188,3,(Y,G)=>{let l$=n$(h,D,Y),q$=F$(l$),H$=S$(l$)-.246;return[n*(c$(l$)*.978+.004),n$(q$,Math.max(q$,H$),G),l$]});let[$,,,B]=q.glass,N=J?[$+.127,.16,1.023]:[$+.199,.677];for(let Y of N)R&&ci(m,(G,l$,q$)=>{let H$=Y+(G-.5)*(Y>.4?-.24:.064)+l$,B$=J$(H$,5.73+3.09*G,n);return B$[0]+=n*(q$+76e-5),I&&B$[1]<S$(H$)-.247&&(B$[0]=n*(c$(H$)*.978+.004+q$)),B$},F,l,.00345,58);for(let Y=1;Y<N.length;Y++){let G=N[Y]-.173;R&&OI(m,n,G,S$(G)-.118,c$(G),J?s:F,l,s)}(J||I)&&e$(m,J?s:l,Qm(64,Y=>{let G=n$(h+.018,D-.012,Y);return[n*c$(G),S$(G)-.105,G]}),J?.006:.011);let d=n*(x+.057),w=$+.224,_=S$(w)+.052;T$(m,l,16,24,(Y,G)=>[n*(x-.154+Y*.178),_-.044+.042*Y+(.054-.031*Y)*m$(2*p*G),w+.03*(1-Y)+(.098-.061*Y)*v(2*p*G)]),R&&UI(m,n,c,d,_,w,I?l:F,l,u),O(m,W,n*c$(h+.393),S$(h+.393)-.155,h+.393,.012,.033,.094,.006)}O(m,l,0,.292,.14,x*1.35,.28,K$*.87,.05);let[t$,M$,k$,V$,x$]=q.glass,L=e.height-.024,j$=(n,$)=>[$*c$(n)*.864,S$(n)+.001,n],y=(n,$)=>[$*x$,L+.026*(1-$*$)+.012*v((n-M$)/(k$-M$)*p),n],b=(n,$,B)=>{let N=n?V$:t$,d=n?k$:M$,w=j$(N,$),_=y(d,$);return[n$(w[0],_[0],B),n$(w[1]+.016*(1-$*$),_[1],B)+.029*v(B*p),n$(N,d,B)+(n?1:-1)*.063*(1-$*$)*(1-B)]};T$(m,F,R?62:28,R?46:20,(n,$)=>y(n$(M$,k$,n),2*$-1));let d$=J?s:l;for(let n of[!1,!0]){let $=(B,N)=>b(n,B,N);T$(m,Zm(Z,1448220,.83,n?4:2),R?88:42,R?44:16,(B,N)=>$(B*2-1,N)),R&&vI(m,$,l,H,!n);for(let B of[0,1])e$(m,l,Qm(24,N=>$(2*N-1,B)),B?.013:.019);for(let B of[-1,1])sI(m,F,l,$,B,n,K);if(n)for(let B=1;B<10;B++)e$(m,H,Qm(10,N=>$(1.78*N-.89,B/11)),.0018)}for(let n of[-1,1]){let $=(B,N)=>{let d=b(!1,n,N),w=b(!0,n,N),_=n$(d[2],w[2],B),Y=j$(n$(t$,V$,B),n),G=y(n$(M$,k$,B),n);return[n$(Y[0],G[0],N)+n*.016*v(N*p)*v(B*p),n$(Y[1],G[1],N)+.029*v(N*p),_]};T$(m,Zm(Z,1118998,.84,3),R?82:40,R?36:12,$),R&&gI(m,$,n,c,F,l,s),J&&T$(m,l,7,30,(B,N)=>{let d=$(n$((.16-t$)/(V$-t$),(.16-M$)/(k$-M$),N)+(B-.5)*.045,N);return d[0]+=n*.005,d});for(let B of J?[.822]:K?[.616]:[.558,.887])e$(m,B>.75?F:l,Qm(8,N=>$(B+.02*N,N)),B>.75?.02:.029)}let G$=Nm(f$(256,256,n=>pm(n,128,128,128,"255,19,32"))),g$=(n,$,B,N,d)=>{let w=new Gm(new hm({map:G$,transparent:!0,depthWrite:!1,blending:em}));w.position.set(n,$,B),w.scale.set(N,d,1),m.add(w),Q.push(w)},s$=I?l:F,t=K?.284:.334;if(!R)for(let n of[-1,1])O(m,s$,0,.342,n<0?h+.07:D-.065,x*1.842,.383,.248,.055);if(K)QI(m,Z,h,J$,F,l,s);else{O(m,s$,0,.481,h+.087,c$(h)*1.99,.138,.214,.038),O(m,l,0,.134,h+.043,c$(h)*2.04,.047,.279,.018),O(m,X,0,t-.022,h-.075,K?.85:.72,K?.187:.162,.037,.018);for(let n=-2;n<=2;n++)O(m,H,0,t-.022+n*.027,h-.095,K?.795:.694,.007,.008);if(!K){let n=J?.638:.584,$=I?.693:.55;O(m,J?s:l,0,n,h-.024,$,.195,.042,.021),O(m,X,0,n,h-.047,$-.024,.169,.018,.008);for(let B=-3;B<=3;B++)O(m,H,0,n+.019*B,h-.058,$-.036,.006,.006);O(m,s,0,n,h-.062,.044,.044,.014,.006).rotation.z=p/4}}let o=D+.055,E=K?.62:I?.691:.742;O(m,s$,0,.47,D-.065,c$(D)*1.87,.216,.184,.054),O(m,l,0,.15,D-.063,c$(D)*1.921,.072,.227,.023),O(m,l,0,.353,D+.096,.431,.206,.034,.01),O(m,I?l:u,0,E,D+.018,c$(D)*1.96,K?.241:.218,.066,.028),I&&O(m,l,0,.541,D+.004,1.493,.065,.115,.014);let $$=f$(512,248,n=>{n.fillStyle="#d7ddc9",n.fillRect(0,0,512,248),n.strokeStyle=n.fillStyle="#152b29",n.lineWidth=6,n.strokeRect(6,6,500,236),n.textAlign="center",n.font="bold 56px JP, sans-serif",n.fillText("品川  "+(I?"５７":"３３０"),256,74),n.font="bold 64px JP, sans-serif",n.fillText("な",56,181),n.font="700 146px Oswald",n.fillText(q.plate,287,217);for(let $ of[49,463])n.beginPath(),n.arc($,41,9,0,2*p),n.fill()});y$(m,$$,.344,.167,0,.351,D+.115);let I$=f$(512,100,n=>{n.fillStyle=I?"#ffcd87":"#d8e3ec",n.font="italic bold 62px Arial",n.textAlign="center",n.fillText(e.name.split("").join(" "),256,74)});y$(m,I$,.31,.06,0,E+.002,D+.059);for(let n of[-1,1]){let $=n*(K?.525:I?.5:.543);if(K||O(m,l,$,t-.017,h-.061,K?.151:I?.212:.255,.128,.033,.015),K||O(m,I?W:i$,$,t,h-.08,I?.132:.177,I?.044:.067,.02,.009),I){for(let B of[m,i]){O(B,l,$,.711,h+.241,.374,.043,.45,.019);for(let N of[-1,1])O(B,H,$+N*.174,.757,h+.266,.009,.124,.27,.005).rotation.x=.29,W$(B,new Hm(.017,.017,.011,14),s,$+N*.179,.759,h+.356).rotation.z=p/2;O(B,l,$,.748,h+.245,.341,.24,.387,.019).rotation.x=.066,O(B,F,$,.866,h+.225,.342,.04,.408,.013).rotation.x=.063}O(m,s,$,.754,h+.047,.29,.152,.036,.013),O(m,W,$,.59,h-.044,.255,.063,.025,.01),O(m,i$,$-n*.115,.59,h-.056,.058,.056,.013,.006)}else if(J)O(m,s,$,.639,h-.032,.481,.17,.046,.021),O(m,W,$+n*.193,.642,h-.073,.045,.116,.021,.01),O(m,s,n*.589,.49,h-.062,.347,.021,.016,.006);else{for(let B=0;B<5;B++){let N=h+.774+B*.052;for(let d of[m,i])O(d,l,n*.388,S$(N)+.013,N,.222,.013,.034,.006).rotation.z=-n*.05}for(let B=0;B<3;B++)O(m,l,n*(x-.019),.377+B*.057,R$[0]+.523,.027,.033,.184,.011).rotation.x=-.12}if(K){for(let N of[-1,1]){let d=n*(.479+N*.113);for(let[w,_,Y]of[[.104,l,.001],[.094,g,.009],[.079,A,.016],[.058,g,.024],[.045,u,.029],[.03,N>0?W:s,.034]])W$(m,new om(w,44),_,d,E,o+Y);g$(d,E,o+.052,.71,.51)}let B=(N,d,w)=>{let _=p*2*N,Y=Math.sign(m$(_))*Math.abs(m$(_))**.61,G=Math.sign(v(_))*Math.abs(v(_))**.65;return[n*(.789+.018*w),1.064+d*(.046*G-.028*Y),D-.277+d*(.158*Y+.034*G)]};T$(m,V,52,5,(N,d)=>B(N,1,d));for(let N of[0,1])T$(m,F,52,6,(d,w)=>B(d,w,N));for(let N of[-1,1])W$(m,new Hm(.005,.005,.006,10),H,n*.809,1.065-N*.012,D-.279+N*.086).rotation.z=p*.5;for(let N=0;N<3;N++)O(m,l,n*(.238+N*.074),.161,D-.03,.021,.12,.33,.006)}else{let B=n*.488,N=I?.475:.607;O(m,g,B,E,o,N,.176,.025,.012);for(let d of[-1,1]){O(m,A,B,E+d*.043,o+.014,N-.017,I?.063:.042,.012,.005);for(let w of[-1,1])O(m,g,B,E+d*.043+w*.013,o+.021,N-.023,.004,.004)}if(O(m,W,B+n*(N*.5-.059),E+.039,o+.021,.094,.063,.018,.007),O(m,s,B-n*(N*.5-.05),E-.042,o+.024,.076,.062,.014,.005),I)for(let d=-3;d<=3;d++)O(m,l,B+d*.061,E,o+.029,.009,.178,.004);g$(B,E,o+.055,1.11,.61),O(m,g,n*.599,.264,D+.096,.176,.032,.014,.006)}}K?(rI(m,F,l,H,.813,1.025,D-.215,!1),O(m,g,0,1.028,D-.101,.369,.023,.015,.006)):(O(m,I?l:F,0,S$(D)+.035,D-.051,c$(D)*1.929,I?.088:.062,.186,.027).rotation.x=-.19,O(m,J?s:l,0,E+.108,D+.042,c$(D)*1.9,.016,.014,.005),O(m,A,0,S$(D)+.031,D+.044,.285,.015,.006));for(let n of J?[-.643,-.526]:[I?-.54:-.55]){let $=J?.052:K?.079:.054;W$(m,new Hm($,$,.265,36),s,n,.19,D+.019).rotation.x=p/2,W$(m,new om($-.008,36),X,n,.19,D+.153)}R&&YI(m,Z,c,h,D,x,F,l,s,u);let P=R?EI(m,Z,c,h,D):null;return R&&qI(m,m),Y$(m),{root:j,bonnet:i,wheels:S,tails:Q,body:m,update(n,$,B=0,N=0){P?.(n,B,N),m.rotation.order="ZXY",m.rotation.z=n.roll,m.rotation.x=n.pitch,m.position.y=n.heave;for(let{pivot:d,wheel:w,k:_,i:Y}of S)d.rotation.y=_?0:-Math.atan(Math.tan(n.delta)/(1-d.position.x*Math.tan(n.delta)/M)),d.rotation.z=-(n.camber?.[Y]??0),w.rotation.x=-n.angles[Y];for(let d of Q)d.material.opacity=$||n.brake>.09?.86:.33*(1-Z.daylight.value);A.color.copy(b$(n.brake>.09||$?16768466:16730172)).multiplyScalar(n.brake>.09||$?2.16:1-.77*Z.daylight.value)}}}function xi(Z,c,R){let e=new Ci,r=R?.034:.024,x=R?.014:.012;if(e.moveTo(.039,-r),e.bezierCurveTo(.089,-x,.106,-x,.17,-.033),e.lineTo(.17,.033),e.bezierCurveTo(.106,x,.089,x,.039,r),e.closePath(),R){let a=new Ki;a.absarc(.076,0,.007,p/2,1.5*p,!1),a.lineTo(.121,-.007),a.absarc(.121,0,.007,-p/2,p/2,!1),a.closePath(),e.holes.push(a)}else for(let a=0;a<3;a++){let q=new Ki;q.absarc(.076+a*.024,0,.009-a*.001,0,p*2,!1),e.holes.push(q)}let M=new $I(e,{depth:.0032,bevelEnabled:!0,bevelThickness:87e-5,bevelSize:89e-5,bevelSegments:3,curveSegments:18}),k=M.attributes.position;for(let a=0;a<k.count;a++){let q=(k.getX(a)-.039)/.131;k.setZ(a,k.getZ(a)+.022-.023*q+.0017*v(p*q)+1.55*k.getY(a)**2)}M.computeVertexNormals(),W$(Z,M,c)}var Mi=(Z,c)=>Array.from({length:Z+1},(R,e)=>c(e/Z));function Il({root:Z,wheel:c,id:R,rot:e,sed:r,hat:x,hard:M,steel:k,ink:a,soft:q,leather:J,seam:K,vinyl:I,alu:j,red:i,button:m,label:S,torus:Q}){let F=r?j:x?k:K;for(let V of[-1,1]){let u=o$(Z,V*.124,-.313,-.529);u.rotation.z=V*.15;let s=(X,T,g,A)=>{let W=W$(u,new Hm(g*.96,g,A,28),X,V*T,0,0);return W.rotation.z=V*p*.5,W};s(M,-.031,.008,.103),s(q,.016,.018,.052),s(M,.05,.019,.016);for(let X=0;X<8;X++)s(X===1?k:a,.034+X*.002,.0192,89e-5);s(q,.063,.017,.011);let U=f$(512,96,X=>{X.font="bold 56px Arial",X.fillStyle="#cacac6",X.fillText(V>0?"◀    OFF   ▶":"INT   LO   HI",11,72,475)});y$(u,U,.042,.009,V*.013,0,.0184),Y$(u);let f=Mi(17,X=>[V===1?.423-.031*X:-1.021+.019*X,-.189+.011*X,-.834+.67*X]);e$(Z,a,f,.009),e$(Z,J,f.map(([X,T,g])=>[X-.005*V,T-.013,g]),.012);let H=o$(Z,V===1?.416:-1.026,-.175,-.762);H.rotation.y=-V*.94,H.rotation.x=-.19,m(H,I,0,0,0,.044,.035,44),m(H,q,0,0,.018,.035,.01,48),Q(H,k,0,0,.023,.034,.0017);for(let X=0;X<7;X++)Q(H,M,0,0,.023,.006+X*.004,91e-5);e$(H,k,[[-.024,-.011,.024],[0,-.013,.026],[.024,-.011,.024]],.0014),Y$(H)}for(let V of[-1,1]){let u=o$(c);u.rotation.z=V>0?.36:p-.36;let s=(U,f)=>{let H=(U-.5)*.49,X=f*p*2,T=.0163+.0029*v(U*p)**1.35,g=.175+T*m$(X);return[m$(H)*g,v(H)*g,(r?1.13:1.04)*T*v(X)]};T$(u,J,42,26,s);for(let U of[.04,.96])e$(u,M,Mi(25,f=>s(U,f)),93e-5);Y$(u)}for(let[V,u]of[[-.786,.521],[.343,.165]]){let s=(U,f)=>[V+u*(U-.5),-.248-.087*f+.003*v(U*p),-.645+.017*v(p*f)-.006*f];T$(Z,e?J:I,48,16,s);for(let U of[.1,.86]){e$(Z,q,Mi(33,f=>s(f,U)),.0015);for(let f=1;f<u/.009;f++){let[H,X,T]=s(f*.009/u,U+.032);O(Z,F,H,X,T+8e-4,.0058,.0012,.0014)}}}let l;if(e||R===1){let V=o$(Z,-.533,-.188,-.83);V.rotation.y=.515,V.rotation.x=-.213,O(V,q,0,-.04,-.002,.087,.026,.097,.012),m(V,J,0,0,-.013,.053,.085,60),Q(V,j,0,0,.031,.047,.003),m(V,a,0,0,.03,.044,.006,60);let u=f$(384,384,s=>{s.translate(192,192),s.textAlign="center",s.fillStyle="#101014",s.beginPath(),s.arc(0,0,190,0,2*p),s.fill();for(let U=0;U<=30;U++){let f=2.28+U*4.86/30;s.save(),s.fillStyle=U>24?"#ff4331":"#ffe6b7",s.rotate(f),s.fillRect(U%5?144:130,-3,U%5?21:40,6),s.restore(),s.fillStyle="#fff4cb",s.font="bold 32px Arial",U%5||s.fillText(String(U/10-1),m$(f)*102,v(f)*102+10)}s.fillStyle="#ffae6c",s.font="bold 28px Arial",s.fillText("BOOST",0,69),s.fillText("bar",0,101)});y$(V,u,.086,.086,0,0,.034),l=o$(V,0,0,.037),O(l,i,.013,0,0,.045,.002,.0012),m(V,k,0,0,.038,.006,.003),Y$(V)}else if(!x)for(let V of[-1,1]){let u=o$(Z,-.705+V*.15,-.219,-.92);for(let s=0;s<6;s++)O(u,M,0,0,s*.006,.117,.004,.002);Y$(u)}!e&&!r&&!x&&S(Z,-.599,-.298,-.625,.119,.019,R?"R A I    •   GT":"K I R I    /    RS","#e3cda6");for(let V of[-1,1]){let u=V>0?.397:-.519,s=o$(Z,u,-.279,-.626);O(s,q,0,0,0,.024,.062,.015,.006),O(s,J,0,0,.008,.015,.045,.008,.004);for(let U=0;U<8;U++)O(s,k,0,-.016+U*.0045,.012,.014,.0013,.001);O(s,j,0,.005,.013,.013,.002,.002),Y$(s)}return V=>{l&&(l.rotation.z=-2.28-4.86*u$((V.boost*1.14+.68*V.gas+.24)/3))}}var Km=(Z,c)=>Array.from({length:Z+1},(R,e)=>c(e/Z));function ll(Z,c,R,e,r,x,M,k){let a=(J,K,I=0)=>{let j=Math.exp(-(((Math.abs(m$(J))-.945)/.066)**2))*Math.max(0,v(J)*2.14),i=.5+.5*v(38*J),m=.01615+I+.0049*j-.0012*i*Math.max(-v(K),0),S=.176+m*m$(K)-j*.0035;return[S*m$(J),S*v(J),m*v(K)*(x?1.13:1.04)]};T$(Z,c,[208,304,336,432][k],[22,32,40,48][k],(J,K)=>a(J*p*2,K*p*2));for(let J of[2.12,2.48])e$(Z,e,Km(280,K=>a(K*p*2,J,28e-5)),82e-5);let q=[92,130,164,198][k]-(M?10:0);for(let J=0;J<q;J++){let K=2*p*J/q,I=a(K,2.13,84e-5),j=a(K+.029,2.47,84e-5);e$(Z,R,[I,a(K+.0145,2.3,.00103),j],55e-5);let i=K+2*p/q;e$(Z,R,[j,a((K+i)*.5+.014,2.29,.0011),a(i,2.13,84e-5)],43e-5)}for(let J of[.66,p-.66,-.65,p+.65])e$(Z,e,Km(38,K=>a(J,K*p*2,12e-5)),75e-5),e$(Z,c,Km(38,K=>a(J+.013,K*p*2,31e-5)),65e-5)}function Hl({root:Z,wheel:c,mirror:R,rot:e,sed:r,hat:x,leather:M,hard:k,vinyl:a,soft:q,steel:J,ink:K,alu:I,seam:j,button:i,torus:m,label:S}){let Q=w$(1053461);for(let[H,X]of[[-1.052,-.235],[.239,.441]]){let T=(W,i$)=>{let z=n$(H,X,W),h=Math.sin(p*W);return[z,-.249+.027*v(p*i$)+.008*h-.044*i$**8-(x?.008:0),-1.12+.47*i$+.006*h]};T$(Z,a,88,46,T),e$(Z,M,Km(63,W=>T(W,.913)),.0027),e$(Z,q,Km(63,W=>T(W,.928)),.0016);let g=Math.floor((X-H)/.008);for(let W=1;W<g;W++){let[i$,z,h]=T(W/g,.895);O(Z,j,i$,z+62e-5,h,.0051,91e-5,.0013).rotation.y=.14}let A=(W,i$)=>{let z=T(.04+.91*W,.24+.14*i$);return z[1]+=.0021,z};T$(Z,K,56,6,A);for(let W=0;W<31;W++){let i$=W/31;e$(Z,k,Km(3,z=>A(i$,z)),.0016)}for(let W of[0,1])e$(Z,k,Km(34,i$=>A(i$,W)),.0026)}for(let H of[-1,1]){let X=H>0?.427:-1.01,T=o$(Z,X,-.32,-.355);T.rotation.y=-H*p/2,O(T,k,0,.02,0,.461,.152,.016,.008),O(T,M,0,-.019,.009,.456,.074,.018,.009),O(T,q,-.045,.022,.019,.194,.067,.032,.015),O(T,Q,-.045,.023,.032,.179,.058,.012,.006),O(T,I,-.061,.026,.042,.109,.019,.01,.004).rotation.z=-.061,O(T,k,-.002,.02,.038,.02,.025,.025,.007),O(T,w$(10892569),.034,.018,.041,.008,.019,.005);for(let g=0;g<2;g++)O(T,k,.127+.035*g,.016,.022,.027,.031,.017,.005);O(T,J,0,.08,.012,.47,.002,.007),Y$(T)}let F=[[.474,-.272,-.989],[.455,-.145,-.789],[.409,.052,-.497],[.387,.202,-.27]];e$(Z,k,F,.008),e$(Z,M,F.map(([H,X,T])=>[H-.009,X,T+.004]),.007);for(let H of[-.795,-.742,-.689]){let X=-.194+(H+.8)*.67,T=.447-(H+.8)*.14;i(Z,k,T,X,H,.009,.008),i(Z,J,T,X,H+.004,.004,.003,8)}let l=o$(Z,-.707,-.219,-.82);l.rotation.x=-p/2+.046,i(l,q,0,0,0,.071,.004,60),m(l,k,0,0,.002,.069,.0032);let V=f$(384,384,H=>{H.fillStyle="#17181b",H.beginPath(),H.arc(192,192,184,0,2*p),H.fill(),H.fillStyle="#05060a";for(let X=-22;X<=22;X++)for(let T=-21;T<22;T++){let g=T*8+X%2*4,A=X*8;g*g+A*A>173**2||(H.beginPath(),H.arc(192+g,192+A,2.75,0,2*p),H.fill())}});y$(l,V,.136,.136,0,0,.003);for(let H of[-1,1]){let X=-.383+H*.135,T=g=>[X+.014*(1-g),-.243-g*.286,-.644+g*.099+.006*v(g*p)];e$(Z,k,Km(28,T),.011),e$(Z,J,Km(28,g=>{let A=T(g);return A[2]+=.011,A}),96e-5)}for(let H=0;H<3;H++){let X=-.438+.077*H;m(Z,I,X,-.448,-.572,.0213,88e-5);for(let T=0;T<15;T++){let g=p*(.041+.918*T/14),A=O(Z,T===1||T===13?j:J,X+.028*m$(g),-.448+.028*v(g),-.58,.003,.0016,.0014);A.rotation.z=g}S(Z,X,-.447,-.57,.029,.008,["TEMP","FAN","MODE"][H],"#ccc6b8")}O(R,q,0,-.042,.004,.045,.014,.032,.005),O(R,k,0,-.049,.012,.037,.009,.017,.004);for(let H of[-1,1])O(R,J,H*.118,0,.019,.0012,.062,.001),O(R,q,H*.089,-.033,.02,.053,.0016,.0013);O(R,J,0,-.032,.021,.224,84e-5,.0015);for(let H of[-1,1])O(R,J,.11*H,0,.019,.002,.055,.003);let u=o$(Z,.038,.197,-.502);u.rotation.x=-.155,O(u,a,0,0,0,.39,.116,.023,.011),O(u,k,0,0,.013,.216,.079,.005,.002),O(u,q,0,0,.016,.205,.068,.003,.001),O(u,a,0,.002,.018,.201,.063,.003,.001),O(u,k,0,-.024,.02,.042,.004,.004,.001);for(let H=0;H<4;H++)O(u,J,0,-.025+H*.0014,.021,.027,44e-5,.001);for(let H of[-1,1])O(u,k,.159*H,-.018,.014,.022,.031,.021,.005),O(u,J,.159*H,-.026,.025,.014,.001,.002);let s=f$(608,240,(H,X,T)=>{H.fillStyle="#817967",H.fillRect(0,0,X,T),H.fillStyle="#19191b",H.fillRect(6,6,X-12,T-12),H.fillStyle="#977237",H.fillRect(10,10,X-20,62),H.fillStyle="#131314",H.font="bold 46px Arial",H.fillText("⚠   SRS    AIRBAG",21,58),H.fillStyle="#a5a099",H.font="700 36px JP",H.fillText("警告   走行時の注意",21,122),H.font="bold 24px Arial",H.fillText("ALWAYS FASTEN SEAT BELTS",21,173),H.fillText("READ OWNER’S MANUAL",21,210)});y$(u,s,.064,.021,-.054,-.014,.023).material.color.setScalar(.68);for(let H=0;H<42;H++)O(u,k,-.183+H*.0089,-.05,.011,.0056,.0012,.0014);Y$(u);let f=e?.053:r?.081:x?.072:.05;if(!x&&!r)for(let H=0;H<6;H++){let X=H*p/3+.52;i(c,J,f*m$(X),f*v(X),e?.0465:.035,.0028,.003,6),i(c,K,f*m$(X),f*v(X),e?.0482:.0368,.00145,.001,6)}}function Zl(Z,c,R,e){let r=(x,M)=>[-x,.04+x*.057+M,.002+x*.01];e$(Z,c,Km(22,x=>r(.153+.456*x,-.009)),.0024);for(let x of[.212,.325,.438,.551])e$(Z,R,[r(x-.054,-.005),r(x,-.015),r(x+.054,-.005)],.0026),W$(Z,new Hm(.003,.003,.009,10),e,...r(x,-.011)).rotation.x=p/2;for(let x of[.272,.495])e$(Z,c,[r(x-.055,-.013),r(x,-.021),r(x+.055,-.013)],.0026);O(Z,R,-.37,.038,.01,.049,.013,.021,.004),e$(Z,e,[[0,0,.004],[-.115,.036,.013],[-.26,.035,.019],[-.36,.038,.021]],.0016)}function Sl(Z,c){let R=Z==="rpm",e=Z==="speed",r=Z==="boost",x=R||e,M=x?2.343:3.41,k=x?4.74:2.59,a=x?R?c?9:8:12:4;return{face:f$(768,768,(J,K,I)=>{J.translate(384,384),J.textAlign="center",J.textBaseline="middle";let j=c?"#ffecd4":"#e2f6ff",i=c?"#ff8740":"#71e4d3",m=(V,u,s,U,f)=>{J.strokeStyle=f,J.lineWidth=U,J.beginPath(),J.arc(0,0,s,V,u),J.stroke()},S=(V,u,s,U,f=j,H="bold")=>{J.fillStyle=f,J.font=H+" "+U+"px Arial",J.fillText(s,V,u)},Q=J.createRadialGradient(-30,-140,40,0,0,390);Q.addColorStop(0,c?"#29252c":"#151b27"),Q.addColorStop(.68,"#07080d"),Q.addColorStop(.93,c?"#2c1a18":"#12202b"),Q.addColorStop(1,"#030309"),J.fillStyle=Q,J.beginPath(),J.arc(0,0,383,0,7),J.fill(),m(0,7,371,7,"#313241"),m(M,M+k,342,4,c?"#a64a29":"#5c7f98");let F=c?7.65:6.64;if(R){m(M+k*F/a,M+k,317,41,"#d11922");for(let V=0;V<8;V++)m(M+k*F/a+V*.06,M+k*F/a+V*.06+.025,282,20,"#ff4132")}let l=R?5:4;for(let V=0;V<=a*l;V++){let u=V/l,s=u%1===0,U=M+k*u/a,f=R&&u>=F||Z==="temp"&&u>3||Z==="fuel"&&u<1;J.save(),J.rotate(U),J.fillStyle=f?"#ff5436":j,J.shadowColor=c?"#ff681c":"#a0e4ff",J.shadowBlur=s?14:6;let H=s?54:V%2?22:32;if(J.fillRect(339-H,s?-6:-3,H,s?12:6),J.restore(),s){let X=x?e?u*20:u:r?["−1","","0","","1"][u]:(Z==="temp"?["C","","","","H"]:["E","","","","F"])[u];J.shadowBlur=11,J.shadowColor=c?"#ff5a16":"#65dfff",S(231*m$(U),231*v(U),X,R?72:e?53:74,f?"#ff5334":j,c?"italic bold":"bold"),J.shadowBlur=0}}x?(S(0,-114,R?"×1000 r/min":"km/h",R?31:41,j),R?(S(0,121,c?"ROTARY":"T U R B O",38,i,"bold italic"),S(0,171,c?"TWIN   •   13":"2.5    24V",26,"#b7b6b4")):(J.fillStyle="#020509",J.fillRect(-146,94,292,77),S(0,135,c?"0 9 5 2 8 4":"0 6 7 3 1 9",38,i),S(0,202,"ODO   km",25,"#bbbfc6"))):S(0,128,r?"BOOST":Z==="temp"?"TEMP":"FUEL",61,i)}),start:M,span:k}}function ol(Z,c,R,e,r,x){let M=[63,6,91,79,102,109,125,7,127,111][e]??0;Z.save(),Z.translate(c,R),Z.scale(r,r),Z.transform(1,0,-.075,1,0,0);for(let[k,[a,q,J]]of[[0,0,0],[51,0,1],[51,53,1],[0,106,0],[0,53,1],[0,0,1],[0,53,0]].entries()){Z.save(),Z.translate(a,q),Z.rotate(J*p/2),Z.fillStyle=M&1<<k?x:"#102326",Z.beginPath();for(let[K,I]of[[2,0],[8,-6],[44,-6],[50,0],[44,6],[8,6]])Z.lineTo(K,I);Z.closePath(),Z.fill(),Z.restore()}Z.restore()}function Rl(Z,{root:c,crystal:R,vinyl:e,hard:r,steel:x,soft:M,ink:k,red:a,lit:q,alu:J,button:K,torus:I,slab:j}){let i=Z.family==="akuma",m=Z.family==="kage",S=T=>m?-.298+.131*Math.pow(Math.max(0,1-T**12),.18):i?-.284+.105*Math.sqrt(1-T*T)+.029*Math.exp(-T*T*9):-.295+.133*Math.pow(Math.max(0,1-T**4),.48);T$(c,e,72,12,(T,g)=>{let A=2*T-1;return[A*.249*(1-.13*g),n$(S(A),-.267,g**1.63),-.61-.38*g]});let Q=Array.from({length:67},(T,g)=>[(g/33-1)*.249,S(g/33-1),-.61]);e$(c,r,Q,m?.009:.013),e$(c,M,Q.map(([T,g,A])=>[T,g-.012,A-.002]),.007),e$(c,i?a:x,Q.map(([T,g,A])=>[T,g-.004,A+.012]),i?65e-5:.0015),T$(c,k,64,3,(T,g)=>[(T*2-1)*.247,n$(-.389,S(2*T-1)+.001,g),-.735]),j(0,-.39,-.645,.49,.073,.163,r,.014);let F=[];function l(T,g,A,W,i$){let z=o$(c,g,A,i$);R(z,W),z.rotation.y=-g*.94,z.rotation.x=-.145,K(z,M,0,0,-.011,W+.009,.026,60),I(z,i?J:x,0,0,.002,W+.003,.0031),I(z,r,0,0,.005,W,.0019);let{face:h,start:D,span:R$}=Sl(T,i),K$=y$(z,h,W*2,W*2,0,0,.004);K$.material.alphaTest=.1,K$.material.transparent=!1;let c$=o$(z,0,0,.008);F.push({type:T,start:D,span:R$,needle:c$}),W$(c$,new Dm(.0032,W*1.1,7),a,W*.357).rotation.z=-p/2,O(c$,q,W*.428,0,.0014,W*.834,.00137,.001),K(z,M,0,0,.012,.0081,.008),I(z,x,0,0,.016,.007,9e-4),Y$(z)}i?(l("speed",-.134,-.281,.05,-.675),l("rpm",0,-.264,.078,-.701),l("boost",.134,-.259,.042,-.679),l("temp",.194,-.307,.028,-.665)):m||(l("rpm",-.079,-.27,.062,-.702),l("speed",.079,-.27,.062,-.702),l("fuel",-.192,-.283,.033,-.67),l("temp",.192,-.283,.033,-.67));let V=f$(m?1120:164,m?310:240,()=>{}),u=V.getContext("2d"),s=o$(c,i?.106:0,m?-.26:i?-.318:-.247,m?-.682:-.667);s.rotation.x=-.136;let U=m?.347:.037,f=m?.105:.058;O(s,r,0,0,-.015,U+.022,f+.019,.045,.007),O(s,k,0,0,.008,U+.009,f+.009,.008,.003);let H=y$(s,V,U,f,0,0,.013);H.material.transparent=!1,H.material.depthWrite=!0,H.material.map.generateMipmaps=!1,H.material.map.minFilter=ym,Y$(s);let X="";return(T,g)=>{let A=T.rpm,W=T.reverse?"R":T.gear,i$={rpm:A/(i?9e3:8e3),speed:g/240,boost:.27+.22*T.gas+.48*T.boost,fuel:.82-T.s*22e-6,temp:.39+.093*u$(T.time/80)};for(let{needle:c$,type:S$,start:a$,span:r$}of F)c$.rotation.z=-a$-r$*u$(i$[S$]);let z=Math.round(A/125),h=Math.round(g),D=[h,W,m?z:0,Math.floor(T.s/100),T.park>.1].join("/");if(D===X)return;X=D;let R$=i?"#ff992d":m?"#89ffbe":"#8effe2";u.fillStyle=m?"#071316":"#081011",u.fillRect(0,0,V.width,V.height),u.textAlign="center",u.textBaseline="middle";let K$=(c$,S$,a$,r$,C=R$)=>{u.fillStyle=C,u.font="bold "+r$+"px monospace",u.fillText(c$,S$,a$)};if(m){let c$="#ffae47";for(let a$=0;a$<65;a$++){let r$=163+a$*12.06,C=17+Math.min(a$,27)*1.68;u.fillStyle=a$<z?a$<48?R$:a$<58?c$:"#ff4e2a":"#1d3736",u.fillRect(r$,104-C,10,C),a$%8||K$(a$/8,r$+4,91-C,27,a$>=56?"#ff7749":c$)}K$("RPM",105,80,24),K$("×1000",105,108,23),K$("E",83,155,32),K$("F",335,155,32),K$("C",83,213,32),K$("H",335,213,32);for(let a$=0;a$<14;a$++)for(let r$=0;r$<2;r$++)u.fillStyle=a$/14<i$[r$?"temp":"fuel"]?R$:"#153232",u.fillRect(104+a$*15,145+r$*58,12,21);let S$=String(h).padStart(3," ");for(let a$=0;a$<3;a$++)ol(u,428+101*a$,131,S$[a$],1.28,R$);K$("km/h",791,244,38),K$("TRIP   "+(T.s/1e3).toFixed(1),198,274,32,c$),K$("GEAR",967,159,30,c$),K$(W,967,235,104),T.park>.1&&K$("BRAKE",789,165,32,"#ff4624")}else K$(W,82,74,121),K$("km/h",82,150,31),K$(h,82,206,69,i?"#fff1b5":"#d3fff4");H.material.map.needsUpdate=!0}}var dl=Z$(.01,-.04,.072),Jl=Z$(.095,-.56,.823).normalize(),sl=Z$(0,0,1);function Ql(){let Z=new DataView(sm.buffer,sm.byteOffset,sm.byteLength),c=Z.getUint32(0,!0),R=Z.getUint32(4,!0),e=new C$,r=new Float32Array(c*3),x=new Float32Array(c*3),M=new Float32Array(c);for(let k=0;k<c;k++){let a=8+k*10;for(let q=0;q<3;q++)r[3*k+q]=Z.getInt16(a+q*2,!0)/18e4,x[3*k+q]=Z.getInt8(a+6+q)/127;M[k]=Z.getUint8(a+9)/255}return e.setAttribute("position",new mm(r,3)),e.setAttribute("normal",new mm(x,3)),e.setAttribute("ao",new mm(M,1)),e.setIndex(new mm(new Uint16Array(sm.buffer,sm.byteOffset+8+c*10,R),1)),e}var rl=`
  attribute float ao;
  uniform mat3 flex;
  uniform float release;
  uniform vec3 spokes;
  varying vec3 P,N,S;
  varying float occ;
  void main(){
   vec3 p=position*1000.,n=normal;
   S=p;occ=ao;
   // Redistribute the silhouette over the four metacarpal heads and the
   // thumb mound. The offsets taper to zero at wrist and palm contacts.
   float base=smoothstep(14.,29.,p.z)*(1.-smoothstep(42.,65.,p.z));
   float fingers=(33.-p.y)/21.35;
   float ridges=cos(6.283185*fingers);
   float dorsal=smoothstep(.0,12.,p.x)*base;
   p.z+=dorsal*(1.15*ridges+.42*sin(p.y*.111));
   p.x+=dorsal*(.96*ridges+.68);
   n=normalize(n-vec3(.0,dorsal*.139*sin(fingers*6.283185),.0));
   float thenar=exp(-dot((p-vec3(-12.,28.,21.))/vec3(19.,23.,21.),(p-vec3(-12.,28.,21.))/vec3(19.,23.,21.)));
   p.z+=2.35*thenar;
   vec3 w=vec3(10.,-40.,72.);
   // Two overlapping bands blend from metacarpals into forearm.
   float u=dot(p-w,vec3(.095,-.56,.823));
   float f=smoothstep(-28.,15.,u);
   p=mix(p,flex*(p-w)+w,f);
   n=normalize(mix(n,flex*n,f));
   // Fingers extend out from under the rim, the thumb abducts.
   float curled=(1.-smoothstep(-18.,21.,S.z))*smoothstep(-.4,.4,cos(S.y*.027));
   float thumb=smoothstep(9.,42.,S.y)*(1.-smoothstep(-17.,4.,S.x));
   float opening=release*(1.+.27*sin(fingers*1.7+.3));
   p.x+=opening*curled*(11.+max(0.,-S.z)*.62)-thumb*10.*release;
   p.z+=release*thumb*11.-opening*curled*max(0.,.5-S.x*.42);
   p.y+=release*(.067*S.y*curled+thumb*2.);
   // Lift the inside of the thumb over the spokes as the rim slides by.
   float theta=atan(S.y,176.+S.x);
   float across=1.-smoothstep(.156,.277,min(abs(theta-spokes.x),min(abs(theta-spokes.y),abs(theta-spokes.z))));
   p.z+=thumb*across*(1.-release)*max(0.,25.-p.z)*.87;
   p.x+=thumb*across*2.;
   P=(modelMatrix*vec4(p*.001,1.)).xyz;
   N=normalize(transpose(mat3(viewMatrix))*normalMatrix*n);
   gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,Xl=`
 uniform vec3 lamps[8],neon[8];
 uniform float daylight,shelter;
 ${Em}
  uniform sampler2D asphalt;
 uniform float release;
 varying vec3 P,N,S;
 varying float occ;
 float bell(float x){return exp(-x*x);}
 float stripe(float x,float w){return 1.-smoothstep(.2*w,w,abs(x));}
 void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  vec2 st=S.xy+S.z*vec2(.55,-.81);
  vec3 freckles=texture2D(asphalt,st*.00022).rgb-.5;
  vec3 pores=texture2D(asphalt,st*.0022).rgb-.5;
  float flush=0.,fold=0.;
  float dorsal=smoothstep(10.,22.,S.x);
  float heel=smoothstep(15.,52.,S.z);
  for(int j=0;j<4;j++){
   float k=float(j);
   float y=33.-k*21.35;
   float z=22.1+1.23*abs(k-1.);
   vec2 joint=vec2(S.y-y,S.z-z);
   float pad=exp(-dot(joint,joint)*.009);
   flush+=pad*.75;
   float x=joint.y+.029*joint.x*joint.x+freckles.x*1.5;
   fold+=pad*(stripe(x+1.5,.82)+stripe(x-1.6,.67)*.79+stripe(x-4.,.54)*.59);
  }
  // An asymmetric nail bed follows the curved plane of the distal thumb.
  vec3 dc=S-vec3(-33.75,50.,6.15);
  vec2 q=vec2(dot(dc,vec3(.745,.569,.348)),dot(dc,vec3(-.217,.689,-.691)));
  float nz=dot(dc,vec3(-.61,.457,.648));
  vec2 nailUV=(q-vec2(.08,1.24))/vec2(6.76,7.37);
  float edge=pow(pow(abs(nailUV.x),2.85)+pow(abs(nailUV.y),2.85),.350877);
  float blur=clamp(fwidth(edge)*.59,.05,.22);
  float nail=(1.-smoothstep(1.-blur,1.+blur,edge))*smoothstep(3.,7.,nz);
  float rim=bell((edge-1.088)*9.)*smoothstep(2.,6.,nz);
  float thumb=smoothstep(11.,29.,S.y)*(1.-smoothstep(-20.,-8.,S.x));
  float knuckle=(q.y+12.45)+q.x*q.x*.034+.81*freckles.x;
  fold+=thumb*bell(q.x*.094)*(stripe(knuckle,1.15)+stripe(knuckle+2.,.84)+stripe(knuckle-2.,.81));
  flush+=thumb*bell(knuckle*.087);
  float veins=0.;
  for(int j=0;j<3;j++){
   float t=float(j);
   float r=S.y+S.z*.548-21.+t*15.+sin(.143*S.z+t*3.1)*1.78;
   veins+=bell(r*.69)*smoothstep(29.,47.,S.z)*(1.-smoothstep(84.,105.,S.z));
  }
  vec3 albedo=vec3(.787,.542,.429);
  // Fine irregular warm and cool patches on the back of the hand.
  float handBack=smoothstep(25.,42.,S.z)*(1.-smoothstep(66.,93.,S.z));
  float tendon=0.;
  for(int j=0;j<3;j++){
   float m=float(j);
   float f=S.y+.69*S.z-46.+19.*m+1.6*sin(.07*S.z+2.6*m);
   tendon+=bell((f-2.)*.41)-.77*bell((f+1.9)*.39);
  }
  albedo+=vec3(.045,.037,.036)*handBack*tendon;
  albedo+=vec3(-.036,-.007,.004)*handBack*bell((S.y+.78*S.z-37.+3.7*sin(.2*S.z))*.46);
  albedo*=1.-.093*smoothstep(.22,.41,freckles.z)*handBack;
  albedo+=vec3(.029,-.035,-.028)*min(1.,flush);
  albedo+=vec3(-.076,-.023,.008)*veins*dorsal;
  albedo*=1.+pores.x*.076+freckles.y*.056;
  float compression=(1.-release)*smoothstep(16.,28.,S.z)*(1.-smoothstep(31.,44.,S.z));
  float grooves=bell((fract((S.y-1.)/21.35)-.5)*7.);
  albedo*=1.-.22*fold-.21*rim-.113*dorsal*grooves*compression;
  albedo+=vec3(.015,-.013,-.009)*compression;
  vec3 skinNoise=vec3(pores.rg,freckles.y)*(.053-.039*nail);
  n=normalize(n+skinNoise);
  vec3 plate=mix(vec3(.87,.60,.544),vec3(.999,.846,.735),smoothstep(.61,.97,nailUV.y));
  plate+=.065*(1.-smoothstep(.31,.6,length(nailUV-vec2(0.,-1.04))));
  albedo=mix(albedo,plate,nail);
  float ao=mix(.21,1.,smoothstep(.31,1.,occ));
  float rimDistance=length(vec2(length(vec2(S.x+176.,S.y))-176.,S.z));
  ao*=.38+.62*smoothstep(16.,33.,rimDistance+release*12.);
  vec3 spec;
  vec3 L=cabIrradiance(P,n,v,mix(.68,.31,nail),spec);
  float edgeLight=pow(1.-clamp(dot(n,v),.0,1.),3.);
  vec3 sub=vec3(.022,.005,.002)*edgeLight*(.34+daylight);
  vec3 wrapped=L*.88+dot(L,vec3(.024,.068,.018))*vec3(1.38,.83,.68);
  vec3 c=decode(albedo)*wrapped*ao+sub+spec*(.115+pores.x*.062+nail*.32)*ao;
  c+=vec3(.003,.001,.0005)*ao+vec3(.004,.006,.009)*edgeLight*ao;
  c*=1.-.66*smoothstep(17.,41.,dot(S-vec3(10.,-40.,72.),vec3(.095,-.56,.823)));
  gl_FragColor=vec4(c,1.);
 }`;function Tl(){let Z=new C$,c=[],R=[],e=[],r=48,x=[[.029,.021],[.031,.028],[.034,.031],[.041,.033],[.048,.033],[.065,.0345],[.068,.034],[.073,.035],[.079,.036],[.082,.035],[.083,.04]];for(let M=0;M<60;M++)x.push([.085+M*.004,.041+47e-5*M]);for(let[M,[k,a]]of x.entries())for(let q=0;q<r;q++){let J=2*p*q/r,K=k+.0055*m$(J*2-2)+.007*v(J+.6),I=1+.017*m$(J*4+.9)+.011*v(J*9);if(k>.082){let j=[[.096,.008,.004],[.112,.008,-.004],[.135,.011,.007],[.159,.006,-.003],[.198,.009,.005],[.246,.011,.006]];for(let[i,m,S]of j)I+=S/a*Math.exp(-(((K-i+.007*v(i*60+2*J))/m)**2));I+=.031*m$(J*6-k*21)*v(k*39)+.013*v(J*3+k*48)}if(c.push(a*I*m$(J)*.934,a*I*v(J)*1.107,k+v(J-.5)*.003),R.push(J,k),M){let j=M*r+q,i=M*r+(q+1)%r;e.push(j-r,i-r,i,i,j,j-r)}}return Z.setAttribute("position",new im(c,3)),Z.setAttribute("uv",new im(R,2)),Z.setIndex(e),Z.computeVertexNormals(),Z}var Yl=`
 varying vec3 P,N,Q;varying float len;
 void main(){
  len=uv.y;Q=position;
  P=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,El=`
 uniform vec3 lamps[8],neon[8];
 uniform float daylight,shelter;
 ${Em}
  uniform sampler2D asphalt;
 varying vec3 P,N,Q;varying float len;
 float band(float z,float width){return 1.-smoothstep(width,width+.00066,abs(z));}
 void main(){
  vec3 v=normalize(cameraPosition-P),n=normalize(N);
  float t=atan(Q.y,Q.x),z=len;
  float rib=cos(92.*t);
  float cuff=1.-smoothstep(.081,.084,z);
  vec2 st=vec2(t*.042,z);
  vec3 noise=texture2D(asphalt,st*.83).rgb;
  vec3 col=mix(vec3(.194,.215,.263),vec3(.153,.164,.19)*(.96+.145*rib),cuff);
  col=mix(col,vec3(.61,.132,.102),band(z-.063,.0018)+band(z-.07,.00087));
  float seam=sin(t-.47)*.04;
  col*=1.-.33*band(seam,.002);
  col+=.081*band(abs(seam)-.003,.00054)*smoothstep(-.25,.25,cos(z*1080.))*(1.-cuff);
  float wale=sin(167.*t+z*340.)*sin(z*2370.-1.4*cos(t*36.));
  float detail=1.-smoothstep(.7,3.8,abs(fwidth(z))*2310.);
  float puckers=cos(7.*t+sin(11.*t)+z*71.)*smoothstep(.032,.086,z);
  col*=(.85+.29*noise.g)*(1.+.16*detail*wale+.11*puckers+.052*rib*cuff);
  n=normalize(n+vec3(.029*puckers,.044*rib*cuff,noise.x*.032));
  vec3 spec;
  vec3 light=cabIrradiance(P,n,v,.89,spec);
  float rim=pow(1.-abs(dot(v,n)),3.);
  vec3 C=decode(col)*light+vec3(.008,.01,.015)*rim+spec*.068+.006*(1.-cuff)*max(n.y,.0);
  C*=1.-.46*band(z-.082,.002)-.2*band(z-.038,.001);
  gl_FragColor=vec4(C,1.);
 }`;function jl(Z,c,R){let e=u$((R-Z)/(c-Z));return e*e*(3-2*e)}function fl(Z,c,R,e,r){let x=new cm;x.scale.x=r,Z.add(x);let M=new U$({uniforms:{...c,flex:{value:new Gi},release:{value:0},spokes:{value:Z$()}},vertexShader:rl,fragmentShader:Xl}),k=new lm(R,M);x.add(k);let a=new lm(e,new U$({uniforms:c,vertexShader:Yl,fragmentShader:El}));x.add(a);let q=new ji().setFromUnitVectors(sl,Jl),J=new L$,K=new ji,I=Z$(),j=Z$(),i=Z$(),m=Z$(),S=Z$(.196,-.137,.493),Q=Z$(),F=Z$(),l=Z$(.318,-.394,.19);function V(u,s,U,f){if(k.rotation.set(0,0,u),k.position.set((.176+.004*s)*m$(u),(.176+.004*s)*v(u),.0045*s),f>0){let D=u$((f-.12)/.88),R$=D*D*(3-2*D);F.set(.288,.026,.172),Q.set(.275,-.219,.162),k.position.multiplyScalar((1-R$)**3).addScaledVector(F,3*R$*(1-R$)*(1-R$)).addScaledVector(Q,3*R$*R$*(1-R$)).addScaledVector(l,R$*R$*R$),k.rotation.z=n$(u,-.42,R$),k.rotateY(-.74*R$),k.rotateX(-.82*R$),s=n$(s,1-.87*jl(.56,1,f),jl(0,.17,f))}let H=r===1?U-u:p-U-u,X=D=>Math.atan2(v(D),m$(D));M.uniforms.spokes.value.set(X(H+r*.035),X(H+r*(p-.035)),X(H-r*p*.5)),I.copy(dl).applyQuaternion(k.quaternion).add(k.position);let g=.277,A=.312;m.copy(S).sub(I);let W=u$(m.length(),.052,g+A-.001);m.normalize();let i$=(g*g-A*A+W*W)/(2*W),z=Math.sqrt(Math.max(0,g*g-i$*i$));i.set(.55,-1,-.28),i.addScaledVector(m,-i.dot(m)).normalize(),j.copy(m).multiplyScalar(i$).addScaledVector(i,z).normalize(),a.position.copy(I),j.applyQuaternion(K.copy(k.quaternion).invert()),K.setFromUnitVectors(Jl,j),a.quaternion.copy(k.quaternion).multiply(K).multiply(q),J.makeRotationFromQuaternion(K),M.uniforms.flex.value.setFromMatrix4(J),M.uniforms.release.value=s,k.updateWorldMatrix(!0,!1);let h=r===1?2:0;c.contact.value[h].set(.008,-.004,.016).applyMatrix4(k.matrixWorld),c.contact.value[h+1].set(-.019,.043,.011).applyMatrix4(k.matrixWorld)}return{place:V,side:r,angle:.182,release:0}}function ti(Z){let c=Math.abs(Z),R=Z>=0,e=.182+Z;if(c>.56){let r=c-.56;if(r<.36)e=R?.742+r:-.378+r*(.678/.36);else{let M=(r-.36)%1.96,k=M<.98?M:2*.98-M;e=R?1.102-k:.3-k}}return e}function Kl(Z,c){let R=Ql(),e=Tl(),r=[-1,1].map(q=>fl(Z,c,R,e,q)),x=null,M=0,k=0,a=0;return function(J,K,I){let j=K-M,i=x===null||j<0||j===0&&x!==J||j>.22,m=i?0:J-x;i&&(a=0,k=I?1:0),I&&(a=Math.max(K+.087,k<.02?K+.33:a)),i||(k=u$(k+(K<a?j/.283:-j/.315)));for(let S of r){let Q=J*S.side,F=ti(Q),l=S.angle,V=i?F:l+u$(F-l,-8*j,8*j),u=Math.abs(V-l-S.side*m),s=ti(Q+.001)<ti(Q-.001),U=i||!s||k>.08?0:u$(u/(Math.max(.001,j)*6.7)-.061);i?S.release=0:S.release=n$(S.release,U,1-Math.exp(-j*(U>S.release?29:17))),S.place(V,S.release,J,S.side<0?k:0),S.angle=V}x=J,M=K}}function um(Z,c,R=.1,e=.8){return new U$({uniforms:{...Z,tone:{value:b$(c)},gloss:{value:R},grain:{value:e}},side:$m,vertexShader:`
 varying vec3 P,N,Q;varying float up;
 void main(){
  Q=position;P=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);up=N.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:`
 uniform vec3 tone,car,lamps[8],neon[8],contact[4];uniform float gloss,grain,realism,daylight,shelter;
 uniform sampler2D skinN,skinArm,grainMap;
  uniform float podPresent;
 ${Em}
 varying vec3 P,N,Q;
 void main(){
  vec3 v=normalize(cameraPosition-P),n=normalize(N);
  if(dot(n,v)<0.)n=-n;
  // Leather normal and roughness scans in object space. Build the tangent
  // basis from derivatives after merging the parts of each moving group.
  vec2 st=(Q.xy+Q.z*vec2(.53,.87))*mix(2.4,1.31,smoothstep(.4,1.,grain));
  bool leather=grain>1.1&&gloss>.23;
  vec2 tile=st*(grain<.5?vec2(.079,1.28):grain>1.1?vec2(.83):vec2(1.38));
  vec3 tex=leather?texture2D(skinN,st).rgb*2.-1.:(texture2D(grainMap,tile).rgb-.5)*.51;
  vec2 arm=leather?texture2D(skinArm,st).rg:vec2(.98,grain<.5?.6:grain>1.1?.55:.87);
  vec3 px=dFdx(P),py=dFdy(P);
  vec2 ux=dFdx(st),uy=dFdy(st);
  vec3 a=cross(py,n),b=cross(n,px);
  vec3 t=a*ux.x+b*uy.x,bt=a*ux.y+b*uy.y;
  float scale=inversesqrt(max(1.e-14,max(dot(t,t),dot(bt,bt))));
  vec3 local=localPos(P);
  // Surface polishing is fixed to the parts. A broad rubbed patch follows
  // each grip, separate from the fine pores, recessed perforations and grain.
  vec3 wear=texture2D(grainMap,st*.037+vec2(.21,.32)).rgb;
  float wheelArea=1.-smoothstep(.035,.104,abs(length(Q.xy)-.176)+abs(Q.z));
  float rubbed=leather?wheelArea*(.25+.75*smoothstep(.058,.17,abs(Q.x))):.0;
  float trimTop=smoothstep(-.274,-.222,local.y)*(1.-smoothstep(-.17,-.094,local.y));
  float scuff=smoothstep(.23,.79,wear.g)*(.18+.19*trimTop+.36*rubbed);
  float polished=clamp(.47*rubbed+scuff+.09*moisture,.0,.78);
  vec2 emboss=tex.xy*(1.-.46*polished);
  if(grain<.5)emboss.y*=2.6;
  float amount=grain*grain*.93;
  n=normalize(n+(emboss.x*t+emboss.y*bt)*scale*amount);
  float edge=pow(clamp(1.-abs(dot(n,v)),0.,1.),3.);
  float occ=clamp((P.y-car.y-.46)*2.1,.38,1.);
  float rough=clamp(arm.g*grain*(1.-.49*polished)+.15*(wear.x-.5),.145,.94);
  vec3 spec;
  vec3 light=cabIrradiance(P,n,v,rough,spec);
  float nap=clamp(1.+grain*(tex.x*.71-tex.y*.54)+.22*(wear.b-.5),.52,1.51);
  float shine=gloss*(1.+.68*polished);
  vec3 c=tone*light*occ*arm.r*nap*(.963+.14*scuff)+shine*(spec+edge*vec3(.045,.065,.09));
  // Satin machining lines track the local part instead of swimming over it.
  if(grain<.5){
   float hairline=texture2D(grainMap,st*vec2(.08,1.82)).g;
   c*=.81+.38*hairline;
  }
  if(leather){
   vec2 repeatUV=st*174.;
   float dotMask=1.-smoothstep(.067,.204,length(fract(repeatUV)-.5));
   c*=1.-.39*dotMask*(1.-smoothstep(.26,.64,length(fwidth(repeatUV))));
  }
  c+=vec3(.0013,.0019,.0025)*(.16+max(.0,n.y))*nap;
  // Occlude the dash immediately around each recess and pressure point.
  float pocket=length((local-vec3(-.533,-.217,-.83))*vec3(1.,.57,1.));
  if(podPresent>.5)c*=mix(.48,1.,smoothstep(.048,.089,pocket))*mix(1.,.78,trimTop*(1.-smoothstep(.05,.13,pocket)));
  float band=abs(length(vec2(local.x,local.y+.301))-.177);
  c*=1.-.38*(1.-smoothstep(.012,.065,band))*smoothstep(-.67,-.52,local.z)*(1.-smoothstep(-.519,-.48,local.z));
  for(int j=0;j<4;j++){
   float w=j%2==0?.081:.046;
   c*=.31+.69*smoothstep(w*.27,w,distance(P,contact[j]));
  }
  gl_FragColor=vec4(c,1.);
 }`})}function Bl(Z){let c=new L$,R=[],e,r=0,x=0;for(let j of Z.children){if(!j.isMesh||!j.material.uniforms?.grain||j.material.transparent||(j.updateMatrix(),!j.matrix.equals(c)))continue;let i=j.geometry;i.drawRange.start!==0||i.drawRange.count!==1/0||(e=j.material.vertexShader,r+=i.attributes.position.count,x+=i.index?.count??i.attributes.position.count,R.push(i))}if(!R.length)return;let M=new Float32Array(r*3),k=new(r>=65535?Uint32Array:Uint16Array)(x),a=0,q=0;for(let j of R){M.set(j.attributes.position.array,a*3);let i=j.index?.count??j.attributes.position.count;for(let m=0;m<i;m++)k[q++]=a+(j.index?j.index.array[m]:m);a+=j.attributes.position.count}let J=new C$;J.setIndex(new mm(k,1)),J.setAttribute("position",new mm(M,3));let K=new U$({vertexShader:e,side:$m,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"}),I=W$(Z,J,K);I.name="CabinDepth",I.renderOrder=-3}function Wl(Z){return f$(768,768,(c,R,e)=>{c.translate(384,384),c.textAlign="center",c.textBaseline="middle";let r=Z<2,x=Z===1,M=c.createRadialGradient(0,-90,26,0,0,383);M.addColorStop(0,"#1d2027"),M.addColorStop(.75,"#0e1118"),M.addColorStop(.94,"#171720"),M.addColorStop(1,"#030508"),c.beginPath(),c.arc(0,0,383,0,7),c.fillStyle=M,c.fill();let k=(K,I,j,i,m)=>{c.beginPath(),c.arc(0,0,j,K,I),c.lineWidth=i,c.strokeStyle=m,c.stroke()};k(0,7,368,7,"#484854"),k(0,7,351,3,"#15141c");let a=r?2.395:3.72,q=r?4.637:1.98;x&&k(a+q*.79,a+q,324,38,"#b82223");let J=r?x?45:48:12;for(let K=0;K<=J;K++){let I=K%(x?5:r?4:6)===0,j=K/J,i=a+j*q,m=x&&j>.77||Z===2&&j<.14||Z===3&&j>.87?"#ff492b":"#ffe6c1";if(c.save(),c.rotate(i),c.shadowColor="#ff6c26",c.shadowBlur=I?12:5,c.fillStyle=m,c.fillRect(I?283:309,I?-5:-2,I?54:29,I?10:4),c.restore(),I){let S=r?x?K/5:K*5:(Z===2?["E","","F"]:["C","","H"])[K/6];c.shadowBlur=10,c.shadowColor="#f66630",c.fillStyle=m,c.font="bold "+(x?66:r?56:82)+"px Arial",c.fillText(S,m$(i)*237,v(i)*237),c.shadowBlur=0}}if(c.fillStyle="#ffbc8e",c.font="bold "+(r?27:51)+"px Arial",c.fillText(["km/h","x1000 r/min","FUEL","TEMP"][Z],0,r?-112:108),Z){if(x){c.font="italic bold 27px Arial",c.fillStyle="#ffc097",c.fillText("T U R B O",0,122);for(let K=0;K<16;K++)c.fillStyle=K>12?"#ea3831":K<7?"#aca48a":"#5a443a",c.fillRect(-110+K*14,154,10,19)}}else{c.fillStyle="#040509",c.fillRect(-120,102,240,64);for(let K=0;K<6;K++)c.fillStyle=K===5?"#dbc5ab":"#28252b",c.fillRect(-115+K*39,107,36,54),c.fillStyle=K===5?"#1a1321":"#ffddb2",c.font="bold 41px monospace",c.fillText("091276"[K],-96+K*39,136);c.font="21px Arial",c.fillStyle="#ffb480",c.fillText("ODO   km",0,192)}})}function cl(Z,c,R=0,e=!1){let r=Im[R],x=r.family==="akuma",M=r.family==="shogun",k=r.family==="kage",a=[],q=XI(R);Z={...Z,eyeRest:{value:Z$(...q.eye)},podPresent:{value:+(x||R===1)},dialColor:{value:b$([16756332,16755797,13953791,16741177,11330469][R])},cabinSpace:{value:new L$},apertureBox:{value:new Sm(q.doorHeight,q.roof,...q.pillar)},contact:{value:[Z$(),Z$(),Z$(),Z$()]}};let J=new cm,K=o$(J,-q.eye[0],-q.eye[1],-.175),I=um(Z,k?3482403:M?3223863:2500400,.129,.56),j=um(Z,k?6895416:x?2434349:M?4669763:3750209,.176,1.14),i=um(Z,k?2234908:1447969,.085,1),m=um(Z,k?4794409:M?3551282:2434865,.31,1.13),S=um(Z,8224391,.44,.47),Q=um(Z,5526621,.26,.38),F=um(Z,k?14789496:M?7825488:11153206,.08),l=w$(460816),V=w$(16756579),u=w$(16284468),s=w$(16723485);function U(t,o,E,$$,I$,P,n=.012,$=32){let B=W$(t,new Hm(P,P,n,$),o,E,$$,I$);return B.rotation.x=p/2,B}let f=(t,o,E,$$,I$,P,n)=>W$(t,new Lm(P,n,9,64),o,E,$$,I$),H=(t,o,E,$$,I$,P,n=I,$=.006)=>O(J,n,t,o,E,$$,I$,P,$);function X(t,o,E,$$,I$,P,n,$="#ffc07c"){return y$(t,f$(440,100,B=>{B.fillStyle=$,B.font="bold 82px Arial",B.textAlign="center",B.fillText(n,220,80,422)}),I$,P,o,E,$$)}H(...q.dash,1.63,.377,.404,j,.055);for(let[t,o]of[[-.672,.895],[.356,.262]]){H(t,-.434,-.859,o,.384,.434,j,.025),H(t,-.485,-.738,o,.313,.209,i,.04),H(t,-.342,-.646,o,.015,.034,Q,.004),H(t,-.357,-.646,o,.016,.031,l);for(let E=.016;E<o-.012;E+=.009)H(t+E-o*.5,-.285,-.641,o>.4?.005:.004,.0011,.0018,F,0),H(t+E-o*.5,-.28,-.641,.005,.0011,.0018,F,0)}H(-.315,-.534,-.765,1.63,.309,.302,i,.033),H(-.35,-.248,-1.082,1.425,.029,.092,I,.01);for(let t=0;t<39;t++)H(-.844+t*.028,-.233,-1.069,.016,.002,.048,l,0);for(let t of[-1,1]){let o=t===1?[[.482,-.397,-1.03],[.468,-.18,-.868],[.421,.062,-.503],[.397,.263,-.166]]:[[-1.077,-.352,-1.02],[-1.06,-.12,-.77],[-1.04,.245,-.217]];if(e){let E=new zi(o.map(P=>Z$(...P))),$$=(P,n)=>{let $=E.getPoint(P),B=n*p*2,N=.047+.019*(1-P)**4+.013*P**5;return[$.x+N*Math.sign(m$(B))*Math.abs(m$(B))**.81,$.y-.036*v(B),$.z+.029*v(B)]};T$(J,j,63,38,$$);let I$=P=>$$(P,t>0?.36:.14);e$(J,m,Array.from({length:41},(P,n)=>I$(n/40)),.0038);for(let P=1;P<86;P++){let[n,$,B]=I$(P/87),N=O(J,M?Q:F,n-.0018*t,$-.003,B+.002,.0012,.0014,.0066);N.rotation.x=-.566}}else e$(J,j,o,.048);e$(J,i,o.map(([E,$$,I$])=>[E-.04*t,$$,I$-.025]),.017),e$(J,l,o.map(([E,$$,I$])=>[E+.041*t,$$,I$]),.012)}H(-.31,-.724,-.68,1.65,.45,.153,i,.035),H(-.28,-.85,-.06,1.76,.11,1.68,i,.035),H(-1.098,-.488,-.28,.092,.6,1.5,j,.04),H(-1.05,-.211,-.33,.075,.033,1.32,I,.01),H(-1.044,-.323,-.3,.063,.029,1.23,Q,.01),H(-1.013,-.491,-.224,.073,.065,.66,i,.021),H(-.744,-.434,-.636,.474,.161,.026,I,.019),H(-.744,-.435,-.626,.462,.153,.018,j,.015),H(-.744,-.39,-.614,.114,.019,.014,i,.005),H(.491,-.66,-.3,.12,.43,1.44,i,.03),H(.491,-.371,-.3,.118,.374,1.455,j,.036),H(.454,-.216,-.3,.059,.03,1.2,I,.012),H(.452,-.319,-.3,.063,.029,1.25,Q,.009);let T=um(Z,k?4601656:M?5722712:4079949,.048,.73),g=jI(J,{box:O,line:e$,grid:T$,mesh:W$,group:o$},{hard:I,vinyl:j,soft:i,leather:m,steel:Q,ink:l,lining:T},R,e),A=new U$({uniforms:Z,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 P,N; varying vec2 st;
   void main(){
    P=(modelMatrix*vec4(position,1.)).xyz;
    N=transpose(mat3(viewMatrix))*normalMatrix*normal;
    st=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,fragmentShader:`varying vec3 P,N;varying vec2 st;
   uniform samplerCube surround;uniform float daylight;
   void main(){
    vec3 n=normalize(N),v=normalize(cameraPosition-P);
    vec3 refl=textureLod(surround,reflect(-v,n),2.6).rgb;
    float rim=smoothstep(.72,1.,dot(st,st));
    float edge=pow(1.-abs(dot(n,v)),3.);
    float strip=smoothstep(.12,.73,st.y+st.x*.25);
    float horizon=1.-smoothstep(.0,.14,abs(st.y+.31*st.x-.62+.14*st.x*st.x));
    vec3 c=vec3(.015,.028,.043)+min(refl,vec3(.86))*.58+horizon*vec3(.078,.095,.105);
    gl_FragColor=vec4(c*(1.-rim),.016+strip*.144+rim*.49+edge*.2);
   }`});function W(t,o){T$(t,i,60,3,(P,n)=>[o*m$(2*p*P),o*v(2*p*P),.003+.015*n]),f(t,Q,0,0,.018,o+.001,.001);let E=new om(o,80),$$=E.attributes.position;for(let P=0;P<$$.count;P++)$$.setZ(P,P?0:o*.061);E.computeVertexNormals();for(let P=0;P<$$.count;P++){let n=new hi($$.getX(P)/o*.158,$$.getY(P)/o*.158,1).normalize();E.attributes.normal.setXYZ(P,n.x,n.y,n.z)}W$(t,E,A,0,0,.019),f(t,S,0,0,.0184,o*.981,79e-5),f(t,m,0,0,.016,o+.0032,.0027);let I$=Array.from({length:16},(P,n)=>[o*.967*m$(.84+n*.091),o*.967*v(.84+n*.091),.019]);e$(t,S,I$,59e-5)}function i$(){let t=B=>Math.pow(Math.max(0,1-Math.abs(B)**(R?2.16:3.34)),R?.5:.43);T$(J,j,52,16,(B,N)=>{let d=B*2-1;return[.252*d*(1-.12*N),-.298+.144*t(d)-.098*N**1.8,-.611-.389*N+.008*d*d]});let o=[];for(let B=0;B<=48;B++){let N=B/24-1;o.push([N*.252,-.298+.144*t(N),-.611+.008*N*N])}e$(J,I,o,.014),e$(J,i,o.map(([B,N,d])=>[B,N-.012,d-.006]),.01),e$(J,Q,o.map(([B,N,d])=>[B,N+.005,d+.013]),.0011),T$(J,l,54,2,(B,N)=>{let d=B*2-1;return[.247*d,n$(-.391,-.29+.144*t(d),N),-.736]}),H(0,-.415,-.645,.5,.083,.162,i,.013),H(0,-.384,-.666,.434,.014,.119,I);let E=[];for(let B=0;B<4;B++){let N=B<2,d=[-.078,.078,-.184,.184][B],w=N?-.273:-.298,_=-.706+(N?0:.025),Y=N?.0745:.032,G=o$(J,d,w,_);W(G,Y),G.rotation.y=-d*.96,G.rotation.x=-.113,U(G,i,0,0,-.012,Y+.006,.021,64),f(G,Q,0,0,.001,Y+.002,.0031),f(G,I,0,0,.003,Y-.0015,.0021);let l$=y$(G,Wl(B),2*Y,2*Y,0,0,.001);l$.material.alphaTest=.1,l$.material.transparent=!1;let q$=o$(G,0,0,.006);E.push(q$);let H$=W$(q$,new Dm(N?.0032:.0018,Y*.96,6),s,Y*.334,0,0);H$.rotation.z=-p/2,O(q$,V,Y*.43,3e-4,.0013,Y*.73,72e-5,82e-5),U(G,I,0,0,.011,Y*.112,.006),f(G,Q,0,0,.014,Y*.095,61e-5),Y$(G)}for(let B of[-1,1]){let N=B*.095;H(N,-.354,-.676,.074,.014,.006,l);for(let d=0;d<4;d++)H(N-.027+.018*d,-.354,-.672,.013,.003,.001,d===1?u:Q,0)}let $$=f$(320,130,()=>{}),I$=$$.getContext("2d"),P=o$(J,-.356,-.213,-.789);P.rotation.y=.27,P.rotation.x=-.16,O(P,I,0,0,0,.142,.054,.072,.009),O(P,l,0,-.031,0,.083,.012,.042,.003),O(P,i,0,0,.036,.13,.048,.009,.004);let n=y$(P,$$,.117,.041,0,0,.041);Y$(P);let $="";return(B,N)=>{E[0].rotation.z=-2.395-4.637*u$(N/240),E[1].rotation.z=-2.395-4.637*u$(B.rpm/9e3),E[2].rotation.z=-3.72-1.98*u$(.86-B.s*2e-5),E[3].rotation.z=-3.72-1.98*(.39+.099*u$(B.time/80));let d=(B.reverse?"R":B.gear)+"  "+String(Math.round(N)).padStart(3,"0");$!==d&&($=d,I$.fillStyle="#1f1712",I$.fillRect(0,0,320,130),I$.fillStyle="#ffb958",I$.shadowBlur=8,I$.shadowColor="#ff5812",I$.textAlign="center",I$.font="bold 76px monospace",I$.fillText(d[0],43,98),I$.fillRect(85,26,3,78),I$.font="bold 100px monospace",I$.fillText(d.slice(-3),203,104,197),n.material.map.needsUpdate=!0)}}let z=r.family?Rl(r,{root:J,crystal:W,vinyl:j,hard:I,steel:Q,soft:i,ink:l,red:s,lit:V,alu:S,button:U,torus:f,slab:H}):i$();if(M){let t=f$(1024,100,(o,E,$$)=>{let I$=o.createLinearGradient(0,0,0,$$);for(let[P,n]of[[0,"#2c1919"],[.23,"#805039"],[.49,"#663b26"],[1,"#2d1915"]])I$.addColorStop(P,n);o.fillStyle=I$,o.fillRect(0,0,E,$$);for(let P=0;P<83;P++){o.strokeStyle=P%3?"#1c0c0940":"#ffb56f30",o.lineWidth=1+P%5/3,o.beginPath();for(let n=0;n<=E;n+=4)o.lineTo(n,P*1.53-11+v(n*.024+P*.067)*4+v(n*.007+P*.1)*13+v(P*937)*7);o.stroke()}});for(let[o,E]of[[-.792,.582],[.353,.215]])H(o,-.316,-.639,E,.067,.033,I,.009),y$(J,t,E-.008,.052,o,-.316,-.6218),H(o,-.29,-.62,E,.0025,.003,S,0);for(let o of[-1,1]){let E=o<0?-1.012:.427;H(E,-.314,-.23,.013,.064,.77,I),y$(J,t,.751,.05,E-o*.008,-.313,-.23).rotation.y=-o*p/2,H(E-o*.009,-.287,-.23,.003,.002,.751,S,0)}H(-.362,-.227,-.69,.208,.043,.118,I,.018),H(-.362,-.227,-.631,.191,.034,.008,l,.003),X(J,-.362,-.227,-.626,.135,.019,"23:48     20.5°","#7bdbc2"),X(J,-.612,-.317,-.62,.112,.013,"S H O G U N","#d4b390")}else if(x){for(let t of[-1,1]){let o=[[.258,-.356,-.628],[.264,-.319,-.628],[.295,-.265,-.634],[.377,-.251,-.642],[.427,-.251,-.644]].map(([$$,I$,P])=>[$$*t,I$,P]);e$(J,m,o,.022),e$(J,F,o.map(([$$,I$,P])=>[$$,I$+.007,P+.021]),.0015);let E=t<0?-.51:.41;e$(J,m,[[E,-.239,-.668],[E,-.251,-.618],[E+.017,-.349,-.607],[E+.03,-.511,-.519]],.022)}X(J,-.613,-.31,-.628,.139,.016,"R O T A R Y","#cf743e"),H(-.366,-.224,-.671,.145,.052,.094,I,.026);for(let t=0;t<7;t++){let o=w$(1710112);a.push(o),U(J,o,-.42+t*.018,-.222,-.622,.005,.008,14)}}else if(k){H(-.363,-.302,-.686,.268,.205,.111,j,.012),H(-.363,-.221,-.624,.221,.042,.012,l,.004),X(J,-.392,-.221,-.615,.101,.018,"AM  01:23","#88ffcd"),X(J,-.299,-.221,-.615,.067,.011,"QUARTZ","#e0be8f");for(let[t,o]of[[-.77,.56],[.35,.2]]){H(t,-.31,-.637,o,.095,.031,i,.005);for(let E=0;E<7;E++)H(t,-.341+.01*E,-.621,o,.005,.007,I,.001);H(t,-.359,-.625,o,.003,.008,Q,.001)}H(-.589,-.314,-.606,.151,.044,.026,I,.005),X(J,-.589,-.314,-.591,.111,.016,"GT  •  16V","#fea74c")}function h(t,o,E,$$,I$){if(x){U(J,i,t,o,I$+.018,.047,.035),f(J,Q,t,o,I$+.039,.042,.0037),U(J,l,t,o,I$+.037,.039,.007);for(let P=-3;P<4;P++)H(t,o+P*.009,I$+.042,2*Math.sqrt(.037**2-(P*.009)**2),.003,.009,I,.001).rotation.x=.3;f(J,I,t,o,I$+.045,.036,.002),H(t,o,I$+.049,.018,.005,.01,S,.002);return}M&&f(J,S,t,o,I$+.016,.046,.0014).scale.set(E*10.91,$$*10.72,1),H(t,o,I$,E,$$,.031,I,k?.002:.008),H(t,o,I$+.016,E-.011,$$-.012,.009,l,.004);for(let P=0;P<(k?5:7);P++){let n=H(t,o+(P-(k?2:3))*($$-.021)/(k?4:6),I$+.024,E-.013,.0038,.012,j,.001);n.rotation.x=.45}for(let P of[-.3,0,.3])H(t+P*E,o,I$+.026,.0026,$$-.014,.007,i,0);H(t+.012,o,I$+.032,.022,.008,.008,Q,.002)}H(-.362,-.399,-.695,.268,.317,.103,I,.02),h(-.426,-.279,.11,.07,-.647),h(-.293,-.279,.11,.07,-.647),h(.317,-.281,.114,.071,-.643),H(-.36,-.279,-.625,.02,.046,.017,i);let D=f$(128,128,t=>{t.strokeStyle="#ff5036",t.lineWidth=15,t.beginPath(),t.moveTo(64,14),t.lineTo(115,105),t.lineTo(13,105),t.closePath(),t.stroke()});y$(J,D,.018,.018,-.36,-.279,-.615);let R$=o$(J,-.383,-.365,-.594);R$.rotation.set(-.088,.107,0,"YXZ"),O(R$,l,0,0,-.024,.259,.103,.057,.006),O(R$,Q,0,0,.002,.255,.099,.009,.004);let K$=f$(600,230,()=>{}),c$=.252,S$=c$*460/1200,a$=y$(R$,K$,c$,S$,0,0,.007);a$.material.transparent=!1,a$.material.depthWrite=!0;let r$=c$*(Ym.x/1200-.5),C=S$*(.5-Ym.y/460);U(R$,I,r$,C,.013,.0146,.011),f(R$,Q,r$,C,.018,.0142,7e-4);let F$=new om(.0142,48),J$=F$.attributes.uv;for(let t=0;t<J$.count;t++)J$.setXY(t,(Ym.x+(J$.getX(t)-.5)*135)/1200,1-(Ym.y-(J$.getY(t)-.5)*135)/460);W$(R$,F$,a$.material.clone(),r$,C,.019);for(let t=0;t<12;t++){let o=83+t*94,E=380,$$=c$/1200;O(R$,I,(o-600)*$$,(230-E)*$$,.0083,84*$$,82*$$,.003,85e-5);let I$=new Tm(84*$$,81*$$),P=I$.attributes.uv;for(let n=0;n<P.count;n++)P.setXY(n,(o+(P.getX(n)-.5)*84)/1200,1-(E-(P.getY(n)-.5)*81)/460);W$(R$,I$,a$.material,(o-600)*$$,(230-E)*$$,.0099)}let t$=a$.material;a$.material=t$.clone(),Y$(R$);let M$=-1,k$=-1;function V$(t){let o=performance.now();if(M$>=0&&o-M$<92&&k$===c?.index)return;M$=o,k$=c?.index;let E=c?.read()??{index:0,title:"Redline 98",seconds:0,duration:150,bars:[]};aI(K$,E,t,!0),a$.material.map.needsUpdate=!0}H(-.362,-.448,-.624,.236,.062,.025,i);for(let t=0;t<3;t++){let o=-.438+t*.077;U(J,I,o,-.448,-.595,.024,.042),f(J,Q,o,-.448,-.579,.023,.002),H(o,-.436,-.572,.003,.014,.002,V,0)}H(-.364,-.501,-.609,.201,.015,.008,l);for(let t of[-1,1]){let o=o$(J,t*.134,-.293,-.542);O(o,i,0,0,0,.162,.016,.019,.007),O(o,I,t*.056,0,0,.08,.026,.027,.009);for(let E=0;E<3;E++)O(o,l,t*(.064+.009*E),0,.001,.004,.028,.028,.002);X(o,t*.04,0,.016,.044,.009,t>0?"OFF  ON":"INT   HI","#ccc8b7"),o.rotation.z=t*.12,Y$(o)}let x$=o$(J,...q.steering);x$.rotation.x=q.tilt;for(let t=0;t<6;t++){let o=f(x$,t===5?Q:i,0,0,-.047-t*.012,.044+t*.004,.0045);o.scale.y=.88}for(let t of[-1,1]){let o=t>0?.418:-1,E=k?.0018:M?.022:.011,$$=o$(J,o,-.373,-.409);$$.rotation.y=-t*p/2,O($$,i,0,0,0,.163,.061,.021,E),O($$,l,0,0,.01,.144,.049,.015,E*.5),O($$,M?S:Q,-.013,.003,.021,.086,.013,.012,.005),O($$,s,.058,.003,.019,.011,.008,.003,.001);for(let I$=0;I$<2+M*2;I$++)O($$,I,I$*.028-.06,-.068,.022,.021,.02,.025,.004);Y$($$)}T$(J,x?m:j,33,12,(t,o)=>{let E=o*2-1;return[-.356+E*(M?.157:k?.1:.123)*(1-.18*t),-.614+.073*(1-E*E)+.037*t,-.02-.643*t]});let L=o$(x$);if(U(x$,i,0,k?-.015:0,-.076,k?.045:.071,.126),e)ll(L,m,F,I,x,M,k,Z.detail.value);else{f(L,m,0,0,0,.176,.0166),f(L,I,0,0,.005,.163,.0035);for(let t=0;t<108;t++){let o=t*p/54,E=O(L,F,.165*m$(o),.165*v(o),.012,.002,.006,.0016);E.rotation.z=o+.5}}if(M){for(let t of[-1,1])for(let o of[.061,-.77]){let E=o$(L);if(E.rotation.z=t===1?o:p-o,O(E,m,.112,0,0,.118,.046,.039,.018),O(E,I,.118,-.004,.013,.084,.032,.013,.006),o>0){for(let $$=0;$$<2;$$++)O(E,i,.112+$$*.024,0,.023,.021,.017,.009,.004);O(E,Q,.127,-.011,.021,.048,.002,.002)}Y$(E)}O(L,m,0,-.009,.015,.21,.152,.067,.031),O(L,I,0,-.006,.042,.186,.124,.024,.012),O(L,m,0,-.006,.046,.183,.121,.021,.01);for(let t of[-1,1]){let o=[[.078,-.052,.058],[.084,-.046,.058],[.086,.006,.058],[.08,.042,.058],[.072,.048,.058]].map(([E,$$,I$])=>[E*t,$$,I$]);e$(L,i,o,.0013);for(let E=0;E<14;E++)O(L,F,t*(.079-.002*Math.sin(E*.6)),.037-E*.006,.057,.001,.003,.001);X(L,t*.123,.012,.028,.039,.007,t<0?"VOL   +":"SET   −","#beb6ad")}X(L,0,-.04,.057,.06,.007,"SRS AIRBAG","#897975"),f(L,S,0,.006,.058,.018,.0018).scale.y=.73,X(L,0,.006,.059,.041,.018,"J X","#ede1ac")}else if(k){O(L,I,0,-.021,0,.326,.079,.038,.015),O(L,i,0,-.021,.019,.323,.066,.015,.007);for(let t of[-1,1]){O(L,j,.115*t,-.021,.026,.057,.051,.013,.006),O(L,m,.112*t,-.021,.033,.05,.039,.005,.002);for(let o=0;o<5;o++)O(L,I,.112*t,-.036+.0075*o,.036,.042,.003,.001)}O(L,Q,0,-.021,.03,.175,.093,.023,.009),O(L,m,0,-.021,.042,.17,.089,.019,.008),O(L,i,0,-.021,.05,.119,.036,.008,.003),X(L,0,-.02,.055,.091,.016,"TWIN CAM 16","#eea352");for(let t=0;t<3;t++)O(L,t?u:s,-.044+t*.01,-.009,.055,.008,.003,.001)}else if(x){for(let t of[.012,p-.012,-p/2]){let o=o$(L);o.rotation.z=t,e?xi(o,S,!0):T$(o,S,22,4,(E,$$)=>[.038+.131*E,($$-.5)*(.068-.036*v(p*E)),.025-.023*E]),O(o,I,.099,0,.018,.061,.017,.006,.003).rotation.y=.18;for(let E=0;E<6;E++)O(o,Q,.078+E*.008,0,.024-E*.0014,.004,.012,.003,.001);O(o,m,.155,0,.009,.036,.068,.031,.014),Y$(o)}U(L,i,0,0,.019,.062,.036),f(L,Q,0,0,.037,.059,.003),U(L,m,0,0,.038,.055,.015),f(L,S,0,0,.047,.032,.002),f(L,s,0,0,.047,.029,.0013),X(L,0,0,.048,.048,.018,"R 7","#ffad56"),W$(L,new Lm(.176,.01895,32,14,.081),s).rotation.z=p/2-.04}else{for(let t of[.035,p-.035,-p/2]){let o=o$(L);if(o.rotation.z=t,e?xi(o,Q,!1):T$(o,Q,14,4,(E,$$)=>[.039+.134*E,($$-.5)*(.043-.014*v(p*E)+.02*E*E),.024-.022*E]),!e)for(let E=0;E<3;E++){let $$=.076+.024*E,I$=.024-.022*($$-.039)/.134;U(o,l,$$,0,I$+8e-4,.0085-.001*E,.0026),f(o,S,$$,0,I$+.002,.0083-.001*E,8e-4)}O(o,m,.16,0,.002,.043,.063,.033,.016),Y$(o)}U(L,I,0,0,.011,.059,.028),U(L,Q,0,0,.028,.054,.007),f(L,S,0,0,.032,.052,.0012),U(L,i,0,0,.035,.038,.012),f(L,S,0,0,.041,.035,.0018);for(let t=0;t<6;t++){let o=t*p/3;U(L,S,.046*m$(o),.046*v(o),.034,.004,.004,6),U(L,l,.046*m$(o),.046*v(o),.037,.002,.002,6)}X(L,0,0,.043,.054,.013,"T O U G E","#ffcf69"),W$(L,new Lm(.176,.01895,32,14,.103),V).rotation.z=p/2-.0515}let j$=e?Il({root:J,wheel:L,id:R,rot:x,sed:M,hat:k,hard:I,steel:Q,ink:l,soft:i,leather:m,seam:F,vinyl:j,alu:S,red:s,button:U,label:X,torus:f}):null,y=Kl(x$,Z),b=o$(J,...q.mirror);b.rotation.y=.118,O(b,I,0,0,0,.252,.078,.034,.013),O(b,l,0,0,.015,.24,.069,.009,.004);let d$=W$(b,new Tm(.231,.061),new Am({side:$m}),0,0,.021);d$.scale.x=-1,e&&Hl({root:J,wheel:L,mirror:b,rot:x,sed:M,hat:k,leather:m,hard:I,vinyl:j,soft:i,steel:Q,ink:l,alu:S,seam:F,button:U,torus:f,label:X});let G$=o$(J,-.239,.11,-.692);e$(G$,Q,[[0,0,0],[.002,-.033,0],[0,-.067,0]],.001),O(G$,F,0,-.087,0,.028,.045,.006,.003);let g$=f$(120,196,(t,o,E)=>{t.fillStyle="#861027",t.fillRect(0,0,o,E),t.strokeStyle="#edb671",t.lineWidth=6,t.strokeRect(7,7,106,182),t.fillStyle="#ffe0a2",t.font="700 74px JP",t.textAlign="center",t.fillText("安",60,87),t.fillText("全",60,166)});y$(G$,g$,.027,.044,0,-.087,.004);for(let t=0;t<5;t++)e$(G$,F,[[0,-.106,0],[(t-2)*.001,-.118,0],[(t-2)*.002,-.131,0]],8e-4);let s$=[];for(let t=0;t<2;t++){let o=o$(J,li[t],-.241,-.988);e$(o,I,[[0,0,0],[-.119,.041,0],[-.306,.034,.004],[-.398,.028,.008]],.006),e$(o,l,[[-.155,.044,0],[-.36,.06,0],[-.613,.075,0]],.007),e$(o,Q,[[-.225,.046,.002],[-.392,.069,.004],[-.511,.067,.002]],.0017),e&&Zl(o,I,i,Q),Y$(o),s$.push(o)}return Y$(G$),Y$(J),Y$(L),e&&(Bl(J),Bl(L)),{root:J,bonnet:K,screen:d$,mirrors:g,deckFace:a$,mount:x$,update(t,o,E,$$){J.updateWorldMatrix(!0,!1),Z.cabinSpace.value.copy(J.matrixWorld).invert().premultiply(new L$().makeTranslation(...q.eye)),V$($$??.8);let I$=Math.hypot(t.u,t.v)*3.6;L.rotation.z=-t.delta*10.86,y(L.rotation.z,t.time,t.park>.09);for(let P of s$)P.rotation.z=-ui(E);G$.rotation.z=u$(-o.side*10,-.55,.55)+.045*v(t.time*4),G$.rotation.x=.04+t.ax*.023,z(t,I$),j$?.(t);for(let P=0;P<a.length;P++)a[P].color.copy(b$(t.rpm>4600+P*475?P<3?7077795:P<5?16759848:16723472:2364955))}}}var kl="./assets/overcast-WEMWFD3O.png";var el="./assets/bark_brown_02_diff_1k-MZMPFPCK.jpg";var al="./assets/bark_brown_02_nor_gl_1k-YFNHJ3UR.jpg";var Nl="./assets/bark_brown_02_arm_1k-WHOULA24.jpg";var ul="./assets/forest_floor_diff_1k-HYJMM73T.jpg";var Fl="./assets/forest_floor_nor_gl_1k-OHQE2IGD.jpg";var Ml="./assets/forest_floor_arm_1k-3VKD4G5P.jpg";async function Al(Z,c){await RI;let R={};await Promise.all(Object.entries({overcast:kl,bark:el,barkN:al,barkArm:Nl,litter:ul,litterN:Fl,litterArm:Ml}).map(async([M,k])=>{let a=new Image;a.decoding="async",a.src=k,await a.decode();let q=new Ai(a);q.wrapS=q.wrapT=vm,R[M]={value:q}}));let e=new Set,r={},x=()=>{for(let M of e)M.dispose();e.clear()};try{for(let[I,{value:j}]of Object.entries({...ZI,...R})){let i=j.clone();e.add(i),I==="overcast"&&(i.wrapS=vm),i.anisotropy=Math.min(c.aniso,[2,4,8,16][Z.textures]),i.colorSpace=["pavement","wall","sky","overcast","cedars","bark","litter"].includes(I)?vi:gi,i.needsUpdate=!0,r[I]={value:i}}let M=Math.min(c.textureSize,[512,1024,2048,2048][Z.textures]),k=new Uint8Array(M*M*4),a=721,q=()=>((a=Math.imul(1664525,a)+1013904223>>>0)>>>8)/16777216;for(let I=0;I<k.length;I+=4)k[I]=q()*254,k[I+1]=q()*254,k[I+2]=q()*255,k[I+3]=255;for(let I=0;I<M*.24;I++){let j=q()*M,i=q()*M,m=q()*.32-.16;for(let S=0;S<M*.021;S++)k[4*((Math.floor(i+S*m)%M+M)%M*M+Math.floor(j+S)%M)+3]=150+q()*78}let J=new Li(k,M,M,Oi);J.generateMipmaps=!0,J.wrapS=J.wrapT=vm,J.minFilter=fi,J.magFilter=ym,J.anisotropy=Math.min(4,c.aniso),J.needsUpdate=!0,e.add(J),r.grainMap={value:J};let K=NI();return e.add(K),r.prefiltered={value:K},{textures:r,release:x}}catch(M){throw x(),M}}function Pl(Z,c){let R=new hm({map:Nm(f$(128,128,i=>pm(i,64,64,64,"173,177,201"))),transparent:!0,opacity:.27,depthWrite:!1}),e=D$(912),r=new cm;Z.add(r);let x=Array.from({length:[26,48,68,96][c.particles]},()=>{let i=new Gm(R.clone());return r.add(i),i.visible=!1,i}),M=0,k=0,a=null,q=0,J=new C$,K=new Float32Array(2*450*18),I=new mm(K,3);J.setAttribute("position",I);let j=new lm(J,new Am({color:b$(1052956),transparent:!0,opacity:.56,side:$m,depthWrite:!1}));return j.frustumCulled=!1,Z.add(j),{cloud:r,snapshot(){return{i:M,stamp:k,prev:a,seg:q,pts:K.slice(),puffs:x.filter(i=>i.visible).map(i=>[i.position.clone(),i.scale.x,i.material.opacity])}},restore(i){i&&({i:M,stamp:k,prev:a,seg:q}=i,K.set(i.pts),I.needsUpdate=!0,x.forEach((m,S)=>{let Q=i.puffs[S];m.visible=!!Q,Q&&(m.position.copy(Q[0]),m.scale.setScalar(Q[1]),m.material.opacity=Q[2])}))},reset(){a=null,K.fill(0),I.needsUpdate=!0,x.forEach(i=>i.visible=!1)},step(i,m,S,Q,F,l,V){if(!(Q<=0)){for(let u of x)u.visible&&(u.position.y+=Q*.41,u.material.opacity*=Math.exp(-Q*2.7),u.scale.addScalar(Q*2.15),u.material.opacity<.01&&(u.visible=!1));if(k+=Q,k>[.046,.024,.018,.012][c.particles]){k=0;let u=[];for(let s of[-1,1]){let U=m.x-l*v(S)+V*s*m$(S),f=m.z+l*m$(S)+V*s*v(S),H=F.at(i.s-l).y+.024,X=u$((Math.abs(i.u)-9)/23)*(i.wet+.9*(i.snow||0)),T=Math.abs(i.d)>.89*F.width&&Math.abs(i.u)>7;if(i.smoke>.1||X>.09||T){let W=x[M++%x.length];W.position.set(U,H+.22,f),W.scale.setScalar(.7+e()*.48),W.material.color.setRGB(T?.86:1,T?.68:1,T?.42:1),W.material.opacity=(T?.15:0)+i.smoke*(.22+e()*.22)*(1-i.wet*.65)+X*(.062+e()*.07+i.water*.19),W.visible=!0}if(s===-1&&i.u<4&&i.rpm>360&&i.time>0&&e()<.29){let W=x[M++%x.length];W.position.set(m.x-2.32*v(S)-.59*m$(S),H+.199,m.z+2.32*m$(S)-.59*v(S)),W.material.color.setRGB(.79,.82,.86),W.scale.setScalar(.122),W.material.opacity=.11,W.visible=!0}let g=Z$(U-.1*m$(S),H,f-.1*v(S)),A=Z$(U+.1*m$(S),H,f+.1*v(S));if(u.push([g,A]),a&&(i.smoke>.21||i.brake>.79&&i.u>13)){let[W,i$]=a[s===1?1:0],z=q++%900;for(let[h,D]of[W,i$,A,W,A,g].entries())D.toArray(K,z*18+h*3);I.needsUpdate=!0}}a=u}}}}}function Dl(Z,c,R){let e=[3500,6200,8600,11900][R.particles],r=new C$,x=[],M=[],k=D$(19412);for(let I=0;I<e;I++){let j=[k()*27,k()*13,k()*27];x.push(...j,...j),M.push(0,1)}r.setAttribute("position",new im(x,3)),r.setAttribute("endPoint",new im(M,1));let a=Z$(),q=new U$({transparent:!0,blending:em,depthWrite:!1,uniforms:{...c,velocity:{value:a}},vertexShader:`
 uniform float time,rain,shelter,realism;
 uniform vec3 velocity,lamps[8],neon[8],car;
 uniform vec2 dir;
 attribute float endPoint;
 varying vec3 tint;
 void main(){
  vec3 box=vec3(27.,13.,27.);
  float rnd=fract(position.x*.871+position.z*.339);
  vec3 flow=vec3(1.75+sin(time*.94),-7.5-rnd*3.1,-.48);
  vec3 p=position+vec3(1.75,-7.5-rnd*3.1,-.48)*time;
  p.x-=cos(time*.94);
  vec3 rel=mod(p-cameraPosition+.5*box,box)-.5*box;
  p=cameraPosition+rel;
  float d=length(rel);
  vec3 light=vec3(.118,.178,.255);
  for(int i=0;i<5;i++){
   vec3 v=lamps[i]-p;
   light+=neon[i]*(4./(9.+dot(v,v)));
  }
  vec2 q=p.xz-car.xz;
  float f=dot(q,dir);
  float cone=smoothstep(.86,1.,dot(normalize(q),dir))*(1.-smoothstep(.72,2.,p.y-car.y))*smoothstep(1.8,4.,f);
  light+=vec3(.42,.51,.63)*cone;
  float fade=smoothstep(1.45,3.,d)*(1.-smoothstep(8.,13.4,d))*smoothstep(.0,.3,p.y-car.y);
  tint=light*fade*(.065+.36*rain)*(1.+realism*(.14+.26*cone))*(.32+.68*rnd)*(1.-shelter);
  p+=(velocity-flow)*endPoint*(.009+.009*rnd);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"}),J=new _i(r,q);J.frustumCulled=!1,J.renderOrder=3,Z.add(J);let K=cI(Z,c,e);return{drops:J,flakes:K,update(I,j){K.visible=c.snow.value>0&&c.shelter.value<.998,a.set(I.u*v(j)+I.v*m$(j),0,-I.u*m$(j)+I.v*v(j)),r.setDrawRange(0,2*Math.round(e*c.rain.value)),J.visible=c.rain.value>0&&c.shelter.value<.998}}}function yH(Z,c,R,e,r,x){R.outputColorSpace=yi;let M=new Xm,k=new dm(54,1,.05,680),a=$l(M,e,x,r.textures),q=null,J=new Map;M.add(k),M.matrixWorldAutoUpdate=!1;function K($){$.isMesh&&!$.material.transparent&&$.material.depthWrite&&$.material.colorWrite&&($.renderOrder=-2)}let I=DI(M,e),j=Dl(M,a.U,e),i=Pl(M,e),m=new am(1,1),S=new dm(43,3.79,.1,640),Q=new am(448,118),F=KI(640),l=new Xm,V=new wm(-1,1,1,-1,0,1);m.depthTexture=new Pm(1,1);let u=new L$,s=new L$,U=new L$,f=null,H,X,T=new Map;a.U.detail={value:e.carDetail};function g($,B){if(!T.has($)){let N=(Im[$].family?Fi:ei)(a.U,$,!0);N.root.visible=!1,M.add(N.root),N.root.traverse(d=>{K(d),(d.isSprite||d.isMesh&&(d.material.uniforms?.bodyPaint?.value||d.material.uniforms?.glass?.value||d.material.color?.r>.57))&&d.layers.enable(3)}),T.set($,N)}return T.get($)}let A=PI(e.water,x.textureSize),W={fineRain:{value:0},waterMap:{value:A.map},toBody:{value:new L$},exposure:{value:1},options:{value:new Sm(e.aa,e.ao,e.bloom,0)},sunScreen:{value:Z$()},aperture:{value:0},focal:{value:6},realism:a.U.realism,softLight:{value:null},halo:{value:null},history:{value:new L$},toGlass:{value:new L$},eye:{value:Z$()},shutter:{value:0},focus:{value:1.28},cycle:{value:5.8},wetGlass:{value:0},airflow:{value:0},zbuf:{value:m.depthTexture},map:{value:m.texture},time:{value:0},vhs:{value:1},px:{value:new nm},flash:{value:0},inside:{value:0},elapsed:{value:0}},i$=new lm(new Tm(2,2),new U$({uniforms:W,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform mat4 history,toGlass,toBody;
 bool vehicle(vec2 uv,float z){
  vec4 q=toBody*vec4(uv*2.-1.,z*2.-1.,1.);
  return all(lessThan(abs(q.xyz-vec3(0.,.74,0.)*q.w),vec3(1.14,.86,2.64)*q.w));
 }
 uniform float shutter,focus,wetGlass,cycle,airflow;uniform vec3 eye;
 uniform sampler2D waterMap;uniform float fineRain;
 uniform sampler2D map,zbuf;uniform float vhs,time,flash,inside,elapsed;uniform vec2 px;
 varying vec2 v;
 ${MI}
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 vec3 bright(vec2 uv){vec3 c=texture2D(map,uv).rgb;return c*smoothstep(.63,.98,max(max(c.x,c.y),c.z));}
 void main(){
  vec2 q=v-.5;
  float t=floor(time*28.),y=floor(v.y*445.);
  float grain=hash(vec2(floor(v.x*968.)+t*12.,y+t));
  float line=hash(vec2(y,t));
  float band=fract(v.y+time*.084);
  float sweep=1.-smoothstep(.0,.027,abs(band-.21));
  float xshift=(line-.5)*.00085+sin(62.*v.y+time*3.)*.00023;
  xshift+=sweep*(line-.54)*.003;
  float ragged=smoothstep(.985,1.,hash(vec2(y,t*.1)))*.0018;
  vec2 uv=clamp(v+vhs*(vec2(xshift+ragged,0.)+q*dot(q,q)*.028),.001,.999);
  float z=texture2D(zbuf,uv).r;
  float depth=.05/(1.-z*(1.-.05/680.));
  vec2 blur=vec2(0.);
  if(shutter>0.&&depth>focus&&!vehicle(uv,z)){
   vec4 then=history*vec4(uv*2.-1.,z*2.-1.,1.);
   vec2 vel=(then.xy/max(.01,then.w)*.5+.5-uv)*shutter;
   float m=length(vel);
   blur=vel*min(1.,.049/max(m,.0001))*smoothstep(focus,focus+1.35,depth);
  }
  float bead=0.,glint=0.,film=0.;
  vec3 waterSpark=vec3(0.);
  ${JI}
  if(throughGlass&&wetGlass>.0){
   vec4 ray=toGlass*vec4(uv*2.-1.,1.,1.);
   vec3 view=normalize(ray.xyz-ray.w*eye);
   vec2 glass=eye.xy-view.xy*(.988+eye.z)/min(-.03,view.z);
   // Wrap peripheral rays around the side windows, outside the blade arcs.
   vec2 plane=glass;
   float x=clamp(glass.x,-.986,.477);
   float side=abs(glass.x-x);
   plane.x=x+(glass.x-x)/ (1.+side*2.96);
   plane.y=mix(glass.y,eye.y+view.y*.49,smoothstep(.02,.85,side));
   vec2 st=(plane+vec2(1.38,.36))/vec2(2.24,1.12);
   vec2 tap=1./vec2(textureSize(waterMap,0));
   float h=texture2D(waterMap,st).r;
   float mass=smoothstep(.005,.24,h);
   vec2 slope=vec2(0.);
   if(h>.001){
    slope.x=texture2D(waterMap,st+vec2(tap.x,0.)).r-texture2D(waterMap,st-vec2(tap.x,0.)).r;
    slope.y=texture2D(waterMap,st+vec2(0.,tap.y)).r-texture2D(waterMap,st-vec2(0.,tap.y)).r;
    slope*=.00051/tap.x;
   }
   // Fine spray repopulates each swept band after the large drops clear.
   float age=cycle,edge=0.;
   for(int j=0;j<2;j++){
    vec2 d=plane-vec2(j==0?.44:-.33,-.241);
    float rad=length(d),arc=atan(d.y,-d.x)-.068-asin(min(1.,.034/max(.1,rad)));
    if(rad<.62&&rad>.156&&arc>0.&&arc<1.59){
     float swept=asin(sqrt(clamp(arc/1.59,0.,1.)))*.42017;
     float clock=mod(elapsed,cycle);
     float since=clock<swept?clock+cycle-1.32+swept:clock<1.32-swept?clock-swept:clock-1.32+swept;
     age=min(age,since);
     edge=max(edge,.6+.24*sin(rad*599.)+.16*sin(rad*1341.));
    }
   }
   vec2 cells=plane*78.;
   vec2 cell=floor(cells);
   vec2 dotUV=fract(cells)-.22-.56*vec2(hash(cell),hash(cell+7.));
   float live=smoothstep(.0,.13,min(.85,age*.35*fineRain)-hash(cell-38.));
   float micro=live*(1.-smoothstep(.028,.131,length(dotUV)));
   film=edge*exp(-age*3.1)*fineRain;
   uv+=slope*vec2(.018,.032)*mass-dotUV*micro*.061;
   bead=mass*.93+micro*.47;
   // The top of the meniscus reflects the sky. The lower caustic picks
   // up the actual lights above the droplet and separates from the core.
   glint=micro*.175;
   if(mass>.001){
    vec3 incoming=texture2D(map,clamp(v+vec2(.027*slope.x,.087+.071*slope.y),.002,.998)).rgb;
    float lip=smoothstep(.09,.47,slope.y+.13*abs(slope.x));
    waterSpark=mass*(min(incoming,vec3(2.))*(.16+.86*lip)+vec3(.11,.145,.19)*lip*lip);
   }
  }
  vec2 off=vec2(vhs*(inside>0.&&v.y<.47?.22:1.)*(.00085+abs(q.x)*.0023+ragged),0.);
  vec3 c=texture2D(map,uv).rgb;
  float blurSize=length(blur/px);
  float smear=smoothstep(.4,2.4,blurSize);
  if(smear>.001){
   vec3 sum=c;float samples=1.;
   for(int j=0;j<8;j++){
    vec2 hit=uv+blur*((float(j)+grain)*.125-.26);
    float hz=texture2D(zbuf,hit).x;
    float pass=vehicle(hit,hz)?.0:step(focus,.05/(1.-hz*(1.-.05/680.)));
    sum+=texture2D(map,hit).rgb*pass;samples+=pass;
   }
   c=mix(c,sum/samples,smear);
  }
  if(realism<.5){
  vec3 bloom=vec3(0.);
  for(int j=0;j<6;j++){
   float a=6.283185*float(j)/6.;vec2 d=vec2(cos(a),sin(a));
   bloom+=bright(uv+px*d*3.)*.031+bright(uv+px*d*9.)*.018;
  }
  c.r=mix(c.r,texture2D(map,uv+off).r,.8*(1.-smear));
  c.b=mix(c.b,texture2D(map,uv-off).b,.77*(1.-smear));
  c+=bloom;
  }
  c=c*(1.-bead*.38)+glint*(.26+.54*max(c.r,max(c.g,c.b)))+waterSpark;
  if(throughGlass){
   // A dim double image from the two glass surfaces. Reject off-screen
   // scenery in the reflected sample so buildings never appear upside down.
   vec2 glassUV=vec2(uv.x,.893-uv.y+.078*q.x*q.x);
   float band=1.-smoothstep(.02,.245,abs(uv.y-.575));
   float cab=1.-smoothstep(.88,1.19,zAt(glassUV));
   vec3 pad=texture2D(map,glassUV).rgb*.74+texture2D(map,glassUV+vec2(.002,-.004)).rgb*.26;
   c+=min(pad,vec3(.74))*vec3(.067,.07,.069)*band*cab;
   if(film>.001&&options.z>.5)c+=film*(.009+.21*texture2D(softLight,uv).rgb);
  }
  if(realism>.5)c=photograph(uv,c,depth,q,smear);else{
  c=(c-.153)*1.075+.153;
  c=mix(vec3(dot(c,vec3(.25,.58,.17))),c,1.073);
  c*=1.-.81*dot(q,q);
  float scan=sin(gl_FragCoord.y*3.14159265);
  c+=vhs*(inside>0.&&v.y<.47?.61:1.)*((grain-.5)*.058+(line-.5)*.027+scan*.024+sweep*(grain-.4)*.06);
  }
  c+=vec3(.39,.042,.032)*flash*smoothstep(.0,.38,dot(q,q));
  gl_FragColor=vec4(c,1.);
 }`}));l.add(i$);let z=1,h=1,D,R$=0,K$=0,c$=!0,S$=0,a$=0,r$=-1,C=0,F$=0,J$=0,t$=null,M$=0,k$={peekX:0,peekY:0,side:0,depth:0,bob:0,tilt:0,look:0,nod:0},V$={};function x$($,B,N,d){let w=Math.max(1,Math.ceil(d*120)),_=d/w,Y=V$[$]||0,G=k$[$];for(let l$=0;l$<w;l$++)Y+=((B-G)*N*N-1.42*N*Y)*_,G+=Y*_;V$[$]=Y,k$[$]=G}function L(){A.sim.reset(),r$=-1,F$=0,t$=null,M$=0,S$=a$=0;for(let $ in k$)k$[$]=0,V$[$]=0}function j$($=1,B=0){h=$;let N=Z.clientWidth||innerWidth,d=Z.clientHeight||innerHeight;z=N/d;let w=[.65,.8,1,1.15,1.25][e.scale],_=B?8294400:[167e4,256e4,42e5,675e4][e.preset],Y=Math.min(B||Math.min(1.75,devicePixelRatio)*w,Math.sqrt(_/(N*d)),x.textureSize/Math.max(N,d),x.buffer/Math.max(N,d),x.viewport[0]/N,x.viewport[1]/d);r$=-2;let G=Math.round(N*Y),l$=Math.round(d*Y);R.setSize(G,l$,!1),m.setSize(G,l$),k.aspect=z,k.updateProjectionMatrix(),W.px.value.set(1/G,1/l$)}function y($){D=$,a.route(D),i.reset(),I.reset(),L(),K$=0,c$=!0}let b=new U$({transparent:!0,depthWrite:!1,side:$m,forceSinglePass:!0,uniforms:{opacity:{value:1}},vertexShader:`varying vec3 n,v; void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;
  }`,fragmentShader:`varying vec3 n,v; uniform float opacity;
  void main(){
   float edge=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float bars=step(.73,fract(gl_FragCoord.y*.25));
   gl_FragColor=vec4(mix(vec3(.015,.39,.61),vec3(.54,1.,1.),edge+.16*bars),
    opacity*(.145+.4*edge+.08*bars));
  }`}),d$=new Map;function G$($){if(d$.has($))return d$.get($);let{root:B}=(Im[$].family?Fi:ei)(a.U,$),N=new Set;B.traverse(d=>{d.material&&N.add(d.material),d.isSprite||d.isMesh&&d.material.transparent?d.visible=!1:d.isMesh&&(d.material=b)});for(let d of N)d.map?.dispose(),d.dispose();return M.add(B),B.visible=!1,d$.set($,B),B}let g$=0;function s$($){if($==="KeyL")a.U.longBeam.value=1-a.U.longBeam.value;else{let B=$==="KeyZ"?-1:1;g$=g$===B?0:B}}function t($,B,N,d,w=!1,_=null,Y=null,G=!1){R$+=d;let l$=!0;f||(l$?f=FI(a.U,W,R,e,x):(f.release(),f=null,W.softLight.value=W.halo.value=null),a.setRealism(l$),Q.setSize(l$?704:448,l$?186:118),F.resize(l$?384:240,l$?180:112),r$=-2);let q$=l$?f.sceneTarget:m;l$&&q$.setSize(m.width,m.height),W.zbuf.value=q$.depthTexture,W.map.value=q$.texture;let H$=D.at($.s,$.d),B$=Z$(H$.x,H$.y,H$.z),N$=H$.a+$.psi,Q$=B.car,v$=!Y&&!N&&B.cam===1,h$=g(Q$,l$);if(v$){let X$=l$?Im.length+Q$:Q$;if(!J.has(X$)){let E$=cl(a.U,c,Q$,l$);E$.bonnet.add(h$.bonnet),E$.screen.material.map=Q.texture,F.attach(E$),E$.root.traverse(K),M.add(E$.root),J.set(X$,E$)}q&&(q.root.visible=!1),q=J.get(X$)}h$.root.position.copy(B$),h$.root.rotation.order="YXZ",h$.root.rotation.y=-N$,h$.root.rotation.x=H$.g*m$($.psi);let A$=si(B.rain);a.update($,B$,N$,R$,A$,d,Y),h$.update($,w,g$,R$),h$.root.updateMatrixWorld(),a.footprint(h$,$);let p$=a.U.daylight.value,xm=ri($.u,$.v),Wm=u$(xm/43),Jm=N?-1:B.cam,O$=Jm===0?B.chaseMotion??.3:B.motion??.8,z$=r$!==Jm||Math.abs($.s-C)>6||d<1e-4||d>.085,Hi=u$((xm-4)/35),qi=Hi*Hi*(3-2*Hi);F$=d===0?F$:z$?qi:n$(F$,qi,1-Math.exp(-d*3.1));let km=z<=1.1,Bm=A$.rain+A$.snow*.14,Om=a.U.shelter.value,tm=Bm>.8?1.82:5.8,Um=$.time+(Bm>.8?1.41:1.66);t$!==null&&(Om<.96||Bm===0)&&(M$=Um-tm*.96,t$=null),t$===null&&Om>.96&&(Um-M$)%tm>=1.32&&(t$=Um-M$);let gm=t$??Um-M$,xl=Bm>0?u$(gm%tm/1.32):1,Zi=(e.shake&&d>0?O$:0)*(19e-5*v($.rpm*R$*.1047)+Wm*(43e-5*v(76*R$)+31e-5*m$(49*R$)+63e-5*v($.s*1.98)));if(k.up.set(0,1,0),k.clearViewOffset(),Y){let X$=N$+Y.yaw,E$=Y.pitch,_$=Y.dist,P$=B$.x+Y.x*m$(N$)-Y.z*v(N$),jm=B$.z+Y.z*m$(N$)+Y.x*v(N$);k.position.set(P$-_$*v(X$)*m$(E$),Math.max(B$.y+.09,B$.y+Y.y+_$*v(E$)),jm+_$*m$(X$)*m$(E$)),k.fov=360/p*Math.atan(18/(Math.max(1,z)*Y.mm)),k.lookAt(P$,B$.y+Y.y,jm)}else if(N){k.fov=km?54:Math.max(31,Math.min(49,58/z));let X$=km?Math.max(6.4,4.7/z):Math.max(7.6,7.44/z+3.68),E$=.49+.038*v(R$*.4)+(B.orbit||0);if(B.orbit){let P$=Math.min(1,(D.width-.41)/(X$*Math.max(.01,Math.abs(v(E$)))));k.fov=2*Math.atan(Math.tan(k.fov*p/360)/P$)*180/p,X$*=P$}k.position.set(-X$*v(E$),H$.y+1.23+.085*m$(R$*.4),X$*m$(E$)),k.lookAt(0,H$.y+(km?.54:.49),.41);let _$=B.studio||km?0:z<1.17?.115:.154;k.setViewOffset(Z.width,Z.height,-_$*Z.width,(km?.035:-.1)*Z.height,Z.width,Z.height)}else if(v$){let X$=(B.seat??0)/100,E$=D.at($.s+Math.max(6,xm*.54)),_$=u$(.52*$.slip+.22*(E$.a-H$.a)-.065*v($.psi),-.38,.38);x$("side",u$(-$.ay*.0047,-.052,.052),10.7,d),x$("depth",u$($.ax*.004,-.046,.03),11,d);let P$=u$(($.heave-k$.bob)*.42,-.009,.009);x$("bob",$.heave*.52-6e-4*Math.abs($.ay)+P$,15.4,d),x$("tilt",$.ay*.0041-$.roll*.105,10.5,d),x$("look",_$,10.9,d),x$("peekX",S$,25,d),x$("peekY",a$,25,d),x$("nod",u$($.ax*.003-$.pitch*.127-P$*.31,-.045,.032),10,d);let jm=Z$(.348*m$(N$),(Im[Q$].eye??1.142)+$.heave*.5,.348*v(N$));q.root.position.copy(B$).add(jm),q.root.rotation.set(H$.g*m$($.psi)+$.pitch*.63,-N$,$.roll*.49,"YXZ"),k.fov=(B.fov??63)+(z<1?14:0)+O$*F$*12.2,k.position.set(k$.side*O$,X$+(k$.bob+$.heave*.25)*O$,(B.reach??0)/100+k$.depth*O$),W.eye.value.copy(k.position),k.position.applyQuaternion(q.root.quaternion).add(q.root.position),k.quaternion.copy(q.root.quaternion),k.rotateY(-k$.look*(.7+.3*O$)*(z<1?.52:1)),k.rotateX(-.159-X$*.38+k$.nod*O$+Zi),k.rotateZ(k$.tilt*O$),k.rotateY(-k$.peekX),k.rotateX(k$.peekY),q.update($,k$,xl,B.music)}else{let X$=N$+$.slip*.74;K$=c$||r$!==Jm?X$:K$+Math.atan2(v(X$-K$),m$(X$-K$))*(1-Math.exp(-d*6.7));let E$=K$,_$=(km?8.12:6.68)+.73*F$*O$;k.fov=(km?70:z>2?47:54)+14*F$*O$,k.position.copy(B$).add(Z$(-_$*v(E$),2.26-.26*F$*O$-H$.g*_$+Zi*3.8,_$*m$(E$)));let P$=D.at($.s-_$),jm=(k.position.x-P$.x)*m$(P$.a)+(k.position.z-P$.z)*v(P$.a);jm=u$(jm,-D.width+.42,D.width-.42)-jm,k.position.x+=jm*m$(P$.a),k.position.z+=jm*v(P$.a);let di=D.at($.s+9,$.d*.76);k.lookAt(B$.x+.21*(di.x-B$.x),B$.y+.82+H$.g*2,B$.z+.21*(di.z-B$.z)),k.rotateZ(-$.roll*.37*O$+Zi)}if(c$=N,$.impact>.02&&!N){let X$=$.impact*O$;k.position.y+=(v$?.019:.046)*X$*v(R$*92),k.rotateZ(X$*.024*m$(R$*71))}k.updateProjectionMatrix(),k.updateMatrixWorld(),s.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),U.copy(s).invert(),W.history.value.multiplyMatrices(u,U),W.toBody.value.copy(h$.root.matrixWorld).invert().multiply(U),u.copy(s),r$=Jm,C=$.s,W.shutter.value=z$||N||!e.blur||Y?0:Math.min(1,(l$?.011:.0185)/d)*O$*u$((xm-3)/12),W.focus.value=v$?1.16:km?8.23:6.93,v$&&(q.root.updateMatrixWorld(),W.toGlass.value.copy(q.root.matrixWorld).invert().multiply(U)),W.wetGlass.value=Bm;let Vi=W.fineRain.value=Bm*(1-Om);Bm>0&&v$?A.render(R,$,gm,tm,Vi):Bm>0&&!N&&!Y&&A.sim.active&&A.sim.run($.time,gm,tm,Vi,$.u,$.ay),W.cycle.value=tm,W.airflow.value=Wm;let ni=Im[Q$].wb*(Im[Q$].frontShare??.541),Si=Im[Q$].track[1]*.5;i.step($,B$,N$,N?0:d,D,ni,Si),I.step($,B$,N$,N?0:d,D,ni,Si,a.U.moisture.value*(1-Om)),i.cloud.updateMatrixWorld(),j.drops.visible=j.flakes.visible=!1,J$++,q&&(q.root.visible=!1),T.forEach(X$=>X$.root.visible=!1),i.cloud.visible=!1;for(let X$ of d$.values())X$.visible=!1;if(l$){if(h$.root.visible=!0,G===!0){v$&&(q.root.visible=!0),j.update($,N$);return}a.shadows.render(R,M,B$,J$,z$),h$.root.visible=!1,a.capture(R,B$,J$,z$||X!==D||Math.abs(p$-H)>.22,h,N),H=p$,X=D,h$.root.visible=!v$,a.U.moisture.value>.001&&(z$||J$%[3,1,1,1][e.water]===0||Y)&&a.reflect(R,k,H$.y,Math.min(x.textureSize,Math.round((z<1?.55:1)*[512,832,1152,1536][e.water])),H$.g,H$.a),h$.root.visible=!1}else(Bm>0||z$||J$%3===0)&&a.reflect(R,k,H$.y,Math.round((z<1?302:576)*h)),v$||a.environment(R,B$);if(i.cloud.visible=!0,_&&!Y&&Math.abs(_.s-$.s)<170){let X$=D.at(_.s,_.d),E$=G$(Q$);E$.position.set(X$.x,X$.y+.013,X$.z),E$.rotation.set(X$.g*m$(_.psi),-X$.a-_.psi,_.roll,"YXZ");let _$=E$.position.distanceTo(B$),P$=u$((E$.position.distanceTo(k.position)-1.9)/2.3);b.uniforms.opacity.value=P$*u$((_$-.72)/2.2)*u$((170-_$)/42),E$.visible=b.uniforms.opacity.value>.025,E$.visible&&E$.updateMatrixWorld()}v$?(S.position.copy(B$).add(Z$(-1.75*v(N$),1.23,1.75*m$(N$))),S.rotation.set(-.062,-N$+p,0,"YXZ"),(e.reflections>0||z$||J$%2===0)&&(R.setRenderTarget(Q),R.render(M,S)),F.render(R,M,q,s,e.reflections>1||z$||J$%2===1),q.root.visible=!0):h$.root.visible=!0,j.update($,N$),R.setRenderTarget(q$),R.render(M,k),e.bloom&&f.apply(U,k);let oi=e.auto?Math.min(1.56,1.07-.096*p$+a.U.shelter.value*.46):1;Y?W.exposure.value=oi*Math.pow(2,Y.ev):W.exposure.value=n$(W.exposure.value,oi,d===0?1:1-Math.exp(-d*2.8)),W.aperture.value=Y?Y.blur:N&&e.dof?.47:0,W.focal.value=Y?Y.focus:k.position.distanceTo(B$);let qm=W.sunScreen.value;qm.copy(k.position).addScaledVector(a.U.solar.value,500).project(k);let tl=qm.z<1&&qm.z>0?a.U.sunRGB.value.x:0;qm.set(.5+.5*qm.x,.5+.5*qm.y,tl),W.inside.value=v$?2*.988*Math.tan(k.fov*Math.PI/360):0,W.elapsed.value=gm,W.vhs.value=B.styleMode?0:B.vhs,W.time.value=R$,W.flash.value=$.flash,G==="test"?R.setRenderTarget(Q):R.setRenderTarget(null),R.render(l,V),R.setRenderTarget(null)}let o=new lI,E=new nm;function $$($,B,N=!1){if(!q?.root.visible)return!1;let d=Z.getBoundingClientRect();E.set(2*($-d.left)/d.width-1,1-2*(B-d.top)/d.height),o.setFromCamera(E,k);let w=o.intersectObject(q.deckFace,!1)[0];if(!w)return!1;if(!N)return!0;let _=o.intersectObject(q.mount,!0)[0];return!_||_.distance>=w.distance?w.uv:!1}function I$(){let $=new Set;function B(N){N.geometry&&!N.isSprite&&$.add(N.geometry),N.material&&($.add(N.material),N.material.map&&!N.material.map.isRenderTargetTexture&&$.add(N.material.map))}b.dispose(),a.dispose(),M.traverse(B),l.traverse(B);for(let N of T.values())N.bonnet.traverse(B);for(let N of $)N.dispose();A.dispose(),f?.release(),r.release(),m.dispose(),Q.dispose(),F.dispose(),T.clear(),J.clear()}function P(){return{glass:A.sim.snapshot(),trace:i.snapshot(),t:R$,yawCam:K$,wasMenu:c$,peekX:S$,peekY:a$,lens:F$,frame:J$,heldWipe:t$,timeShift:M$,head:{...k$},dv:{...V$}}}function n($){({t:R$,yawCam:K$,wasMenu:c$,peekX:S$,peekY:a$,lens:F$,frame:J$,heldWipe:t$,timeShift:M$}=$),A.sim.restore($.glass),i.restore($.trace),Object.assign(k$,$.head),Object.assign(V$,$.dv),r$=-2}return j$(),{weather:a.weather,snapshot:P,restore:n,renderer:R,scene:M,camera:k,quadScene:l,flat:V,dispose:I$,settings:e,lights:s$,draw:t,resize:j$,route:y,onStereo:$$,peek($,B){S$=u$($,-.71,.71),a$=u$(B,-.25,.126)},reset(){i.reset(),I.reset(),L(),c$=!0}}}export{Al as a,yH as b};
