import{n as U,am as sa,a4 as ia,l as ra,E as b,bn as B,bo as na,bp as H,aK as G,bi as $,bq as V,br as ca,ah as da,Y as la,at as ha,aa as Y,bs as wa,bt as ma,bu as Sa,bv as fa,a8 as ua,bw as pa,bx as va,by as L,bz as ga,ae as O,bA as xa,C as ba,u as Ma}from"./shadow-tiles-B1cgwt6n.js";const q={staticShadowMap0:{value:null},staticShadowMap1:{value:null},staticShadowMatrix:{value:[new U,new U]},staticShadowAtlas:{value:[new b(1,1,0,0),new b(1,1,0,0)]},staticShadowParams:{value:[new b(1,0,0,0),new b(1,0,0,0)]},staticShadowNormalBias:{value:new ra}},K=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	uniform mat4 staticShadowMatrix[ 2 ];
	uniform vec2 staticShadowNormalBias;
	varying vec3 vStaticShadowCoord0;
	varying vec3 vStaticShadowCoord1;
#endif
`,_a=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	vStaticShadowCoord0 = ( staticShadowMatrix[ 0 ] * ( worldPosition + vec4( shadowWorldNormal * staticShadowNormalBias.x, 0.0 ) ) ).xyz;
	vStaticShadowCoord1 = ( staticShadowMatrix[ 1 ] * ( worldPosition + vec4( shadowWorldNormal * staticShadowNormalBias.y, 0.0 ) ) ).xyz;
#endif
`,Aa=.9,X=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && defined( SHADOWMAP_TYPE_PCF )
	uniform sampler2DShadow staticShadowMap0;
	uniform sampler2DShadow staticShadowMap1;
	uniform vec4 staticShadowAtlas[ 2 ];
	uniform vec4 staticShadowParams[ 2 ];
	varying vec3 vStaticShadowCoord0;
	varying vec3 vStaticShadowCoord1;
	float staticShadowRead( sampler2DShadow map, vec3 coord, vec4 atlas, vec4 params ) {
		// Past the level's reach (where it counts for nothing) every pixel reads the same texels: the atlas is not walked at random.
		return texture( map, vec3( clamp( coord.xy, 0.0, 1.0 ) * atlas.xy + atlas.zw, min( coord.z - params.y, 1.0 ) ) );
	}
	float staticShadowReach( vec3 coord, float strength ) {
		vec2 edge = abs( coord.xy * 2.0 - 1.0 );
		return strength * ( 1.0 - smoothstep( ${Aa.toFixed(2)}, 1.0, max( edge.x, edge.y ) ) );
	}
	float staticShadow() {
		float near = staticShadowReach( vStaticShadowCoord0, staticShadowParams[ 0 ].w );
		float far = staticShadowReach( vStaticShadowCoord1, staticShadowParams[ 1 ].w );
		float lit = mix( 1.0, staticShadowRead( staticShadowMap1, vStaticShadowCoord1, staticShadowAtlas[ 1 ], staticShadowParams[ 1 ] ), far );
		return mix( lit, staticShadowRead( staticShadowMap0, vStaticShadowCoord0, staticShadowAtlas[ 0 ], staticShadowParams[ 0 ] ), near );
	}
	// Where nothing that moves casts (the low), the sun's own map is not even read.
	float staticShadowAlone() { return staticShadowParams[ 0 ].z; }
#else
	float staticShadow() { return 1.0; }
	float staticShadowAlone() { return 0.0; }
#endif
`,J="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )",I=`directLight.color *= ( directLight.visible && receiveShadow ) ? ${J} : 1.0;`,Fa=`directLight.color *= ( directLight.visible && receiveShadow ) ? ( staticShadowAlone() > 0.5 ? staticShadow() : min( ${J}, staticShadow() ) ) : 1.0;`,N="/* static shadows */";function Ra(t=sa){if(!t.shadowmap_pars_fragment.includes(N)){if(!t.lights_fragment_begin.includes(I)||!t.shadowmap_pars_fragment.includes("vogelDiskSample")||!t.shadowmap_vertex.includes("shadowWorldNormal"))throw new Error("static-shadows.ts: three's shadow chunks have changed; the static shadows no longer fit");t.shadowmap_pars_vertex+=K,t.shadowmap_vertex+=_a,t.shadowmap_pars_fragment+=N+X,t.lights_fragment_begin=t.lights_fragment_begin.replace(I,Fa)}}const j=new WeakMap;function ya(){const t=ia.prototype,s=Object.getOwnPropertyDescriptor(t,"onBeforeCompile");if(s?.get)return;const e=s.value,r=n=>{Object.assign(n.uniforms,q)},u=n=>{const w=function(S,p){n.call(this,S,p),r(S)};return w.toString=()=>n.toString(),w},l=u(e);Object.defineProperty(t,"onBeforeCompile",{configurable:!0,get(){return j.get(this)??l},set(n){j.set(this,u(n))}})}Ra();ya();class Da extends fa{constructor(s){const e=new Y;e.updateProjectionMatrix=()=>{},super(e),this.mapSize.set(s,s),this.map=new ua(s,s);const r=new G(s,s,$);r.format=V,r.name="static shadow tile",this.map.depthTexture=r}aim(s){this.camera.projectionMatrix.fromArray(s),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()}updateMatrices(){this.getFrustum().setFromProjectionMatrix(this.camera.projectionMatrix,this.camera.coordinateSystem,this.camera.reversedDepth)}}const z=[{normal:1.1,bias:.05},{normal:.6,bias:.3}];function Ca(t,s){const e=t.getContext(),r=s.levels.slice(0,2),u=s.pass??t.shadowMap.render.bind(t.shadowMap);let l=B(s.sun.toArray());const n=r.map(a=>na(a)),w=r.map((a,o)=>{const c=H(a),i=new G(c,c,$);return i.format=V,i.name=`static shadows ${o}`,i.compareFunction=ca,i.minFilter=i.magFilter=da,i.wrapS=i.wrapT=la,i.needsUpdate=!0,i}),S=new ha,p=r.map(a=>new Da(a.texels));S.castShadow=!0;const v=r.map(()=>null),Q=a=>{if(v[a])return v[a];t.initTexture(w[a]);const o=e.createFramebuffer();return t.state.bindFramebuffer(e.DRAW_FRAMEBUFFER,o),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,t.properties.get(w[a]).__webglTexture,0),e.clearDepth(1),t.state.buffers.depth.setMask(!0),t.state.setScissorTest(!1),e.clear(e.DEPTH_BUFFER_BIT),t.state.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),v[a]=o},_=new Y,F={visible:!0,layers:new xa,children:[]};let R=0,y=0;const Z=(a,o)=>{const c=performance.now(),i=r[a],d=p[a],[m,E,T,P]=o.rect;d.aim(ga(i,o.i,o.j,l));const C=[m,T,m+250*l[0],T+250*l[0]],W=[-E,-P,-E+250*l[1],-P+250*l[1]],k=s.reveal([Math.min(...C),Math.min(...W),Math.max(...C),Math.max(...W)]),aa=t.getRenderTarget(),ta=t.shadowMap.enabled;S.shadow=d,t.shadowMap.enabled=!0,F.children=s.fixed(),a===0?_.layers.enable(O):_.layers.disable(O);try{u([S],F,_)}finally{t.shadowMap.enabled=ta,k()}const ea=Q(a),oa=t.properties.get(d.map).__webglFramebuffer,x=i.texels;t.state.bindFramebuffer(e.READ_FRAMEBUFFER,oa),t.state.bindFramebuffer(e.DRAW_FRAMEBUFFER,ea),t.state.setScissorTest(!1),t.state.buffers.depth.setMask(!0),e.blitFramebuffer(0,0,x,x,o.x,o.y,o.x+x,o.y+x,e.DEPTH_BUFFER_BIT,e.NEAREST),t.state.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.state.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),t.setRenderTarget(aa),R++,y+=performance.now()-c},h=q,g=()=>{for(let a=0;a<2;a++){const o=a<r.length?n[a].valid:null,c=h.staticShadowParams.value[a];if(!o){c.w=0;continue}const i=r[a],d=pa(i,o,l),m=L.high-L.low;h.staticShadowMatrix.value[a].fromArray(d.matrix),h.staticShadowAtlas.value[a].fromArray(d.atlas),c.set(1/H(i),z[a].bias/m,c.z,1),h.staticShadowNormalBias.value.setComponent(a,z[a].normal*va(i))}h.staticShadowMap0.value=w[0]??null,h.staticShadowMap1.value=w[1]??null};let f=[0,0],A=!1;const D=()=>{for(let a=0;a<r.length;a++){const o=n[a].next(f[0],f[1]);if(o)return Z(a,o),n[a].drawn(o),!0}return!1};return h.staticShadowParams.value[0].z=s.alone?1:0,g(),{update(a,o,c,i=!1){f=Sa([a,o,c],l);let d=!1;for(const m of n)d=m.move(f[0],f[1],i)||d;d&&g()},draw(){if(D()){if(A){for(;D(););A=!1}g()}},settle(){A=!0},changed(a,o,c,i=!1){const d=ma(a,o,c,l);for(const m of i?n.slice(0,1):n)m.invalidate(d)},reset(a){a&&(l=B(a.toArray()));for(const o of n)o.reset();g()},get stats(){return{pending:n.reduce((a,o)=>a+o.pending,0),drawn:R,ms:y,bytes:r.reduce((a,o)=>a+wa(o),0)}},dispose(){for(const a of h.staticShadowParams.value)a.w=a.z=0;h.staticShadowMap0.value=h.staticShadowMap1.value=null;for(const a of w)a.dispose();for(const a of v)a&&e.deleteFramebuffer(a);for(const a of p)a.map?.depthTexture?.dispose(),a.map?.dispose()}}}let M;function Ea(){if(M)return M;const t=document.createElement("canvas");t.width=t.height=64;const s=t.getContext("2d"),e=s.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"#000000c0"),e.addColorStop(1,"#00000000"),s.fillStyle=e,s.fillRect(0,0,64,64),M=new ba(t),M}const Ta=.45;function Wa(t){const s=new Ma({map:Ea(),transparent:!0,depthWrite:!1,...t});return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>${K}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	vStaticShadowCoord0 = ( staticShadowMatrix[ 0 ] * worldPosition ).xyz;
	vStaticShadowCoord1 = ( staticShadowMatrix[ 1 ] * worldPosition ).xyz;
#endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>${X}`).replace("#include <map_fragment>",`#include <map_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	diffuseColor.a *= mix( ${Ta.toFixed(2)}, 1.0, staticShadow() );
#endif`)},s.customProgramCacheKey=()=>"contact-stain",s}export{Ca as a,Ea as c,Wa as s};
