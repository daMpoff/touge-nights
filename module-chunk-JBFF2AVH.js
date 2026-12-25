import{$ as Ym,$a as bm,A as Ei,Ab as rI,B as Ri,Ba as HI,Bb as ai,C as Wi,Ca as ZI,Cb as XI,D as Ji,Da as I$,Db as TI,E as fi,Ea as b$,Eb as YI,F as Oi,Fa as f$,Fb as EI,G as Ui,Ga as Nm,H as gi,Ha as pm,I as vi,Ia as RI,J as Xm,Ja as JI,K as Sm,Ka as _m,L as ji,M as yi,N as hi,Na as Em,O as Gi,P as dm,Pa as jI,Q as cm,R as L$,Ra as Qm,S as Ai,Sa as KI,T as km,Ta as Bi,U as Pi,Ua as BI,V as Tm,Va as cI,W as mm,Wa as kI,X as im,Xa as eI,Y as $m,Ya as aI,Z as Gm,Za as NI,_ as Am,_a as uI,a as h,aa as lm,ab as FI,b as m$,ba as Di,bb as MI,c as si,ca as Li,cb as xI,d as Qi,da as wi,db as zm,e as _,ea as pi,eb as tI,f as u$,fa as _i,fb as ci,g as S$,ga as Pm,gb as qI,h as D$,hb as VI,ia as om,ib as nI,ja as Hm,jb as SI,ka as Dm,kb as Wm,la as bi,lb as ki,ma as Ki,mb as dI,na as zi,nb as oI,oa as Ci,ob as sI,p as nm,pa as sm,pb as O$,q as ri,qa as $I,qb as f,ra as Lm,rb as d$,s as Im,sb as w$,t as Xi,ta as v$,tb as y$,u as Ti,ua as um,ub as a$,v as C$,va as wm,vb as X$,w as am,wa as mI,wb as T$,x as ym,xa as iI,xb as Zm,y as hm,ya as II,yb as ei,z as Yi,za as lI,zb as QI}from"./module-chunk-JRNQLO36.js";var li=[-.33,.44],ui=R=>1.59*Math.sin(Math.PI*R)**2,Cm=(R,B)=>ui(Math.min(1,R%B/1.32)),Ii=5184,WI=.016,fm=144,Nl=74,Fm=1/60,$i=-1.38,mi=-.36,fI=2.24,OI=1.12,Ni=R=>Math.min(1,Math.max(0,R)),ii=R=>R*R*R;function UI(R,B,j,a){return{x:R,y:B,r:j,life:a,vx:0,vy:0,blade:-1,station:0,tail:0,trail:0}}function ul(){let R=new Int32Array(fm*Nl),B=new Int32Array(Ii),j=[],a=1,Q=-1,x=-1,M=0,c=0,e=0,V=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;function J(){let k=V(),i=.00118+.0042*k**4;j.push(UI($i+V()*fI,mi+V()*OI,i,1.35+6*V()+k*2))}function K(k,i,m,S,s){let F=Math.cos(k),Z=Math.sin(k),q=Math.cos(i),N=Math.sin(i);for(M+=m*(635+390*S)*Fm;M>=1;)j.length<Ii-10&&J(),M--;let o=j.length;R.fill(-1);let U=0;for(let W=0;W<o;W++){let H=j[W];if(H.life-=Fm,H.life<=0)continue;if(k!==i&&H.blade<0&&H.y>-.264&&H.y<.389)for(let O=0;O<2;O++){let w=li[O]-H.x,G=H.y+.241;if(w>.63||w<-.114)continue;let A=F*w+Z*G,l$=q*w+N*G;if(l$<.155-H.r||l$>.615+H.r)continue;let y=F*G-Z*w-.034-.068*A,b=q*G-N*w-.034-.068*l$;if(Math.min(y,b)<.005+H.r&&Math.max(y,b)>-.005-H.r){H.blade=O,H.station=l$,H.vx=H.vy=H.tail=0;break}}if(H.blade>=0){H.station+=Math.abs(i-k)*(.038+3*H.r);let O=H.station,w=.034+.068*O+Math.sign(i-k)*(.007+H.r);if(H.x=li[H.blade]-O*q+w*N,H.y=-.241+O*N+w*q,(O>.622||i>1.586||i<.003||k===i)&&(H.blade=-1,H.vx=-q*.069,H.vy=N*.12-.03,H.life=Math.min(H.life,1.8),i<.003||V()<.46))continue}else{let O=Ni((H.r-.00295+S*46e-5)*370),w=H.x>.476||H.x<-.993,G=w?Math.sign(H.x)*S*.31:H.x*.105*S;if(H.vx+=(O*(G-.006*s)-H.vx)*.125,H.vy+=(O*((w?.062:.315)*S-.124)-H.vy)*.103,H.x+=H.vx*Fm,H.y+=H.vy*Fm,H.tail=Math.min(.025,Math.abs(H.vy)*.138),H.trail+=Math.abs(H.vy)*Fm,H.r>.0021&&H.trail>.009&&j.length<Ii){H.trail=0;let A=87e-5+V()*92e-5;j.push(UI(H.x+(V()-.5)*.001,H.y-Math.sign(H.vy)*.009,A,.22+V()*.59)),H.r=Math.cbrt(Math.max(0,ii(H.r)-ii(A)))}}if(H.y<mi||H.y>=mi+OI||H.x<$i||H.x>=$i+fI)continue;let X=1+Math.floor((H.x-$i)/WI)+(1+Math.floor((H.y-mi)/WI))*fm,T=!1;for(let O=X-fm;O<=X+fm&&!T;O+=fm)for(let w=O-1;w<=O+1&&!T;w++)for(let G=R[w];G>=0;G=B[G]){let A=j[G],l$=H.x-A.x,y=H.y-A.y;if(A.blade!==H.blade||l$*l$+y*y>(H.r+A.r)**2)continue;let b=ii(H.r),K$=b+ii(A.r),H$=b/K$;A.x+=H$*l$,A.y+=H$*y,A.station+=(H.station-A.station)*H$,A.vx+=H$*(H.vx-A.vx),A.vy+=H$*(H.vy-A.vy),A.r=Math.min(.0078,Math.cbrt(K$)),A.life=Math.max(A.life,H.life),T=!0;break}T||(B[U]=R[X],R[X]=U,j[U++]=H)}for(let W=o;W<j.length;W++)j[U++]=j[W];j.length=U}function l(k,i,m,S,s,F){let Z=Ni(s/43)**1.37;if(x<0||k<x||k-x>.36||c!==m){j.length=0,M=0,e=0,a=539331,c=m;for(let o=0;o<Math.floor(2630*S);o++)J();let q=i%m,N=q<1.38?Math.ceil(q*28):4;for(let o=0;o<N;o++){let U=q<1.38?q/N:0;K(Cm(o*U,m),Cm((o+1)*U,m),S,Z,F)}x=k,Q=i}for(i<Q&&(Q=i),e+=k-x;e>=Fm-1e-8;){e-=Fm;let q=Math.max(Q,i-e);K(Cm(Q,m),Cm(q,m),S,Z,F),Q=q}return x=k,j}return{run:l,get active(){return x>=0},reset(){x=-1,j.length=0},snapshot:()=>({beads:j.map(k=>({...k})),rng:a,clock:Q,last:x,rate:M,period:c,acc:e}),restore(k){if(!k){this.reset();return}({rng:a,clock:Q,last:x,rate:M,period:c,acc:e}=k),j=k.beads.map(i=>({...i}))}}}function gI(R,B){let j=ul(),a=Math.min(B,[1280,2048,2560,3072][R]),Q=new cm(a,a/2,{format:Oi,depthBuffer:!1});Q.texture.name="GlassWater";let x=new mI;x.setIndex([0,1,2,2,3,0]),x.setAttribute("position",new im([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));let M=new Li(new Float32Array(4*Ii),4).setUsage(Xm);x.setAttribute("drop",M);let c=new v$({depthWrite:!1,depthTest:!1,transparent:!0,blending:am,vertexShader:`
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
  }`}),e=new lm(x,c),V=new Tm,J=new wm(-1,1,1,-1,0,1);e.frustumCulled=!1,V.add(e);let K=new Pi;return{sim:j,map:Q.texture,render(l,k,i,m,S){let s=j.run(k.time,i,m,S,k.u,k.ay),F=0;for(let N of s)M.setXYZW(F++,N.x,N.y,N.r*Ni(N.life*4),N.tail*Math.sign(N.vy));x.instanceCount=F,M.clearUpdateRanges(),F&&(M.addUpdateRange(0,4*F),M.needsUpdate=!0);let Z=l.getClearAlpha(),q=l.getRenderTarget();l.getClearColor(K),l.setClearColor(0,0),l.setRenderTarget(Q),l.render(V,J),l.setRenderTarget(q),l.setClearColor(K,Z)},dispose(){Q.dispose(),x.dispose(),c.dispose()}}}function vI(R,B){let j=[144,256,384,512][B.particles],a=D$(786),Q=new Float32Array(j*3),x=new Float32Array(j*3),M=new Float32Array(j*3),c=new $m;c.setAttribute("position",new mm(Q,3).setUsage(Xm)),c.setAttribute("params",new mm(M,3).setUsage(Xm));let e=new v$({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 params; varying vec3 v;
 void main(){v=params;vec4 p=modelViewMatrix*vec4(position,1.);
 gl_PointSize=clamp(params.y*22./max(.4,-p.z),1.,12.);
 gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v;void main(){
 float d=length(gl_PointCoord-.5);
 float a=(1.-smoothstep(.12,.5,d))*v.x;
 gl_FragColor=vec4(mix(vec3(.69,.79,.87),vec3(.41,.31,.213),v.z),a);}`}),V=new _i(c,e);V.frustumCulled=!1,R.add(V);let J=0;function K(l,k,i,m,S,s,F,Z){if(!m)return;let q=Math.abs(l.u),N=Math.cos(i),o=Math.sin(i),U=Math.abs(l.d)>S.width-.98,W=Math.min(j/3,Math.floor(j*m*Math.min(1,q/18)*(U?2:Z*2.6)));for(let X=0;X<W;X++){let T=3*(J++%j),O=X%2?1:-1,w=F+.19*(a()-.5);Q[T]=k.x+w*O*N-s*o,Q[T+1]=k.y+.086,Q[T+2]=k.z+w*O*o+s*N;let G=a()*q*.16;x[T]=O*N*a()*1.67-G*o,x[T+1]=.65+a()*Math.min(4.1,.11*q),x[T+2]=O*o*a()*1.67+G*N,M[T]=U?.71:.36,M[T+1]=a()*.81+.33,M[T+2]=U?1:0}let H=!1;for(let X=0;X<Q.length;X+=3)if(M[X]>0){H=!0,x[X+1]-=9.81*m;for(let T=0;T<3;T++)Q[X+T]+=m*x[X+T];M[X]=Q[X+1]<k.y?0:Math.max(0,M[X]-m*.65)}V.visible=H,H&&(c.attributes.position.needsUpdate=c.attributes.params.needsUpdate=!0)}return{step:K,points:V,reset(){M.fill(0),V.visible=!1}}}function*yI(R,B,j,a,Q){let x=D$(241+B*911),M=80*B,c=R.width,e=nm[+R.city].some(([s,F])=>M>=s&&M<F);function V(s,F,Z){let q=R.at(s,F,Z);return I$(q.x,q.y,q.z)}function J(s,F,Z,q,N,o,U,W=1){j.quad(V(s,Z,N),V(F,Z,N),V(F,q,o),V(s,q,o),U,null,W)}function K(s,F,Z,q,N,o,U){let W=s-N/2,H=s+N/2,X=F-q/2,T=F+q/2;J(W,H,X,X,Z,Z+o,U,.82),J(W,H,T,T,Z,Z+o,U,.81),J(W,H,X,T,Z+o,Z+o,U);for(let O of[W,H])j.quad(V(O,X,Z),V(O,T,Z),V(O,T,Z+o),V(O,X,Z+o),U,null,.67)}function l(s,F,Z,q,N,o){o=Math.round(o*[.42,1,1.4,1.96][Q.green]);let U=V(s,F,Z);for(let W=0;W<o;W++){let H=x()*6.283,X=q*(.32+.52*x()),T=m$(H),O=h(H),w=X*(.38+.78*x()),G=U.clone().add(I$(T*X*.16,0,O*X*.16)),A=G.clone().add(I$(T*X*.15,w*.75,O*X*.15)),l$=G.clone().add(I$(T*X*.41,w,O*X*.41)),y=I$(-O,0,T).multiplyScalar(X*(.007+x()*.024)),b=A.clone().sub(y),K$=A.clone().add(y);j.quad(G.clone().sub(y),G.clone().add(y),K$,b,N,null,.62),j.quad(b,K$,l$,l$,N,null,.67+x()*.58),j.uv.splice(-16,16,-2,0,-2,0,-2,.52,-2,.52,-2,.52,-2,.52,-2,1,-2,1)}}let k=[6512693,2374432,4674603,6977093,7958596],i=D$(1709+B*78);function m(s,F,Z,q){let N=V(s,F,Z),o=F<0?-1:1;for(let U=0;U<6;U++){let W=6.28*(U+i()*.52)/6,H=q*(.45+.49*i()),X=I$(m$(W)*H,0,h(W)*H),T=I$(-h(W),0,m$(W)),O=[4744249,6584373,2969899,4610356][i()*4|0],w=A=>N.clone().addScaledVector(X,A).add(I$(0,H*(1.49*A-1.11*A*A),0)),G=w(0);for(let A=1;A<=7;A++){let l$=A/7,y=w(l$);if(j.quad(G,G.clone().addScaledVector(T,.009),y.clone().addScaledVector(T,.006),y,5464624),A>1)for(let b of[-1,1]){let K$=H*(.173-.114*l$)*b,H$=y.clone().addScaledVector(X,.145-.071*l$).addScaledVector(T,K$).add(I$(0,.026*o*b,0)),Z$=y.clone().lerp(H$,.42).add(I$(0,.018,0));j.quad(y,Z$.clone().addScaledVector(X,-.048),H$,Z$.clone().addScaledVector(X,.047),O,null,.56+l$*.61)}G=y}}}for(let s of[-1,1]){let F=Z=>s*(c+Z);for(let Z=M;Z<M+80;Z+=2){if((Z-M)%10===0&&(yield),e||!R.city||Z%40<27){let q=[[.014,.415],[-.056,.435],[-.108,.489],[-.107,.522],[-.065,.575],[-.109,.637],[-.108,.669],[-.047,.729],[.025,.749]];for(let N=1;N<q.length;N++){let[o,U]=q[N-1],[W,H]=q[N];J(Z,Z+2,F(o),F(W),U,H,[0,3422521,7041398,9607582,12962507,4409940,9804444,13291984,9474958][N])}if(Z%4===0){if(K(Z,F(.11),-.04,.109,.148,.885,9737875),K(Z,F(.11),.085,.211,.242,.067,5066832),Z%8===0){K(Z,F(-.111),.46,.008,.024,.227,6119780);for(let N of[.491,.655])for(let o of[-1,1])K(Z+o*.061,F(-.114),N,.021,.022,.021,13947850)}if(Z%12===4){let N=.08+.51*Math.abs(h(Z*1.73));J(Z+.047,Z+N,F(-.112),F(-.111),.628,.636,6578787),J(Z+N*.7,Z+N+.31,F(-.112),F(-.111),.646,.65,14932942)}K(Z,F(-.067),.538,.045,.142,.08,6710629);for(let N of[-.042,.042])K(Z+N,F(-.105),.567,.035,.021,.019,14802901);Z%12===0&&(K(Z,F(.029),.73,.046,.049,.331,13420725),K(Z,F(.029),.942,.11,.051,.14,3422522),K(Z-.032,F(.029),.963,.086,.02,.102,s>0?16773068:16736270))}}if(J(Z,Z+2,F(-.015),F(-.017),.013,.135,5395800),J(Z,Z+2,F(-.019),F(.079),.137,.158,10789788),J(Z,Z+.017,F(-.023),F(-.024),.012,.14,2368542),Z%12===0){J(Z,Z+.68,F(-.36),F(-.025),.011,.011,2632496);for(let q=0;q<11;q++)J(Z+q*.061,Z+q*.061+.021,F(-.344),F(-.032),.018,.018,7632755)}if(e){for(let q of[1.94,2.08,3.21])J(Z,Z+2,F(.01),F(.042),q,q+.054,4805219),J(Z,Z+2,F(.042),F(.11),q+.054,q+.061,9081756);Z%16===0&&K(Z,F(.055),1.37,.139,.43,.474,9060658);continue}if(R.city){for(let q=0;q<3;q++)J(Z,Z+1.972,F(.41+q*.71),F(1.1+q*.71),.042,.042,7039345,.74+.09*x());Z%4===0&&(K(Z,F(.71),.03,.125,.121,.72,5329756),K(Z,F(.71),.611,.13,.13,.044,15381584));continue}J(Z,Z+2,F(.14),F(.87),.094,.086,3226402),s<0&&(J(Z,Z+2,F(.87),F(2.98),.086,-1.32,2897689),J(Z,Z+2,F(2.98),F(5.1),-1.32,-6.8,1384985));for(let q=0;q<5;q++)l(Z+2*x(),F(.31+x()*.29),.083,.18+.42*x(),k[x()*5|0],6);if(Q.green>0&&x()<.63)for(let q=0;q<=Q.green;q++){let N=Z+2*x(),o=F(x()*.16-.025),U=.025+.04*x();J(N,N+U*1.6,o,o+U,.006,.016,x()<.5?7558976:9930356)}if(s>0){let q=o=>2.22+1.04*h(o*.038),N=q(Z);for(let o=0;o<4;o++){let U=Z+.5*o;l(U,F(1.37),q(U)-.05,.32+x()*1.12,k[x()*5|0],7),x()<.5&&l(U,F(1.82),q(U)+.13,.78+x()*.53,3822110,9)}if(Z%26<14){K(Z,F(1.2),N,.047,.048,1.32,7172451);for(let o=0;o<4;o++)J(Z,Z+2,F(1.2),F(1.2),N+.29+o*.32,N+.31+o*.32+q(Z+2)-N,4803905)}}}if(!e)for(let Z=M;Z<M+80;Z+=20){let q=Z+((Z/20&1?-1:1)===s?9:R.city?12:-1);if(!(q<Z)){K(q,F(.25),.129,.264,.266,1.12,5462377);for(let N=0;N<3;N++)K(q,F(.25),.24+N*.225,.267,.269,.098,N%2?2895922:14463022);K(q,F(-1.73),6.481,1.19,.302,.116,4738642),K(q,F(-1.73),6.426,1.06,.26,.065,16771268)}}}if(!e&&!R.city)for(let s=M;s<M+80;s+=4){yield;for(let F=0;F<2;F++)l(s+4*x(),-c-1.45,-.4,1.16+x()*1.21,k[x()*3|0],12);if(Q.green>0){let F=s+i()*3;m(F,c+1.66,2.095+1.04*h(F*.038),.56+i()*.36),m(F,-c-1.53,-.115,.5+i()*.49)}for(let F=0;F<8;F++){let Z=s+F*.5,q=.72+.32*h(Z*.39)+x()*.59,N=x()*1.75,o=2.22+1.04*h(Z*.038);if(l(Z,c+1.23+N,o+.5*N-.16,q,k[x()*4|0],9),h(.53*Z)+x()>.52){let U=.21+x()*.788,W=V(Z,c+1.18,o+.06);for(let H=0;H<11;H++){let X=H/10,T=-.109-.36*U*X,O=-U*X,w=V(Z+.081*h(H*1.77),c+1.18+T,o+O),G=.041+x()*.053,A=H%2?-1:1,l$=w.clone().add(I$(-.027,-.016,A*G*.57)),y=w.clone().add(I$(-.058,-.068,A*G));j.quad(w,l$.clone().add(I$(.011,.026,.008)),y,l$.clone().add(I$(-.012,-.043,0)),k[H%3],null,.71+H*.035),j.quad(W,W.clone().add(I$(.008,0,.006)),w.clone().add(I$(.008,0,.006)),w,3487781),W=w}}}s%12===0&&K(s,c+.82,.93,.235,.072,.195,10000259)}yield;let S=j.mesh(a);return S.geometry.computeBoundingSphere(),S}function hI(R,B,j,a,Q,x){let M=(K,l,k,i,m,S)=>{R.quad(B(K,l,k),B(K,l,i),B(K,l+m,i),B(K,l+m,k),S)};for(let K=3.4;K<a;K+=3.4)M(-j*.063,K-.12,-7,7,.158,4343120),R.quad(B(0,K,-7),B(-j*.132,K,-7),B(-j*.132,K,7),B(0,K,7),6842488);let c=D$(Math.floor(a*5173)+Q*211),e=(K,l,k,i,m,S,s)=>{let F=K-j*S;for(let Z of[k,k+i])R.quad(B(K,l,Z),B(F,l,Z),B(F,l+m,Z),B(K,l+m,Z),s);for(let Z of[l,l+m])R.quad(B(K,Z,k),B(F,Z,k),B(F,Z,k+i),B(K,Z,k+i),s)},V=(K,l,k,i,m,S)=>{M(K,l,k,i,m,S),R.uv.splice(-8,8,-1,2,-1,2,-1,2,-1,2)};for(let K=0;K<2;K++){let l=-6.93+K*6.96,k=(x+3*K)%8,i=-j*.091;e(0,.27,l,6.83,3.04,.265,3488066);let m=2048+k%2*1024,S=(k>>1)*512;R.quad(B(i,.28,l),B(i,.28,l+6.83),B(i,3.29,l+6.83),B(i,3.29,l),16777215,[m+(j>0?1024:0),S,-j*1024,512]);for(let F=0;F<=6;F++){let Z=l+6.83*F/6,q=F%2?.039:.078;M(-j*.215,.26,Z-q*.5,Z+q*.5,2.38,2699834),R.quad(B(i,.26,Z),B(-j*.216,.26,Z),B(-j*.216,2.66,Z),B(i,2.66,Z),1119516)}for(let F of[.33,2.63,3.29])M(-j*.24,F,l,l+6.82,.043,6974060);for(let F of[-1,1])M(-j*.231,1.17,l+3.41+F*.145,l+3.445+F*.145,.44,12037788);if(k%2){let F=[6824999,3428418,2631469,4080992][k>>1],Z=-j*(.91+.46*c());R.quad(B(i,2.68,l),B(i,2.68,l+6.83),B(Z,2.47,l+6.83),B(Z,2.47,l),F),M(Z,2.26,l,l+6.83,.21,F),M(Z-j*.004,2.31,l,l+6.83,.028,14669249);for(let q of[l,l+6.83])R.quad(B(i,2.68,q),B(Z,2.47,q),B(Z,2.26,q),B(i,2.26,q),F)}else V(-j*.224,2.64,l+.1,l+6.76,.036,15131089);let s=-j*.53;M(s,.1,l,l+6.87,.21,4539473),R.quad(B(0,.31,l),B(0,.31,l+6.87),B(s,.31,l+6.87),B(s,.31,l),9998742)}for(let K=3.54;K<Math.min(a-2,18);K+=3.4){let l=[6,8,5,4][Q],k=(Q===3||Q===0)&&K<a-4;for(let i=0;i<l;i++){let m=14/l,S=-7+i*m;if(e(0,K+.33,S+.088,m-.176,2.47,.167,4409940),M(-j*.17,K+.26,S+.046,S+m-.046,.108,6711400),k&&i%2===0){let s=S+m*2-.094,F=-j*.99;e(0,K,S,m*2-.094,.158,.996,4277323),M(F,K,S,s,.239,4540756);for(let Z of[.48,1.05])M(F,K+Z,S,s,.044,2632240);for(let Z=0;Z<13;Z++){let q=S+(s-S)*Z/12;M(F,K+.18,q,q+.029,.89,3355706)}}if((i===l-1||i===0)&&c()<.58){let s=-j*.49;e(0,K+.32,S+.16,.91,.66,.48,5657690),M(s,K+.32,S+.16,S+1.07,.66,7566708);for(let F=0;F<8;F++)M(s-j*.01,K+.42+.056*F,S+.29,S+.83,.032,2368809)}}}for(let K=0;K<2;K++){let l=-j*(.42+.18*K),k=i=>4.02+.26*K-.38*(1-i*i);for(let i=-5;i<5;i++){let m=i/5,S=(i+1)/5;R.quad(B(l,k(m),7*m),B(l,k(S),7*S),B(l,k(S)+.028,7*S),B(l,k(m)+.028,7*m),1119516)}}let J=3.2+c()*3.24;M(-j*.049,a-.11,-7,7,.55,3488066),e(j*1.22,a,-5.7,J,1.99,.91,4146252),M(j*.31,a,-5.7,-5.7+J,1.99,6580341),Q%2&&M(j*.35,a+1.37,-4.65,-4.51,3.8,8489107);for(let K of[-6.91,6.91]){e(0,.14,K-.064,.128,a,.213,4146506),M(-j*.214,.14,K-.064,K+.064,a,6579818);for(let l=1;l<a;l+=2.4)M(-j*.217,l,K-.084,K+.084,.052,2501425)}for(let K of[-5.4,-2.61,2.12]){M(j*1.4,a,K,K+2,1.4,5462374);for(let l of[K,K+2])R.quad(B(j*1.4,a,l),B(j*4,a,l),B(j*4,a+1.4,l),B(j*1.4,a+1.4,l),4212302)}}function GI(){let R=D$(591346),B=[["白波","SHIRANAMI   •   24 H","#168a82","#faf6ce","#cdf8ef"],["焼肉 竜","RYU    YAKINIKU","#942725","#ffd999","#ef9148"],["青霧自動車","AOKIRI   MOTOR   SERVICE","#152031","#f9b425","#cbd7dc"],["港地区","MINATO   COFFEE   ROASTERS","#243339","#ead5ac","#edb675"],["電気街","DENKI     RADIO & TV","#2056a9","#ebf6f7","#cfdbff"],["夜風 酒場","Y O K A Z E","#341a15","#ffe5cf","#ffab5d"],["中央銀行","CHUO    BANK     ATM","#e6e5dc","#305956","#b1e6e9"],["山田 豆腐屋","YAMADA   1948","#25252a","#fff3d4","#ffcb92"]];return Nm(f$(2048,2048,j=>{let a=(e,V,J,K,l)=>{j.fillStyle=l,j.fillRect(e,V,J,K)},Q=(e,V,J,K,l,k=720)=>{j.fillStyle=l,j.font="bold "+K+"px JP,Arial",j.fillText(J,e,V,k)},x=(e,V,J,K,l)=>{j.strokeStyle=l,j.lineWidth=3,j.strokeRect(e,V,J,K)},M=(e,V,J,K,l,k)=>{let i=j.createLinearGradient(e,V,e,V+K);i.addColorStop(0,l),i.addColorStop(1,k),a(e,V,J,K,i)},c=["#cd6e38","#d3c479","#b84a23","#527161","#d5d9bb","#6e6c6d"];for(let[e,[V,J,K,l,k]]of B.entries()){j.save(),j.translate(e%2*1024,(e>>1)*512),j.beginPath(),j.rect(0,0,1024,512),j.clip(),a(0,0,1024,512,"#15141c"),M(8,104,1008,388,"#16161a",k),a(0,154,1024,238,"#1f1b1b8c");for(let i=0;i<4;i++)a(68+i*247,137,156,6,k),a(92+i*247,158,115,3,k),a(14+i*247,185,235,166,"#181619ae");for(let i=0;i<6;i++){let m=11+i*167;if(e===2&&i<5){M(m,110,168,380,"#383f46","#131921");for(let S=0;S<43;S++)a(m,114+S*9,168,2,"#090d1388");continue}if(e===0||e===4||e===7)for(let S=0;S<5;S++){let s=243+S*41;for(let F=0;F<12;F++){let Z=R()*20+11,q=c[R()*6|0],N=m+13*F;a(N,s-Z,11,Z,q),a(N+3,s-Z-4,5,4,q),a(N,s-Z*.79,11,6,l),a(N,s-Z,2,Z,"#fff6bb75")}a(m-1,s,169,8,"#201e22"),a(m,s,162,2,k);for(let F=0;F<4;F++)a(m+42*F,s+1,19,4,"#e1ddc2")}else if(e===6){a(m,117,166,382,"#365462");for(let S=0;S<44;S++)a(m,117+S*8,165,2,"#4c6a73");i%2===0&&(a(m+13,236,133,227,"#848785"),a(m+29,281,100,60,"#1b2f3b"),Q(m+34,319,"ATM",24,"#9bfae5"),a(m+56,368,56,6,"#11192a"))}else{a(m,362,157,120,"#281911"),a(m,355,157,8,"#8e6243");for(let s=0;s<8;s++)a(m+s*21,366,4,125,"#58382c"),a(m+15*s,233+R()*38,11,31,"#af7644");a(m+71,106,2,83,"#080806");let S=j.createRadialGradient(m+72,209,5,m+72,209,47);if(S.addColorStop(0,"#fff0c1"),S.addColorStop(.58,k),S.addColorStop(1,"#99372600"),a(m+19,163,105,95,S),e!==3){let s=142+35*Math.sin(i+e);a(m+2,112,159,s,K+"d8"),Q(m+48,213,V[i%V.length],61,l),a(m+15,125,133,2,l)}}if(i===2||i===3)a(m,121,164,361,"#10172287"),x(m,118,167,375,"#788182"),a(m+(i===2?149:11),305,5,68,"#b1ac9e"),a(m+7,293,151,7,l),i===3&&(a(m+67,225,78,43,K),Q(m+70,254,"営業中",22,l));else if((i+e)%3===0){a(m+38,254,100,121,l),a(m+42,258,92,42,K),Q(m+46,287,V,25,l,84);for(let S=0;S<5;S++)a(m+52,309+11*S,45+29*R(),5,K)}a(m-4,110,8,388,"#121519"),a(m+4,111,2,380,"#626267")}if(M(9,438,1006,67,"#12111122","#06080b"),a(7,8,1010,94,K),a(12,13,1e3,4,l),a(12,91,1e3,3,l),Q(59,76,V,57,l,405),Q(509,66,J,25,l,441),e===0||e===4)for(let i of[106,429])a(10,i,1004,14,K);e===2&&Q(140,310,"A O K I R I    /    0 3",47,"#97958e"),j.restore()}}))}function AI(){let R=D$(6289),B=Nm(f$(768,768,j=>{j.lineCap="round";function a(x,M,c,e,V,J){j.beginPath(),j.moveTo(x,M),j.lineTo(c,e),j.lineWidth=V,j.strokeStyle=J,j.stroke()}function Q(x,M,c,e,V){let J=Math.sin(c),K=-Math.cos(c);a(x,M,x+e*J,M+e*K,4,"#384429");for(let l=0;l<20;l++){let k=c+(l%2?1:-1)*(.35+R()*.82)*(1-l*.028),i=x+e*J*l*.049,m=M+e*K*l*.049,S=(.38+.23*R())*e*(1-l*.032);a(i,m,i+Math.sin(k)*S,m-Math.cos(k)*S,3+R()*3,"hsl("+(89+R()*35)+",32%,"+(V+10*R())+"%)")}}a(380,769,385,68,10,"#473924");for(let x=0;x<34;x++){let M=x/34,c=x%2?1:-1,e=c*(196+145*R())*(1-.88*M),V={x:383+8*Math.sin(x),y:721-M*626},J=(86+138*R())*(1-M*.62),K={x:V.x+e,y:V.y-J};a(V.x,V.y,K.x,K.y,4,"#51442f");for(let l=0;l<21;l++){let k=l/21,i=V.x+k*e,m=V.y-J*k;Q(i,m,c*((l%2?.04:1.28)+R()*.59),23+R()*48,13+k*10+7*M)}}for(let x=0;x<22;x++)Q(384,75+28*x,R()-.5,62,18+R()*8)}));return B.anisotropy=2,B}function PI(R,B){R.sprig={value:AI()};let j=[],a=[],Q=[],x=D$(754);function M(m,S,s,F,Z,q){let N=j.length/3;j.push(...m,...S,...s,...F),a.push(0,Z,1,Z,1,q,0,q),Q.push(N,N+1,N+2,N,N+2,N+3)}let c=(m,S,s)=>[Math.sin(m)*S,s,Math.cos(m)*S],e=[7,9,11,14][B],V=[[-.16,.093],[.007,.064],[.05,.05],[.21,.041],[.6,.026],[.95,.007]];for(let m=0;m<e;m++){let S=m*6.283/e,s=(m+1)*6.283/e,F=(Z,q)=>c(Z,V[q][1]*(1+Math.cos(Z*5.2)*.36/(1+q*q)),V[q][0]);for(let Z=1;Z<V.length;Z++)M(F(S,Z-1),F(s,Z-1),F(s,Z),F(S,Z),-2,-1)}let J=[56,82,102,126][B];for(let m=0;m<J;m++){let H=function(X,T,O,w,G,A,l$){let y=Math.hypot(O,w),b=A*w/y,K$=-A*O/y,H$=(Z$,V$)=>[X+b*Z$+(V$?O:0),F+l$*Z$+G*V$,T+K$*Z$+(V$?w:0)];M(H$(-1,0),H$(1,0),H$(1,1),H$(-1,1),0,1)},S=m*2.3999+x()*.42,s=m/J,F=.106+.86*s,Z=(.68+.21*x())*Math.pow(1-s,.43),q=-.043+.098*s-x()*.064,N=c(S,Z,Math.min(.997,F+q)),o=.345*Z,U=[Math.cos(S),0,-Math.sin(S)],W=(X,T,O)=>[N[0]*X+U[0]*O,F+q*X+T,N[2]*X+U[2]*O];M(W(.01,-.004,0),W(.01,.004,0),W(.74,9e-4,0),W(.74,-9e-4,0),-2,-1),M(W(.01,0,-.013),W(.01,0,.013),W(.74,0,.002),W(.74,0,-.002),-2,-1),H(0,0,N[0],N[2],N[1]-F,o,(x()-.5)*.064),B>0&&H(0,0,N[0]*.97,N[2]*.97,(N[1]-F)*.8,o*.42,.046*(1-s*.56));for(let X=0;X<B+2;X++){let T=.14+X*.13,O=S+(X%2?1:-1)*(.46+x()*.36),w=Z*(.86-T)*(.68+x()*.29),G=c(S,Z*T,F);H(G[0],G[2],w*Math.sin(O),w*Math.cos(O),q-.029+x()*.061,o*.61,.023*(X%2?1:-1))}}let K=new $m;K.setAttribute("position",new im(j,3)),K.setAttribute("uv",new im(a,2)),K.setIndex(Q);let l=new v$({uniforms:R,side:C$,vertexShader:`varying vec2 st; varying vec3 p;uniform float time; varying vec2 crown;
 ${bm}
 void main(){
  st=uv;p=bending(position,uv);
  crown=vec2(fract(instanceMatrix[1].y*7.418),length(position.xz));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:`uniform sampler2D bark,barkN,barkArm;
 ${FI}
 uniform float daylight,time,rain;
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
   c*=1.+.54*max(.0,dot(normalize(p-cameraPosition),solar));
   c+=vec3(.029,.033,.019)*pow(max(.0,dot(n,solar)),6.)*moisture*daylight*tips;
  }
  vec3 scatter=vec3(.12,.184,.236)+daylight*vec3(.38,.47,.51)+sunRGB*sunlit(p,n)*(.26+.69*abs(dot(n,solar)));
  c*=scatter*(1.-moisture*.24);
  float range=length(cameraPosition-p)*(320./farLimit);
  float fog=1.-exp(-pow(max(.0,range-2.)*(.0063+.0068*rain+.021*haze),1.28));
  vec3 air=mix(vec3(.009,.019,.027),mix(vec3(.386,.484,.544),vec3(.322,.381,.423),rain),daylight);
  gl_FragColor=vec4(mix(c,air,fog*.92),1.);
 }`}),k=(m,S)=>S.under>0||Math.abs(S.d)<m.width+[6.3,8.5,11,14][B];function i(m,S){let s=_m(m,S).filter(q=>k(m,q));if(!s.length)return;let F=new wi(K,l,s.length),Z=new Ai;return s.forEach(({s:q,d:N,base:o,a:U,h:W,width:H},X)=>{let T=m.at(q,N,o);Z.position.set(T.x,T.y,T.z),Z.rotation.y=U,Z.scale.set(H*(.463+.026*Math.cos(U*16)),W,H*(.464+.025*Math.sin(U*7))),Z.updateMatrix(),F.setMatrixAt(X,Z.matrix)}),F.computeBoundingSphere(),F}return{sector:i,detailed:k,dispose(){K.dispose(),l.dispose(),R.sprig.value.dispose()}}}var DI=`
uniform vec3 car;
uniform vec2 dir;
uniform float time,braking,city,rain,shelter,grade,realism,daylight;
uniform vec3 lamps[8];
uniform vec3 neon[8];
${zm}
${BI}
${Bi}
vec3 fog(vec3 col,float d){
 d*=320./farLimit;
 if(haze>.0)col=mix(col,decode(mix(vec3(.146,.18,.212),vec3(.649,.68,.699),daylight)),1.-exp(-.032*d));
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
`,LI=`
varying vec3 P,C;
varying vec2 U;
attribute vec3 tint;uniform float time;
${bm}
void main(){
 P=bending(position,uv);U=uv;C=tint;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Mm=class{constructor(){this.pos=[],this.uv=[],this.col=[],this.ind=[],this.palette=new Map}quad(B,j,a,Q,x,M,c=1){let e=this.pos.length/3,V=this.palette.get(x);V||(V=b$(x),this.palette.set(x,V)),this.ind.push(e,e+1,e+2,e,e+2,e+3),this.pos.push(B.x,B.y,B.z,j.x,j.y,j.z,a.x,a.y,a.z,Q.x,Q.y,Q.z);let J=V.r*c,K=V.g*c,l=V.b*c;if(this.col.push(J,K,l,J,K,l,J,K,l,J,K,l),M){let[k,i,m,S]=M;k=(k+Math.sign(m)*2)/2048,i=1-(i+2)/2048,m=(m-Math.sign(m)*4)/2048,S=(S-4)/2048,this.uv.push(k,i-S,k+m,i-S,k+m,i,k,i)}else this.uv.push(-1,0,-1,0,-1,0,-1,0)}mesh(B){let j=new $m;for(let[a,Q,x]of[["position",this.pos,3],["uv",this.uv,2],["tint",this.col,3]])j.setAttribute(a,new im(Q,x));return j.setIndex(this.ind),new lm(j,B)}};function wI(R,B,j,a){let Q=MI(B,j),x=RI(),M=GI(),c=JI(),e=new cm(512,256,{type:j.hdr?Ji:Ri});e.texture.name="RoadMirror",e.depthTexture=new Pm(512,256,Wi);let V=Array.from({length:8},()=>I$()),J=V.map(()=>I$()),K=new cm(288,288),l=()=>({value:[I$(),I$(),I$(),I$()]}),k={...a,retail:{value:M},mirrorDepth:{value:e.depthTexture},invMirror:{value:new L$},probeCentre:{value:I$()},receivesMirror:{value:1},stripes:{value:+!!B.stripes},wheelPatch:l(),tailPatch:{value:[I$(),I$()]},signs:l(),signRGB:l(),stripExtent:l(),corridor:{value:new Sm},...Q.U,realism:{value:0},daylight:{value:0},surround:{value:null},tunnelRanges:{value:new dm},probeMap:{value:K.texture},probePV:{value:new L$},grade:{value:0},rain:{value:.58},shelter:{value:0},time:{value:0},car:{value:I$()},dir:{value:new Sm},braking:{value:0},lamps:{value:V},neon:{value:J},city:{value:0},atlas:{value:c},asphalt:{value:x},mirrorMap:{value:e.texture},refl:{value:new L$},width:{value:5},finish:{value:0}},i=PI(k,B.green),m=xI(B,j,k),S=new lm(new $I(540,44,26),new v$({uniforms:k,side:Ti,depthWrite:!1,vertexShader:`
   varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:`
   varying vec3 v; uniform sampler2D sky,overcast;uniform float rain,time,realism,city,daylight;
   ${Bi}
   ${tI}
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
   }`}));S.layers.enable(3),S.renderOrder=10,S.frustumCulled=!1,R.add(S);let s=new v$({uniforms:k,side:C$,vertexShader:LI,fragmentShader:DI+`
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
 }`}),F=new v$({uniforms:k,transparent:!0,side:C$,depthWrite:!1,blending:am,vertexShader:LI,fragmentShader:`
 varying vec2 U;varying vec3 C,P;
 uniform float rain,shelter,realism,daylight;
 void main(){vec2 q=(U-.5)*2.;float a=max(0.,1.-length(q));
 float v=pow(a,3.)*.45+pow(a,12.)*.55+.22*pow(max(0.,1.-abs(q.y)),65.)*a;
 if(realism>.5)v=pow(a,4.)*.34+pow(a,19.)*1.4;
 gl_FragColor=vec4(C*.46,v*(1.-.997*daylight*(1.-shelter))*(.79+.41*rain)*(1.-smoothstep(26.,220.,distance(P,cameraPosition))));}`}),Z=new v$({side:C$,uniforms:k,vertexShader:"varying vec3 P,C;varying vec2 U;void main(){P=position;U=uv;C=vec3(1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:DI+`
 varying vec2 U;varying vec3 C,P;
 uniform mat4 invMirror;
 uniform sampler2D asphalt,mirrorMap,mirrorDepth,pavement,paveN,paveArm;
 ${eI}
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
  ${aI}
  gl_FragColor=vec4(fog(col,d),1.);
 }`}),q=[],N,o=[],U=[],W=new Float64Array(9);function H(p,n$,J$,t$,q$){let k$=0;for(let D=0;D<q.length;D++){let o$=q[D][n$];for(let F$=0;F$<o$.length;F$++){let R$=o$[F$],P=Math.abs(R$.s-J$-t$);if(k$===q$&&P>=W[k$-1])continue;let C=Math.min(k$,q$-1);for(;C>0&&P<W[C-1];)W[C]=W[C-1],p[C]=p[C-1],C--;p[C]=R$,W[C]=P,k$<q$&&k$++}}p.length=k$}function X(p){let n$=new Mm,J$=p*80,t$=J$+80,q$=D$(8146+p),k$=new Mm,D=new Mm,o$=new Mm,F$=16777215,R$=N.width,P=(I,$,u)=>{let r=N.at(I,$,u);return I$(r.x,r.y,r.z)},C=[],Q$=[],g$=[],h$=nm[+N.city].some(([I,$])=>J$>=I&&J$<$);function s$(I,$,u,r,E,$$,g=!1,v=1,j$=k$){let c$=I$(m$($),0,h($)).multiplyScalar(u/2),B$=I$(0,r/2,0),N$=(e$,x$)=>I.clone().addScaledVector(c$,e$).addScaledVector(B$,x$);(g?D:j$).quad(N$(-1,-1),N$(1,-1),N$(1,1),N$(-1,1),E,g?[0,0,2048,2048]:$$,v)}function t(I,$,u,r){let E=$.clone().sub(I).normalize(),$$=I$(1,0,0).cross(E);$$.lengthSq()<.05&&($$=I$(0,0,1).cross(E)),$$.normalize().multiplyScalar(r*.5);let g=$$.clone().cross(E);for(let v of[$$,g])k$.quad(I.clone().sub(v),I.clone().add(v),$.clone().add(v),$.clone().sub(v),u)}function d(I,$,u,r,E,$$,g,v){k$.quad(P(I,u,E),P($,u,E),P($,r,$$),P(I,r,$$),g,v)}for(let I=J$;I<t$;I+=2){o$.quad(P(I,-R$,0),P(I,R$,0),P(I+2,R$,0),P(I+2,-R$,0),F$),o$.uv.splice(-8,8,-R$,I,R$,I,R$,I+2,-R$,I+2);for(let $ of[-1,1]){let u=R$*$;if(d(I,I+2,u,u+$*.6,-.012,-.012,2699338),d(I,I+2,u,u,.01,.14,6646138),d(I,I+2,u,u+.17*$,.14,.14,8751509),h$){let E=$*(R$+.15),$$=$*(R$-.92);if(d(I,I+2,E,E,0,4.52,11975371,[0,1536,256,512]),d(I,I+2,E,$$,4.5,5.67,3752795),d(I,I+2,$$,0,5.65,5.65,1645616),d(I,I+2,u,u,1.08,1.21,16738588),d(I,I+2,u,u,1.21,1.29,16763281),d(I,I+2,u,u,2.52,2.59,1448748),d(I,I+2,u,u,3.8,3.94,1120304),d(I,I+2,$*1.67,$*1.97,5.59,5.61,6514552),I%8===0){let g=P(I+1,$*(R$-1.42),5.41),v=N.city?5765611:16744755;d(I,I+2,$*(R$-.96),$*(R$-1.84),5.44,5.44,N.city?12779519:16768911),s$(g,N.at(I).a,5,4,v,null,!0,.98),C.push({s:I,pos:g,c:b$(v)}),t(P(I,E-.06*$,.02),P(I,E-.06*$,4.46),6976139,.105),t(P(I,$$,5.52),P(I,0,5.52),4212058,.14)}I%40===0&&(s$(P(I,u-$*.08,2.14),N.at(I).a+$*1.2,.78,.85,15882800),s$(P(I-.04,u-$*.12,2.14),N.at(I).a+$*1.2,.58,.66,16767690))}else if(!N.city&&$===-1){let E=$$=>P($$,-R$-7,-3.6+1.24*h($$*.13));k$.quad(P(I,-R$-.48,-.01),P(I+2,-R$-.48,-.01),E(I+2),E(I),2241830),k$.quad(E(I),E(I+2),P(I+2,-R$-19,-7.8),P(I,-R$-19,-7.8),1583648)}else if(!N.city&&$===1){let E=j$=>2.22+1.04*h(j$*.038),$$=j$=>P(j$,u+1.2,E(j$));k$.quad(P(I,u+.34,-.12),P(I+2,u+.34,-.12),$$(I+2),$$(I),14605804,[0,1536,512,512]),k$.quad($$(I),$$(I+2),P(I+2,u+4,E(I+2)+1.4),P(I,u+4,E(I)+1.4),1122080);let g=j$=>P(j$,u+15,E(j$)+2.4+h(j$*.117)*1.3);k$.quad(P(I,u+4,E(I)+1.4),P(I+2,u+4,E(I+2)+1.4),g(I+2),g(I),1780509);let v=j$=>P(j$,u+23,E(j$)+3.42+h(j$*.071)*1.26);k$.quad(g(I),g(I+2),v(I+2),v(I),1780509),t($$(I),$$(I+2),3423044,.075)}let r=$*(R$+.025);(h$||!N.city||I%40<27)&&(d(I,I+2,r,r,.42,.71,6054769),d(I,I+2,r,r-.061*$,.53,.59,4343398),d(I,I+2,r,r+.09*$,.71,.76,10660540),I%4===0&&(t(P(I,r+.06*$,.08),P(I,r+.06*$,.83),6976129,.122),s$(P(I,r-.05*$,.75),N.at(I).a,.095,.15,$<0?16734500:16770758)))}}function Y(I,$){let u=$*(R$+.25),r=N.at(I).a,E=P(I,u-1.95*$,6.42),$$=Math.floor(I/20)%3===1?10214655:16756841;t(P(I,u,0),P(I,u,6.14),4608362,.116),t(P(I,u,5.91),P(I,u-$,6.55),7108498,.086),t(P(I,u-$,6.55),P(I,u-$*2.42,6.55),5332597,.12),t(P(I,u-$*1.56,6.43),P(I,u-$*2.38,6.43),16774087,.142),s$(E,r,6.6,6.6,$$,null,!0,1.33),s$(E,r,12,1.2,$$,null,!0,.45),s$(E,r,1.6,1.6,16776414,null,!0,1.6),C.push({s:I,pos:E,c:b$($$)})}if(!h$)for(let I=J$;I<t$;I+=20)Y(I+9,I/20&1?-1:1),N.city&&Y(I+12,I/20&1?1:-1);if(!h$)for(let I=J$;I<t$;I+=40){let $=-R$-.72;t(P(I,$,-.4),P(I,$,9),1513252,.18);for(let u of[6.9,8.52]){t(P(I,$-.86,u),P(I,$+.86,u),1185835,.096);for(let r of[-.72,0,.72]){let E=P(I,$+r,u+.17),$$=P(I+40,$+r,u+.17);t(E,P(I,$+r,u),1513252,.08);let g=E;for(let v=1;v<=8;v++){let j$=E.clone().lerp($$,v/8);j$.y-=h(_*v/8)*(.74+r*.29),t(g,j$,1053476,.023),g=j$}}}}if(h$){if(nm[+N.city].some(([I])=>J$===I)){let I=J$;for(let $ of[-1,1]){let u=$*(R$+.14);k$.quad(P(I,u,-2),P(I,u+$*7,-2),P(I,u+$*7,8.2),P(I,u,8.2),10266807,[0,1536,720,512]),t(P(I,u,.12),P(I,u,5.9),16764776,.13)}k$.quad(P(I,-R$-.16,5.54),P(I,R$+.16,5.54),P(I,R$+.16,8.2),P(I,-R$-.16,8.2),8228257,[0,1536,1100,256]),s$(P(I-.1,0,6.83),N.at(I).a,4.4,1.94,16777215,[768,1280,512,256])}}else if(N.city)for(let I of[-1,1])for(let $=J$;$<t$;$+=16){let g=function(B$,N$,e$){return $$.clone().add(I$(B$*m$(r)+e$*h(r),N$,B$*h(r)-e$*m$(r)))},u=11+q$()**1.5*55,r=N.at($).a,E=I*(R$+3.4+q$()*3),$$=P($,E,-.28),v=Math.floor($/16)+1024+(I>0?5:0),j$=(v*3+Math.floor(v*.35))%4,c$=(v*5+Math.floor(v/6))%8;g$.push([g,I,u,j$,c$]);for(let B$ of[0,1]){let N$=[10747114,16549962,7765381,16170617,11849215,16482889,9882320,16759673][(c$+B$*3)%8],e$=B$?3.44:-3.44;Q$.push({s:$+e$,pos:g(-I*.245,2.14,e$),c:b$(N$).multiplyScalar(.46),axis:I$(h(r)*3.02,0,-m$(r)*3.02)})}for(let B$=0;B$<u;B$+=17){let N$=Math.min(B$+17,u),e$=[512*j$,512*(1-(N$-B$)/17),512,512*(N$-B$)/17];k$.quad(g(0,B$,-7),g(0,B$,7),g(0,N$,7),g(0,N$,-7),13093096,e$);for(let x$ of[-7,7])k$.quad(g(0,B$,x$),g(I*15,B$,x$),g(I*15,N$,x$),g(0,N$,x$),9868985,e$)}s$(g(6*I,u+.24,-5),r,.27,.25,16724566),s$(g(6*I,u+.24,-5),r,4,4,16718136,null,!0);for(let B$ of v%7===1?[-5,4]:v%5===1?[]:[v%2?-4:5]){let N$=(v*7+(B$<0?3:6)+Math.floor(v/8))%16,e$=.89+q$()*.65,x$=3.46+e$*2+q$()*1.77,G$=g(-I*1.76,x$,B$),A$=[16718419,3135231,16733749,1695167,16522375,16770192][N$%6];for(let Y$ of[-1.46,1.46])t(g(0,x$+e$*Y$,B$),g(-1.76*I,x$+e$*Y$,B$),2961730,.106);s$(G$,r+I*.41,e$,e$*4,F$,[128*N$,512,128,512]),s$(G$,r+I*.41,e$*2.7,e$*6,A$,null,!0,.29),Q$.push({s:$+B$,pos:G$,c:b$(A$),axis:I$(0,e$*1.94,0)})}d($,$+16,R$*I,(R$+14)*I,.029,.03,2105909)}else{for(let I of _m(N,p)){let{i:$,s:u,d:r,side:E,h:$$,base:g,a:v,width:j$,tint:c$,under:B$}=I,N$=P(u,r,$$/2+g),e$=[4096+$%2*1024,0,1024,2048],x$=j$*(B$&&B.green>0?.81:.89+.109*m$($*27)),G$=i.detailed(N,I)?n$:k$;s$(N$,v,x$,$$,14477770,e$,!1,c$,G$),s$(N$,v-1.57,x$,$$,11322550,e$,!1,c$,G$),(E>0||B$)&&t(P(u,r,Math.min(g-1.7,E>0?.25:-8.1)),P(u,r,g+$$*.43),2432793,.18)}for(let I=J$;I<t$;I+=8){let $=N.at(I);if(Math.abs($.k)<.008)continue;let u=$.k>0?-1:1,r=u*(R$+.07);t(P(I+.058,r,.4),P(I+.058,r,1.63),10265513,.05),s$(P(I,r,1.58),$.a+u*.47,.93,.95,16768956,u<0?[512,1024,256,256]:[768,1024,-256,256])}}if(!h$&&p>=0&&p%3===0){let I=J$+31,$=N.at(I).a,u=R$-.18;t(P(I,u,0),P(I,u,6.6),6583435,.18),t(P(I,u,5.96),P(I,-1.8,5.96),8226201,.14),s$(P(I-.16,.86,5.52),$,5.1,2.55,F$,[0,N.city?1280:1024,512,256]),s$(P(I,-R$+.03,1.82),$-.27,.93,.93,F$,[512,1280,256,256]),t(P(I,-R$+.03,.3),P(I,-R$+.03,1.69),11383741,.052)}if(!h$&&(J$===0||J$%400===0))for(let I of[-1,1]){let $=J$+(I<0?17:6.4),u=N.at($).a,r=I*(R$+.04),E=P($,r,2.64);t(P($,r,.08),P($,r,1.39),6976129,.11),s$(E,u+I*.52,.91,3.64,F$,[I<0?768:0,512,128,512]);let $$=I<0?16737096:16718157;s$(E,u+I*.52,3.5,6,$$,null,!0,.52),C.push({s:$,pos:E,c:b$($$)})}if(J$===N.len||J$<N.len&&t$>N.len){let I=N.len;for(let $ of[-1,1])t(P(I,$*R$,0),P(I,$*R$,6),16337518,.33);s$(P(I,0,5),N.at(I).a,2*R$,2.2,F$,[768,1024,512,256])}let z=k$.mesh(s),i$=D.mesh(F),L=o$.mesh(Z);z.layers.enable(2),z.layers.enable(3),i$.layers.enable(3),i$.renderOrder=2,R.add(z,i$,L);let n=n$.ind.length?n$.mesh(s):null;return n&&(n.layers.enable(2),n.layers.enable(3),R.add(n)),{idx:p,building:z,halo:i$,road:L,lampList:C,blocks:g$,signList:Q$,proxies:n}}function T(p){V$=!0;for(let t$ of q)O(t$);let[n$,J$=n$]=nm[+p.city];k.tunnelRanges.value.set(...n$,...J$),q=[],N=p,k.width.value=N.width,k.finish.value=N.len,k.city.value=+N.city}function O(p){p.pines&&(R.remove(p.pines),p.pines.dispose());for(let n$ of[p.building,p.halo,p.road,p.extra,p.proxies])n$&&(R.remove(n$),n$.geometry.dispose())}function*w(p){let n$=new Mm;for(let J$ of p.blocks)hI(n$,...J$),yield;return yield*yI(N,p.idx,n$,s,B)}function G(p,n$,J$,t$,q$,k$,D){k.daylight.value=Q.update(t$,k$,q$,D),k.rain.value=q$,k.shelter.value=ri(p.s,N.city),k.grade.value=N.at(p.s).g*m$(p.psi);let o$=Math.floor(p.s/80),F$=p.s-o$*80,R$=3+B.distance+(F$>23?1:0);for(let C=q.length-1;C>=0;C--)(q[C].idx<o$-1||q[C].idx>o$+R$)&&O(q.splice(C,1)[0]);for(let C=o$-1;C<=o$+R$;C++)q.some(Q$=>Q$.idx===C)||q.push(X(C));for(let C of q){let Q$=k.realism.value>0&&C.idx<=o$+B.environment+1+(F$>47?1:0),g$=k.realism.value>0&&C.idx===o$+B.environment+2&&F$>6;if(!C.extra&&(g$||Q$)){let s$=C.builder??=w(C),t=s$.next();if(Q$)for(;!t.done;)t=s$.next();t.done&&(C.builder=null,C.extra=t.value,C.extra.layers.enable(2),C.extra.layers.enable(3),R.add(C.extra))}C.extra&&(C.extra.visible=Q$);let h$=C.idx<=o$+1+(F$>65?1:0);h$&&C.pines===void 0&&(C.pines=i.sector(N,C.idx)||null,C.pines&&(R.add(C.pines),C.pines.layers.enable(2))),C.pines&&(C.pines.visible=h$),C.proxies&&(C.proxies.layers.set(3),C.pines?.visible||(C.proxies.layers.enable(0),C.proxies.layers.enable(2)))}k.time.value=t$,k.braking.value=p.brake,k.dir.value.set(h(J$),-m$(J$)),k.car.value.copy(n$);let P=N.at(p.s).a;k.corridor.value.set(h(P),-m$(P)),H(U,"signList",p.s,0,5);for(let C=0;C<4;C++){let Q$=U[C],g$=k.signRGB.value[C];if(g$.set(0,0,0),!Q$)continue;k.signs.value[C].copy(Q$.pos),k.stripExtent.value[C].copy(Q$.axis);let h$=u$((Math.abs((U[4]?.s??1e5)-p.s)-Math.abs(Q$.s-p.s))*.26);g$.set(Q$.c.r,Q$.c.g,Q$.c.b).multiplyScalar(h$*(1-k.daylight.value)*(1-k.shelter.value))}H(o,"lampList",p.s,9,9);for(let C=0;C<8;C++){let Q$=o[C];V[C].copy(Q$.pos),J[C].set(Q$.c.r,Q$.c.g,Q$.c.b).multiplyScalar((1-.93*k.daylight.value*(1-k.shelter.value))*u$((Math.abs(o[8].s-p.s-9)-Math.abs(Q$.s-p.s-9))*.23))}}function A(p,n$){let J$=k.car.value,t$=N.at(n$.s).a;p.wheels.forEach(({pivot:q$},k$)=>{let D=k.wheelPatch.value[k$].copy(q$.position);D.y=0,D.applyMatrix4(p.root.matrixWorld);let o$=h(t$)*(D.x-J$.x)-m$(t$)*(D.z-J$.z);D.y=N.at(n$.s+o$,n$.d+(D.x-J$.x)*m$(t$)+(D.z-J$.z)*h(t$)).y});for(let q$=0;q$<2;q$++){let k$=k.tailPatch.value[q$].set(0,0,0),D=0;for(let o$ of p.tails)o$.position.x>0==!!q$&&(k$.add(o$.position),D++);k$.multiplyScalar(1/Math.max(1,D)).applyMatrix4(p.body.matrixWorld)}}let l$=new um;function y(p,n$,J$,t$,q$=0,k$=0){l$.copy(n$),l$.layers.disable(0),l$.layers.enable(3);let D=I$(-q$*h(k$),1,q$*m$(k$)).normalize(),o$=D.dot(n$.position.clone().sub(k.car.value));l$.position.addScaledVector(D,-2*o$);let F$=n$.getWorldDirection(I$()).reflect(D);k.realism.value?l$.up.set(0,1,0).applyQuaternion(n$.quaternion).reflect(D):l$.up.set(0,-1,0),l$.lookAt(F$.add(l$.position)),l$.updateMatrixWorld(),k.refl.value.multiplyMatrices(l$.projectionMatrix,l$.matrixWorldInverse),k.invMirror.value.copy(k.refl.value).invert();for(let R$ of q)R$.road.visible=!1;e.setSize(t$,Math.ceil(t$/n$.aspect)),p.setRenderTarget(e),p.render(R,l$);for(let R$ of q)R$.road.visible=!0}let b=new um(147,1,.28,640);b.rotation.x=Math.PI*.5;function K$(p,n$){b.position.copy(n$),b.position.y+=1.36,b.updateMatrixWorld(),k.probePV.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse);for(let J$ of q)J$.road.visible=!1;p.setRenderTarget(K),p.render(R,b);for(let J$ of q)J$.road.visible=!0}let H$,Z$,V$=!0;function M$(p){k.realism.value=+p,V$=!0,!p&&H$&&(H$.dispose(),H$=Z$=null,k.surround.value=null)}function E$(p,n$,J$,t$,q$,k$){let D=Math.min(j.cubeSize,[128,320,448,640][B.reflections]);if(!H$||H$.width!==D){H$?.dispose(),H$=new lI(D,{type:j.hdr&&B.reflections>0?Ji:Ri,generateMipmaps:!0,minFilter:Yi}),Z$=new iI(.18,320,H$);for(let F$ of Z$.children)F$.far=640,F$.updateProjectionMatrix();V$=!0,k.surround.value=H$.texture}let o$=[3,1,1,1][B.reflections]*(k$?3:1);if(!(!V$&&!t$&&J$%o$)){k.moisture.value<=.001&&k.refl.value.identity(),Z$.position.copy(n$),Z$.position.y+=1.04,k.probeCentre.value.copy(Z$.position),k.receivesMirror.value=0;for(let F$ of q)F$.pines?.visible&&(F$.restoreCrown=!0,F$.pines.visible=!1,F$.proxies.layers.enable(0));try{if(V$||t$)Z$.update(p,R),V$=!1;else{Z$.updateMatrixWorld();let F$=B.reflections===0?[Math.floor(J$/o$)%6]:B.reflections===3?[0,1,2,3,4,5]:[[0,1],[4,5],[2,3],[0,1],[4,5]][J$%5];for(let R$=0;R$<F$.length;R$++){let P=F$[R$];H$.texture.generateMipmaps=R$===F$.length-1,p.setRenderTarget(H$,P),p.render(R,Z$.children[P])}p.setRenderTarget(null)}}finally{for(let F$ of q)F$.restoreCrown&&(F$.proxies.layers.disable(0),F$.pines.visible=!0,F$.restoreCrown=!1);k.receivesMirror.value=1}}}return{U:k,footprint:A,weather:Q,route:T,update:G,reflect:y,environment:K$,setRealism:M$,capture:E$,shadows:m,dispose(){for(let p of q)O(p);q.length=0;for(let p of[s,Z,F,x,M,c,e,K,H$,m,i])p?.dispose()}}}var Fl={shogun:{coat:2969968,accent:8753303,glass:[-1.01,-.256,.954,1.754,.683],plate:"37-26",stations:[[0,.749,.887],[.07,.792,.96],[.21,.858,.995],[.305,.89,.983],[.56,.926,.98],[.76,.96,1],[.91,.942,.98],[1,.907,.933]]},akuma:{coat:16749351,accent:1644576,glass:[-.966,-.058,.55,1.737,.562],plate:"07-28",stations:[[0,.524,.814],[.055,.627,.891],[.178,.72,1],[.288,.759,.97],[.48,.774,.913],[.62,.801,.966],[.766,.841,1],[.906,.843,.988],[.966,.802,.966],[1,.767,.928]]},kage:{coat:15656398,accent:1514789,glass:[-.822,-.196,.61,1.842,.648],plate:"86-14",stations:[[0,.67,.918],[.08,.723,.964],[.22,.781,.999],[.34,.829,.969],[.59,.878,.975],[.787,.908,1],[1,.849,.95]]}},pI=new WeakMap;function _I(R,B,j){let a=pI.get(R);if(a||(a=[],pI.set(R,a)),!a[j]){let K=R.length,l=Array(K).fill(0),k=Array(K).fill(0);for(let i=1;i<K-1;i++){let m=R[i][0]-R[i-1][0],S=R[i+1][0]-R[i][0],s=2*(m+S)-m*l[i-1];l[i]=S/s,k[i]=(6*((R[i+1][j]-R[i][j])/S-(R[i][j]-R[i-1][j])/m)-m*k[i-1])/s}for(let i=K-2;i>0;i--)k[i]-=l[i]*k[i+1];a[j]=k}let Q=0;for(;Q+2<R.length&&R[Q+1][0]<B;)Q++;let x=R[Q],M=R[Q+1],c=M[0]-x[0],e=u$((B-x[0])/c),V=1-e,J=a[j];return x[j]*V+M[j]*e+((V*V*V-V)*J[Q]+(e*e*e-e)*J[Q+1])*c*c/6}var rm=(R,B)=>Array.from({length:R+1},(j,a)=>B(a/R));function Fi(R,B,j=!1){let a=Im[B],{family:Q,panelHalf:x,wb:M,track:c,radius:e}=a,V=Fl[Q],J=Q==="shogun",K=Q==="akuma",l=Q==="kage",k=new km,i=new km,m=d$(k),S=[],s=[],F=Zm(R,V.coat,.82,0,1),Z=Zm(R,1053467,.33),q=Zm(R,V.accent,.5),N=Zm(R,527641,.64,1),o=Zm(R,12896199,.87),U=Zm(R,K?9728072:l?6710635:12041924,.69),W=Zm(R,1118487,.04),H=Zm(R,4671056,.37),X=w$(329226),T=w$(1185054),O=w$(13371420),w=w$(16725316),G=w$(16741413),A=w$(l?16772032:14875391),l$=w$(15281945),{front:y,end:b,axles:K$}=Xi(a),H$=b-y,Z$=n=>x*_I(V.stations,(n-y)/H$,2),V$=n=>_I(V.stations,(n-y)/H$,1);K&&j&&(F.uniforms.nose={value:y+.005},F.fragmentShader=`uniform float nose;
`+F.fragmentShader.replace("vec3 q=localP;",`
   vec3 q=localP;
   if(q.z<nose+.27){
    vec3 dp=vec3(abs(q.x)-.489,q.y-.548,q.z-nose);
    vec3 p=vec3(.98294*dp.x-.18395*dp.z,dp.y,.18395*dp.x+.98294*dp.z);
    p.yz=mat2(.6837,-.7298,.7298,.6837)*p.yz;
    p.xy=mat2(.9953,-.09685,.09685,.9953)*p.xy;
    vec2 k=abs(p.xy/vec2(.205,.135*(1.-.17*p.x/.205)));
    if(p.z<.076&&pow(k.x,2.073)+pow(k.y,2.26)<.963)discard;
   }`));let M$=e+(K?.067:.062),E$=l?.139:K?.098:.127,p=(n,I)=>Math.exp(-(((n-K$[I])/.468)**2));function n$(n){let I=Math.min(...K$.map($=>si(n-$)));return I>M$+.04?E$:I>M$?S$(e,E$,(I-M$)/.04):e+Math.sqrt(Math.max(0,M$*M$-I*I))}function J$(n,I,$){let u=p(n,0),r=p(n,1),E=V$(n),$$=Z$(n),g=n$(n),v=(u+(K?1.04:.91)*r)*(K?.058:l?.014:.02),j$=[0,.5,.73,.853,.934,.98,1,.998,.967,.942],c$=[.016,.013,.005,.002+v,-.012+v,-.037+v*.81,-.068+v*.66,-.107,-.236,-.314],B$=Math.floor(I),N$=I-B$,e$=x$=>x$===9?g:Math.max(E+c$[x$],g+(9-x$)*.003);if(j){let x$=Math.max(B$-1,0),G$=Math.min(B$+1,9),A$=Math.min(B$+2,9),Y$=$$*ki(j$[x$],j$[B$],j$[G$],j$[A$],N$),p$=ki(e$(x$),e$(B$),e$(G$),e$(A$),N$),tm=Math.exp(-(((I-7.34)/.38)**2)),Om=Math.exp(-(((I-8.29)/.28)**2));if(Y$+=.009*tm-.009*Om,p$+=.008*u*Math.exp(-(((I-1.2)/.53)**2)),p$-=.39*u$((n-V.glass[0]-.078)*10)*u$((V.glass[3]-.1-n)*10)*u$((x*.85-Y$)*17),g>E$&&Y$>x*.56&&(p$=Math.max(p$,g+.014*u$((8.8-I)*1.3))),!K||n>0){let Jm=n<0?.577:K?.567:.637,U$=u$((Jm-p$)*9),z$=u$((.49-Math.min(n-y,b-n))*6);Y$-=.077*U$*U$*(3-2*U$)*z$*z$*(3-2*z$)}if(K){let Jm=u$(1-(n-y)/.48),U$=Jm*Jm*(3-2*Jm);p$+=.018*U$*(1-(Y$/$$)**2)-.024*U$*(Y$/$$)**4;let z$=.161*(Y$/$$)**3;return Y$-=.037*U$**.46*u$((.413-p$)*3.36)*u$((Y$/$$-.73)*4),p$+=.044*U$*u$((.281-p$)*5.8),[$*Y$,p$,n+(-.112+z$)*U$]}return[$*Y$,p$,n]}return[$*$$*S$(j$[B$],j$[Math.min(B$+1,9)],N$),S$(e$(B$),e$(Math.min(B$+1,9)),N$),n]}for(let n of[-1,1]){X$(i,F,j?132:65,j?48:18,(g,v)=>J$(S$(y,V.glass[0],g),v*6,n)),a$(i,T,rm(28,g=>{let[v,j$,c$]=J$(S$(y,V.glass[0]-.023,g),S$(1.86,2.42,g),n);return[v,j$+.002,c$]}),.0033),X$(m,F,j?[232,322,398,472][R.detail.value]:188,j?[45,63,81,99][R.detail.value]:27,(g,v)=>J$(S$(y,b,g),9*v,n));for(let g of[y,b]){if(K&&g===y)continue;let v=g===b?1:-1;X$(m,F,j?72:27,j?12:6,(j$,c$)=>{let[B$,N$]=J$(g,9*j$,n);return[B$*(1-.054*c$),S$(N$,E$+.025,c$),g+v*(.017*h(c$*_)+.018*c$)]}),a$(m,T,rm(18,j$=>{let[c$,B$]=J$(g,6*j$,n);return[c$,B$+.001,g+v*.001]}),.0025)}j&&ci(m,(g,v,j$)=>{let c$=J$(S$(y+(K?.32:.015),V.glass[0]-.023,g),S$(1.86,2.42,g)+v*5.8,n);return c$[1]+=j$,c$},F,Z,.0034,64);for(let g=0;g<2;g++){let v=K$[g];j&&QI(m,B,n,v,e,M$,Z$,l?Z:F,W);let j$=c[g]/2,c$=l?.193:K?g?.255:.235:g?.225:.205,B$=d$(k,n*j$,e,v),N$=d$(B$);S.push({pivot:B$,wheel:N$,k:g,i:g*2+(n>0?1:0)});let e$=l?.182:K?.222:.215,x$=c$/2;j&&uI(B$,e,c$,W),j?dI(N$,B$,R,B,n,e,e$,x$,U,o,W):O$(N$,new Hm(e,e,c$,16),W).rotation.z=_/2,T$(N$)}j&&(rI(m,B,n,K$[0]+M$+.031,K$[1]-M$-.031,E$+.008,Z$,l?Z:F,Z),K||ai(m,B,n,!0,y,Z$,l?Z:F,Z),ai(m,B,n,!1,b,Z$,l?Z:F,Z)),l&&X$(m,Z,188,3,(g,v)=>{let j$=S$(y,b,g),c$=n$(j$),B$=V$(j$)-.246;return[n*(Z$(j$)*.978+.004),S$(c$,Math.max(c$,B$),v),j$]});let[I,,,$]=V.glass,u=J?[I+.127,.16,1.023]:[I+.199,.677];for(let g of u)j&&ci(m,(v,j$,c$)=>{let B$=g+(v-.5)*(g>.4?-.24:.064)+j$,N$=J$(B$,5.73+3.09*v,n);return N$[0]+=n*(c$+76e-5),l&&N$[1]<V$(B$)-.247&&(N$[0]=n*(Z$(B$)*.978+.004+c$)),N$},F,Z,.00345,58);for(let g=1;g<u.length;g++){let v=u[g]-.173;j&&XI(m,n,v,V$(v)-.118,Z$(v),J?o:F,Z,o)}(J||l)&&a$(m,J?o:Z,rm(64,g=>{let v=S$(y+.018,b-.012,g);return[n*Z$(v),V$(v)-.105,v]}),J?.006:.011);let r=n*(x+.057),E=I+.224,$$=V$(E)+.052;X$(m,Z,16,24,(g,v)=>[n*(x-.154+g*.178),$$-.044+.042*g+(.054-.031*g)*m$(2*_*v),E+.03*(1-g)+(.098-.061*g)*h(2*_*v)]),j&&TI(m,n,B,r,$$,E,l?Z:F,Z,N),f(m,G,n*Z$(y+.393),V$(y+.393)-.155,y+.393,.012,.033,.094,.006)}f(m,Z,0,.292,.14,x*1.35,.28,H$*.87,.05);let[t$,q$,k$,D,o$]=V.glass,F$=a.height-.024,R$=(n,I)=>[I*Z$(n)*.864,V$(n)+.001,n],P=(n,I)=>[I*o$,F$+.026*(1-I*I)+.012*h((n-q$)/(k$-q$)*_),n],C=(n,I,$)=>{let u=n?D:t$,r=n?k$:q$,E=R$(u,I),$$=P(r,I);return[S$(E[0],$$[0],$),S$(E[1]+.016*(1-I*I),$$[1],$)+.029*h($*_),S$(u,r,$)+(n?1:-1)*.063*(1-I*I)*(1-$)]};X$(m,F,j?62:28,j?46:20,(n,I)=>P(S$(q$,k$,n),2*I-1));let Q$=J?o:Z;for(let n of[!1,!0]){let I=($,u)=>C(n,$,u);X$(m,Zm(R,1448220,.83,n?4:2),j?88:42,j?44:16,($,u)=>I($*2-1,u)),j&&EI(m,I,Z,H,!n);for(let $ of[0,1])a$(m,Z,rm(24,u=>I(2*u-1,$)),$?.013:.019);for(let $ of[-1,1])qI(m,F,Z,I,$,n,K);if(n)for(let $=1;$<10;$++)a$(m,H,rm(10,u=>I(1.78*u-.89,$/11)),.0018)}for(let n of[-1,1]){let I=($,u)=>{let r=C(!1,n,u),E=C(!0,n,u),$$=S$(r[2],E[2],$),g=R$(S$(t$,D,$),n),v=P(S$(q$,k$,$),n);return[S$(g[0],v[0],u)+n*.016*h(u*_)*h($*_),S$(g[1],v[1],u)+.029*h(u*_),$$]};X$(m,Zm(R,1118998,.84,3),j?82:40,j?36:12,I),j&&YI(m,I,n,B,F,Z,o),J&&X$(m,Z,7,30,($,u)=>{let r=I(S$((.16-t$)/(D-t$),(.16-q$)/(k$-q$),u)+($-.5)*.045,u);return r[0]+=n*.005,r});for(let $ of J?[.822]:K?[.616]:[.558,.887])a$(m,$>.75?F:Z,rm(8,u=>I($+.02*u,u)),$>.75?.02:.029)}let g$=Nm(f$(256,256,n=>pm(n,128,128,128,"255,19,32"))),h$=(n,I,$,u,r)=>{let E=new Am(new Gm({map:g$,transparent:!0,depthWrite:!1,blending:am}));E.position.set(n,I,$),E.scale.set(u,r,1),m.add(E),s.push(E)},s$=l?Z:F,t=K?.284:.334;if(!j)for(let n of[-1,1])f(m,s$,0,.342,n<0?y+.07:b-.065,x*1.842,.383,.248,.055);if(K)VI(m,R,y,J$,F,Z,o);else{f(m,s$,0,.481,y+.087,Z$(y)*1.99,.138,.214,.038),f(m,Z,0,.134,y+.043,Z$(y)*2.04,.047,.279,.018),f(m,X,0,t-.022,y-.075,K?.85:.72,K?.187:.162,.037,.018);for(let n=-2;n<=2;n++)f(m,H,0,t-.022+n*.027,y-.095,K?.795:.694,.007,.008);if(!K){let n=J?.638:.584,I=l?.693:.55;f(m,J?o:Z,0,n,y-.024,I,.195,.042,.021),f(m,X,0,n,y-.047,I-.024,.169,.018,.008);for(let $=-3;$<=3;$++)f(m,H,0,n+.019*$,y-.058,I-.036,.006,.006);f(m,o,0,n,y-.062,.044,.044,.014,.006).rotation.z=_/4}}let d=b+.055,Y=K?.62:l?.691:.742;f(m,s$,0,.47,b-.065,Z$(b)*1.87,.216,.184,.054),f(m,Z,0,.15,b-.063,Z$(b)*1.921,.072,.227,.023),f(m,Z,0,.353,b+.096,.431,.206,.034,.01),f(m,l?Z:N,0,Y,b+.018,Z$(b)*1.96,K?.241:.218,.066,.028),l&&f(m,Z,0,.541,b+.004,1.493,.065,.115,.014);let z=f$(512,248,n=>{n.fillStyle="#d7ddc9",n.fillRect(0,0,512,248),n.strokeStyle=n.fillStyle="#152b29",n.lineWidth=6,n.strokeRect(6,6,500,236),n.textAlign="center",n.font="bold 56px JP, sans-serif",n.fillText("品川  "+(l?"５７":"３３０"),256,74),n.font="bold 64px JP, sans-serif",n.fillText("な",56,181),n.font="700 146px Oswald",n.fillText(V.plate,287,217);for(let I of[49,463])n.beginPath(),n.arc(I,41,9,0,2*_),n.fill()});y$(m,z,.344,.167,0,.351,b+.115);let i$=f$(512,100,n=>{n.fillStyle=l?"#ffcd87":"#d8e3ec",n.font="italic bold 62px Arial",n.textAlign="center",n.fillText(a.name.split("").join(" "),256,74)});y$(m,i$,.31,.06,0,Y+.002,b+.059);for(let n of[-1,1]){let I=n*(K?.525:l?.5:.543);if(K||f(m,Z,I,t-.017,y-.061,K?.151:l?.212:.255,.128,.033,.015),K||f(m,l?G:A,I,t,y-.08,l?.132:.177,l?.044:.067,.02,.009),l){for(let $ of[m,i]){f($,Z,I,.711,y+.241,.374,.043,.45,.019);for(let u of[-1,1])f($,H,I+u*.174,.757,y+.266,.009,.124,.27,.005).rotation.x=.29,O$($,new Hm(.017,.017,.011,14),o,I+u*.179,.759,y+.356).rotation.z=_/2;f($,Z,I,.748,y+.245,.341,.24,.387,.019).rotation.x=.066,f($,F,I,.866,y+.225,.342,.04,.408,.013).rotation.x=.063}f(m,o,I,.754,y+.047,.29,.152,.036,.013),f(m,G,I,.59,y-.044,.255,.063,.025,.01),f(m,A,I-n*.115,.59,y-.056,.058,.056,.013,.006)}else if(J)f(m,o,I,.639,y-.032,.481,.17,.046,.021),f(m,G,I+n*.193,.642,y-.073,.045,.116,.021,.01),f(m,o,n*.589,.49,y-.062,.347,.021,.016,.006);else{for(let $=0;$<5;$++){let u=y+.774+$*.052;for(let r of[m,i])f(r,Z,n*.388,V$(u)+.013,u,.222,.013,.034,.006).rotation.z=-n*.05}for(let $=0;$<3;$++)f(m,Z,n*(x-.019),.377+$*.057,K$[0]+.523,.027,.033,.184,.011).rotation.x=-.12}if(K){for(let u of[-1,1]){let r=n*(.479+u*.113);for(let[E,$$,g]of[[.104,Z,.001],[.094,O,.009],[.079,w,.016],[.058,O,.024],[.045,N,.029],[.03,u>0?G:o,.034]])O$(m,new om(E,44),$$,r,Y,d+g);h$(r,Y,d+.052,.71,.51)}let $=(u,r,E)=>{let $$=_*2*u,g=Math.sign(m$($$))*Math.abs(m$($$))**.61,v=Math.sign(h($$))*Math.abs(h($$))**.65;return[n*(.789+.018*E),1.064+r*(.046*v-.028*g),b-.277+r*(.158*g+.034*v)]};X$(m,q,52,5,(u,r)=>$(u,1,r));for(let u of[0,1])X$(m,F,52,6,(r,E)=>$(r,E,u));for(let u of[-1,1])O$(m,new Hm(.005,.005,.006,10),H,n*.809,1.065-u*.012,b-.279+u*.086).rotation.z=_*.5;for(let u=0;u<3;u++)f(m,Z,n*(.238+u*.074),.161,b-.03,.021,.12,.33,.006)}else{let $=n*.488,u=l?.475:.607;f(m,O,$,Y,d,u,.176,.025,.012);for(let r of[-1,1]){f(m,w,$,Y+r*.043,d+.014,u-.017,l?.063:.042,.012,.005);for(let E of[-1,1])f(m,O,$,Y+r*.043+E*.013,d+.021,u-.023,.004,.004)}if(f(m,G,$+n*(u*.5-.059),Y+.039,d+.021,.094,.063,.018,.007),f(m,o,$-n*(u*.5-.05),Y-.042,d+.024,.076,.062,.014,.005),l)for(let r=-3;r<=3;r++)f(m,Z,$+r*.061,Y,d+.029,.009,.178,.004);h$($,Y,d+.055,1.11,.61),f(m,O,n*.599,.264,b+.096,.176,.032,.014,.006)}}K?(nI(m,F,Z,H,.813,1.025,b-.215,!1),f(m,O,0,1.028,b-.101,.369,.023,.015,.006)):(f(m,l?Z:F,0,V$(b)+.035,b-.051,Z$(b)*1.929,l?.088:.062,.186,.027).rotation.x=-.19,f(m,J?o:Z,0,Y+.108,b+.042,Z$(b)*1.9,.016,.014,.005),f(m,w,0,V$(b)+.031,b+.044,.285,.015,.006));for(let n of J?[-.643,-.526]:[l?-.54:-.55]){let I=J?.052:K?.079:.054;O$(m,new Hm(I,I,.265,36),o,n,.19,b+.019).rotation.x=_/2,O$(m,new om(I-.008,36),X,n,.19,b+.153)}j&&oI(m,R,B,y,b,x,F,Z,o,N);let L=j?sI(m,R,B,y,b):null;return j&&NI(m,m),T$(m),{root:k,bonnet:i,wheels:S,tails:s,body:m,update(n,I,$=0,u=0){L?.(n,$,u),m.rotation.order="ZXY",m.rotation.z=n.roll,m.rotation.x=n.pitch,m.position.y=n.heave;for(let{pivot:r,wheel:E,k:$$,i:g}of S)r.rotation.y=$$?0:-Math.atan(Math.tan(n.delta)/(1-r.position.x*Math.tan(n.delta)/M)),E.rotation.x=-n.angles[g];for(let r of s)r.material.opacity=I||n.brake>.09?.86:.33*(1-R.daylight.value);w.color.copy(b$(n.brake>.09||I?16768466:16730172)).multiplyScalar(n.brake>.09||I?2.16:1-.77*R.daylight.value)}}}function xi(R,B,j){let a=new zi,Q=j?.034:.024,x=j?.014:.012;if(a.moveTo(.039,-Q),a.bezierCurveTo(.089,-x,.106,-x,.17,-.033),a.lineTo(.17,.033),a.bezierCurveTo(.106,x,.089,x,.039,Q),a.closePath(),j){let e=new Ki;e.absarc(.076,0,.007,_/2,1.5*_,!1),e.lineTo(.121,-.007),e.absarc(.121,0,.007,-_/2,_/2,!1),e.closePath(),a.holes.push(e)}else for(let e=0;e<3;e++){let V=new Ki;V.absarc(.076+e*.024,0,.009-e*.001,0,_*2,!1),a.holes.push(V)}let M=new Ci(a,{depth:.0032,bevelEnabled:!0,bevelThickness:87e-5,bevelSize:89e-5,bevelSegments:3,curveSegments:18}),c=M.attributes.position;for(let e=0;e<c.count;e++){let V=(c.getX(e)-.039)/.131;c.setZ(e,c.getZ(e)+.022-.023*V+.0017*h(_*V)+1.55*c.getY(e)**2)}M.computeVertexNormals(),O$(R,M,B)}var Mi=(R,B)=>Array.from({length:R+1},(j,a)=>B(a/R));function bI({root:R,wheel:B,id:j,rot:a,sed:Q,hat:x,hard:M,steel:c,ink:e,soft:V,leather:J,seam:K,vinyl:l,alu:k,red:i,button:m,label:S,torus:s}){let F=Q?k:x?c:K;for(let q of[-1,1]){let N=d$(R,q*.124,-.313,-.529);N.rotation.z=q*.15;let o=(X,T,O,w)=>{let G=O$(N,new Hm(O*.96,O,w,28),X,q*T,0,0);return G.rotation.z=q*_*.5,G};o(M,-.031,.008,.103),o(V,.016,.018,.052),o(M,.05,.019,.016);for(let X=0;X<8;X++)o(X===1?c:e,.034+X*.002,.0192,89e-5);o(V,.063,.017,.011);let U=f$(512,96,X=>{X.font="bold 56px Arial",X.fillStyle="#cacac6",X.fillText(q>0?"◀    OFF   ▶":"INT   LO   HI",11,72,475)});y$(N,U,.042,.009,q*.013,0,.0184),T$(N);let W=Mi(17,X=>[q===1?.423-.031*X:-1.021+.019*X,-.189+.011*X,-.834+.67*X]);a$(R,e,W,.009),a$(R,J,W.map(([X,T,O])=>[X-.005*q,T-.013,O]),.012);let H=d$(R,q===1?.416:-1.026,-.175,-.762);H.rotation.y=-q*.94,H.rotation.x=-.19,m(H,l,0,0,0,.044,.035,44),m(H,V,0,0,.018,.035,.01,48),s(H,c,0,0,.023,.034,.0017);for(let X=0;X<7;X++)s(H,M,0,0,.023,.006+X*.004,91e-5);a$(H,c,[[-.024,-.011,.024],[0,-.013,.026],[.024,-.011,.024]],.0014),T$(H)}for(let q of[-1,1]){let N=d$(B);N.rotation.z=q>0?.36:_-.36;let o=(U,W)=>{let H=(U-.5)*.49,X=W*_*2,T=.0163+.0029*h(U*_)**1.35,O=.175+T*m$(X);return[m$(H)*O,h(H)*O,(Q?1.13:1.04)*T*h(X)]};X$(N,J,42,26,o);for(let U of[.04,.96])a$(N,M,Mi(25,W=>o(U,W)),93e-5);T$(N)}for(let[q,N]of[[-.786,.521],[.343,.165]]){let o=(U,W)=>[q+N*(U-.5),-.248-.087*W+.003*h(U*_),-.645+.017*h(_*W)-.006*W];X$(R,a?J:l,48,16,o);for(let U of[.1,.86]){a$(R,V,Mi(33,W=>o(W,U)),.0015);for(let W=1;W<N/.009;W++){let[H,X,T]=o(W*.009/N,U+.032);f(R,F,H,X,T+8e-4,.0058,.0012,.0014)}}}let Z;if(a||j===1){let q=d$(R,-.533,-.188,-.83);q.rotation.y=.515,q.rotation.x=-.213,f(q,V,0,-.04,-.002,.087,.026,.097,.012),m(q,J,0,0,-.013,.053,.085,60),s(q,k,0,0,.031,.047,.003),m(q,e,0,0,.03,.044,.006,60);let N=f$(384,384,o=>{o.translate(192,192),o.textAlign="center",o.fillStyle="#101014",o.beginPath(),o.arc(0,0,190,0,2*_),o.fill();for(let U=0;U<=30;U++){let W=2.28+U*4.86/30;o.save(),o.fillStyle=U>24?"#ff4331":"#ffe6b7",o.rotate(W),o.fillRect(U%5?144:130,-3,U%5?21:40,6),o.restore(),o.fillStyle="#fff4cb",o.font="bold 32px Arial",U%5||o.fillText(String(U/10-1),m$(W)*102,h(W)*102+10)}o.fillStyle="#ffae6c",o.font="bold 28px Arial",o.fillText("BOOST",0,69),o.fillText("bar",0,101)});y$(q,N,.086,.086,0,0,.034),Z=d$(q,0,0,.037),f(Z,i,.013,0,0,.045,.002,.0012),m(q,c,0,0,.038,.006,.003),T$(q)}else if(!x)for(let q of[-1,1]){let N=d$(R,-.705+q*.15,-.219,-.92);for(let o=0;o<6;o++)f(N,M,0,0,o*.006,.117,.004,.002);T$(N)}!a&&!Q&&!x&&S(R,-.599,-.298,-.625,.119,.019,j?"R A I    •   GT":"K I R I    /    RS","#e3cda6");for(let q of[-1,1]){let N=q>0?.397:-.519,o=d$(R,N,-.279,-.626);f(o,V,0,0,0,.024,.062,.015,.006),f(o,J,0,0,.008,.015,.045,.008,.004);for(let U=0;U<8;U++)f(o,c,0,-.016+U*.0045,.012,.014,.0013,.001);f(o,k,0,.005,.013,.013,.002,.002),T$(o)}return q=>{Z&&(Z.rotation.z=-2.28-4.86*u$((q.boost*1.14+.68*q.gas+.24)/3))}}var Km=(R,B)=>Array.from({length:R+1},(j,a)=>B(a/R));function zI(R,B,j,a,Q,x,M,c){let e=(J,K,l=0)=>{let k=Math.exp(-(((Math.abs(m$(J))-.945)/.066)**2))*Math.max(0,h(J)*2.14),i=.5+.5*h(38*J),m=.01615+l+.0049*k-.0012*i*Math.max(-h(K),0),S=.176+m*m$(K)-k*.0035;return[S*m$(J),S*h(J),m*h(K)*(x?1.13:1.04)]};X$(R,B,[208,304,336,432][c],[22,32,40,48][c],(J,K)=>e(J*_*2,K*_*2));for(let J of[2.12,2.48])a$(R,a,Km(280,K=>e(K*_*2,J,28e-5)),82e-5);let V=[92,130,164,198][c]-(M?10:0);for(let J=0;J<V;J++){let K=2*_*J/V,l=e(K,2.13,84e-5),k=e(K+.029,2.47,84e-5);a$(R,j,[l,e(K+.0145,2.3,.00103),k],55e-5);let i=K+2*_/V;a$(R,j,[k,e((K+i)*.5+.014,2.29,.0011),e(i,2.13,84e-5)],43e-5)}for(let J of[.66,_-.66,-.65,_+.65])a$(R,a,Km(38,K=>e(J,K*_*2,12e-5)),75e-5),a$(R,B,Km(38,K=>e(J+.013,K*_*2,31e-5)),65e-5)}function CI({root:R,wheel:B,mirror:j,rot:a,sed:Q,hat:x,leather:M,hard:c,vinyl:e,soft:V,steel:J,ink:K,alu:l,seam:k,button:i,torus:m,label:S}){let s=w$(1053461);for(let[H,X]of[[-1.052,-.235],[.239,.441]]){let T=(G,A)=>{let l$=S$(H,X,G),y=Math.sin(_*G);return[l$,-.249+.027*h(_*A)+.008*y-.044*A**8-(x?.008:0),-1.12+.47*A+.006*y]};X$(R,e,88,46,T),a$(R,M,Km(63,G=>T(G,.913)),.0027),a$(R,V,Km(63,G=>T(G,.928)),.0016);let O=Math.floor((X-H)/.008);for(let G=1;G<O;G++){let[A,l$,y]=T(G/O,.895);f(R,k,A,l$+62e-5,y,.0051,91e-5,.0013).rotation.y=.14}let w=(G,A)=>{let l$=T(.04+.91*G,.24+.14*A);return l$[1]+=.0021,l$};X$(R,K,56,6,w);for(let G=0;G<31;G++){let A=G/31;a$(R,c,Km(3,l$=>w(A,l$)),.0016)}for(let G of[0,1])a$(R,c,Km(34,A=>w(A,G)),.0026)}for(let H of[-1,1]){let X=H>0?.427:-1.01,T=d$(R,X,-.32,-.355);T.rotation.y=-H*_/2,f(T,c,0,.02,0,.461,.152,.016,.008),f(T,M,0,-.019,.009,.456,.074,.018,.009),f(T,V,-.045,.022,.019,.194,.067,.032,.015),f(T,s,-.045,.023,.032,.179,.058,.012,.006),f(T,l,-.061,.026,.042,.109,.019,.01,.004).rotation.z=-.061,f(T,c,-.002,.02,.038,.02,.025,.025,.007),f(T,w$(10892569),.034,.018,.041,.008,.019,.005);for(let O=0;O<2;O++)f(T,c,.127+.035*O,.016,.022,.027,.031,.017,.005);f(T,J,0,.08,.012,.47,.002,.007),T$(T)}let F=[[.474,-.272,-.989],[.455,-.145,-.789],[.409,.052,-.497],[.387,.202,-.27]];a$(R,c,F,.008),a$(R,M,F.map(([H,X,T])=>[H-.009,X,T+.004]),.007);for(let H of[-.795,-.742,-.689]){let X=-.194+(H+.8)*.67,T=.447-(H+.8)*.14;i(R,c,T,X,H,.009,.008),i(R,J,T,X,H+.004,.004,.003,8)}let Z=d$(R,-.707,-.219,-.82);Z.rotation.x=-_/2+.046,i(Z,V,0,0,0,.071,.004,60),m(Z,c,0,0,.002,.069,.0032);let q=f$(384,384,H=>{H.fillStyle="#17181b",H.beginPath(),H.arc(192,192,184,0,2*_),H.fill(),H.fillStyle="#05060a";for(let X=-22;X<=22;X++)for(let T=-21;T<22;T++){let O=T*8+X%2*4,w=X*8;O*O+w*w>173**2||(H.beginPath(),H.arc(192+O,192+w,2.75,0,2*_),H.fill())}});y$(Z,q,.136,.136,0,0,.003);for(let H of[-1,1]){let X=-.383+H*.135,T=O=>[X+.014*(1-O),-.243-O*.286,-.644+O*.099+.006*h(O*_)];a$(R,c,Km(28,T),.011),a$(R,J,Km(28,O=>{let w=T(O);return w[2]+=.011,w}),96e-5)}for(let H=0;H<3;H++){let X=-.438+.077*H;m(R,l,X,-.448,-.572,.0213,88e-5);for(let T=0;T<15;T++){let O=_*(.041+.918*T/14),w=f(R,T===1||T===13?k:J,X+.028*m$(O),-.448+.028*h(O),-.58,.003,.0016,.0014);w.rotation.z=O}S(R,X,-.447,-.57,.029,.008,["TEMP","FAN","MODE"][H],"#ccc6b8")}f(j,V,0,-.042,.004,.045,.014,.032,.005),f(j,c,0,-.049,.012,.037,.009,.017,.004);for(let H of[-1,1])f(j,J,H*.118,0,.019,.0012,.062,.001),f(j,V,H*.089,-.033,.02,.053,.0016,.0013);f(j,J,0,-.032,.021,.224,84e-5,.0015);for(let H of[-1,1])f(j,J,.11*H,0,.019,.002,.055,.003);let N=d$(R,.038,.197,-.502);N.rotation.x=-.155,f(N,e,0,0,0,.39,.116,.023,.011),f(N,c,0,0,.013,.216,.079,.005,.002),f(N,V,0,0,.016,.205,.068,.003,.001),f(N,e,0,.002,.018,.201,.063,.003,.001),f(N,c,0,-.024,.02,.042,.004,.004,.001);for(let H=0;H<4;H++)f(N,J,0,-.025+H*.0014,.021,.027,44e-5,.001);for(let H of[-1,1])f(N,c,.159*H,-.018,.014,.022,.031,.021,.005),f(N,J,.159*H,-.026,.025,.014,.001,.002);let o=f$(608,240,(H,X,T)=>{H.fillStyle="#817967",H.fillRect(0,0,X,T),H.fillStyle="#19191b",H.fillRect(6,6,X-12,T-12),H.fillStyle="#977237",H.fillRect(10,10,X-20,62),H.fillStyle="#131314",H.font="bold 46px Arial",H.fillText("⚠   SRS    AIRBAG",21,58),H.fillStyle="#a5a099",H.font="700 36px JP",H.fillText("警告   走行時の注意",21,122),H.font="bold 24px Arial",H.fillText("ALWAYS FASTEN SEAT BELTS",21,173),H.fillText("READ OWNER’S MANUAL",21,210)});y$(N,o,.064,.021,-.054,-.014,.023).material.color.setScalar(.68);for(let H=0;H<42;H++)f(N,c,-.183+H*.0089,-.05,.011,.0056,.0012,.0014);T$(N);let W=a?.053:Q?.081:x?.072:.05;if(!x&&!Q)for(let H=0;H<6;H++){let X=H*_/3+.52;i(B,J,W*m$(X),W*h(X),a?.0465:.035,.0028,.003,6),i(B,K,W*m$(X),W*h(X),a?.0482:.0368,.00145,.001,6)}}function $l(R,B,j,a){let Q=(x,M)=>[-x,.04+x*.057+M,.002+x*.01];a$(R,B,Km(22,x=>Q(.153+.456*x,-.009)),.0024);for(let x of[.212,.325,.438,.551])a$(R,j,[Q(x-.054,-.005),Q(x,-.015),Q(x+.054,-.005)],.0026),O$(R,new Hm(.003,.003,.009,10),a,...Q(x,-.011)).rotation.x=_/2;for(let x of[.272,.495])a$(R,B,[Q(x-.055,-.013),Q(x,-.021),Q(x+.055,-.013)],.0026);f(R,j,-.37,.038,.01,.049,.013,.021,.004),a$(R,a,[[0,0,.004],[-.115,.036,.013],[-.26,.035,.019],[-.36,.038,.021]],.0016)}function Ml(R,B){let j=R==="rpm",a=R==="speed",Q=R==="boost",x=j||a,M=x?2.343:3.41,c=x?4.74:2.59,e=x?j?B?9:8:12:4;return{face:f$(768,768,(J,K,l)=>{J.translate(384,384),J.textAlign="center",J.textBaseline="middle";let k=B?"#ffecd4":"#e2f6ff",i=B?"#ff8740":"#71e4d3",m=(q,N,o,U,W)=>{J.strokeStyle=W,J.lineWidth=U,J.beginPath(),J.arc(0,0,o,q,N),J.stroke()},S=(q,N,o,U,W=k,H="bold")=>{J.fillStyle=W,J.font=H+" "+U+"px Arial",J.fillText(o,q,N)},s=J.createRadialGradient(-30,-140,40,0,0,390);s.addColorStop(0,B?"#29252c":"#151b27"),s.addColorStop(.68,"#07080d"),s.addColorStop(.93,B?"#2c1a18":"#12202b"),s.addColorStop(1,"#030309"),J.fillStyle=s,J.beginPath(),J.arc(0,0,383,0,7),J.fill(),m(0,7,371,7,"#313241"),m(M,M+c,342,4,B?"#a64a29":"#5c7f98");let F=B?7.65:6.64;if(j){m(M+c*F/e,M+c,317,41,"#d11922");for(let q=0;q<8;q++)m(M+c*F/e+q*.06,M+c*F/e+q*.06+.025,282,20,"#ff4132")}let Z=j?5:4;for(let q=0;q<=e*Z;q++){let N=q/Z,o=N%1===0,U=M+c*N/e,W=j&&N>=F||R==="temp"&&N>3||R==="fuel"&&N<1;J.save(),J.rotate(U),J.fillStyle=W?"#ff5436":k,J.shadowColor=B?"#ff681c":"#a0e4ff",J.shadowBlur=o?14:6;let H=o?54:q%2?22:32;if(J.fillRect(339-H,o?-6:-3,H,o?12:6),J.restore(),o){let X=x?a?N*20:N:Q?["−1","","0","","1"][N]:(R==="temp"?["C","","","","H"]:["E","","","","F"])[N];J.shadowBlur=11,J.shadowColor=B?"#ff5a16":"#65dfff",S(231*m$(U),231*h(U),X,j?72:a?53:74,W?"#ff5334":k,B?"italic bold":"bold"),J.shadowBlur=0}}x?(S(0,-114,j?"×1000 r/min":"km/h",j?31:41,k),j?(S(0,121,B?"ROTARY":"T U R B O",38,i,"bold italic"),S(0,171,B?"TWIN   •   13":"2.5    24V",26,"#b7b6b4")):(J.fillStyle="#020509",J.fillRect(-146,94,292,77),S(0,135,B?"0 9 5 2 8 4":"0 6 7 3 1 9",38,i),S(0,202,"ODO   km",25,"#bbbfc6"))):S(0,128,Q?"BOOST":R==="temp"?"TEMP":"FUEL",61,i)}),start:M,span:c}}function xl(R,B,j,a,Q,x){let M=[63,6,91,79,102,109,125,7,127,111][a]??0;R.save(),R.translate(B,j),R.scale(Q,Q),R.transform(1,0,-.075,1,0,0);for(let[c,[e,V,J]]of[[0,0,0],[51,0,1],[51,53,1],[0,106,0],[0,53,1],[0,0,1],[0,53,0]].entries()){R.save(),R.translate(e,V),R.rotate(J*_/2),R.fillStyle=M&1<<c?x:"#102326",R.beginPath();for(let[K,l]of[[2,0],[8,-6],[44,-6],[50,0],[44,6],[8,6]])R.lineTo(K,l);R.closePath(),R.fill(),R.restore()}R.restore()}function ml(R,{root:B,crystal:j,vinyl:a,hard:Q,steel:x,soft:M,ink:c,red:e,lit:V,alu:J,button:K,torus:l,slab:k}){let i=R.family==="akuma",m=R.family==="kage",S=T=>m?-.298+.131*Math.pow(Math.max(0,1-T**12),.18):i?-.284+.105*Math.sqrt(1-T*T)+.029*Math.exp(-T*T*9):-.295+.133*Math.pow(Math.max(0,1-T**4),.48);X$(B,a,72,12,(T,O)=>{let w=2*T-1;return[w*.249*(1-.13*O),S$(S(w),-.267,O**1.63),-.61-.38*O]});let s=Array.from({length:67},(T,O)=>[(O/33-1)*.249,S(O/33-1),-.61]);a$(B,Q,s,m?.009:.013),a$(B,M,s.map(([T,O,w])=>[T,O-.012,w-.002]),.007),a$(B,i?e:x,s.map(([T,O,w])=>[T,O-.004,w+.012]),i?65e-5:.0015),X$(B,c,64,3,(T,O)=>[(T*2-1)*.247,S$(-.389,S(2*T-1)+.001,O),-.735]),k(0,-.39,-.645,.49,.073,.163,Q,.014);let F=[];function Z(T,O,w,G,A){let l$=d$(B,O,w,A);j(l$,G),l$.rotation.y=-O*.94,l$.rotation.x=-.145,K(l$,M,0,0,-.011,G+.009,.026,60),l(l$,i?J:x,0,0,.002,G+.003,.0031),l(l$,Q,0,0,.005,G,.0019);let{face:y,start:b,span:K$}=Ml(T,i),H$=y$(l$,y,G*2,G*2,0,0,.004);H$.material.alphaTest=.1,H$.material.transparent=!1;let Z$=d$(l$,0,0,.008);F.push({type:T,start:b,span:K$,needle:Z$}),O$(Z$,new Dm(.0032,G*1.1,7),e,G*.357).rotation.z=-_/2,f(Z$,V,G*.428,0,.0014,G*.834,.00137,.001),K(l$,M,0,0,.012,.0081,.008),l(l$,x,0,0,.016,.007,9e-4),T$(l$)}i?(Z("speed",-.134,-.281,.05,-.675),Z("rpm",0,-.264,.078,-.701),Z("boost",.134,-.259,.042,-.679),Z("temp",.194,-.307,.028,-.665)):m||(Z("rpm",-.079,-.27,.062,-.702),Z("speed",.079,-.27,.062,-.702),Z("fuel",-.192,-.283,.033,-.67),Z("temp",.192,-.283,.033,-.67));let q=f$(m?1120:164,m?310:240,()=>{}),N=q.getContext("2d"),o=d$(B,i?.106:0,m?-.26:i?-.318:-.247,m?-.682:-.667);o.rotation.x=-.136;let U=m?.347:.037,W=m?.105:.058;f(o,Q,0,0,-.015,U+.022,W+.019,.045,.007),f(o,c,0,0,.008,U+.009,W+.009,.008,.003);let H=y$(o,q,U,W,0,0,.013);H.material.transparent=!1,H.material.depthWrite=!0,H.material.map.generateMipmaps=!1,H.material.map.minFilter=hm,T$(o);let X="";return(T,O)=>{let w=T.rpm,G=T.reverse?"R":T.gear,A={rpm:w/(i?9e3:8e3),speed:O/240,boost:.27+.22*T.gas+.48*T.boost,fuel:.82-T.s*22e-6,temp:.39+.093*u$(T.time/80)};for(let{needle:Z$,type:V$,start:M$,span:E$}of F)Z$.rotation.z=-M$-E$*u$(A[V$]);let l$=Math.round(w/125),y=Math.round(O),b=[y,G,m?l$:0,Math.floor(T.s/100),T.park>.1].join("/");if(b===X)return;X=b;let K$=i?"#ff992d":m?"#89ffbe":"#8effe2";N.fillStyle=m?"#071316":"#081011",N.fillRect(0,0,q.width,q.height),N.textAlign="center",N.textBaseline="middle";let H$=(Z$,V$,M$,E$,p=K$)=>{N.fillStyle=p,N.font="bold "+E$+"px monospace",N.fillText(Z$,V$,M$)};if(m){let Z$="#ffae47";for(let M$=0;M$<65;M$++){let E$=163+M$*12.06,p=17+Math.min(M$,27)*1.68;N.fillStyle=M$<l$?M$<48?K$:M$<58?Z$:"#ff4e2a":"#1d3736",N.fillRect(E$,104-p,10,p),M$%8||H$(M$/8,E$+4,91-p,27,M$>=56?"#ff7749":Z$)}H$("RPM",105,80,24),H$("×1000",105,108,23),H$("E",83,155,32),H$("F",335,155,32),H$("C",83,213,32),H$("H",335,213,32);for(let M$=0;M$<14;M$++)for(let E$=0;E$<2;E$++)N.fillStyle=M$/14<A[E$?"temp":"fuel"]?K$:"#153232",N.fillRect(104+M$*15,145+E$*58,12,21);let V$=String(y).padStart(3," ");for(let M$=0;M$<3;M$++)xl(N,428+101*M$,131,V$[M$],1.28,K$);H$("km/h",791,244,38),H$("TRIP   "+(T.s/1e3).toFixed(1),198,274,32,Z$),H$("GEAR",967,159,30,Z$),H$(G,967,235,104),T.park>.1&&H$("BRAKE",789,165,32,"#ff4624")}else H$(G,82,74,121),H$("km/h",82,150,31),H$(y,82,206,69,i?"#fff1b5":"#d3fff4");H.material.map.needsUpdate=!0}}var tl=I$(.01,-.04,.072),il=I$(.095,-.56,.823).normalize(),ql=I$(0,0,1);function Vl(){let R=new DataView(Qm.buffer,Qm.byteOffset,Qm.byteLength),B=R.getUint32(0,!0),j=R.getUint32(4,!0),a=new $m,Q=new Float32Array(B*3),x=new Float32Array(B*3),M=new Float32Array(B);for(let c=0;c<B;c++){let e=8+c*10;for(let V=0;V<3;V++)Q[3*c+V]=R.getInt16(e+V*2,!0)/18e4,x[3*c+V]=R.getInt8(e+6+V)/127;M[c]=R.getUint8(e+9)/255}return a.setAttribute("position",new mm(Q,3)),a.setAttribute("normal",new mm(x,3)),a.setAttribute("ao",new mm(M,1)),a.setIndex(new mm(new Uint16Array(Qm.buffer,Qm.byteOffset+8+B*10,j),1)),a}var nl=`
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
  }`,Sl=`
 uniform vec3 lamps[8],neon[8];
 uniform float daylight,shelter;
 ${Wm}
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
 }`;function dl(){let R=new $m,B=[],j=[],a=[],Q=48,x=[[.029,.021],[.031,.028],[.034,.031],[.041,.033],[.048,.033],[.065,.0345],[.068,.034],[.073,.035],[.079,.036],[.082,.035],[.083,.04]];for(let M=0;M<60;M++)x.push([.085+M*.004,.041+47e-5*M]);for(let[M,[c,e]]of x.entries())for(let V=0;V<Q;V++){let J=2*_*V/Q,K=c+.0055*m$(J*2-2)+.007*h(J+.6),l=1+.017*m$(J*4+.9)+.011*h(J*9);if(c>.082){let k=[[.096,.008,.004],[.112,.008,-.004],[.135,.011,.007],[.159,.006,-.003],[.198,.009,.005],[.246,.011,.006]];for(let[i,m,S]of k)l+=S/e*Math.exp(-(((K-i+.007*h(i*60+2*J))/m)**2));l+=.031*m$(J*6-c*21)*h(c*39)+.013*h(J*3+c*48)}if(B.push(e*l*m$(J)*.934,e*l*h(J)*1.107,c+h(J-.5)*.003),j.push(J,c),M){let k=M*Q+V,i=M*Q+(V+1)%Q;a.push(k-Q,i-Q,i,i,k,k-Q)}}return R.setAttribute("position",new im(B,3)),R.setAttribute("uv",new im(j,2)),R.setIndex(a),R.computeVertexNormals(),R}var ol=`
 varying vec3 P,N,Q;varying float len;
 void main(){
  len=uv.y;Q=position;
  P=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,sl=`
 uniform vec3 lamps[8],neon[8];
 uniform float daylight,shelter;
 ${Wm}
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
 }`;function Il(R,B,j){let a=u$((j-R)/(B-R));return a*a*(3-2*a)}function Ql(R,B,j,a,Q){let x=new km;x.scale.x=Q,R.add(x);let M=new v$({uniforms:{...B,flex:{value:new hi},release:{value:0},spokes:{value:I$()}},vertexShader:nl,fragmentShader:Sl}),c=new lm(j,M);x.add(c);let e=new lm(a,new v$({uniforms:B,vertexShader:ol,fragmentShader:sl}));x.add(e);let V=new ji().setFromUnitVectors(ql,il),J=new L$,K=new ji,l=I$(),k=I$(),i=I$(),m=I$(),S=I$(.196,-.137,.493),s=I$(),F=I$(),Z=I$(.318,-.394,.19);function q(N,o,U,W){if(c.rotation.set(0,0,N),c.position.set((.176+.004*o)*m$(N),(.176+.004*o)*h(N),.0045*o),W>0){let b=u$((W-.12)/.88),K$=b*b*(3-2*b);F.set(.288,.026,.172),s.set(.275,-.219,.162),c.position.multiplyScalar((1-K$)**3).addScaledVector(F,3*K$*(1-K$)*(1-K$)).addScaledVector(s,3*K$*K$*(1-K$)).addScaledVector(Z,K$*K$*K$),c.rotation.z=S$(N,-.42,K$),c.rotateY(-.74*K$),c.rotateX(-.82*K$),o=S$(o,1-.87*Il(.56,1,W),Il(0,.17,W))}let H=Q===1?U-N:_-U-N,X=b=>Math.atan2(h(b),m$(b));M.uniforms.spokes.value.set(X(H+Q*.035),X(H+Q*(_-.035)),X(H-Q*_*.5)),l.copy(tl).applyQuaternion(c.quaternion).add(c.position);let O=.277,w=.312;m.copy(S).sub(l);let G=u$(m.length(),.052,O+w-.001);m.normalize();let A=(O*O-w*w+G*G)/(2*G),l$=Math.sqrt(Math.max(0,O*O-A*A));i.set(.55,-1,-.28),i.addScaledVector(m,-i.dot(m)).normalize(),k.copy(m).multiplyScalar(A).addScaledVector(i,l$).normalize(),e.position.copy(l),k.applyQuaternion(K.copy(c.quaternion).invert()),K.setFromUnitVectors(il,k),e.quaternion.copy(c.quaternion).multiply(K).multiply(V),J.makeRotationFromQuaternion(K),M.uniforms.flex.value.setFromMatrix4(J),M.uniforms.release.value=o,c.updateWorldMatrix(!0,!1);let y=Q===1?2:0;B.contact.value[y].set(.008,-.004,.016).applyMatrix4(c.matrixWorld),B.contact.value[y+1].set(-.019,.043,.011).applyMatrix4(c.matrixWorld)}return{place:q,side:Q,angle:.182,release:0}}function ti(R){let B=Math.abs(R),j=R>=0,a=.182+R;if(B>.56){let Q=B-.56;if(Q<.36)a=j?.742+Q:-.378+Q*(.678/.36);else{let M=(Q-.36)%1.96,c=M<.98?M:2*.98-M;a=j?1.102-c:.3-c}}return a}function ll(R,B){let j=Vl(),a=dl(),Q=[-1,1].map(V=>Ql(R,B,j,a,V)),x=null,M=0,c=0,e=0;return function(J,K,l){let k=K-M,i=x===null||k<0||k===0&&x!==J||k>.22,m=i?0:J-x;i&&(e=0,c=l?1:0),l&&(e=Math.max(K+.087,c<.02?K+.33:e)),i||(c=u$(c+(K<e?k/.283:-k/.315)));for(let S of Q){let s=J*S.side,F=ti(s),Z=S.angle,q=i?F:Z+u$(F-Z,-8*k,8*k),N=Math.abs(q-Z-S.side*m),o=ti(s+.001)<ti(s-.001),U=i||!o||c>.08?0:u$(N/(Math.max(.001,k)*6.7)-.061);i?S.release=0:S.release=S$(S.release,U,1-Math.exp(-k*(U>S.release?29:17))),S.place(q,S.release,J,S.side<0?c:0),S.angle=q}x=J,M=K}}function xm(R,B,j=.1,a=.8){return new v$({uniforms:{...R,tone:{value:b$(B)},gloss:{value:j},grain:{value:a}},side:C$,vertexShader:`
 varying vec3 P,N,Q;varying float up;
 void main(){
  Q=position;P=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);up=N.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:`
 uniform vec3 tone,car,lamps[8],neon[8],contact[4];uniform float gloss,grain,realism,daylight,shelter;
 uniform sampler2D skinN,skinArm,grainMap;
  uniform float podPresent;
 ${Wm}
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
 }`})}function Hl(R){let B=new L$,j=[],a,Q=0,x=0;for(let k of R.children){if(!k.isMesh||!k.material.uniforms?.grain||k.material.transparent||(k.updateMatrix(),!k.matrix.equals(B)))continue;let i=k.geometry;i.drawRange.start!==0||i.drawRange.count!==1/0||(a=k.material.vertexShader,Q+=i.attributes.position.count,x+=i.index?.count??i.attributes.position.count,j.push(i))}if(!j.length)return;let M=new Float32Array(Q*3),c=new(Q>=65535?Uint32Array:Uint16Array)(x),e=0,V=0;for(let k of j){M.set(k.attributes.position.array,e*3);let i=k.index?.count??k.attributes.position.count;for(let m=0;m<i;m++)c[V++]=e+(k.index?k.index.array[m]:m);e+=k.attributes.position.count}let J=new $m;J.setIndex(new mm(c,1)),J.setAttribute("position",new mm(M,3));let K=new v$({vertexShader:a,side:C$,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"}),l=O$(R,J,K);l.name="CabinDepth",l.renderOrder=-3}function rl(R){return f$(768,768,(B,j,a)=>{B.translate(384,384),B.textAlign="center",B.textBaseline="middle";let Q=R<2,x=R===1,M=B.createRadialGradient(0,-90,26,0,0,383);M.addColorStop(0,"#1d2027"),M.addColorStop(.75,"#0e1118"),M.addColorStop(.94,"#171720"),M.addColorStop(1,"#030508"),B.beginPath(),B.arc(0,0,383,0,7),B.fillStyle=M,B.fill();let c=(K,l,k,i,m)=>{B.beginPath(),B.arc(0,0,k,K,l),B.lineWidth=i,B.strokeStyle=m,B.stroke()};c(0,7,368,7,"#484854"),c(0,7,351,3,"#15141c");let e=Q?2.395:3.72,V=Q?4.637:1.98;x&&c(e+V*.79,e+V,324,38,"#b82223");let J=Q?x?45:48:12;for(let K=0;K<=J;K++){let l=K%(x?5:Q?4:6)===0,k=K/J,i=e+k*V,m=x&&k>.77||R===2&&k<.14||R===3&&k>.87?"#ff492b":"#ffe6c1";if(B.save(),B.rotate(i),B.shadowColor="#ff6c26",B.shadowBlur=l?12:5,B.fillStyle=m,B.fillRect(l?283:309,l?-5:-2,l?54:29,l?10:4),B.restore(),l){let S=Q?x?K/5:K*5:(R===2?["E","","F"]:["C","","H"])[K/6];B.shadowBlur=10,B.shadowColor="#f66630",B.fillStyle=m,B.font="bold "+(x?66:Q?56:82)+"px Arial",B.fillText(S,m$(i)*237,h(i)*237),B.shadowBlur=0}}if(B.fillStyle="#ffbc8e",B.font="bold "+(Q?27:51)+"px Arial",B.fillText(["km/h","x1000 r/min","FUEL","TEMP"][R],0,Q?-112:108),R){if(x){B.font="italic bold 27px Arial",B.fillStyle="#ffc097",B.fillText("T U R B O",0,122);for(let K=0;K<16;K++)B.fillStyle=K>12?"#ea3831":K<7?"#aca48a":"#5a443a",B.fillRect(-110+K*14,154,10,19)}}else{B.fillStyle="#040509",B.fillRect(-120,102,240,64);for(let K=0;K<6;K++)B.fillStyle=K===5?"#dbc5ab":"#28252b",B.fillRect(-115+K*39,107,36,54),B.fillStyle=K===5?"#1a1321":"#ffddb2",B.font="bold 41px monospace",B.fillText("091276"[K],-96+K*39,136);B.font="21px Arial",B.fillStyle="#ffb480",B.fillText("ODO   km",0,192)}})}function Zl(R,B,j=0,a=!1){let Q=Im[j],x=Q.family==="akuma",M=Q.family==="shogun",c=Q.family==="kage",e=[],V=SI(j);R={...R,eyeRest:{value:I$(...V.eye)},podPresent:{value:+(x||j===1)},dialColor:{value:b$([16756332,16755797,13953791,16741177,11330469][j])},cabinSpace:{value:new L$},apertureBox:{value:new dm(V.doorHeight,V.roof,...V.pillar)},contact:{value:[I$(),I$(),I$(),I$()]}};let J=new km,K=d$(J,-V.eye[0],-V.eye[1],-.175),l=xm(R,c?3482403:M?3223863:2500400,.129,.56),k=xm(R,c?6895416:x?2434349:M?4669763:3750209,.176,1.14),i=xm(R,c?2234908:1447969,.085,1),m=xm(R,c?4794409:M?3551282:2434865,.31,1.13),S=xm(R,8224391,.44,.47),s=xm(R,5526621,.26,.38),F=xm(R,c?14789496:M?7825488:11153206,.08),Z=w$(460816),q=w$(16756579),N=w$(16284468),o=w$(16723485);function U(t,d,Y,z,i$,L,n=.012,I=32){let $=O$(t,new Hm(L,L,n,I),d,Y,z,i$);return $.rotation.x=_/2,$}let W=(t,d,Y,z,i$,L,n)=>O$(t,new Lm(L,n,9,64),d,Y,z,i$),H=(t,d,Y,z,i$,L,n=l,I=.006)=>f(J,n,t,d,Y,z,i$,L,I);function X(t,d,Y,z,i$,L,n,I="#ffc07c"){return y$(t,f$(440,100,$=>{$.fillStyle=I,$.font="bold 82px Arial",$.textAlign="center",$.fillText(n,220,80,422)}),i$,L,d,Y,z)}H(...V.dash,1.63,.377,.404,k,.055);for(let[t,d]of[[-.672,.895],[.356,.262]]){H(t,-.434,-.859,d,.384,.434,k,.025),H(t,-.485,-.738,d,.313,.209,i,.04),H(t,-.342,-.646,d,.015,.034,s,.004),H(t,-.357,-.646,d,.016,.031,Z);for(let Y=.016;Y<d-.012;Y+=.009)H(t+Y-d*.5,-.285,-.641,d>.4?.005:.004,.0011,.0018,F,0),H(t+Y-d*.5,-.28,-.641,.005,.0011,.0018,F,0)}H(-.315,-.534,-.765,1.63,.309,.302,i,.033),H(-.35,-.248,-1.082,1.425,.029,.092,l,.01);for(let t=0;t<39;t++)H(-.844+t*.028,-.233,-1.069,.016,.002,.048,Z,0);for(let t of[-1,1]){let d=t===1?[[.482,-.397,-1.03],[.468,-.18,-.868],[.421,.062,-.503],[.397,.263,-.166]]:[[-1.077,-.352,-1.02],[-1.06,-.12,-.77],[-1.04,.245,-.217]];if(a){let Y=new bi(d.map(L=>I$(...L))),z=(L,n)=>{let I=Y.getPoint(L),$=n*_*2,u=.047+.019*(1-L)**4+.013*L**5;return[I.x+u*Math.sign(m$($))*Math.abs(m$($))**.81,I.y-.036*h($),I.z+.029*h($)]};X$(J,k,63,38,z);let i$=L=>z(L,t>0?.36:.14);a$(J,m,Array.from({length:41},(L,n)=>i$(n/40)),.0038);for(let L=1;L<86;L++){let[n,I,$]=i$(L/87),u=f(J,M?s:F,n-.0018*t,I-.003,$+.002,.0012,.0014,.0066);u.rotation.x=-.566}}else a$(J,k,d,.048);a$(J,i,d.map(([Y,z,i$])=>[Y-.04*t,z,i$-.025]),.017),a$(J,Z,d.map(([Y,z,i$])=>[Y+.041*t,z,i$]),.012)}H(-.31,-.724,-.68,1.65,.45,.153,i,.035),H(-.28,-.85,-.06,1.76,.11,1.68,i,.035),H(-1.098,-.488,-.28,.092,.6,1.5,k,.04),H(-1.05,-.211,-.33,.075,.033,1.32,l,.01),H(-1.044,-.323,-.3,.063,.029,1.23,s,.01),H(-1.013,-.491,-.224,.073,.065,.66,i,.021),H(-.744,-.434,-.636,.474,.161,.026,l,.019),H(-.744,-.435,-.626,.462,.153,.018,k,.015),H(-.744,-.39,-.614,.114,.019,.014,i,.005),H(.491,-.66,-.3,.12,.43,1.44,i,.03),H(.491,-.371,-.3,.118,.374,1.455,k,.036),H(.454,-.216,-.3,.059,.03,1.2,l,.012),H(.452,-.319,-.3,.063,.029,1.25,s,.009),H(-.29,.243,-.36,1.57,.097,.414,i,.026);let T=new v$({uniforms:R,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 P,N; varying vec2 st;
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
   }`});function O(t,d){X$(t,i,60,3,(L,n)=>[d*m$(2*_*L),d*h(2*_*L),.003+.015*n]),W(t,s,0,0,.018,d+.001,.001);let Y=new om(d,80),z=Y.attributes.position;for(let L=0;L<z.count;L++)z.setZ(L,L?0:d*.061);Y.computeVertexNormals();for(let L=0;L<z.count;L++){let n=new yi(z.getX(L)/d*.158,z.getY(L)/d*.158,1).normalize();Y.attributes.normal.setXYZ(L,n.x,n.y,n.z)}O$(t,Y,T,0,0,.019),W(t,S,0,0,.0184,d*.981,79e-5),W(t,m,0,0,.016,d+.0032,.0027);let i$=Array.from({length:16},(L,n)=>[d*.967*m$(.84+n*.091),d*.967*h(.84+n*.091),.019]);a$(t,S,i$,59e-5)}function w(){let t=$=>Math.pow(Math.max(0,1-Math.abs($)**(j?2.16:3.34)),j?.5:.43);X$(J,k,52,16,($,u)=>{let r=$*2-1;return[.252*r*(1-.12*u),-.298+.144*t(r)-.098*u**1.8,-.611-.389*u+.008*r*r]});let d=[];for(let $=0;$<=48;$++){let u=$/24-1;d.push([u*.252,-.298+.144*t(u),-.611+.008*u*u])}a$(J,l,d,.014),a$(J,i,d.map(([$,u,r])=>[$,u-.012,r-.006]),.01),a$(J,s,d.map(([$,u,r])=>[$,u+.005,r+.013]),.0011),X$(J,Z,54,2,($,u)=>{let r=$*2-1;return[.247*r,S$(-.391,-.29+.144*t(r),u),-.736]}),H(0,-.415,-.645,.5,.083,.162,i,.013),H(0,-.384,-.666,.434,.014,.119,l);let Y=[];for(let $=0;$<4;$++){let u=$<2,r=[-.078,.078,-.184,.184][$],E=u?-.273:-.298,$$=-.706+(u?0:.025),g=u?.0745:.032,v=d$(J,r,E,$$);O(v,g),v.rotation.y=-r*.96,v.rotation.x=-.113,U(v,i,0,0,-.012,g+.006,.021,64),W(v,s,0,0,.001,g+.002,.0031),W(v,l,0,0,.003,g-.0015,.0021);let j$=y$(v,rl($),2*g,2*g,0,0,.001);j$.material.alphaTest=.1,j$.material.transparent=!1;let c$=d$(v,0,0,.006);Y.push(c$);let B$=O$(c$,new Dm(u?.0032:.0018,g*.96,6),o,g*.334,0,0);B$.rotation.z=-_/2,f(c$,q,g*.43,3e-4,.0013,g*.73,72e-5,82e-5),U(v,l,0,0,.011,g*.112,.006),W(v,s,0,0,.014,g*.095,61e-5),T$(v)}for(let $ of[-1,1]){let u=$*.095;H(u,-.354,-.676,.074,.014,.006,Z);for(let r=0;r<4;r++)H(u-.027+.018*r,-.354,-.672,.013,.003,.001,r===1?N:s,0)}let z=f$(320,130,()=>{}),i$=z.getContext("2d"),L=d$(J,-.356,-.213,-.789);L.rotation.y=.27,L.rotation.x=-.16,f(L,l,0,0,0,.142,.054,.072,.009),f(L,Z,0,-.031,0,.083,.012,.042,.003),f(L,i,0,0,.036,.13,.048,.009,.004);let n=y$(L,z,.117,.041,0,0,.041);T$(L);let I="";return($,u)=>{Y[0].rotation.z=-2.395-4.637*u$(u/240),Y[1].rotation.z=-2.395-4.637*u$($.rpm/9e3),Y[2].rotation.z=-3.72-1.98*u$(.86-$.s*2e-5),Y[3].rotation.z=-3.72-1.98*(.39+.099*u$($.time/80));let r=($.reverse?"R":$.gear)+"  "+String(Math.round(u)).padStart(3,"0");I!==r&&(I=r,i$.fillStyle="#1f1712",i$.fillRect(0,0,320,130),i$.fillStyle="#ffb958",i$.shadowBlur=8,i$.shadowColor="#ff5812",i$.textAlign="center",i$.font="bold 76px monospace",i$.fillText(r[0],43,98),i$.fillRect(85,26,3,78),i$.font="bold 100px monospace",i$.fillText(r.slice(-3),203,104,197),n.material.map.needsUpdate=!0)}}let G=Q.family?ml(Q,{root:J,crystal:O,vinyl:k,hard:l,steel:s,soft:i,ink:Z,red:o,lit:q,alu:S,button:U,torus:W,slab:H}):w();if(M){let t=f$(1024,100,(d,Y,z)=>{let i$=d.createLinearGradient(0,0,0,z);for(let[L,n]of[[0,"#2c1919"],[.23,"#805039"],[.49,"#663b26"],[1,"#2d1915"]])i$.addColorStop(L,n);d.fillStyle=i$,d.fillRect(0,0,Y,z);for(let L=0;L<83;L++){d.strokeStyle=L%3?"#1c0c0940":"#ffb56f30",d.lineWidth=1+L%5/3,d.beginPath();for(let n=0;n<=Y;n+=4)d.lineTo(n,L*1.53-11+h(n*.024+L*.067)*4+h(n*.007+L*.1)*13+h(L*937)*7);d.stroke()}});for(let[d,Y]of[[-.792,.582],[.353,.215]])H(d,-.316,-.639,Y,.067,.033,l,.009),y$(J,t,Y-.008,.052,d,-.316,-.6218),H(d,-.29,-.62,Y,.0025,.003,S,0);for(let d of[-1,1]){let Y=d<0?-1.012:.427;H(Y,-.314,-.23,.013,.064,.77,l),y$(J,t,.751,.05,Y-d*.008,-.313,-.23).rotation.y=-d*_/2,H(Y-d*.009,-.287,-.23,.003,.002,.751,S,0)}H(-.362,-.227,-.69,.208,.043,.118,l,.018),H(-.362,-.227,-.631,.191,.034,.008,Z,.003),X(J,-.362,-.227,-.626,.135,.019,"23:48     20.5°","#7bdbc2"),X(J,-.612,-.317,-.62,.112,.013,"S H O G U N","#d4b390")}else if(x){for(let t of[-1,1]){let d=[[.258,-.356,-.628],[.264,-.319,-.628],[.295,-.265,-.634],[.377,-.251,-.642],[.427,-.251,-.644]].map(([z,i$,L])=>[z*t,i$,L]);a$(J,m,d,.022),a$(J,F,d.map(([z,i$,L])=>[z,i$+.007,L+.021]),.0015);let Y=t<0?-.51:.41;a$(J,m,[[Y,-.239,-.668],[Y,-.251,-.618],[Y+.017,-.349,-.607],[Y+.03,-.511,-.519]],.022)}X(J,-.613,-.31,-.628,.139,.016,"R O T A R Y","#cf743e"),H(-.366,-.224,-.671,.145,.052,.094,l,.026);for(let t=0;t<7;t++){let d=w$(1710112);e.push(d),U(J,d,-.42+t*.018,-.222,-.622,.005,.008,14)}}else if(c){H(-.363,-.302,-.686,.268,.205,.111,k,.012),H(-.363,-.221,-.624,.221,.042,.012,Z,.004),X(J,-.392,-.221,-.615,.101,.018,"AM  01:23","#88ffcd"),X(J,-.299,-.221,-.615,.067,.011,"QUARTZ","#e0be8f");for(let[t,d]of[[-.77,.56],[.35,.2]]){H(t,-.31,-.637,d,.095,.031,i,.005);for(let Y=0;Y<7;Y++)H(t,-.341+.01*Y,-.621,d,.005,.007,l,.001);H(t,-.359,-.625,d,.003,.008,s,.001)}H(-.589,-.314,-.606,.151,.044,.026,l,.005),X(J,-.589,-.314,-.591,.111,.016,"GT  •  16V","#fea74c")}function A(t,d,Y,z,i$){if(x){U(J,i,t,d,i$+.018,.047,.035),W(J,s,t,d,i$+.039,.042,.0037),U(J,Z,t,d,i$+.037,.039,.007);for(let L=-3;L<4;L++)H(t,d+L*.009,i$+.042,2*Math.sqrt(.037**2-(L*.009)**2),.003,.009,l,.001).rotation.x=.3;W(J,l,t,d,i$+.045,.036,.002),H(t,d,i$+.049,.018,.005,.01,S,.002);return}M&&W(J,S,t,d,i$+.016,.046,.0014).scale.set(Y*10.91,z*10.72,1),H(t,d,i$,Y,z,.031,l,c?.002:.008),H(t,d,i$+.016,Y-.011,z-.012,.009,Z,.004);for(let L=0;L<(c?5:7);L++){let n=H(t,d+(L-(c?2:3))*(z-.021)/(c?4:6),i$+.024,Y-.013,.0038,.012,k,.001);n.rotation.x=.45}for(let L of[-.3,0,.3])H(t+L*Y,d,i$+.026,.0026,z-.014,.007,i,0);H(t+.012,d,i$+.032,.022,.008,.008,s,.002)}H(-.362,-.399,-.695,.268,.317,.103,l,.02),A(-.426,-.279,.11,.07,-.647),A(-.293,-.279,.11,.07,-.647),A(.317,-.281,.114,.071,-.643),H(-.36,-.279,-.625,.02,.046,.017,i);let l$=f$(128,128,t=>{t.strokeStyle="#ff5036",t.lineWidth=15,t.beginPath(),t.moveTo(64,14),t.lineTo(115,105),t.lineTo(13,105),t.closePath(),t.stroke()});y$(J,l$,.018,.018,-.36,-.279,-.615);let y=d$(J,-.383,-.365,-.594);y.rotation.set(-.088,.107,0,"YXZ"),f(y,Z,0,0,-.024,.259,.103,.057,.006),f(y,s,0,0,.002,.255,.099,.009,.004);let b=f$(600,230,()=>{}),K$=.252,H$=K$*460/1200,Z$=y$(y,b,K$,H$,0,0,.007);Z$.material.transparent=!1,Z$.material.depthWrite=!0;let V$=K$*(Em.x/1200-.5),M$=H$*(.5-Em.y/460);U(y,l,V$,M$,.013,.0146,.011),W(y,s,V$,M$,.018,.0142,7e-4);let E$=new om(.0142,48),p=E$.attributes.uv;for(let t=0;t<p.count;t++)p.setXY(t,(Em.x+(p.getX(t)-.5)*135)/1200,1-(Em.y-(p.getY(t)-.5)*135)/460);O$(y,E$,Z$.material.clone(),V$,M$,.019);for(let t=0;t<12;t++){let d=83+t*94,Y=380,z=K$/1200;f(y,l,(d-600)*z,(230-Y)*z,.0083,84*z,82*z,.003,85e-5);let i$=new sm(84*z,81*z),L=i$.attributes.uv;for(let n=0;n<L.count;n++)L.setXY(n,(d+(L.getX(n)-.5)*84)/1200,1-(Y-(L.getY(n)-.5)*81)/460);O$(y,i$,Z$.material,(d-600)*z,(230-Y)*z,.0099)}let n$=Z$.material;Z$.material=n$.clone(),T$(y);let J$=-1,t$=-1;function q$(t){let d=performance.now();if(J$>=0&&d-J$<92&&t$===B?.index)return;J$=d,t$=B?.index;let Y=B?.read()??{index:0,title:"Redline 98",seconds:0,duration:150,bars:[]};jI(b,Y,t,!0),Z$.material.map.needsUpdate=!0}H(-.362,-.448,-.624,.236,.062,.025,i);for(let t=0;t<3;t++){let d=-.438+t*.077;U(J,l,d,-.448,-.595,.024,.042),W(J,s,d,-.448,-.579,.023,.002),H(d,-.436,-.572,.003,.014,.002,q,0)}H(-.364,-.501,-.609,.201,.015,.008,Z);for(let t of[-1,1]){let d=d$(J,t*.134,-.293,-.542);f(d,i,0,0,0,.162,.016,.019,.007),f(d,l,t*.056,0,0,.08,.026,.027,.009);for(let Y=0;Y<3;Y++)f(d,Z,t*(.064+.009*Y),0,.001,.004,.028,.028,.002);X(d,t*.04,0,.016,.044,.009,t>0?"OFF  ON":"INT   HI","#ccc8b7"),d.rotation.z=t*.12,T$(d)}let k$=d$(J,...V.steering);k$.rotation.x=V.tilt;for(let t=0;t<6;t++){let d=W(k$,t===5?s:i,0,0,-.047-t*.012,.044+t*.004,.0045);d.scale.y=.88}for(let t of[-1,1]){let d=t>0?.418:-1,Y=c?.0018:M?.022:.011,z=d$(J,d,-.373,-.409);z.rotation.y=-t*_/2,f(z,i,0,0,0,.163,.061,.021,Y),f(z,Z,0,0,.01,.144,.049,.015,Y*.5),f(z,M?S:s,-.013,.003,.021,.086,.013,.012,.005),f(z,o,.058,.003,.019,.011,.008,.003,.001);for(let i$=0;i$<2+M*2;i$++)f(z,l,i$*.028-.06,-.068,.022,.021,.02,.025,.004);T$(z)}X$(J,x?m:k,33,12,(t,d)=>{let Y=d*2-1;return[-.356+Y*(M?.157:c?.1:.123)*(1-.18*t),-.614+.073*(1-Y*Y)+.037*t,-.02-.643*t]});let D=d$(k$);if(U(k$,i,0,c?-.015:0,-.076,c?.045:.071,.126),a)zI(D,m,F,l,x,M,c,R.detail.value);else{W(D,m,0,0,0,.176,.0166),W(D,l,0,0,.005,.163,.0035);for(let t=0;t<108;t++){let d=t*_/54,Y=f(D,F,.165*m$(d),.165*h(d),.012,.002,.006,.0016);Y.rotation.z=d+.5}}if(M){for(let t of[-1,1])for(let d of[.061,-.77]){let Y=d$(D);if(Y.rotation.z=t===1?d:_-d,f(Y,m,.112,0,0,.118,.046,.039,.018),f(Y,l,.118,-.004,.013,.084,.032,.013,.006),d>0){for(let z=0;z<2;z++)f(Y,i,.112+z*.024,0,.023,.021,.017,.009,.004);f(Y,s,.127,-.011,.021,.048,.002,.002)}T$(Y)}f(D,m,0,-.009,.015,.21,.152,.067,.031),f(D,l,0,-.006,.042,.186,.124,.024,.012),f(D,m,0,-.006,.046,.183,.121,.021,.01);for(let t of[-1,1]){let d=[[.078,-.052,.058],[.084,-.046,.058],[.086,.006,.058],[.08,.042,.058],[.072,.048,.058]].map(([Y,z,i$])=>[Y*t,z,i$]);a$(D,i,d,.0013);for(let Y=0;Y<14;Y++)f(D,F,t*(.079-.002*Math.sin(Y*.6)),.037-Y*.006,.057,.001,.003,.001);X(D,t*.123,.012,.028,.039,.007,t<0?"VOL   +":"SET   −","#beb6ad")}X(D,0,-.04,.057,.06,.007,"SRS AIRBAG","#897975"),W(D,S,0,.006,.058,.018,.0018).scale.y=.73,X(D,0,.006,.059,.041,.018,"J X","#ede1ac")}else if(c){f(D,l,0,-.021,0,.326,.079,.038,.015),f(D,i,0,-.021,.019,.323,.066,.015,.007);for(let t of[-1,1]){f(D,k,.115*t,-.021,.026,.057,.051,.013,.006),f(D,m,.112*t,-.021,.033,.05,.039,.005,.002);for(let d=0;d<5;d++)f(D,l,.112*t,-.036+.0075*d,.036,.042,.003,.001)}f(D,s,0,-.021,.03,.175,.093,.023,.009),f(D,m,0,-.021,.042,.17,.089,.019,.008),f(D,i,0,-.021,.05,.119,.036,.008,.003),X(D,0,-.02,.055,.091,.016,"TWIN CAM 16","#eea352");for(let t=0;t<3;t++)f(D,t?N:o,-.044+t*.01,-.009,.055,.008,.003,.001)}else if(x){for(let t of[.012,_-.012,-_/2]){let d=d$(D);d.rotation.z=t,a?xi(d,S,!0):X$(d,S,22,4,(Y,z)=>[.038+.131*Y,(z-.5)*(.068-.036*h(_*Y)),.025-.023*Y]),f(d,l,.099,0,.018,.061,.017,.006,.003).rotation.y=.18;for(let Y=0;Y<6;Y++)f(d,s,.078+Y*.008,0,.024-Y*.0014,.004,.012,.003,.001);f(d,m,.155,0,.009,.036,.068,.031,.014),T$(d)}U(D,i,0,0,.019,.062,.036),W(D,s,0,0,.037,.059,.003),U(D,m,0,0,.038,.055,.015),W(D,S,0,0,.047,.032,.002),W(D,o,0,0,.047,.029,.0013),X(D,0,0,.048,.048,.018,"R 7","#ffad56"),O$(D,new Lm(.176,.01895,32,14,.081),o).rotation.z=_/2-.04}else{for(let t of[.035,_-.035,-_/2]){let d=d$(D);if(d.rotation.z=t,a?xi(d,s,!1):X$(d,s,14,4,(Y,z)=>[.039+.134*Y,(z-.5)*(.043-.014*h(_*Y)+.02*Y*Y),.024-.022*Y]),!a)for(let Y=0;Y<3;Y++){let z=.076+.024*Y,i$=.024-.022*(z-.039)/.134;U(d,Z,z,0,i$+8e-4,.0085-.001*Y,.0026),W(d,S,z,0,i$+.002,.0083-.001*Y,8e-4)}f(d,m,.16,0,.002,.043,.063,.033,.016),T$(d)}U(D,l,0,0,.011,.059,.028),U(D,s,0,0,.028,.054,.007),W(D,S,0,0,.032,.052,.0012),U(D,i,0,0,.035,.038,.012),W(D,S,0,0,.041,.035,.0018);for(let t=0;t<6;t++){let d=t*_/3;U(D,S,.046*m$(d),.046*h(d),.034,.004,.004,6),U(D,Z,.046*m$(d),.046*h(d),.037,.002,.002,6)}X(D,0,0,.043,.054,.013,"T O U G E","#ffcf69"),O$(D,new Lm(.176,.01895,32,14,.103),q).rotation.z=_/2-.0515}let o$=a?bI({root:J,wheel:D,id:j,rot:x,sed:M,hat:c,hard:l,steel:s,ink:Z,soft:i,leather:m,seam:F,vinyl:k,alu:S,red:o,button:U,label:X,torus:W}):null,F$=ll(k$,R),R$=d$(J,...V.mirror);R$.rotation.y=.118,f(R$,l,0,0,0,.252,.078,.034,.013),f(R$,Z,0,0,.015,.24,.069,.009,.004),a$(J,i,[[-.334,.144,-.731],[-.317,.2,-.719],[-.317,.253,-.589]],.012);let P=O$(R$,new sm(.231,.061),new Ym({side:C$}),0,0,.021);P.scale.x=-1,a&&CI({root:J,wheel:D,mirror:R$,rot:x,sed:M,hat:c,leather:m,hard:l,vinyl:k,soft:i,steel:s,ink:Z,alu:S,seam:F,button:U,torus:W,label:X});let C=d$(J,.64,-.112,-.718);C.rotation.y=-.48,f(C,l,0,0,0,.203,.109,.081,.029),f(C,Z,0,0,.037,.184,.091,.022,.01);let Q$=O$(C,new sm(.17,.079),new Ym({side:C$}),0,0,.049);Q$.scale.x=-1,a$(J,i,[[.447,-.202,-.704],[.509,-.15,-.714],[.589,-.138,-.719]],.021),T$(C);let g$=d$(J,-.239,.11,-.692);a$(g$,s,[[0,0,0],[.002,-.033,0],[0,-.067,0]],.001),f(g$,F,0,-.087,0,.028,.045,.006,.003);let h$=f$(120,196,(t,d,Y)=>{t.fillStyle="#861027",t.fillRect(0,0,d,Y),t.strokeStyle="#edb671",t.lineWidth=6,t.strokeRect(7,7,106,182),t.fillStyle="#ffe0a2",t.font="700 74px JP",t.textAlign="center",t.fillText("安",60,87),t.fillText("全",60,166)});y$(g$,h$,.027,.044,0,-.087,.004);for(let t=0;t<5;t++)a$(g$,F,[[0,-.106,0],[(t-2)*.001,-.118,0],[(t-2)*.002,-.131,0]],8e-4);let s$=[];for(let t=0;t<2;t++){let d=d$(J,li[t],-.241,-.988);a$(d,l,[[0,0,0],[-.119,.041,0],[-.306,.034,.004],[-.398,.028,.008]],.006),a$(d,Z,[[-.155,.044,0],[-.36,.06,0],[-.613,.075,0]],.007),a$(d,s,[[-.225,.046,.002],[-.392,.069,.004],[-.511,.067,.002]],.0017),a&&$l(d,l,i,s),T$(d),s$.push(d)}return T$(g$),T$(J),T$(D),a&&(Hl(J),Hl(D)),{root:J,bonnet:K,screen:P,sideMap:Q$,deckFace:Z$,mount:k$,update(t,d,Y,z){J.updateWorldMatrix(!0,!1),R.cabinSpace.value.copy(J.matrixWorld).invert().premultiply(new L$().makeTranslation(...V.eye)),q$(z??.8);let i$=Math.hypot(t.u,t.v)*3.6;D.rotation.z=-t.delta*10.86,F$(D.rotation.z,t.time,t.park>.09);for(let L of s$)L.rotation.z=-ui(Y);g$.rotation.z=u$(-d.side*10,-.55,.55)+.045*h(t.time*4),g$.rotation.x=.04+t.ax*.023,G(t,i$),o$?.(t);for(let L=0;L<e.length;L++)e[L].color.copy(b$(t.rpm>4600+L*475?L<3?7077795:L<5?16759848:16723472:2364955))}}}var Rl="./assets/overcast-WEMWFD3O.png";var Jl="./assets/bark_brown_02_diff_1k-MZMPFPCK.jpg";var jl="./assets/bark_brown_02_nor_gl_1k-YFNHJ3UR.jpg";var Kl="./assets/bark_brown_02_arm_1k-WHOULA24.jpg";var Bl="./assets/forest_floor_diff_1k-HYJMM73T.jpg";var cl="./assets/forest_floor_nor_gl_1k-OHQE2IGD.jpg";var kl="./assets/forest_floor_arm_1k-3VKD4G5P.jpg";async function Ul(R,B){await ZI;let j={};await Promise.all(Object.entries({overcast:Rl,bark:Jl,barkN:jl,barkArm:Kl,litter:Bl,litterN:cl,litterArm:kl}).map(async([M,c])=>{let e=new Image;e.decoding="async",e.src=c,await e.decode();let V=new Gi(e);V.wrapS=V.wrapT=ym,j[M]={value:V}}));let a=new Set,Q={},x=()=>{for(let M of a)M.dispose();a.clear()};try{for(let[l,{value:k}]of Object.entries({...HI,...j})){let i=k.clone();a.add(i),l==="overcast"&&(i.wrapS=ym),i.anisotropy=Math.min(B.aniso,[2,4,8,16][R.textures]),i.colorSpace=["pavement","wall","sky","overcast","cedars","bark","litter"].includes(l)?gi:Ui,i.needsUpdate=!0,Q[l]={value:i}}let M=Math.min(B.textureSize,[512,1024,2048,2048][R.textures]),c=new Uint8Array(M*M*4),e=721,V=()=>((e=Math.imul(1664525,e)+1013904223>>>0)>>>8)/16777216;for(let l=0;l<c.length;l+=4)c[l]=V()*254,c[l+1]=V()*254,c[l+2]=V()*255,c[l+3]=255;for(let l=0;l<M*.24;l++){let k=V()*M,i=V()*M,m=V()*.32-.16;for(let S=0;S<M*.021;S++)c[4*((Math.floor(i+S*m)%M+M)%M*M+Math.floor(k+S)%M)+3]=150+V()*78}let J=new Di(c,M,M,fi);J.generateMipmaps=!0,J.wrapS=J.wrapT=ym,J.minFilter=Ei,J.magFilter=hm,J.anisotropy=Math.min(4,B.aniso),J.needsUpdate=!0,a.add(J),Q.grainMap={value:J};let K=KI();return a.add(K),Q.prefiltered={value:K},{textures:Q,release:x}}catch(M){throw x(),M}}function gl(R,B){let j=new Gm({map:Nm(f$(128,128,i=>pm(i,64,64,64,"173,177,201"))),transparent:!0,opacity:.27,depthWrite:!1}),a=D$(912),Q=new km;R.add(Q);let x=Array.from({length:[26,48,68,96][B.particles]},()=>{let i=new Am(j.clone());return Q.add(i),i.visible=!1,i}),M=0,c=0,e=null,V=0,J=new $m,K=new Float32Array(2*450*18),l=new mm(K,3);J.setAttribute("position",l);let k=new lm(J,new Ym({color:b$(1052956),transparent:!0,opacity:.56,side:C$,depthWrite:!1}));return k.frustumCulled=!1,R.add(k),{cloud:Q,snapshot(){return{i:M,stamp:c,prev:e,seg:V,pts:K.slice(),puffs:x.filter(i=>i.visible).map(i=>[i.position.clone(),i.scale.x,i.material.opacity])}},restore(i){i&&({i:M,stamp:c,prev:e,seg:V}=i,K.set(i.pts),l.needsUpdate=!0,x.forEach((m,S)=>{let s=i.puffs[S];m.visible=!!s,s&&(m.position.copy(s[0]),m.scale.setScalar(s[1]),m.material.opacity=s[2])}))},reset(){e=null,K.fill(0),l.needsUpdate=!0,x.forEach(i=>i.visible=!1)},step(i,m,S,s,F,Z,q){if(!(s<=0)){for(let N of x)N.visible&&(N.position.y+=s*.41,N.material.opacity*=Math.exp(-s*2.7),N.scale.addScalar(s*2.15),N.material.opacity<.01&&(N.visible=!1));if(c+=s,c>[.046,.024,.018,.012][B.particles]){c=0;let N=[];for(let o of[-1,1]){let U=m.x-Z*h(S)+q*o*m$(S),W=m.z+Z*m$(S)+q*o*h(S),H=F.at(i.s-Z).y+.024,X=u$((Math.abs(i.u)-9)/23)*i.wet,T=Math.abs(i.d)>.89*F.width&&Math.abs(i.u)>7;if(i.smoke>.1||X>.09||T){let G=x[M++%x.length];G.position.set(U,H+.22,W),G.scale.setScalar(.7+a()*.48),G.material.color.setRGB(T?.86:1,T?.68:1,T?.42:1),G.material.opacity=(T?.15:0)+i.smoke*(.22+a()*.22)*(1-i.wet*.65)+X*(.062+a()*.07+i.water*.19),G.visible=!0}if(o===-1&&i.u<4&&i.rpm>360&&i.time>0&&a()<.29){let G=x[M++%x.length];G.position.set(m.x-2.32*h(S)-.59*m$(S),H+.199,m.z+2.32*m$(S)-.59*h(S)),G.material.color.setRGB(.79,.82,.86),G.scale.setScalar(.122),G.material.opacity=.11,G.visible=!0}let O=I$(U-.1*m$(S),H,W-.1*h(S)),w=I$(U+.1*m$(S),H,W+.1*h(S));if(N.push([O,w]),e&&(i.smoke>.21||i.brake>.79&&i.u>13)){let[G,A]=e[o===1?1:0],l$=V++%900;for(let[y,b]of[G,A,w,G,w,O].entries())b.toArray(K,l$*18+y*3);l.needsUpdate=!0}}e=N}}}}}function vl(R,B,j){let a=[3500,6200,8600,11900][j.particles],Q=new $m,x=[],M=[],c=D$(19412);for(let K=0;K<a;K++){let l=[c()*27,c()*13,c()*27];x.push(...l,...l),M.push(0,1)}Q.setAttribute("position",new im(x,3)),Q.setAttribute("endPoint",new im(M,1));let e=I$(),V=new v$({transparent:!0,blending:am,depthWrite:!1,uniforms:{...B,velocity:{value:e}},vertexShader:`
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
 }`,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"}),J=new pi(Q,V);return J.frustumCulled=!1,J.renderOrder=3,R.add(J),{drops:J,update(K,l){e.set(K.u*h(l)+K.v*m$(l),0,-K.u*m$(l)+K.v*h(l)),Q.setDrawRange(0,2*Math.round(a*B.rain.value)),J.visible=B.rain.value>0&&B.shelter.value<.998}}}function rH(R,B,j,a,Q,x){j.outputColorSpace=vi;let M=new Tm,c=new um(54,1,.05,680),e=wI(M,a,x,Q.textures),V=null,J=new Map;M.add(c),M.matrixWorldAutoUpdate=!1;function K($){$.isMesh&&!$.material.transparent&&$.material.depthWrite&&$.material.colorWrite&&($.renderOrder=-2)}let l=vI(M,a),k=vl(M,e.U,a),i=gl(M,a),m=new cm(1,1),S=new um(43,3.79,.1,640),s=new cm(448,118),F=new um(43,2.14,.11,640),Z=new cm(240,112),q=new Tm,N=new wm(-1,1,1,-1,0,1);m.depthTexture=new Pm(1,1);let o=new L$,U=new L$,W=new L$,H=null,X,T,O=new Map;e.U.detail={value:a.carDetail};function w($,u){if(!O.has($)){let r=(Im[$].family?Fi:ei)(e.U,$,!0);r.root.visible=!1,M.add(r.root),r.root.traverse(E=>{K(E),(E.isSprite||E.isMesh&&(E.material.uniforms?.bodyPaint?.value||E.material.uniforms?.glass?.value||E.material.color?.r>.57))&&E.layers.enable(3)}),O.set($,r)}return O.get($)}let G=gI(a.water,x.textureSize),A={fineRain:{value:0},waterMap:{value:G.map},toBody:{value:new L$},exposure:{value:1},options:{value:new dm(a.aa,a.ao,a.bloom,0)},sunScreen:{value:I$()},aperture:{value:0},focal:{value:6},realism:e.U.realism,softLight:{value:null},halo:{value:null},history:{value:new L$},toGlass:{value:new L$},eye:{value:I$()},shutter:{value:0},focus:{value:1.28},cycle:{value:5.8},wetGlass:{value:0},airflow:{value:0},zbuf:{value:m.depthTexture},map:{value:m.texture},time:{value:0},vhs:{value:1},px:{value:new Sm},flash:{value:0},inside:{value:0},elapsed:{value:0}},l$=new lm(new sm(2,2),new v$({uniforms:A,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform mat4 history,toGlass,toBody;
 bool vehicle(vec2 uv,float z){
  vec4 q=toBody*vec4(uv*2.-1.,z*2.-1.,1.);
  return all(lessThan(abs(q.xyz-vec3(0.,.74,0.)*q.w),vec3(1.14,.86,2.64)*q.w));
 }
 uniform float shutter,focus,wetGlass,cycle,airflow;uniform vec3 eye;
 uniform sampler2D waterMap;uniform float fineRain;
 uniform sampler2D map,zbuf;uniform float vhs,time,flash,inside,elapsed;uniform vec2 px;
 varying vec2 v;
 ${kI}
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
  if(inside>0.&&wetGlass>.0&&depth>1.17){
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
  if(inside>0.&&depth>1.17){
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
 }`}));q.add(l$);let y=1,b=1,K$,H$=0,Z$=0,V$=!0,M$=0,E$=0,p=-1,n$=0,J$=0,t$=0,q$=null,k$=0,D={peekX:0,peekY:0,side:0,depth:0,bob:0,tilt:0,look:0,nod:0},o$={};function F$($,u,r,E){let $$=Math.max(1,Math.ceil(E*120)),g=E/$$,v=o$[$]||0,j$=D[$];for(let c$=0;c$<$$;c$++)v+=((u-j$)*r*r-1.42*r*v)*g,j$+=v*g;o$[$]=v,D[$]=j$}function R$(){G.sim.reset(),p=-1,J$=0,q$=null,k$=0,M$=E$=0;for(let $ in D)D[$]=0,o$[$]=0}function P($=1,u=0){b=$;let r=R.clientWidth||innerWidth,E=R.clientHeight||innerHeight;y=r/E;let $$=[.65,.8,1,1.15,1.25][a.scale],g=u?8294400:[167e4,256e4,42e5,675e4][a.preset],v=Math.min(u||Math.min(1.75,devicePixelRatio)*$$,Math.sqrt(g/(r*E)),x.textureSize/Math.max(r,E),x.buffer/Math.max(r,E),x.viewport[0]/r,x.viewport[1]/E);p=-2;let j$=Math.round(r*v),c$=Math.round(E*v);j.setSize(j$,c$,!1),m.setSize(j$,c$),c.aspect=y,c.updateProjectionMatrix(),A.px.value.set(1/j$,1/c$)}function C($){K$=$,e.route(K$),i.reset(),l.reset(),R$(),Z$=0,V$=!0}let Q$=new v$({transparent:!0,depthWrite:!1,side:C$,forceSinglePass:!0,uniforms:{opacity:{value:1}},vertexShader:`varying vec3 n,v; void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;
  }`,fragmentShader:`varying vec3 n,v; uniform float opacity;
  void main(){
   float edge=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float bars=step(.73,fract(gl_FragCoord.y*.25));
   gl_FragColor=vec4(mix(vec3(.015,.39,.61),vec3(.54,1.,1.),edge+.16*bars),
    opacity*(.145+.4*edge+.08*bars));
  }`}),g$=new Map;function h$($){if(g$.has($))return g$.get($);let{root:u}=(Im[$].family?Fi:ei)(e.U,$),r=new Set;u.traverse(E=>{E.material&&r.add(E.material),E.isSprite||E.isMesh&&E.material.transparent?E.visible=!1:E.isMesh&&(E.material=Q$)});for(let E of r)E.map?.dispose(),E.dispose();return M.add(u),u.visible=!1,g$.set($,u),u}let s$=0;function t($){if($==="KeyL")e.U.longBeam.value=1-e.U.longBeam.value;else{let u=$==="KeyZ"?-1:1;s$=s$===u?0:u}}function d($,u,r,E,$$=!1,g=null,v=null,j$=!1){H$+=E;let c$=!0;H||(c$?H=cI(e.U,A,j,a,x):(H.release(),H=null,A.softLight.value=A.halo.value=null),e.setRealism(c$),s.setSize(c$?704:448,c$?186:118),Z.setSize(c$?384:240,c$?180:112),p=-2);let B$=c$?H.sceneTarget:m;c$&&B$.setSize(m.width,m.height),A.zbuf.value=B$.depthTexture,A.map.value=B$.texture;let N$=K$.at($.s,$.d),e$=I$(N$.x,N$.y,N$.z),x$=N$.a+$.psi,G$=u.car,A$=!v&&!r&&u.cam===1,Y$=w(G$,c$);if(A$){let r$=c$?Im.length+G$:G$;if(!J.has(r$)){let W$=Zl(e.U,B,G$,c$);W$.bonnet.add(Y$.bonnet),W$.screen.material.map=s.texture,W$.sideMap.material.map=Z.texture,W$.root.traverse(K),M.add(W$.root),J.set(r$,W$)}V&&(V.root.visible=!1),V=J.get(r$)}Y$.root.position.copy(e$),Y$.root.rotation.order="YXZ",Y$.root.rotation.y=-x$,Y$.root.rotation.x=N$.g*m$($.psi),e.update($,e$,x$,H$,u.rain??.58,E,v),Y$.update($,$$,s$,H$),Y$.root.updateMatrixWorld(),e.footprint(Y$,$);let p$=e.U.daylight.value,tm=Qi($.u,$.v),Om=u$(tm/43),Jm=r?-1:u.cam,U$=Jm===0?u.chaseMotion??.3:u.motion??.8,z$=p!==Jm||Math.abs($.s-n$)>6||E<1e-4||E>.085,Hi=u$((tm-4)/35),qi=Hi*Hi*(3-2*Hi);J$=E===0?J$:z$?qi:S$(J$,qi,1-Math.exp(-E*3.1));let em=y<=1.1,Bm=u.rain??.58,Um=e.U.shelter.value,qm=Bm>.8?1.82:5.8,gm=$.time+(Bm>.8?1.41:1.66);q$!==null&&(Um<.96||Bm===0)&&(k$=gm-qm*.96,q$=null),q$===null&&Um>.96&&(gm-k$)%qm>=1.32&&(q$=gm-k$);let vm=q$??gm-k$,el=Bm>0?u$(vm%qm/1.32):1,Zi=(a.shake&&E>0?U$:0)*(19e-5*h($.rpm*H$*.1047)+Om*(43e-5*h(76*H$)+31e-5*m$(49*H$)+63e-5*h($.s*1.98)));if(c.up.set(0,1,0),c.clearViewOffset(),v){let r$=x$+v.yaw,W$=v.pitch,_$=v.dist,P$=e$.x+v.x*m$(x$)-v.z*h(x$),jm=e$.z+v.z*m$(x$)+v.x*h(x$);c.position.set(P$-_$*h(r$)*m$(W$),Math.max(e$.y+.09,e$.y+v.y+_$*h(W$)),jm+_$*m$(r$)*m$(W$)),c.fov=360/_*Math.atan(18/(Math.max(1,y)*v.mm)),c.lookAt(P$,e$.y+v.y,jm)}else if(r){c.fov=em?54:Math.max(31,Math.min(49,58/y));let r$=em?Math.max(6.4,4.7/y):Math.max(7.6,7.44/y+3.68),W$=.49+.038*h(H$*.4)+(u.orbit||0);if(u.orbit){let P$=Math.min(1,(K$.width-.41)/(r$*Math.max(.01,Math.abs(h(W$)))));c.fov=2*Math.atan(Math.tan(c.fov*_/360)/P$)*180/_,r$*=P$}c.position.set(-r$*h(W$),N$.y+1.23+.085*m$(H$*.4),r$*m$(W$)),c.lookAt(0,N$.y+(em?.54:.49),.41);let _$=u.studio||em?0:y<1.17?.115:.154;c.setViewOffset(R.width,R.height,-_$*R.width,(em?.035:-.1)*R.height,R.width,R.height)}else if(A$){let r$=(u.seat??0)/100,W$=K$.at($.s+Math.max(6,tm*.54)),_$=u$(.52*$.slip+.22*(W$.a-N$.a)-.065*h($.psi),-.38,.38);F$("side",u$(-$.ay*.0047,-.052,.052),10.7,E),F$("depth",u$($.ax*.004,-.046,.03),11,E);let P$=u$(($.heave-D.bob)*.42,-.009,.009);F$("bob",$.heave*.52-6e-4*Math.abs($.ay)+P$,15.4,E),F$("tilt",$.ay*.0041-$.roll*.105,10.5,E),F$("look",_$,10.9,E),F$("peekX",M$,25,E),F$("peekY",E$,25,E),F$("nod",u$($.ax*.003-$.pitch*.127-P$*.31,-.045,.032),10,E);let jm=I$(.348*m$(x$),(Im[G$].eye??1.142)+$.heave*.5,.348*h(x$));V.root.position.copy(e$).add(jm),V.root.rotation.set(N$.g*m$($.psi)+$.pitch*.63,-x$,$.roll*.49,"YXZ"),c.fov=(u.fov??63)+(y<1?14:0)+U$*J$*12.2,c.position.set(D.side*U$,r$+(D.bob+$.heave*.25)*U$,(u.reach??0)/100+D.depth*U$),A.eye.value.copy(c.position),c.position.applyQuaternion(V.root.quaternion).add(V.root.position),c.quaternion.copy(V.root.quaternion),c.rotateY(-D.look*(.7+.3*U$)*(y<1?.52:1)),c.rotateX(-.159-r$*.38+D.nod*U$+Zi),c.rotateZ(D.tilt*U$),c.rotateY(-D.peekX),c.rotateX(D.peekY),V.update($,D,el,u.music)}else{let r$=x$+$.slip*.74;Z$=V$||p!==Jm?r$:Z$+Math.atan2(h(r$-Z$),m$(r$-Z$))*(1-Math.exp(-E*6.7));let W$=Z$,_$=(em?8.12:6.68)+.73*J$*U$;c.fov=(em?70:y>2?47:54)+14*J$*U$,c.position.copy(e$).add(I$(-_$*h(W$),2.26-.26*J$*U$-N$.g*_$+Zi*3.8,_$*m$(W$)));let P$=K$.at($.s-_$),jm=(c.position.x-P$.x)*m$(P$.a)+(c.position.z-P$.z)*h(P$.a);jm=u$(jm,-K$.width+.42,K$.width-.42)-jm,c.position.x+=jm*m$(P$.a),c.position.z+=jm*h(P$.a);let oi=K$.at($.s+9,$.d*.76);c.lookAt(e$.x+.21*(oi.x-e$.x),e$.y+.82+N$.g*2,e$.z+.21*(oi.z-e$.z)),c.rotateZ(-$.roll*.37*U$+Zi)}if(V$=r,$.impact>.02&&!r){let r$=$.impact*U$;c.position.y+=(A$?.019:.046)*r$*h(H$*92),c.rotateZ(r$*.024*m$(H$*71))}c.updateProjectionMatrix(),c.updateMatrixWorld(),U.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),W.copy(U).invert(),A.history.value.multiplyMatrices(o,W),A.toBody.value.copy(Y$.root.matrixWorld).invert().multiply(W),o.copy(U),p=Jm,n$=$.s,A.shutter.value=z$||r||!a.blur||v?0:Math.min(1,(c$?.011:.0185)/E)*U$*u$((tm-3)/12),A.focus.value=A$?1.16:em?8.23:6.93,A$&&(V.root.updateMatrixWorld(),A.toGlass.value.copy(V.root.matrixWorld).invert().multiply(W)),A.wetGlass.value=Bm;let Vi=A.fineRain.value=Bm*(1-Um);Bm>0&&A$?G.render(j,$,vm,qm,Vi):Bm>0&&!r&&!v&&G.sim.active&&G.sim.run($.time,vm,qm,Vi,$.u,$.ay),A.cycle.value=qm,A.airflow.value=Om;let ni=Im[G$].wb*(Im[G$].frontShare??.541),Si=Im[G$].track[1]*.5;i.step($,e$,x$,r?0:E,K$,ni,Si),l.step($,e$,x$,r?0:E,K$,ni,Si,e.U.moisture.value*(1-Um)),i.cloud.updateMatrixWorld(),k.drops.visible=!1,t$++,V&&(V.root.visible=!1),O.forEach(r$=>r$.root.visible=!1),i.cloud.visible=!1;for(let r$ of g$.values())r$.visible=!1;if(c$){if(Y$.root.visible=!0,j$===!0){A$&&(V.root.visible=!0),k.update($,x$);return}e.shadows.render(j,M,e$,t$,z$),Y$.root.visible=!1,e.capture(j,e$,t$,z$||T!==K$||Math.abs(p$-X)>.22,b,r),X=p$,T=K$,Y$.root.visible=!A$,e.U.moisture.value>.001&&(z$||t$%[3,1,1,1][a.water]===0||v)&&e.reflect(j,c,N$.y,Math.min(x.textureSize,Math.round((y<1?.55:1)*[512,832,1152,1536][a.water])),N$.g,N$.a),Y$.root.visible=!1}else(Bm>0||z$||t$%3===0)&&e.reflect(j,c,N$.y,Math.round((y<1?302:576)*b)),A$||e.environment(j,e$);if(i.cloud.visible=!0,g&&!v&&Math.abs(g.s-$.s)<170){let r$=K$.at(g.s,g.d),W$=h$(G$);W$.position.set(r$.x,r$.y+.013,r$.z),W$.rotation.set(r$.g*m$(g.psi),-r$.a-g.psi,g.roll,"YXZ");let _$=W$.position.distanceTo(e$),P$=u$((W$.position.distanceTo(c.position)-1.9)/2.3);Q$.uniforms.opacity.value=P$*u$((_$-.72)/2.2)*u$((170-_$)/42),W$.visible=Q$.uniforms.opacity.value>.025,W$.visible&&W$.updateMatrixWorld()}A$?(S.position.copy(e$).add(I$(-1.75*h(x$),1.23,1.75*m$(x$))),S.rotation.set(-.062,-x$+_,0,"YXZ"),(a.reflections>0||z$||t$%2===0)&&(j.setRenderTarget(s),j.render(M,S)),(y>1.16||D.peekX>.17)&&(a.reflections>1||z$||t$%2===1)&&(F.position.copy(e$).add(I$(1.05*m$(x$),1.035,1.05*h(x$))),F.rotation.set(-.12,-x$+_+.155,0,"YXZ"),j.setRenderTarget(Z),j.render(M,F)),V.root.visible=!0):Y$.root.visible=!0,k.update($,x$),j.setRenderTarget(B$),j.render(M,c),a.bloom&&H.apply(W,c);let di=a.auto?Math.min(1.56,1.07-.096*p$+e.U.shelter.value*.46):1;v?A.exposure.value=di*Math.pow(2,v.ev):A.exposure.value=S$(A.exposure.value,di,E===0?1:1-Math.exp(-E*2.8)),A.aperture.value=v?v.blur:r&&a.dof?.47:0,A.focal.value=v?v.focus:c.position.distanceTo(e$);let Vm=A.sunScreen.value;Vm.copy(c.position).addScaledVector(e.U.solar.value,500).project(c);let al=Vm.z<1&&Vm.z>0?e.U.sunRGB.value.x:0;Vm.set(.5+.5*Vm.x,.5+.5*Vm.y,al),A.inside.value=A$?2*.988*Math.tan(c.fov*Math.PI/360):0,A.elapsed.value=vm,A.vhs.value=u.styleMode?0:u.vhs,A.time.value=H$,A.flash.value=$.flash,j$==="test"?j.setRenderTarget(s):j.setRenderTarget(null),j.render(q,N),j.setRenderTarget(null)}let Y=new II,z=new Sm;function i$($,u,r=!1){if(!V?.root.visible)return!1;let E=R.getBoundingClientRect();z.set(2*($-E.left)/E.width-1,1-2*(u-E.top)/E.height),Y.setFromCamera(z,c);let $$=Y.intersectObject(V.deckFace,!1)[0];if(!$$)return!1;if(!r)return!0;let g=Y.intersectObject(V.mount,!0)[0];return!g||g.distance>=$$.distance?$$.uv:!1}function L(){let $=new Set;function u(r){r.geometry&&!r.isSprite&&$.add(r.geometry),r.material&&($.add(r.material),r.material.map&&!r.material.map.isRenderTargetTexture&&$.add(r.material.map))}Q$.dispose(),e.dispose(),M.traverse(u),q.traverse(u);for(let r of O.values())r.bonnet.traverse(u);for(let r of $)r.dispose();G.dispose(),H?.release(),Q.release(),m.dispose(),s.dispose(),Z.dispose(),O.clear(),J.clear()}function n(){return{glass:G.sim.snapshot(),trace:i.snapshot(),t:H$,yawCam:Z$,wasMenu:V$,peekX:M$,peekY:E$,lens:J$,frame:t$,heldWipe:q$,timeShift:k$,head:{...D},dv:{...o$}}}function I($){({t:H$,yawCam:Z$,wasMenu:V$,peekX:M$,peekY:E$,lens:J$,frame:t$,heldWipe:q$,timeShift:k$}=$),G.sim.restore($.glass),i.restore($.trace),Object.assign(D,$.head),Object.assign(o$,$.dv),p=-2}return P(),{weather:e.weather,snapshot:n,restore:I,renderer:j,scene:M,camera:c,quadScene:q,flat:N,dispose:L,settings:a,lights:t,draw:d,resize:P,route:C,onStereo:i$,peek($,u){M$=u$($,-.71,.71),E$=u$(u,-.25,.126)},reset(){i.reset(),l.reset(),R$(),V$=!0}}}export{Ul as a,rH as b};
