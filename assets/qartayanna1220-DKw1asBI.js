import{at as Kt,as as Jt,s as ea,a9 as ta,G as Xe,k as be,aj as aa,M as Ve,t as ra,P as Nt,V as se,B as Et,f as Ue,a3 as Lt,af as kt,aX as It,Y as Ut,ah as Bt,ai as Ft,g as Rt,j as ia,a7 as oa,x as na,W as la,D as tt,l as qt,an as sa,F as mt,bk as fa,a6 as ua}from"./shadow-tiles-DNMqI4vq.js";function ca(t,r="Volver al presente"){let a=typeof t?.timePrompt=="function",i=a?"timePrompt":"prompt",e=!1,o=!1,n=!1,l;function s(f){if(!(n||f===e)){if(e=f,f){let c=()=>{l===c&&(o=!0)};l=c}else l=void 0;t?.[i]?.(f?r:null,l)}}return{offer:s,interact(){a||l?.()},wantsReturn:()=>o,dispose(){s(!1),n=!0,o=!1}}}var pt=Object.freeze({height:60,speed:15});function ha(t,r){return t.mode==="car"?Math.abs(t.speed)>=pt.speed:t.mode==="flight"&&t.y-r(t.x,t.z)>=pt.height}function da(t,r,a=42){let i=[t,...r].filter(Boolean);return(e,o)=>{let n=a*a,l=null;for(let s of i)if(s.contiene?.(e,o))return s.title;for(let s of i){let f=s.x-e,c=s.z-o,h=f*f+c*c;h<n&&(n=h,l=s.title)}return l}}var te=Uint8Array,ke=Uint16Array,ma=Int32Array,Pt=new te([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ot=new te([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pa=new te([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ct=function(t,r){for(var a=new ke(31),i=0;i<31;++i)a[i]=r+=1<<t[i-1];for(var e=new ma(a[30]),i=1;i<30;++i)for(var o=a[i];o<a[i+1];++o)e[o]=o-a[i]<<5|i;return{b:a,r:e}},Tt=Ct(Pt,2),jt=Tt.b,va=Tt.r;jt[28]=258,va[258]=28;var ga=Ct(Ot,0),ba=ga.b,Wt=new ke(32768);for(O=0;O<32768;++O)ue=(O&43690)>>1|(O&21845)<<1,ue=(ue&52428)>>2|(ue&13107)<<2,ue=(ue&61680)>>4|(ue&3855)<<4,Wt[O]=((ue&65280)>>8|(ue&255)<<8)>>1;var ue,O,Ie=(function(t,r,a){for(var i=t.length,e=0,o=new ke(r);e<i;++e)t[e]&&++o[t[e]-1];var n=new ke(r);for(e=1;e<r;++e)n[e]=n[e-1]+o[e-1]<<1;var l;{l=new ke(1<<r);var s=15-r;for(e=0;e<i;++e)if(t[e])for(var f=e<<4|t[e],c=r-t[e],h=n[t[e]-1]++<<c,d=h|(1<<c)-1;h<=d;++h)l[Wt[h]>>s]=f}return l}),Fe=new te(288);for(O=0;O<144;++O)Fe[O]=8;var O;for(O=144;O<256;++O)Fe[O]=9;var O;for(O=256;O<280;++O)Fe[O]=7;var O;for(O=280;O<288;++O)Fe[O]=8;var O,Gt=new te(32);for(O=0;O<32;++O)Gt[O]=5;var O,xa=Ie(Fe,9),Ma=Ie(Gt,5),Ye=function(t){for(var r=t[0],a=1;a<t.length;++a)t[a]>r&&(r=t[a]);return r},oe=function(t,r,a){var i=r/8|0;return(t[i]|t[i+1]<<8)>>(r&7)&a},Ze=function(t,r){var a=r/8|0;return(t[a]|t[a+1]<<8|t[a+2]<<16)>>(r&7)},ya=function(t){return(t+7)/8|0},wa=function(t,r,a){return(a==null||a>t.length)&&(a=t.length),new te(t.subarray(r,a))},Aa=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ne=function(t,r,a){var i=new Error(r||Aa[t]);if(i.code=t,Error.captureStackTrace&&Error.captureStackTrace(i,ne),!a)throw i;return i},Da=function(t,r,a,i){var e=t.length,o=0,n=e*8,l=!a,s=r.i,f=l||s!=2,c=r.f||0,h=r.p||0,d=r.b||0,p=r.l,A=r.d,b=r.m,y=r.n;if(!e||c&&!p)return l?new te(0):a.subarray(0,r.b||0);l&&(a=new te(e*3));var u=function(de){var ht=a.length;if(de>ht){var dt=new te(Math.max(ht*2,de));dt.set(a),a=dt}};do{if(!p){c=oe(t,h,1);var v=oe(t,h+1,3);if(h+=3,v)if(v==1)p=xa,A=Ma,b=9,y=5;else if(v==2){var x=oe(t,h,31)+257,w=oe(t,h+10,15)+4,D=x+oe(t,h+5,31)+1;h+=14;for(var M=new te(D),m=new te(19),g=0;g<w;++g)m[pa[g]]=oe(t,h+g*3,7);h+=w*3;for(var S=Ye(m),F=(1<<S)-1,I=Ie(m,S),g=0;g<D;){var B=I[oe(t,h,F)];h+=B&15;var z=B>>4;if(z<16)M[g++]=z;else{var q=0,N=0;for(z==16?(N=3+oe(t,h,3),h+=2,q=M[g-1]):z==17?(N=3+oe(t,h,7),h+=3):z==18&&(N=11+oe(t,h,127),h+=7);N--;)M[g++]=q}}var k=M.subarray(0,x),U=M.subarray(x);b=Ye(k),y=Ye(U),p=Ie(k,b),A=Ie(U,y)}else ne(1);else{var z=ya(h)+4,E=t[z-4]|t[z-3]<<8,L=z+E;if(L>e){ne(0);break}f&&u(d+E),a.set(t.subarray(z,Math.min(L,z+a.length-d)),d),r.b=d+=E,r.p=h=L*8,r.f=c;continue}if(h>n){ne(0);break}}f&&u(d+131072);for(var W=(1<<b)-1,Q=(1<<y)-1,C=h;;C=h){var q=p[Ze(t,h)&W],H=q>>4;if(h+=q&15,h>n){ne(0);break}if(q||ne(2),H<256)a[d++]=H;else if(H==256){C=h,p=null;break}else{var Z=H-254;if(H>264){var g=H-257,V=Pt[g];Z=oe(t,h,(1<<V)-1)+jt[g],h+=V}var re=A[Ze(t,h)&Q],he=re>>4;re||ne(3),h+=re&15;var U=ba[he];if(he>3){var V=Ot[he];U+=Ze(t,h)&(1<<V)-1,h+=V}if(h>n){ne(0);break}f&&u(d+131072);var fe=d+Z;if(d<U){var R=o-U,G=Math.min(U,fe);for(R+d<0&&ne(3);d<G;++d)a[d]=i[R+d]}for(;d<fe;++d)a[d]=a[d-U]}}r.l=p,r.p=C,r.b=d,r.f=c,p&&(c=1,r.m=b,r.d=A,r.n=y)}while(!c&&(f||d<a.length));return d!=a.length&&l?wa(a,0,d):a.subarray(0,d)},Sa=new te(0),za=function(t){(t[0]!=31||t[1]!=139||t[2]!=8)&&ne(6,"invalid gzip data");var r=t[3],a=10;r&4&&(a+=(t[10]|t[11]<<8)+2);for(var i=(r>>3&1)+(r>>4&1);i>0;i-=!t[a++]);return a+(r&2)},Na=function(t){var r=t.length;return(t[r-4]|t[r-3]<<8|t[r-2]<<16|t[r-1]<<24)>>>0};function Ea(t,r){var a=za(t),i=t.length-a-8,e=Na(t);return(i<0||e>i*1032)&&ne(6,"invalid gzip data"),Da(t.subarray(a,-8),{i:2},new te(e),r)}var La=typeof TextDecoder<"u"&&new TextDecoder,ka=0;try{La.decode(Sa,{stream:!0}),ka=1}catch{}var Ia=[null,Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array,Int32Array,Float32Array,Float64Array],Ua=t=>Math.ceil(t/8)*8,Ba=new Uint8Array(Uint16Array.of(1).buffer)[0]===1;function qe(t){if(typeof t!="string"||!/^([A-Z][A-Z0-9_]{3})$/.test(t))throw Error("Etiqueta MBN1 incorrecta");return t.charCodeAt(0)+t.charCodeAt(1)*256+t.charCodeAt(2)*65536+t.charCodeAt(3)*16777216}var Fa=t=>String.fromCharCode(t&255,t>>>8&255,t>>>16&255,t>>>24);function Ra(t,r){if(!Ba)throw Error("Se requiere una plataforma little endian");let a=t instanceof ArrayBuffer?new Uint8Array(t):t;if(!(a instanceof Uint8Array)||a.byteLength<16)throw Error("Paquete MBN1 incompleto");a.byteOffset%8&&(a=new Uint8Array(a));let{buffer:i,byteOffset:e,byteLength:o}=a,n=new Uint32Array(i,e,4);if(n[0]!==qe("MGEO")&&n[0]!==qe("MBN1")||n[1]!==qe(r))throw Error("Formato o perfil MBN1 incompatible");let l=n[3];if(n[2]!==o||l>4096||16+16*l>o)throw Error("Longitud o directorio MBN1 incorrecto");let s=new Uint32Array(i,e+16,4*l),f=16+16*l,c=Object.create(null);for(let h=0;h<s.length;h+=4){let d=Fa(s[h]),p=Ia[s[h+1]],A=s[h+2];if(!p||d in c||s[h+3]!==f||qe(d)!==s[h])throw Error("Columna MBN1 inválida o duplicada");let b=f+p.BYTES_PER_ELEMENT*A;if(b>o)throw Error("Columna MBN1 incompleta");c[d]=new p(i,e+f,A),f=Ua(b)}if(f!==o)throw Error("Sobran o faltan bytes en MBN1");return c}var qa={flags:["FLAG",5],guards:["GUAR",5],topPath:["WALL",5],smokeSources:["SMOK",4],crowds:["CROD",4],moorings:["MOOR",5]};function $(t,r,a,i){let e=t[r];if(!(e instanceof a)||i!==void 0&&e.length!==i)throw Error("Columna GEO1 incorrecta · "+r);return e}function Pa(t,r){let a={};for(let i of Object.keys(r)){let[e,o]=qa[i],n=$(t,e,Float64Array),l=n.length/o;if(!Number.isInteger(l)||!n.every(Number.isFinite))throw Error("Referencias de escena incorrectas");a[i]=Array.from({length:l},(s,f)=>{let c=Array.from({length:o},(h,d)=>n[f+d*l]);if(i==="flags")return{a:c.slice(0,3),size:c[3],color:c[4]};if(i==="moorings"){if(c[4]!==0&&c[4]!==1)throw Error("Bandera de amarre incorrecta");c[4]=!!c[4]}return c})}return a}function Oa(t,r){let a=Ra(t,"GEO1"),i=new TextDecoder("utf-8",{fatal:!0});if(i.decode($(a,"FORM",Uint8Array))!==r)throw Error("Versión de ciudad precalculada incompatible");let e=$(a,"VLEN",Uint32Array).length;$(a,"ILEN",Uint32Array,e),$(a,"LEVL",Int8Array,e),$(a,"SCAL",Uint32Array,e);for(let c of["BNDX","BNDY","BNDZ","BNDR"])$(a,c,Float64Array,e);let o=i.decode($(a,"NAME",Uint8Array)),n=e||o?o.split("\0"):[];if(n.length!==e)throw Error("Número incorrecto de nombres GEO1");let l=0,s=0,f=0;for(let c=0;c<e;c++){let h=a.VLEN[c],d=a.ILEN[c];if(!h||!d||d%3||a.BNDR[c]<0||!Number.isFinite(a.BNDX[c]+a.BNDY[c]+a.BNDZ[c]+a.BNDR[c]))throw Error("Sector GEO1 inválido");l+=h,h<65535?s+=d:f+=d}for(let c of["DPX_","DPY_","DPZ_"])$(a,c,Int16Array,l);return $(a,"NORM",Int8Array,3*l),$(a,"RGBA",Uint8Array,4*l),$(a,"AOCC",Uint8Array,l),$(a,"DI16",Uint16Array,s),$(a,"DI32",Uint32Array,f),{c:a,names:n,nv:l,n16:s,n32:f}}function Qe(t){let r=Math.abs(t);return Math.sign(t)*(r<=20480?r/64:r<=25280?320+(r-20480)/4:1520+(r-25280))}function vt(t,r,a,i,e,o){let n=0;for(let l=a;l<a+i;l++){if(n=(n+r[l]&o)>>>0,n>=e)throw Error("Índice fuera de la malla GEO1");t[l]=n}}function gt(t,r,a,i={}){let{c:e,names:o,nv:n,n16:l,n32:s}=Oa(r,a),f=Pa(e,i),c=new ArrayBuffer(20*n+4*s+2*l),h=new Float32Array(c,0,3*n),d=new Int8Array(c,12*n,3*n),p=new Uint8Array(c,15*n,4*n),A=new Uint8Array(c,19*n,n),b=new Uint32Array(c,20*n,s),y=new Uint16Array(c,20*n+4*s,l);d.set(e.NORM),p.set(e.RGBA),A.set(e.AOCC);let{DPX_:u,DPY_:v,DPZ_:x}=e,w=0,D=0,M=0;for(let m=0;m<o.length;m++){let g=e.VLEN[m],S=e.ILEN[m],F=e.SCAL[m],I=e.BNDX[m],B=e.BNDY[m],z=e.BNDZ[m],q=0,N=0,k=0;for(let U=w,E=3*w;U<w+g;U++,E+=3)q=q+u[U]<<16>>16,N=N+v[U]<<16>>16,k=k+x[U]<<16>>16,F?(h[E]=I+q/F,h[E+1]=B+N/F,h[E+2]=z+k/F):(h[E]=Qe(q),h[E+1]=Qe(N),h[E+2]=Qe(k));g<65535?(vt(y,e.DI16,D,S,g,65535),D+=S):(vt(b,e.DI32,M,S,g,-1),M+=S),w+=g}w=D=M=0;for(let m=0;m<o.length;m++){let g=e.VLEN[m],S=e.ILEN[m],F=e.LEVL[m],I=(N,k,U=!0)=>new Ue(N.subarray(w*k,(w+g)*k),k,U),B=new Et;B.setAttribute("position",I(h,3,!1)),B.setAttribute("normal",I(d,3)),B.setAttribute("pigment",I(p,4)),B.setAttribute("ao",I(A,1));let z;g<65535?(z=y.subarray(D,D+S),D+=S):(z=b.subarray(M,M+S),M+=S),B.setIndex(new Ue(z,1)),B.boundingSphere=new Lt(new se(e.BNDX[m],e.BNDY[m],e.BNDZ[m]),e.BNDR[m]+.9);let q=new Ve(B,t.mainMat);q.name=o[m],q.userData.baked=!0,F<0?q.userData.terrain=!0:q.userData.detail=F,F>0&&t.details.push(q),t.staticWorld.add(q),w+=g}for(let[m,g]of Object.entries(i)){g.length=0;for(let S of f[m])g.push(S)}return o.length}var J=Math.PI,Be=2*J,ae=(t,r=0,a=1)=>t<r?r:t>a?a:t,le=(t,r,a)=>t+(r-t)*a,ve=(t,r,a)=>(a=ae((a-t)/(r-t)),a*a*(3-2*a));function Re(t){let r=t|0,a=()=>(r=Math.imul(r,1664525)+1013904223|0,(r>>>0)/4294967296),i=(e=0,o=1)=>e+(o-e)*a();return i.pick=e=>e[Math.floor(a()*e.length)],i.int=(e,o)=>e+Math.floor(a()*(o-e+1)),i}function Pe(t,r){let a=Math.imul(t,1597334677)^Math.imul(r,3812015801);return a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035),((a^a>>>16)>>>0)/4294967296}function $e(t,r,a,i){a=ae(a,0,r-1.00001),i=ae(i,0,r-1.00001);let e=Math.floor(a),o=Math.floor(i),n=e+o*r;return le(le(t[n],t[n+1],a-e),le(t[n+r],t[n+r+1],a-e),i-o)}function Y(t,r){return Math.min((t>>16)*r,255)<<16|Math.min((t>>8&255)*r,255)<<8|Math.min((t&255)*r,255)|0}var _e=[-249.2,-95.5],He=[-214.2,-95.5],st=-Math.atan2(He[1]-_e[1],He[0]-_e[0]),bt=Math.cos(st),xt=Math.sin(st),ye=(_e[0]+He[0])/2,we=(_e[1]+He[1])/2,Vt=Object.freeze({x:ye,z:we,yaw:st,level:1.25,halfSpan:11,end:15,halfWidth:1.38,quayWidth:1.95,bays:6,railInset:.075,railHeight:.548,curbInset:.15,curbHeight:.409});function ft(t,r){return[bt*(t-ye)-xt*(r-we),xt*(t-ye)+bt*(r-we)]}function Ca(t,r,a=4.5){if(Math.abs(t-ye)>50||Math.abs(r-we)>20)return!1;let[i,e]=ft(t,r);return i>-45&&i<37&&Math.abs(e)<a}function Ta(t,r){let{end:a,halfSpan:i,quayWidth:e,halfWidth:o,level:n}=Vt;if(Math.abs(t-ye)>a+2||Math.abs(r-we)>8)return-1/0;let[l,s]=ft(t,r),f=Math.abs(l);return f<=a&&Math.abs(s)<=(f>=i?e:o)?n:-1/0}function ja(t,r){let{end:a,halfSpan:i,quayWidth:e,halfWidth:o,level:n,railInset:l,railHeight:s,curbInset:f,curbHeight:c}=Vt;if(Math.abs(t-ye)>a+2||Math.abs(r-we)>8)return-1/0;let[h,d]=ft(t,r),p=Math.abs(h),A=Math.abs(d);return p<=i&&Math.abs(A-o+l)<=.057?n+s:p>=i&&p<=a&&Math.abs(A-e+f)<=.198?n+c:-1/0}var xe=2,ut={west:-606,north:-704,width:3264,height:2624,step:.5},at=16**2,_t=ut.width/16,Le=_t*(ut.height/16),Wa=(t,r)=>(r>>4)*_t+(t>>4),Ga=(t,r,a)=>Le+(t-1)*at+(a&15)*16+(r&15);function Va(t,r,a,{puente:i=!0}={}){let e=new Uint16Array(t),{west:o,north:n,width:l,height:s,step:f}=ut;if(e.length<Le||(e.length-Le)%at!==0||Math.max(...e.subarray(0,Le))*at+Le!==e.length)throw new Error("Índice de colisiones incompatible");let c=(u,v)=>{let x=u/xe,w=v/xe;return(i?Math.max(r(x,w),Ta(x,w)):r(x,w))*xe};function h(u,v,x){return!Number.isFinite(u)||!Number.isFinite(v)?0:c(u,v)}function d(u,v){return!(u>=o&&v>=n&&u<o+l*f&&v<n+s*f)}function p(u,v,x){let w=Math.floor((u-o)/f),D=Math.floor((v-n)/f),M=e[Wa(w,D)],m=M?e[Ga(M,w,D)]:0;return x<.1&&m===0?1/0:Math.max(x,m/64,i?ja(u/xe,v/xe)*xe:-1/0)}function A(u,v){if(d(u,v))return 1/0;let x=c(u,v);return Math.max(p(u,v,x),a?.(u,v,x)??x)}function b(u,v){if(d(u,v))return!0;let x=c(u,v),w=a?.(u,v,x)??p(u,v,x);return w===1/0||w-x>.51}function y(u,v,x=0){if(!Number.isFinite(u+v+x)||x>32||b(u,v))return!0;if(x<=.04)return!1;let w=x+.11,D=w*w,M=Math.floor((u-w-o)/f),m=Math.floor((u+w-o)/f),g=Math.floor((v-w-n)/f),S=Math.floor((v+w-n)/f);if(M<0||g<0||m>=l||S>=s)return!0;for(let F=g;F<=S;F++){let I=n+(F+.5)*f-v;for(let B=M;B<=m;B++){let z=o+(B+.5)*f-u;if(!(z*z+I*I>D)&&b(u+z,v+I))return!0}}return!1}return{groundAt:h,solidAt:A,blocked:y}}var _a;function Ha(t){if(t.byteLength!==2*(1025**2+513**2))throw Error("Relieve incompatible");function r(e,o){for(let n=0;n<e.length;n+=o)for(let l=n+1;l<n+o;l++)e[l]+=e[l-1];return e}let a=r(new Int16Array(t,0,1025*1025),1025),i=r(new Int16Array(t,1025*1025*2),513);return{fine:a,far:i,ground:(e,o)=>Xa(a,i,e,o),pixels:()=>Ht(a)}}function Xa(t,r,a,i){let e=Math.max(Math.abs(a),Math.abs(i));if(e<=566)return $e(t,1025,a*.8+512,i*.8+512)/32;let o=$e(r,513,a/25+256,i/25+256)/32;return e<640&&(o=le($e(t,1025,a*.8+512,i*.8+512)/32,o,ve(566,640,e))),o}function Ht(t=_a){let r=new Uint8Array(2101250);for(let a=0;a<t.length;a++){let i=t[a]+128;r[a*2]=ae(i,0,255),r[a*2+1]=ae(Math.round(-i/2),0,255)}return r}var Ya=37.602,Ne=Math.PI/180,Me=[[0,6.42,"La bahía al alba"],[1,7.65,"Cerco por mar"],[1.69,8.48,"Salida de Magón"],[2.28,9.78,"Primer asalto"],[2.76,11.44,"Repliegue romano"],[3.08,12.5,"Vadeo del Almarjal"],[4.16,14.55,"Apertura de la puerta"],[4.73,15.46,"Avance por la ciudad"],[5.26,16.9,"Rendición de Magón"],[5.85,18.16,"Guardia al anochecer"],[6,18.53,"Crepúsculo"]];function Za(t){let r=ae(Number.isFinite(t)?t:0,0,6),a=0;for(;a<Me.length-2&&r>=Me[a+1][0];)a++;let[i,e,o]=Me[a],[n,l]=Me[a+1],s=le(e,l,(r-i)/(n-i)),f=Math.round(s*60);return{hora:s,fase:r>=5.9999?Me.at(-1)[2]:o,index:r>=5.9999?Me.length-1:a,etiqueta:String(Math.floor(f/60)).padStart(2,"0")+":"+String(f%60).padStart(2,"0")}}function Xt(t,r=0,a=Ya){let i=(t-12)*15*Ne,e=a*Ne,o=r*Ne,{sin:n,cos:l,atan2:s,asin:f}=Math,c=-l(o)*n(i),h=l(e)*n(o)-n(e)*l(o)*l(i),d=n(e)*n(o)+l(e)*l(o)*l(i),p=f(ae(d,-1,1))/Ne,A=(s(c,h)/Ne+360)%360;return{este:c,norte:h,arriba:d,azimut:A,altura:p}}function Qa(t,r,a=Za(r).hora,i=0){let e=Xt(a,i),o=ve(14,18.2,a),n=ve(3.5,-5.7,e.altura),l=1-ve(5,37,e.altura),s=1-ve(6.6,8.4,a),f=ve(-.4,2.1,e.altura)*le(.53,1,ve(0,21,e.altura));t.warm.value=l,t.late.value=o,t.sunDir.value.set(e.este,e.arriba,-e.norte),t.skySun.value.copy(t.sunDir.value),t.sunLight.value.set(1+.22*l,1-.092*l-.068*o,.96-.251*l-.04*o).multiplyScalar(f),t.skyLight.value.set(.916-.12*o+.13*s,.987-.054*l-.09*o+.067*s,1.109-.07*o+.015*s).multiplyScalar(1-.42*n),t.zenith.value.set(.088+.107*l+.094*o,.41+.042*l-.164*o,.68-.06*l-.18*o).multiplyScalar(1-.56*n),t.horizon.value.set(.71+.242*l,.83-.03*l-.19*o,.881-.12*l-.218*o-.085*s).multiplyScalar(1-.39*n)}var ct=`
precision highp float;
uniform float time, warm, late, stage, mirrored, unitScale;
uniform vec3 sunDir, skySun, sunLight, skyLight, horizon, zenith;
uniform sampler2D detailMap;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
vec3 fogColor(vec3 ray) {
  float s=max(0.,dot(ray,skySun));
  vec3 base=mix(horizon,vec3(1.,.782,.545),(.15+.39*warm)*s*s*s*s);
  float dawn=1.-smoothstep(.0,.82,stage);
  return mix(base,mix(vec3(.706,.784,.85),vec3(1.,.689,.468),pow(s,9.)),dawn);
}
float fogLevel(float d,float y){
  float air=mix(.00064,.00041,smoothstep(0.,160.,y));
  float mist=(.68+.12*warm)*(1.-exp(-d*air));
  return min(1.,mist+smoothstep(410.,4300.,d)*.57);
}
vec3 fog(vec3 col,vec3 pos) {
  vec3 inc=pos-cameraPosition/unitScale;
  float d=length(inc);
  float m=smoothstep(530.,2860.,d);
  col=mix(col,vec3(.152,.299,.439),m*.87);
  return mix(col,fogColor(normalize(inc)),fogLevel(d,pos.y));
}
vec3 grade(vec3 col){
  col=col*(1.105)-.04;
  // Transición suave de las altas luces hacia el marfil.
  vec3 v=max(col-.83,vec3(0));
  return clamp(min(col,vec3(.83))+.17*(1.-exp(-v*5.9)),0.,1.);
}
`,$a=`
varying vec3 ray;
void main(){
  ray=position;
  gl_Position=(projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.)).xyww;
}
`,Ka=ct+`
varying vec3 ray;
void main(){
  vec3 d=normalize(ray);
  float ht=max(0.,d.y);
  float sunD=max(0.,dot(d,skySun));
  float disk=smoothstep(-.005,.004,skySun.y);
  float g=pow(sunD,9.);
  float dawn=1.-smoothstep(.0,.82,stage);
  vec3 col=mix(fogColor(d),zenith,1.-exp(-ht*(4.44+2.6*dawn)));
  float clouds=0.;
  if(ht>.008) {
    vec2 p=d.xz/(ht+.046);
    vec2 wind=vec2(time*.00038,0.);
    vec2 uv=vec2(.14,.126)*p+wind;
    uv+=(texture2D(detailMap,uv*.42+.25).gg-.5)*.064;
    vec3 n=texture2D(detailMap,uv*.65).rgb;
    float density=n.x*.65+texture2D(detailMap,uv+vec2(.5,.223)).r*.27+n.y*.08;
    float c=smoothstep(.486,.69,density)*smoothstep(.005,.126,ht);
    float c2=smoothstep(.45,.7,texture2D(detailMap,vec2(p.x*.031,p.y*.19)+wind).r)*.35;
    clouds=sat(c+c2)*smoothstep(.0,.09,ht);
    vec3 wh=mix(vec3(1.,.96,.89),vec3(.67,.69,.74),smoothstep(.51,.694,density));
    col=mix(col,wh*min(max(.63*skyLight,sunLight),vec3(1.09,1.,1.)),clouds*.84);
  }
  col+=vec3(.305,.14,.065)*g*(.26+warm*.325);
  col+=vec3(.313,.156,.105)*pow(sunD,109.);
  col+=vec3(.385,.22,.123)*pow(sunD,944.);
  col+=vec3(.56,.45,.32)*disk*pow(sunD,3020.);
  col=mix(col,vec3(1.,1.,.92),disk*smoothstep(.999979,.999996,sunD));
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}
`,Ja=`
attribute vec4 pigment;
attribute float ao;varying float vAO;
varying vec3 vWorld,vNormal,vPigment;
varying vec4 vShadow;
varying float vSurface;
uniform mat4 shadeMatrix;
uniform float time,stage,unitScale;
#ifdef MOVE
attribute vec3 motion;
#endif
#ifdef INFANTRY
attribute vec3 march;
#endif
void main(){
  vec3 p=position;
  vec3 n=normal;
  #ifdef MOVE
    #if defined(PENNANT)
      float k=motion.x;
      float wave=sin(time*3.27+motion.y-k*4.3)+.36*sin(time*6.3+motion.y+k*6.);
      p+=vec3(.15*wave,.075*wave,.345*wave)*k;
    #elif defined(SHIP)
      float k=motion.x;
      if(k>0.0){
        p.z+=k*(sin(time*1.6+p.x*.39+motion.z)*.118+sin(time*3.2+p.y*.41)*.055);
        p.y+=k*sin(time*1.61+p.x*.66)*.045;
      }else if(k<0.0){
        float t=time*1.94+motion.y;
        p.z+=k*.84*sin(t);
        p.y+=k*.37*cos(t);
        p.x+=sign(p.x)*k*.19*sin(t);
      }
    #elif defined(BIRD)
      p.y+=motion.x*sin(time*4.63+motion.y);
    #elif defined(INFANTRY)
      float ph=6.9*time+march.x;
      float amp=march.y;
      p.y+=amp*(abs(sin(ph))*.033+max(0.,sin(ph)*motion.y)*motion.x*.116);
      p.z+=amp*motion.x*motion.y*.196*cos(ph);
      p.x+=.014*sin(time*1.2+march.x)*motion.z;
    #endif
  #endif
  #ifdef USE_INSTANCING
    p=(instanceMatrix*vec4(p,1.)).xyz;
    n=mat3(instanceMatrix)*n;
  #endif
  vec4 world=modelMatrix*vec4(p,1.);
  vWorld=world.xyz/unitScale; vNormal=mat3(modelMatrix)*n;
  vPigment=pigment.rgb;vAO=ao;
  #ifdef INFANTRY
    vPigment*=march.z;
  #endif
  vSurface=pigment.a*255.;
  vShadow=shadeMatrix*vec4(vWorld,1.);
  gl_Position=projectionMatrix*viewMatrix*world;
}
`,er=ct+`
varying float vAO;
uniform sampler2D shade;
#ifdef LOSAS
uniform sampler2D caliza,ripples;
#endif
uniform float texel;
uniform vec3 shadowDir;
varying vec4 vShadow;
varying vec3 vWorld,vNormal,vPigment;
varying float vSurface;
float shadowAt(vec3 q,vec2 off){
  return step(q.z,texture2D(shade,q.xy+off*texel).r);
}
float visibility(vec3 n){
  #ifdef SHARED_RENDERER
    return 1.;
  #endif
  vec3 q=vShadow.xyz*.5+.5;
  float edge=smoothstep(.0,.055,min(min(1.-q.x,q.x),min(1.-q.y,q.y)));
  if(edge<=0.||q.z>1.)return 1.;
  float mu=dot(n,shadowDir);
  q.z-=(.49+1.43*(1.-max(0.,mu)))*texel;
  float s=shadowAt(q,vec2(0.))*.28;
  s+=shadowAt(q,vec2(.84,.34))*.18;
  s+=shadowAt(q,vec2(.34,-.84))*.18;
  s+=shadowAt(q,vec2(-.84,-.34))*.18;
  s+=shadowAt(q,vec2(-.34,.84))*.18;
  return mix(1.,s,edge);
}
void main(){
  if(mirrored>.5&&vWorld.y<-.01)discard;
  vec3 n=normalize(vNormal);
  vec3 eye=normalize(cameraPosition/unitScale-vWorld);
  float dist=length(cameraPosition/unitScale-vWorld);
  vec3 p=vWorld;
  int t=int(floor(vSurface+.5));
  if(!gl_FrontFacing&&(t==6||t==5||t==0))n=-n;
  float up=n.y;
  vec3 albedo=vPigment;
  vec2 uv=p.xz;
  if(abs(up)<.702)uv=vec2(p.x*n.z-p.z*n.x,p.y);
  float vis=visibility(n);
  float nl=max(0.,dot(n,sunDir));
  float spec=0.;
  if(t>0&&t!=7){
    vec3 a=texture2D(detailMap,uv*.017).rgb-.5;
    vec3 b=texture2D(detailMap,uv*.083+vec2(.57,.4)).rgb-.5;
    float sp=a.x*.1+a.z*.18+b.x*.14+b.y*.12;
    if(t==3||t==10){
      sp=sp*2.35+texture2D(detailMap,p.xz*.0033).r*.19-.095;
      sp+=.26*(texture2D(detailMap,uv*.271).g-.5);
      #if defined(SPARTARIA) || defined(ANDALUSI)
      // Arena, laguenas y roca necesitan escalas diferentes. Se atenúa
      // la variación de baja frecuencia para que no parezcan nubes.
      float grano=texture2D(detailMap,uv*.843+vec2(.17,.61)).b-.5;
      float fino=1.-smoothstep(24.,90.,dist);
      sp=sp*(t==3?.54:.38)+fino*(grano*.19+b.b*.16);
      if(t==3)albedo*=1.+vec3(.13,.054,-.082)*a.y;
      #endif
      if(t==3)albedo*=mix(vec3(1.),vec3(.69,.78,.85),smoothstep(335.,900.,max(abs(p.x),abs(p.z))));
      if(t==3)sp+=texture2D(detailMap,p.xz*.029).g*.18-.09;
    #ifdef LOSAS
    }else if(t==12){
      vec2 onda=texture2D(ripples,p.xz*.19+vec2(time*.013,-time*.028)).rg
               -texture2D(ripples,p.zx*.37-time*.022).gr;
      vec3 normalAgua=normalize(vec3(onda.x*.31,1.,onda.y*.31));
      vec3 reflejo=reflect(-eye,normalAgua);
      float cielo=pow(1.-clamp(dot(eye,normalAgua),0.,1.),2.);
      float brillo=pow(max(0.,dot(reflejo,sunDir)),64.);
      albedo=mix(albedo,skyLight,.13+cielo*.46+.067*onda.y);
      sp=.11*onda.x+.12*onda.y;
      spec=.54*brillo;
    }else if(t==11){
      vec2 q=mat2(.879,.477,-.477,.879)*p.xz;
      vec2 l=texture2D(caliza,(q+vec2(a.y,b.g)*.022)*vec2(.169,.234)).rg;
      sp=sp*1.41+(l.r-.5)*.24-(1.-l.g)*.37;
    #endif
    }else if(t==1||t==8||t==9) {
      vec2 sz=t==1?vec2(1.47,.626):(t==9?vec2(.39,.66):vec2(1.3,1.15));
      #if defined(SPARTARIA) || defined(ANDALUSI)
      // Sillares reaprovechados de distintos anchos, juntas rugosas.
      if(t==1)sz=vec2(.459,.205);
      if(t==8)sz=vec2(.665,.422);
      if(t==9)sz=vec2(.142,.217);
      vec2 u=(uv+vec2(.17,.22))/sz;
      float ka=1.-smoothstep(.15,.83,length(fwidth(u)));
      u+=vec2(.051*a.y+.047*b.z,.093*b.x+.031*a.z);
      float hilada=floor(u.y);
      vec2 st=vec2(u.x*(1.+.223*sin(hilada*65.321))+sin(hilada*1.35),u.y);
      if(t==9)st=uv/sz;
      #else
      vec2 st=(uv+vec2(.17,.22))/sz;
      st.x+=mod(floor(st.y),2.)*.5;
      #endif
      vec2 cell=abs(fract(st)-.5);
      float seam=max(cell.y,cell.x);
      #if defined(SPARTARIA) || defined(ANDALUSI)
      float k=ka;
      float erosion=(texture2D(detailMap,uv*1.42).b-.5)*(1.-smoothstep(16.,65.,dist));
      sp+=erosion*.15+.063*k*(smoothstep(.351,.454,seam)-.44);
      sp-=.079*k*smoothstep(.424,.499,seam);
      #else
      float k=sat(1.-length(fwidth(st))*.72);
      #endif
      float line=smoothstep(.445,.499,seam)*k;
      sp-=line*.129;
      sp+=(texture2D(detailMap,floor(st)*.038).g-.5)*.23*k;
      if(t==9)sp+=sin(st.x*6.283)*.082*k;
    #if defined(SPARTARIA) || defined(ANDALUSI)
    }else if(t==2){
      vec3 cal=texture2D(detailMap,uv*1.21+vec2(.89,.71)).rgb-.5;
      float cerca=1.-smoothstep(24.,73.,dist);
      sp=sp*.78+(.15*cal.g+.093*cal.r)*cerca;
      albedo*=1.+vec3(.094,.021,-.11)*(a.z+b.y);
    #endif
    #ifdef ANDALUSI
    }else if(t==13&&abs(up)<.45){
      // Tapia de argamasa. Las tongadas, el borde de los cajones y las
      // pequeñas huellas de las agujas se desvanecen en la lejanía.
      float cerca=1.-smoothstep(23.,114.,dist);
      vec2 tabla=uv*vec2(.807,2.38)+vec2(.07*a.g,.023*b.g+.019*a.z);
      float fila=floor(tabla.y);
      tabla.x+=.43*mod(fila,2.);
      vec2 local=fract(tabla);
      vec2 borde=min(local,1.-local);
      vec2 filtro=fwidth(tabla)*.45;
      vec2 marca=1.-smoothstep(vec2(.003,.008),vec2(.012,.036)+filtro,borde);
      vec2 aguja=abs(vec2(fract(tabla.x*3.)-.5,local.y-.155));
      float huella=(1.-smoothstep(.035,.056+filtro.y*.7,max(aguja.x,aguja.y)))
                   *smoothstep(-.23,-.04,a.z+b.g*.59);
      float variacion=texture2D(detailMap,floor(tabla)*.037).g-.5;
      float arido=texture2D(detailMap,uv*1.67).b-.5;
      sp=sp*1.18+variacion*.151+(.27*arido+.018*sin(tabla.y*31.4))*cerca;
      sp-=(.085*marca.y+.042*marca.x+.383*huella)*cerca*(1.-smoothstep(.088,.411,filtro.y));
      albedo*=1.+vec3(.132,.072,-.087)*(a.z+b.y);
    }else if(t==14){
      sp=sp*.36;
      float brillo=pow(max(0.,dot(n,normalize(sunDir+eye))),43.);
      spec=.49*brillo+.05*pow(1.-max(0.,dot(n,eye)),3.);
    #endif
    }else if(t==4) {
      sp+=(texture2D(detailMap,uv*vec2(.016,.197)).g-.5)*.42;
    }else if(t==5){
      sp*=1.24;nl=.28+.64*abs(dot(n,sunDir));
    }else if(t==6){
      nl=.27+.71*abs(dot(n,sunDir));
      sp+=.025*sin(uv.x*34.)*(1.-smoothstep(12.,70.,dist));
    }
    albedo*=1.+sp;
  }else if(t==7){
    spec=pow(max(0.,dot(n,normalize(sunDir+eye))),18.)*.56;
  }
  vec3 ambient=skyLight*(.533+.124*up)+vec3(.066,.033,.011)*(1.-up);
  float rim=.058*pow(1.-clamp(dot(n,eye),0.,1.),3.);
  vec3 direct=sunLight*(.653*nl+.044);
  vec3 col=albedo*(ambient*(.65+.46*sqrt(vAO))+vis*direct*(.91+.09*vAO)+rim*vAO)+spec*sunLight*vis;
  #ifdef LOSAS
    col*=.94;
  #endif
  col=grade(col);
  col=fog(col,p);
  float glare=pow(max(0.,dot(-eye,skySun)),54.)*smoothstep(165.,785.,dist);
  col+=vec3(.179,.076,.022)*glare*warm;
  gl_FragColor=vec4(col,1.);
}
`,tr=`
uniform mat4 reflectionMatrix;
uniform float stage,unitScale;
varying vec3 point;
varying vec4 refCoord;
void main(){
  vec4 pos=modelMatrix*vec4(position,1.);
  float tide=smoothstep(2.62,3.54,stage)*(1.-smoothstep(4.5,5.,stage)*.36);
  pos.y-=.07*unitScale*tide*(1.-smoothstep(-133.,-97.,pos.z/unitScale));
  point=pos.xyz/unitScale;
  refCoord=reflectionMatrix*pos;
  gl_Position=projectionMatrix*viewMatrix*pos;
}
`,ar=ct+`
uniform sampler2D mirrorMap,shallowMap,ripples;
uniform float useReflection;
varying vec3 point;
varying vec4 refCoord;
void main(){
  float dist=length(cameraPosition/unitScale-point);
  vec3 eye=normalize(cameraPosition/unitScale-point);
  vec2 uv=point.xz;
  float drift=time*.013;
  vec3 a=texture2D(ripples,uv*vec2(.027,.043)+vec2(drift,.32*drift)).rgb;
  vec3 b=texture2D(ripples,uv.yx*vec2(-.033,.017)-vec2(.36*drift,.75*drift)).rgb;
  vec3 c=texture2D(ripples,uv*vec2(.006,.010)+vec2(.42,.34*drift)).rgb;
  vec3 wave=a*.55+b*.48+c*.4-.715;
  float lag=1.-smoothstep(-133.,-97.,point.z);
  float tide=smoothstep(2.62,3.54,stage)*(1.-smoothstep(4.5,5.,stage)*.36);
  vec2 rg=texture2D(shallowMap,vec2(.5)+uv/1281.25).rg;
  float bed=(dot(rg,vec2(1.,-2.))*255.-128.)/32.;
  float depth=mix(max(.0,-bed),12.,smoothstep(515.,620.,max(abs(uv.x),abs(uv.y))));
  depth=max(.0,depth-lag*tide*.07);
  float swell=mix(1.,.5,lag);
  vec3 n=normalize(vec3(wave.r*swell*.337,1.,wave.g*swell*.43));
  float mu=max(0.,dot(eye,n));
  float fres=pow(1.-mu,3.);
  vec3 deep=mix(vec3(.025,.247,.322),vec3(.19,.434,.417),lag);
  vec3 shoal=mix(vec3(.123,.604,.573),vec3(.413,.604,.496),lag);
  vec3 sand=mix(vec3(.56,.795,.681),vec3(.79,.735,.514),lag);
  vec3 base=mix(mix(sand,shoal,smoothstep(.0,1.4,depth)),deep,1.-exp(-depth*.23));
  base*=.91-.17*late+.24*wave.z+.12*c.z;
  base*=mix(vec3(1.),skyLight,.46);
  vec2 proj=refCoord.xy/refCoord.w*.5+.5;
  vec2 delta=wave.xy*vec2(.055,.107)*(.55+.55*mu)*swell;
  vec3 reflected=texture2D(mirrorMap,clamp(proj+delta,vec2(.002),vec2(.998))).rgb;
  reflected=mix(mix(horizon,zenith,mu),reflected,useReflection);
  vec3 col=mix(base,reflected,clamp(.135+.665*fres+wave.r*.28,.08,.91));
  float spark=max(0.,dot(n,normalize(sunDir+eye)));
  col+=sunLight*(.087*pow(spark,32.)+.68*pow(spark,840.)+.68*pow(spark,2170.));
  float s=texture2D(detailMap,uv*.055+vec2(drift*.34,-drift*.51)).r;
  float wash=depth-.13*sin(depth*8.-time*.94+6.*s)-s*.345;
  float foam=(1.-smoothstep(.0,.46,wash))*(.4+.68*wave.b)*swell;
  col=mix(col,vec3(.91,.97,.88),sat(foam));
  col+=.036*(1.-smoothstep(.0,4.,depth))*sin(38.*(a.z*.3+c.z*.7));
  col=fog(col,point);
  gl_FragColor=vec4(col,1.);
}
`;function Ee(t,r,a){t*=a,r*=a;let i=Math.floor(t),e=Math.floor(r),o=(i+1)%a,n=(e+1)%a;return t-=i,r-=e,t=t*t*(3-2*t),r=r*r*(3-2*r),le(le(Pe(i,e),Pe(o,e),t),le(Pe(i,n),Pe(o,n),t),r)}function rt(t,r,a=aa,i=!0){let e=new kt(t,r,r,a);return i&&(e.wrapS=e.wrapT=Ut),e.generateMipmaps=!0,e.minFilter=Ft,e.magFilter=Bt,e.needsUpdate=!0,e}function rr(){let t=new Uint8Array(262144),r=new Uint8Array(256*256*4),a=new Float32Array(256*256),i=Re(29458);for(let e=0;e<256;e++)for(let o=0;o<256;o++){let n=o/256,l=e/256,s=o+e*256,f=Ee(n,l,8),c=Ee(n,l,16),h=Ee(n,l,32),d=Ee(n,l,64),p=Ee(n,l,128);t[s*4]=(f*.46+c*.27+h*.15+d*.08+p*.04)*255,t[s*4+1]=(h*.51+d*.32+p*.17)*255,t[s*4+2]=i()*255,t[s*4+3]=255,a[s]=f*.45+c*.29+h*.16+d*.09+p*.04}for(let e=0;e<256;e++)for(let o=0;o<256;o++){let n=(o+e*256)*4,l=a[(o+1)%256+e*256]-a[(o+256-1)%256+e*256],s=a[o+(e+1)%256*256]-a[o+(e+256-1)%256*256];r[n]=ae(.5+l*3.7)*255,r[n+1]=ae(.5+s*3.7)*255,r[n+2]=a[n/4]*245,r[n+3]=255}return[rt(t,256),rt(r,256)]}var j=t=>({value:t});function ir(t){let r=t.geometry,a=r.index,i=a.array,e=r.getAttribute("position").array,o=[];if(t.userData.banks){r.userData.indices=[a,new Ue(t.userData.banks,1)];return}if(t.userData.grid){let[n,l]=t.userData.grid;for(let s=0;s<n-1;s+=3)for(let f=0;f<l-1;f+=3){let c=s+f*n,h=Math.min(n-1,s+3)+f*n,d=s+Math.min(f+3,l-1)*n;o.push(c,d,h,h,d,h+d-c)}}else{let n=t.name==="galera"?.028:t.name==="mercante"?.057:t.userData.detail?.17:.51,l=r.getAttribute("pigment")?.array;for(let s=0;s<i.length;s+=3){let f=i[s]*3,c=i[s+1]*3,h=i[s+2]*3,d=e[c]-e[f],p=e[c+1]-e[f+1],A=e[c+2]-e[f+2],b=e[h]-e[f],y=e[h+1]-e[f+1],u=e[h+2]-e[f+2],v=p*u-A*y,x=A*b-d*u,w=d*y-p*b,D=t.userData.detail<=1&&Math.abs(e[f]-160)<35&&Math.abs(e[f+2]+93)<27,M=t.userData.detail===0&&l?.[i[s]*4+3]===4&&Math.max(Math.abs(p),Math.abs(y))>2.65;(t.userData.detail===0&&Ca(e[f],e[f+2])||D||M||v*v+x*x+w*w>=n)&&o.push(i[s],i[s+1],i[s+2])}}r.userData.indices=[a,new Ue(new i.constructor(o),1)]}function or(t){let r=new ta,a=new Xe,i=new Xe,e=new Xe,o=2,n=new be().makeScale(o,o,o),l=new se,s={position:new se,projectionMatrix:new be,matrixWorldInverse:new be,getWorldDirection:N=>N.copy(l),userData:{}};function f(N){s.position.copy(N.position).multiplyScalar(1/o),N.getWorldDirection(l),s.projectionMatrix.copy(N.projectionMatrix),s.matrixWorldInverse.multiplyMatrices(N.matrixWorldInverse,n)}a.name=t.rootName||"Qart Hadasht · recreación",a.scale.setScalar(o),r.add(a),a.add(i,e);let c=[],[h,d]=rr(),p=rt(t.terrainPixels||Ht(),1025,It,!1),A={unitScale:j(o),time:j(0),stage:j(0),warm:j(1),late:j(0),sunDir:j(new se),skySun:j(new se),shadowDir:j(new se),sunLight:j(new se),skyLight:j(new se),horizon:j(new se),zenith:j(new se),detailMap:j(h),ripples:j(d),shade:j(h),shadeMatrix:j(new be),texel:j(1),mirrorMap:j(d),reflectionMatrix:j(new be),mirrored:j(0),shallowMap:j(p),useReflection:j(0)};function b(N={},k=Ja,U=er,E={}){N={...N,SHARED_RENDERER:1};let L=new Rt({uniforms:A,vertexShader:k,fragmentShader:U,defines:N,side:ia,...E});return L.defaultAttributeValues.ao=[1],L}let y=b(),u=b({},$a,Ka,{depthWrite:!1,side:oa}),v=new Ve(new ra(30,40,20),u);v.frustumCulled=!1,v.renderOrder=10,a.add(v);let x=new Nt(12500,12500,1,6);x.rotateX(-J/2);let w=[-6250,-133,-124,-115,-106,-97,6250],D=x.getAttribute("position");for(let N=0;N<D.count;N++)D.setZ(N,w[Math.floor(N/2)]);let M=new Ve(x,b({},tr,ar));M.renderOrder=1,a.add(M);let m=!1,g=t.quality||"high",S=[];function F(N){g=N;let k=N==="minimal";if(m===k)return;if(m=k,!S.length)for(let E of[...i.children,...e.children])E.userData.baked||!E.isMesh||!E.userData.terrain&&E.userData.detail==null&&E.name!=="galera"&&E.name!=="mercante"||(E.geometry.userData.indices||ir(E),S.push(E));let U=new Set;for(let E of S){let L=E.geometry;U.has(L)||(U.add(L),L.dispose(),L.setIndex(L.userData.indices[Number(m)]))}}function I(N){if(!N)return;let k=i.children.reduce((E,L)=>E+L.geometry.attributes.position.count,0);if(N.byteLength!==k)return;let U=0;for(let E of i.children){let L=E.geometry.attributes.position.count;E.geometry.setAttribute("ao",new Ue(new Uint8Array(N,U,L),1,!0)),U+=L}}function B(){let N=m?[0,147,34,15]:g==="low"?[0,206,62,32]:g==="medium"?[0,311,108,66]:[0,625,264,95];for(let k of c){let U=k.userData.detail,E=k.geometry.boundingSphere,L=U===4;k.visible=s.position.distanceToSquared(E.center)<(N[L?1:U]+E.radius*.73)**2!==L}}function z(N,k,U,E){A.time.value=N,A.stage.value=k,Qa(A,k,U,E),B(),e.updateMatrixWorld(!0)}function q(){let N=new Set,k=new Set,U=new Set([d,h,p]);function E(L){L.isInstancedMesh&&L.dispose(),L.geometry&&N.add(L.geometry);for(let W of Array.isArray(L.material)?L.material:[L.material])W&&(k.add(W),W.uniforms?.complexion?.value&&U.add(W.uniforms.complexion.value))}a.traverse(E);for(let L of N)L.dispose();for(let L of k)L.dispose();for(let L of U)L.dispose();a.clear(),r.remove(a),c.length=S.length=0}return{shared:!0,unitScale:o,root:a,followHost:f,qualityOfHost:F,dispose:q,setOcclusion:I,scene:r,camera:s,mainMat:y,material:b,staticWorld:i,moving:e,details:c,draw:z,u:A,get fast(){return m}}}function nr(t){let r=Re(5932),a=new Uint8Array(256*256*2),i=Array.from({length:169},()=>[r(.08,.92),r(.09,.91),r(.01,1)]);for(let o=0;o<256;o++)for(let n=0;n<256;n++){let l=o*13/256,s=n*13/256,f=Math.floor(l),c=Math.floor(s),h=10,d=10,p=0;for(let b=f-1;b<=f+1;b++)for(let y=c-1;y<=c+1;y++){let u=i[(b+13)%13+(y+13)%13*13],v=(l-b-u[0])**2+(s-y-u[1])**2;v<h?(d=h,h=v,p=u[2]):v<d&&(d=v)}let A=2*(o+256*n);a[A]=p*255,a[A+1]=ae((Math.sqrt(d)-Math.sqrt(h))*11.6+.035)*255}let e=new kt(a,256,256,It);e.wrapS=e.wrapT=Ut,e.magFilter=Bt,e.minFilter=Ft,e.generateMipmaps=!0,e.needsUpdate=!0,t.u.caliza={value:e},t.mainMat.defines.LOSAS=1,t.mainMat.addEventListener("dispose",()=>e.dispose())}function lr(t,r,a=0){let i=ae(r,0,6),e=6.125+i*2,{altura:o,azimut:n}=Xt(e,a),l=Math.round(e*60),s=Math.floor(Math.min(5.99999,i)),f=c=>String(c).padStart(2,"0");return{altura:o,azimut:n,hora:e,index:s,fase:t[s],etiqueta:f(Math.floor(l/60))+":"+f(l%60)}}function We(t){if(t?.aborted)throw t.reason??new DOMException("Cancelado","AbortError")}async function sr(t,r,a){let i=a+".gz",e;if(t.readLocal)e=await t.readLocal(i);else{let n=await fetch(t.assetUrl(r+"/"+i),{signal:t.signal});if(!n.ok)throw Error("No se pudo leer "+i+" · HTTP "+n.status);e=new Uint8Array(await n.arrayBuffer())}if(We(t.signal),e[0]!==31||e[1]!==139)return e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength);if("DecompressionStream"in globalThis)return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let o=Ea(e);return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}async function fr(t,r){let{id:a,nombre:i,era:e,spawn:o,waypoint:n,places:l,phases:s,times:f,superficieVial:c,animacion:h,hueco:d,puente:p=!0}=r,A=f.map((k,U)=>({title:k,stage:U+.12})),b=k=>sr(t,a,k),{signal:y,quality:u="high",ui:v}=t,x=!!t.readLocal,w=u==="minimal"&&!x,D=(k,U)=>t.progress?.(k,U),M=ca(v),m,g,S,F=!1,I=0,B=3.63,z=0,q=!x;function N(){F||(F=!0,y?.removeEventListener("abort",N),m&&(m.scene.onBeforeRender=()=>{},S?.dispose?.(),m.dispose(),m.scene.clear()),g=m=S=null,M.dispose())}We(y),y?.addEventListener("abort",N,{once:!0});try{let k=function(R){if(F||!R?.isPerspectiveCamera)return;m.followHost(R),m.draw(I,Math.min(1,B),6.125+B*2,z),he(I,R),V.position.copy(m.u.sunDir.value).multiplyScalar(118),V.updateMatrixWorld(!0);let G=m.u.sunLight.value;V.color.setRGB(G.x,G.y,G.z),re.intensity=2.1-m.u.late.value*.46};if(!t.renderer?.isWebGLRenderer)throw Error("Se requiere el renderizador del anfitrión");D(.06,"Leyendo la península de Cartagena");let[U,E,L,W]=await Promise.all([b("relieve"),b(w?"ligera.bin":"ciudad.bin"),!w&&u!=="low"?b("detalle.bin"):null,x?null:b("colisiones")]);We(y),D(.39,"Encajando calles y terrazas");let Q=Ha(U),C=c(Q.ground);g=W?Va(W,C,d,{puente:p}):null,m=or({quality:u,rootName:i,terrainPixels:Q.pixels()});let H={};gt(m,E,a+"-1",H),L&&gt(m,L,a+"-detalle-1"),D(.75,"Abriendo el puerto");let Z=m.scene;Z.name=i+" · "+e,Z.background=new ea(14477802);let V=new Kt(16773077,2.4),re=new Jt(16775665,12555115,1.93);Z.add(V,V.target,re),nr(m),r.materiales&&Object.assign(m.mainMat.defines,r.materiales);let he=h(m,C,u);if(m.qualityOfHost(u),S=t.prepareView?.(m,Q),Z.onBeforeRender=(R,G,de)=>k(de),We(y),g?.blocked(o.x,o.z,1.45))throw Error("La llegada del istmo está obstruida");let fe={waypoint:n,places:l,phases:s,moments:A,sun:()=>lr(f,B,z),stage:()=>B,playing:()=>q,seek(R){Number.isFinite(R)&&(B=ae(R,0,6))},play(R){q=!!R},bytes:{terrain:U.byteLength,bakedCity:E.byteLength,details:L?.byteLength||0,collision:W?.byteLength||0}};return x&&(fe.estacion=R=>{Number.isFinite(R)&&(z=ae(R,-23.7,23.7))},fe.prepare=R=>{k(R),S?.frame?.(R)}),D(1,i+" preparada"),{scene:Z,lab:fe,spawn:{...o},seaLevel:0,placeAt:da(n,l),groundAt:(R,G,de)=>g?g.groundAt(R,G,de):2*C(R/2,G/2),solidAt:(R,G)=>g?.solidAt(R,G)??1/0,blocked:(R,G,de)=>g?.blocked(R,G,de)??!0,update(R,G){F||(I+=R,q&&(B=Math.min(6,B+R/45)),!(x||!G)&&M.offer(ha(G,g.groundAt)))},interact:M.interact,wantsReturn:M.wantsReturn,setQuality:R=>m?.qualityOfHost(R),dispose:N}}catch(k){throw N(),k}}var ze=Math.PI/180,_=28.5*ze,Ae=Math.cos(_),De=Math.sin(_),it=320*De-186*Ae;function Se(t,r){return[Ae*t+De*(r+it),-De*t+Ae*(r+it)]}function ur(t,r){return[t*Ae-r*De,t*De+r*Ae-it]}function ot(t,r,a){let[i,e]=Se(t,a);return[i,r,e]}function ie(t,r,a,i=_){let[e,o]=Se(t,r);return{x:e,y:a,z:o,r:i,u:t,v:r}}function me({x:t,y:r,z:a,r:i},e,o,n){let l=Math.cos(i),s=Math.sin(i);return[t+l*e+s*n,r+o,a-s*e+l*n]}var cr=(t,r,a)=>({title:t,x:r.x,z:r.z,contiene(i,e){let o=Math.cos(r.r),n=Math.sin(r.r),l=i-r.x,s=e-r.z;return a(l*o-s*n,l*n+s*o)}}),hr=(t,r)=>r>0?Math.hypot(t,r)<48:Math.abs(t)<43&&r>-103;function ee(t,r,a,i,e,o=0,n=0){let[l,s]=Se(a,i),f=Se(a+o,i+n);return{id:t,title:r,x:l,z:s,spawn:{x:f[0],z:f[1],heading:_+e,mode:"car"}}}function dr([t,r,a,i,e,o=!1]){let n=Math.hypot(t-a,r-i),l=(a-t)/n,s=(i-r)/n,f=Math.ceil(n/2.57),c=n/f,h=o||r===0&&i===0;return{x:t,z:r,b:a,d:i,w:e,dx:l,dz:s,n:f,paso:c,principal:h,lift:h?.152:l?.119:.084,continuo:o,tx:o?0:-s,tz:o?1:l}}function mr(t,r,{vivo:a=-393.1,fondo:i=-376.9,mitad:e=129.44,centro:o=0,cotaDique:n=1.52}={}){let l=r.map(dr),s=new Map,f=[],c=d=>Math.floor(d/32),h=(d,p)=>2*t(d*.5,p*.5);for(let d of l){let{x:p,z:A,w:b,dx:y,dz:u,n:v,paso:x,lift:w,tx:D,tz:M}=d,m=new Float32Array(3*(v+1));for(let g=0;g<=v;g++)for(let S=0;S<3;S++){let F=g*x,I=(S-1)*b;m[g*3+S]=h(...Se(p+F*y+I*D,A+F*u+I*M))+w}d.h=m;for(let g=c(Math.min(d.x,d.b)-b);g<=c(Math.max(d.x,d.b)+b);g++)for(let S=c(Math.min(d.z,d.d)-b);S<=c(Math.max(d.z,d.d)+b);S++){let F=g+64*S;s.has(F)||s.set(F,[]),s.get(F).push(d)}}return(d,p)=>{let A=t(d,p);if(Math.abs(d)>285||Math.abs(p)>252)return A;let[b,y]=ur(d*2,p*2),u=A*2;b>=a&&b<=i&&Math.abs(y-o)<e&&(u=Math.max(u,n));let v=s.get(c(b)+64*c(y))||f;for(let{x,z:w,b:D,d:M,w:m,dx:g,dz:S,n:F,paso:I,lift:B,h:z,continuo:q}of v){if(b<Math.min(x,D)-m||b>Math.max(x,D)+m||y<Math.min(w,M)-m||y>Math.max(w,M)+m)continue;let N=(q?(b-x)/g:(b-x)*g+(y-w)*S)/I,k=(q?y-w-(b-x)*S/g:(y-w)*g-(b-x)*S)/m;if(N<-1e-8||N>F+1e-8||Math.abs(k)>1+1e-8)continue;let U=Math.max(0,Math.min(F-1,Math.floor(N))),E=k<0?0:1,L=U*3;if(z[L+1]-B<.04||Math.abs(z[L+4]-z[L+1])>1.13)continue;let W=Math.max(0,Math.min(1,N-U)),Q=k+1-E,C=L+E,H=W+Q>=1?z[C+4]+(1-W)*(z[C+1]-z[C+4])+(1-Q)*(z[C+3]-z[C+4]):z[C]+W*(z[C+3]-z[C])+Q*(z[C+1]-z[C]);u=Math.max(u,H)}return u*.5}}var P=0,X=4,T=6,Ke=(t,r)=>[t[0]-r[0],t[1]-r[1],t[2]-r[2]],Je=(t,r)=>[t[1]*r[2]-t[2]*r[1],t[2]*r[0]-t[0]*r[2],t[0]*r[1]-t[1]*r[0]],Oe=t=>{let r=Math.hypot(...t)||1;return[t[0]/r,t[1]/r,t[2]/r]},pr=[0,1,0],Yt=class{constructor(t=!1){this.p=[],this.n=[],this.c=[],this.idx=[],this.motion=t?[]:null,this.attr=[0,0,0]}get count(){return this.p.length/3}get triangles(){return this.idx.length/3}v(t,r,a,i=P,e=this.attr){return this.p.push(t[0],t[1],t[2]),this.n.push(r[0],r[1],r[2]),this.c.push(a>>16&255,a>>8&255,a&255,i),this.motion&&this.motion.push(e[0],e[1],e[2]),this.p.length/3-1}face(t,r,a,i,e,o=P,n=1){let l=Oe(Je(Ke(r,t),Ke(a,t))),s=this.count,f=n!==1?Y(e,n):e;this.v(t,l,f,o),this.v(r,l,f,o),this.v(a,l,e,o),this.idx.push(s,s+1,s+2),i&&(this.v(i,l,e,o),this.idx.push(s,s+2,s+3))}quad(t,r,a,i,e,o=P,n=1){this.face(t,r,a,i,e,o,n)}tri(t,r,a,i,e=P,o=1){this.face(t,r,a,null,i,e,o)}box(t,r,a,i,e,o,n,l=0,s=P,f=.84,c=!1){let h=Math.cos(l),d=Math.sin(l),p=i/2*h,A=-i/2*d,b=o/2*d,y=o/2*h,u=[t-p+b,r,a-A+y],v=[t+p+b,r,a+A+y],x=[t+p-b,r,a+A-y],w=[t-p-b,r,a-A-y],D=[u[0],r+e,u[2]],M=[v[0],r+e,v[2]],m=[x[0],r+e,x[2]],g=[w[0],r+e,w[2]];this.face(u,v,M,D,n,s,f),this.face(v,x,m,M,n,s,f),this.face(x,w,g,m,n,s,f),this.face(w,u,D,g,n,s,f),this.face(D,M,m,g,n,s),c&&this.face(w,x,v,u,Y(n,.73),s)}tube(t,r,a,i,e=P,o=6,n=a,l=!1,s=.89){let f=Oe(Ke(r,t)),c=Oe(Je(f,Math.abs(f[1])<.9?pr:[1,0,0])),h=Je(f,c),d,p,A,b,y=Y(i,s);for(let u=0;u<o;u++){let v=Be*u/o,x=Math.cos(v),w=Math.sin(v),D=[c[0]*x+h[0]*w,c[1]*x+h[1]*w,c[2]*x+h[2]*w],M=[t[0]+D[0]*a,t[1]+D[1]*a,t[2]+D[2]*a],m=[r[0]+D[0]*n,r[1]+D[1]*n,r[2]+D[2]*n],g=this.v(M,D,y,e),S=this.v(m,D,i,e);u?this.idx.push(d,g,S,d,S,p):(A=g,b=S),d=g,p=S}if(this.idx.push(d,A,b,d,b,p),l)for(let u=1;u<o-1;u++)this.idx.push(b,b+u*2,b+(u+1)*2),l===!0&&this.idx.push(A,A+(u+1)*2,A+u*2)}lathe(t,r,a,i,e=8,o=P,n=1,l=1,s=0){let f=this.count,c=Math.cos(s),h=Math.sin(s);for(let d=0;d<i.length;d++){let[p,A,b,y=0,u=0]=i[d],v=i[Math.max(0,d-1)],x=i[Math.min(i.length-1,d+1)],w=x[0]-v[0],D=x[1]-v[1];for(let M=0;M<e;M++){let m=M*Be/e,g=Math.cos(m),S=Math.sin(m),F=[t+y+A*(g*c*n+S*h*l),r+p,a+u+A*(S*c*l-g*h*n)],I=Oe([w*(g*c/n+S*h/l),-D,w*(S*c/l-g*h/n)]);if(this.v(F,I,b,o),d>0){let B=f+(d-1)*e+M,z=f+(d-1)*e+(M+1)%e;i[d-1][1]&&this.idx.push(B,B+e,z),A&&this.idx.push(z,B+e,z+e)}}}}ovoid(t,r,a,i,e,o,n,l=P,s=6,f=0){this.lathe(t,r,a,[[-e,0,Y(n,.6)],[-e*.39,.89,Y(n,.79)],[e*.36,.95,n],[e*.84,.58,Y(n,1.08)],[e,0,Y(n,1.16)]],s,l,i,o,f)}mesh(t){let r=new Et;return r.setAttribute("position",new mt(this.p,3)),r.setAttribute("normal",new fa(this.n.map(a=>Math.round(a*127)),3,!0)),r.setAttribute("pigment",new ua(this.c,4,!0)),r.setIndex(this.idx),this.motion&&r.setAttribute("motion",new mt(this.motion,3)),r.computeBoundingSphere(),new Ve(r,t)}frame(t,r,a,i=0){return new vr(this,t,r,a,i)}},vr=class Zt{constructor(r,a,i,e,o=0){this.g=r,this.x=a,this.y=i,this.z=e,this.r=o,this.ca=Math.cos(o),this.sn=Math.sin(o)}at(r=0,a=0,i=0){return[this.x+this.ca*r+this.sn*i,this.y+a,this.z-this.sn*r+this.ca*i]}pt(r){return this.at(...r)}frame(r,a,i,e=0){return new Zt(this.g,...this.at(r,a,i),this.r+e)}box(r,a,i,e,o,n,l,s=0,f=P,c=.84,h=!1){this.g.box(...this.at(r,a,i),e,o,n,l,this.r+s,f,c,h)}lathe(r,a,i,e,o=8,n=P,l=1,s=1,f=0){this.g.lathe(...this.at(r,a,i),e,o,n,l,s,this.r+f)}ovoid(r,a,i,e,o,n,l,s=P,f=6,c=0){this.g.ovoid(...this.at(r,a,i),e,o,n,l,s,f,this.r+c)}tube(r,a,...i){this.g.tube(this.pt(r),this.pt(a),...i)}quad(r,a,i,e,...o){this.g.face(this.pt(r),this.pt(a),this.pt(i),this.pt(e),...o)}tri(r,a,i,...e){this.g.face(this.pt(r),this.pt(a),this.pt(i),null,...e)}};function Mt(t,r,a,i,e,o){return r.map((n,l)=>[!1,!0].map(s=>{if(s&&o==="minimal")return null;let f=n(s).mesh(i).geometry;i.defines.INFANTRY&&f.setAttribute("march",new la(new Float32Array(a*3),3).setUsage(tt));let c=new qt(f,i,a);return c.name=e+(s?" · cerca ":" · lejos ")+l,c.instanceMatrix.setUsage(tt),c.frustumCulled=!1,c.visible=!1,t.moving.add(c),c}))}function gr(t,r){let a=new Nt(1.11,1.31);a.rotateX(-J*.5);let i=new Rt({vertexShader:`varying vec2 vUv;
    void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;
    void main(){float a=1.-smoothstep(.06,.497,length(vUv-.5));
      gl_FragColor=vec4(.134,.061,.022,.48*a);}`,depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),e=new qt(a,i,r);return e.name="Sombras de contacto",e.instanceMatrix.setUsage(tt),e.frustumCulled=!1,e.visible=!1,t.moving.add(e),e}function br(t,r,a,{gente:i,navios:e,transeunte:o,crearBarco:n}){let l=t.material({MOVE:1,INFANTRY:1}),s=t.material({MOVE:1,SHIP:1}),f=Mt(t,Array.from({length:8},(M,m)=>g=>o(m,g)),i.length,l,"Habitantes",a),c=Mt(t,Array.from({length:4},(M,m)=>g=>n(m,g)),e.length,s,"Mercantes",a),h=gr(t,i.length),d=[...f.flat(),...c.flat(),h].filter(Boolean),p=new na,A=new sa,b=new be,y=new Lt,u=new be,v=-1,x=null;function w(M,m,g,S,F,I,B=0){p.position.set(m*.5,g*.5,S*.5),p.scale.setScalar(I*.5),p.rotation.set(0,F,B,"YXZ"),p.updateMatrix(),M.setMatrixAt(M.count++,p.matrix)}function D(M,m){if(b.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),M===v&&t.fast===x&&u.equals(b))return;u.copy(b),v=M,x=t.fast,A.setFromProjectionMatrix(b);let g=x||a==="minimal",S=g?148:a==="low"?196:321,F=g?0:a==="low"?27:65;for(let I of d)I.count=0;for(let{x:I,y:B,z,tipo:q,fase:N,escala:k,luz:U,yaw:E,rango:L,via:W}of i){if(y.center.set(I,B+1,z).distanceToSquared(m.position)>(S+L)**2)continue;let Q=.98/Math.max(1,L),C=M*Q+N,H=L*Math.sin(C),Z=I+Math.sin(E)*H,V=z+Math.cos(E)*H,re=W?r(Z*.5,V*.5)*2+.012:B;if(y.center.set(Z,re+.85,V),y.radius=1.28,!A.intersectsSphere(y))continue;let he=y.center.distanceToSquared(m.position),fe=f[q],R=fe[+(he<F**2)]||fe[0],G=E+(L?Math.atan2(.068,Math.cos(C)):0);R.geometry.attributes.march.setXYZ(R.count,N,L?Math.abs(Math.cos(C))*.96:0,U),w(R,Z,re,V,G,k),he<156**2&&w(h,Z,re+.029,V,G,k)}for(let{x:I,z:B,yaw:z,tipo:q,escala:N,radio:k,fase:U}of e){let E=U+M*.017,L=k*Math.sin(E),W=k*.51*Math.cos(E),Q=I+Math.sin(z)*L+Math.cos(z)*W,C=B+Math.cos(z)*L-Math.sin(z)*W;if(y.center.set(Q,4,C),y.radius=19,!A.intersectsSphere(y))continue;let H=c[q],Z=!g&&y.center.distanceToSquared(m.position)<(a==="low"?78:189)**2,V=H[Number(Z)]||H[0],re=k?z+Math.atan2(-.51*Math.sin(E),Math.cos(E)):z;w(V,Q,.043+.063*Math.sin(M*.84+U),C,re,N*2,.021*Math.sin(U+.63*M))}for(let I of d)if(I.visible=I.count>0,!!I.visible)for(let B of[I.instanceMatrix,I.geometry.attributes.march])B&&(B.clearUpdateRanges(),B.addUpdateRange(0,I.count*B.itemSize),B.needsUpdate=!0)}return D}var xr=[9845803,15128238,4092013,12749638,9331046,13085557,5530999,15918543];function Mr(t,r,a=xr,i=!1){let e=new Yt(!0),o=Re(t*71298+5536),n=[2,4,7].includes(t),l=a[t],s=Y(l,.67),f=o.pick([12417363,12420707,10183236,13867122,9852726]),c=o.pick([2365461,6701354,3549220,4203545]),h=6043174,d=t===7?9780269:t===4?12682320:14272158;if(!r&&i){e.attr=[0,0,1],e.lathe(0,0,0,[[n?.154:.597,.215,s],[.983,.148,l],[1.031,.153,h],[1.32,.196,l],[1.414,.138,l],[1.456,.067,f]],6,P,1.08,.813),e.lathe(0,0,.019,[[1.451,.069,f],[1.583,.106,f],[1.666,.11,c],[1.727,.069,c],[1.754,0,c]],6,P,1,1.073),n?e.ovoid(0,1.584,-.053,.14,.189,.107,d,T,5):(t===3||t===5)&&e.tube([0,1.668,0],[0,1.705,0],.207,13080392,T,7,.166,!0);for(let p of[-1,1]){let A=e.p.length;e.attr=[0,-p,1],e.tube([p*.155,1.346,0],[p*.243,1.088,.017],.094,l,P,5,.078,!0),e.tube([p*.24,1.098,.013],[p*.248,.83,.143],.058,f,P,5,.042,!0);for(let u=A;u<e.p.length;u+=3)e.motion[u]=Math.max(0,1.346-e.p[u+1])*.93;let b=p*.104,y=e.p.length;e.attr=[0,p,0],n||e.tube([b,.624,.012],[b,.073,-.015],.079,f,P,5,.043),e.tube([b,.068,-.042],[b,.055,.134],.064,h,P,5,.054,!0);for(let u=y;u<e.p.length;u+=3)e.motion[u]=Math.min(1,Math.max(0,(.59-e.p[u+1])/.504))}return e}if(!r)return e.attr=[0,0,1],e.lathe(0,0,0,[[.02,.083,h],[n?.17:.61,.188,s],[1.05,.15,l],[1.39,.208,l],[1.476,.081,f],[1.61,.111,f],[1.682,.098,c],[1.737,0,c]],5,P,1.15,.84),e;e.attr=[0,0,1],e.lathe(0,0,0,[[n?.145:.585,.244,s],[n?.19:.632,.242,l],[.84,.202,l],[1.008,.175,s],[1.037,.172,s],[1.09,.192,l],[1.184,.175,l],[1.358,.204,l],[1.401,.182,l],[1.442,.095,s],[1.44,.084,f]],12,T,1,.729),e.tube([0,1.385,0],[0,1.548,.028],.08,f,P,8,.066),e.tube([0,1.006,0],[0,1.039,0],.179,h,P,10,.175),e.lathe(0,0,.03,[[1.478,.028,Y(f,.74),0,.03],[1.518,.079,f,0,.02],[1.577,.091,f],[1.628,.094,f],[1.682,.082,f],[1.709,.051,c]],10,P,1,1.115),e.ovoid(0,1.647,.004,.106,.114,.122,c,P,10),e.ovoid(0,1.576,.129,.019,.027,.023,f,P,6),n&&e.ovoid(0,1.596,-.096,.077,.081,.072,c),(t===0||t===6)&&e.ovoid(0,1.519,.078,.073,.065,.052,c),(t===3||t===5)&&(e.tube([0,1.656,0],[0,1.682,0],.217,13805414,T,14,.218,!0),e.ovoid(0,1.68,0,.134,.112,.129,12950366,T,10));for(let p of[-1,1]){e.attr=[0,0,1],e.ovoid(p*.096,1.576,.025,.014,.028,.022,f),e.ovoid(p*.036,1.607,.121,.016,.006,.005,Y(c,.98));let A=t%3===0&&p===1,b=[p*.268,1.065,.024],y=A?[.174,1.229,.299]:[p*.26,.839,.147];e.tube([p*.163,1.336,0],b,.101,l,T,8,.084,!0),e.tube(b,y,.055,f,P,7,.037,!0),e.ovoid(...y,.046,.078,.047,f);let u=p*.107;e.attr=[.37,p,0],e.tube([u,.72,0],[u,.386,.033],.091,f,P,7,.064),e.attr=[.8,p,0],e.tube([u,.41,.035],[u,.093,-.012],.068,f,P,8,.04),e.attr=[1,p,0],e.ovoid(u,.067,.034,.064,.057,.127,f,P,7),e.ovoid(u,.027,.036,.068,.025,.143,h,P,8),e.tube([u,.115,-.012],[u,.144,-.012],.051,h,P,8),e.tube([u-.052,.073,.079],[u+.052,.09,.079],.022,h,P,6)}if(n||t===1||t===6){e.attr=[0,0,1];for(let p=0;p<8;p++){let A=p/8,b=(p+1)/8,y=u=>[.209-.385*u,1.46-.421*u,.15*Math.sin(J*u)+.038];e.tube(y(A),y(b),.067+.034*A,d,T,7,.067+.034*b)}e.lathe(-.036,0,-.116,[[.532,.136,Y(d,.74)],[.607,.149,d],[1.177,.141,d],[1.43,.101,d,.147,.092]],8,T,1.3,.57)}return e}var yt=ie(320*Ae+186*De,0,9.7),K=ie(54,158,16.37,36*ze),yr={...yt,r:_+Math.atan2(101,405-yt.u)};function wr(t,r){let a=Math.cos(K.r),i=Math.sin(K.r),e=(t-K.x)*a-(r-K.z)*i,o=(t-K.x)*i+(r-K.z)*a;return Math.hypot(e/50,o/38.5)}var Ar=ie(-282,171,8.52,30*ze),wt=ie(-294.1,195.6,16.04,_+161*ze),Dr=ie(-97,198,55.58),Sr=ie(-149,204,49.19),Ce=ie(-277,94.2,2.38,_+7*ze),Te=ie(-151,66,4.27,_+188*ze),pe=ie(-399,88,1.52,_-Math.PI/2),nt=ie(-78,30,1.98,_+Math.PI/2),lt=ie(-354,88,1.57,_-Math.PI/2),Qt=ie(-229,20,1.49,_+Math.PI),At=[nt,lt,Qt],$t=[[-36,4.7,23],[0,6.2,34],[41,4.3,17]],zr={vivo:-400,fondo:-380,mitad:57,centro:pe.v,cotaDique:pe.y},Ge=[[509,-3],[364,0],[263,0],[189,4],[114,14],[42,26],[-24,30],[-78,30],[-105,30],[-151,39],[-194,45],[-229,47],[-259,57],[-290,69],[-317,77],[-339,88],[-354,88],[-396,88]],Nr=[[-229,47],[-229,20],[-229,2],[-239,-18],[-241,-45],[-224,-81],[-178,-118],[-115,-142],[-79,-174],[-52,-212],[-26,-255]],Er=[[-105,30],[-114,51],[-125,63],[-136,77],[-163,82],[-190,83],[-215,84],[-248,91],[-279,95],[-311,99],[-334,110],[-345,128]];function ce(t,r,a=!1){return t.slice(1).map(([i,e],o)=>[...t[o],i,e,r,a])}var Lr=[...ce(Ge,3.98,!0),...ce(Nr,3.14),...ce(Er,2.68),...ce([[-194,45],[-196,63],[-190,83]],2.42),...ce([[-259,57],[-252,69],[-248,91],[-242,109],[-243,118]],2.31),...ce([[-317,77],[-311,99],[-310,124],[-301,146],[-297,154]],2.29),...ce([[-383,36],[-383,88],[-383,136]],3.35),...ce([[114,14],[119,31],[144,40],[181,43],[204,55],[221,81]],1.72),...ce([[-241,-45],[-296,-68],[-315,-105],[-330,-153]],1.52)],et=9197105,je=6109477,kr=[16.84,10.36,20.72,15.46];function Ir(){let t=[],r=Re(245317),a=(i,e,o,n,l,s=0)=>{let[f,,c]=ot(i,0,e);t.push({x:f,z:c,yaw:o,tipo:n,escala:l,radio:s,fase:r(0,Be)})};for(let[i,e,o]of $t)for(let n of[-1,1]){let l=n===1?0:1,s=r(.436,.516);a(pe.u-o*.607-1,pe.v+i+n*(e/2+s*(l?4.391:5.86)+.77),_+n*J/2,l,s)}for(let[i,e,o,n,l]of[[-456,104,.97,2,9],[-481,31,1.3,3,13],[-527,165,1.951,2,24],[-569,-91,1.45,3,21],[-640,62,1.724,2,30],[-796,283,1.398,3,31],[-901,-190,1.872,2,22]])a(i,e,_+o,n,r(.484,.62),l);return t}function Ur(t,r){let a=new Yt(!0),i=kr[t]/2,e=i*.286,o=i*.17,n=r?20:9,l=[2248016,8734762,8930608,2381156][t],s=12554581,f=15720890,c=(u,v,x)=>{let w=e*Math.pow(Math.max(.001,1-u*u),.646),D=o*(.426*u**4+.134*Math.max(0,-u)**3);return[v*w*[.053,.75,1.01,1,.985][x],D+o*[-.91,-.44,.32,.83,1.06][x],u*i*(.871+.035*x)]};for(let u of[-1,1]){let v=(D,M)=>c(D,u,M);for(let D=0;D<n;D++){let M=2*D/n-1,m=M+2/n;for(let I=r?0:1;I<4;I++){let B=[je,6504230,10183225,l][I],z=[v(M,I),v(M,I+1),v(m,I+1),v(m,I)];a.quad(...u<0?z.reverse():z,B,X,.73)}let g=v(M,3),S=v(m,3),F=[g,S,[0,S[1],S[2]],[0,g[1],g[2]]];a.quad(...u<0?F.reverse():F,11500614,X),r&&a.tube(v(M,4),v(m,4),.057,f,X,5)}let x=v(1,4),w=v(-1,4);if(a.tube([0,.31,u*i*.873],[0,(u<0?w:x)[1]+o*.62,u*i*1.052],.148,je,X,6,.138,!0),r){a.tube([u*e*.693,o*1.43,-i*.617],[u*e*.814,-.773,-i*.919],.108,et,X,5),a.tube([u*e*.776,.057,-i*.829],[u*e*.853,-1.082,-i*.987],.141,je,X,5,.239,!0);for(let D=-3;D<=3;D++){let M=c(D*.158,u,4);a.tube([M[0],M[1]+.131,M[2]],[M[0],M[1]-.431,M[2]],.036,s,X,4)}}}a.box(0,o*1.047,-i*.599,e*1.38,o*.55,i*.387,et,0,X),a.box(0,o*1.574,-i*.599,e*1.451,.119,i*.392,f,0,T);let h=i*1.196,d=[0,h,i*.136];a.tube([0,.751,-i*.04],d,.164,je,X,7,.097,!0);for(let u of[-1,1])a.tube([u*e*.78,o,i*.538],d,.031,s,X,4),a.tube([u*e*.819,o,-i*.49],d,.031,s,X,4);let p=[-.42*e,o*1.589,i*.866],A=[.42*e,i*1.621,-i*.397],b=[e*.507,o*1.527,-i*.795],y=(u,v)=>[0,1,2].map(x=>le(le(p[x],A[x],u),b[x],v)+(x===0?Math.sin(J*u)*Math.sin(J*v)*e*.88:0));if(a.tube(y(-.061,0),y(1.05,0),.121,et,X,7,.079,!0),a.tube(p,[0,o*1.618,i*.991],.041,s,X,4),a.tube(A,[0,o*1.66,-i*.91],.036,s,X,4),t<2){if(a.tube(p,A,.251,f,T,7,.189,!0),r)for(let u=0;u<8;u++)a.tube(y(.04+u*.123,0),y(.052+u*.123,0),.264,s,X,6,.271,!0)}else{let u=r?13:7,v=r?7:4;for(let x=0;x<u;x++)for(let w=0;w<v;w++){let D=x/u,M=(x+1)/u,m=w/v,g=(w+1)/v,S=x===0||x===u-1?l:Y(f,1-.028*(x%3));a.attr=[Math.sin(J*m),0,t*1.367],w===v-1?a.tri(y(D,m),y(M,m),b,S,T):a.quad(y(D,m),y(M,m),y(M,g),y(D,g),S,T)}a.attr=[0,0,0],a.tube(b,[.23,o,-i*.579],.039,s,X,5),a.tube(A,b,.026,f,T,4),a.tube(p,b,.026,f,T,4)}if(r)for(let u=0;u<6;u++){let v=(u%3-1)*e*.402;a.ovoid(v,o*1.087,i*(.163+Math.floor(u/3)*.187),e*.19,o*.401,e*.211,u%2?11895383:13544567,P)}return a}var Dt=[15851448,9856317,3235420,12288323,9455404,13741686,5531528,14335130];function Br(t,r){let a=Mr(t,r,Dt,!0),i=Dt[t],e=r?12:6;a.attr=[0,0,1];let o=[2,4,7].includes(t),n=t%2?10766642:12816196,l=[13213796,15326140,14796178,9728819,15255702,13080930,15390898,10108466][t];if(o)a.lathe(0,0,-.071,[[1.31,.164,Y(l,.74)],[1.44,.156,l],[1.649,.142,l],[1.755,.111,l],[1.802,0,l]],e,T,1.151,1),a.lathe(0,0,0,[[.181,.242,n],[.213,.244,n]],e,T,1.013,.746);else{t!==3&&t!==5&&(a.lathe(0,0,.012,[[1.651,.131,Y(l,.714)],[1.691,.153,l],[1.736,.146,l],[1.759,.132,l],[1.772,.129,l],[1.815,.076,l],[1.821,0,l]],e,T,1,1.04),r&&(a.tube([-.103,1.718,.122],[.101,1.67,.124],.029,Y(l,1.14),T,6,.037),a.tube([.081,1.651,-.102],[.199,1.223,-.151],.057,l,T,6,.044)));let s=t===3||t===5?.49:.262;if(a.lathe(0,0,0,[[s,.257,Y(i,.712)],[s+.054,.255,n],[s+.091,.253,i],[.681,.224,i],[.974,.175,i]],e,T,1.049,.784),r)for(let f of[-1,1])a.attr=[.81,f,0],a.tube([f*.107,.088,-.013],[f*.107,.405,.037],.057,6965296,T,7,.077)}if(r){a.attr=[0,0,1],a.tube([0,1.018,0],[0,1.081,0],.184,n,T,12,.19);for(let s of[-1,1])a.attr=[.275,-s,1],a.tube([s*.206,1.274,.013],[s*.274,1.048,.019],.116,i,T,9,.089),a.tube([s*.258,1.124,.016],[s*.274,1.07,.019],.101,n,T,9,.093)}return a}function Fr(){let t=[],r=Re(311220);function a(e,o,n=r.int(0,7),l=0,s=!1){t.push({x:e[0],y:e[1],z:e[2],yaw:o,tipo:n,rango:l,via:s,escala:r(.89,1.026),luz:r(.875,1.076),fase:r(0,Be)})}function i(e,o,n,l,s=2,f=.65){let c=r(0,J);for(let h=0;h<s;h++){let d=h*Be/s+c;a(me(e,o+Math.sin(d)*f,l,n+Math.cos(d)*f),e.r+d+J+r(-.203,.214))}}for(let e=1;e<Ge.length;e++){let[o,n]=Ge[e-1],[l,s]=Ge[e],f=Math.hypot(o-l,n-s),c=_+Math.atan2(l-o,s-n);if(!(o>346))for(let h of[-1,1])for(let d=6;d<f-4;d+=r(8,14)){let p=o+(l-o)*d/f,A=n+(s-n)*d/f;o>14&&r()<.624||Math.abs(p-nt.u)<13||Math.abs(p-lt.u)<14||a(ot(p,0,A+h*r(2.694,3.126)),c+(h<0?J:0),void 0,r(1.71,3.25),!0)}}for(let e of[-1,1]){for(let o=-2;o<=2;o++){let n=o*8.74+.471+e*.341;for(let l=0;l<2;l++)a(me(Ce,n+l*.863,.02,3.567*e),Ce.r+(e<0?J:0));a(me(Ce,n+3.263,.043,5.761*e),Ce.r+(e>0?J:0))}for(let o=0;o<5;o++){let n=e*(9.712+o*9.169);i(pe,n,-11.584,.033,o%2?2:3,.792),i(pe,n,-1.625,.033,2,.56)}for(let o of[nt,lt,Qt])i(o,5.361*e,7.23,-.063,2),a(me(o,e*2.557,.012,4.569),o.r,6)}for(let[e,o,n]of[[-3.3,4.9,3],[6.1,7.3,2],[4.3,-4.1,3],[-13.8,-1.1,2],[-1.42,-6.46,3],[11.3,-3.8,2]])i(Dr,e,o,.014,n,.721);for(let[e,o]of[[-8.76,-.85],[.484,2.13],[8.014,-2.16]])i(Sr,e,o,.036,2);for(let[e,o,n]of $t)for(let l=0;l<4;l++)a(me(pe,e+o*.172,.156,3.6+l*(n-7.3)*.286),pe.r+J*(l%2),r.int(0,6));a(me(wt,2.79,.019,-1.44),wt.r-.83,4),a(me(Te,-.412,.019,-.366),Te.r+.647,1),a(me(Te,-1.494,.053,.761),Te.r+2.231,2);for(let[e,o,n]of[[-244,52,.35],[-120,36,-.5],[-153,52,.28],[-186,56,-.63],[-227,7,-.94],[-232,-18,1.7],[-255,-52,.13],[106,45,2.24],[84,52,-.65],[132,50,2.163]])a(ot(e,0,o),_+n,void 0,0,!0);return t}function Rr(t,r,a){return br(t,r,a,{gente:Fr(),navios:Ir(),transeunte:Br,crearBarco:Ur})}var qr=2.37,Pr=.08,St=.78/20,Or=(()=>{let t=[],r=Pr,a=qr,i=(o,n)=>{for(let l=0;l<o;l++)a+=n,t.push({a:r,b:r+St,h:a,maeniano:l===0}),r+=St},e=(o,n)=>{let l={a:r,b:r+o,h:a+.02,paso:!0};t.push(l),r+=o,a+=n};return i(4,.46),e(.065,.9),i(8,.47),e(.06,.9),i(6,.48),t.push({a:r,b:.95,h:a+.02,paso:!0}),t})();Or.at(-1).h;function Cr(t,r){if(Math.abs(t-K.x)>58||Math.abs(r-K.z)>58)return!1;let a=Math.cos(K.r),i=Math.sin(K.r),e=(t-K.x)*a-(r-K.z)*i,o=(t-K.x)*i+(r-K.z)*a;return Math.abs(o)<2.05&&Math.abs(e)>28.5&&Math.abs(e)<56}var Tr=(t,r)=>wr(t,r)<1.12,[jr,Wr]=Se(297,0),ge=Math.PI/2,Gr=Object.freeze({x:jr,z:Wr,heading:_-ge,y:31,mode:"flight",land:!0}),zt=[ee("puerta","Puerta del camino",-78,30,-ge,61,0),ee("zoco","Calle del mercado",-277,94.2,-ge-.118,29,-3.2),ee("mar","Puerta del mar",-354,88,-ge,13,-1),ee("puerto","Embarcaderos",-399,88,-ge,30,0),{...ee("teatro","Barrio sobre el teatro romano",-282,171,.32,-29,-72),contiene:cr("",Ar,(t,r)=>r>-12&&hr(t,r)).contiene},ee("oratorio","Posible oratorio",-334,174.5,.1,-11,-46.5),ee("alcazaba","Subida al alcázar",-97,198,.63,-118,-114),ee("taller","Taller del arrabal",-151,66,0,0,-27),ee("maqbara","Cementerio exterior",-291,8,-ge,62,-6),ee("campo","Camino del campo",145,53,.13,-31,-39),ee("istmo","Antiguo acceso del istmo",yr.u,0,-ge,52,-1),{...ee("anfiteatro","Ruinas del anfiteatro romano",54,158,-.74,65,-127),contiene:Tr},ee("molinete","Ladera del Molinete",-255,-259,-1.03,-60,154)],Vr=["Alba","Lonja","Mercado","Cenit","Azoteas","Ocaso"],_r=["Primeras luces","Barcas en la rada","La calle del mercado","Sol del mediodía","Tareas en las azoteas","Última luz en la alcazaba"];function Hr(t,r,a){if(Cr(t,r))return a;for(let i of At){if(Math.abs(t-i.x)>8||Math.abs(r-i.z)>8)continue;let e=Math.cos(i.r),o=Math.sin(i.r),n=(t-i.x)*e-(r-i.z)*o,l=(t-i.x)*o+(r-i.z)*e;if(Math.abs(n)<(i===At[2]?2.821:3.23)&&Math.abs(l)<4.29)return a}}function Yr(t){return fr(t,{id:"qartayanna1220",nombre:"Qartayanna",era:"hacia 1220",spawn:Gr,places:zt,phases:Vr,times:_r,waypoint:zt[0],superficieVial:r=>mr(r,Lr,zr),animacion:Rr,hueco:Hr,puente:!1,materiales:{ANDALUSI:1}})}export{Yr as L};
