const d=[.15,.4],P=1/d[1],k=Math.sqrt(P),g=`
float footFine( float fw, float period ) {
	return 1.0 - smoothstep( ${d[0].toFixed(3)}, ${d[1].toFixed(3)}, fw / period );
}
`,$=`
float lookBand( float x, float a, float b, float fw ) {
	return clamp( ( min( x + 0.5 * fw, b ) - max( x - 0.5 * fw, a ) ) / fw, 0.0, 1.0 );
}
float lookLines( float x, float period, float hw, float fw ) {
	float d = ( fract( x / period + 0.5 ) - 0.5 ) * period;
	return mix( 2.0 * hw / period, lookBand( d, - hw, hw, fw ), footFine( fw, period ) );
}
`,w={half:.75,most:8};function z(t){const f=t.length/3,e=new Float32Array(f*2);for(let i=0;i+2<f;i+=3){const s=[0,1,2].map(o=>t[(i+o)*3]),l=[0,1,2].map(o=>t[(i+o)*3+2]);let c=0,h=0,x=1/0;for(let o=0;o<3;o++){const p=s[(o+1)%3]-s[o],v=l[(o+1)%3]-l[o],a=Math.hypot(p,v);a>1e-6&&a<x&&(x=a,c=p/a,h=v/a)}if(x===1/0)continue;const r=[0,1,2].map(o=>s[o]*c+l[o]*h),u=(Math.min(...r)+Math.max(...r))/2;for(let o=0;o<3;o++)e[(i+o)*2]=(r[o]-u)*c,e[(i+o)*2+1]=(r[o]-u)*h}return e}const m={value:[1,1]},M={x:1,y:1,set(t,f){return this.x=t,this.y=f,this},floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}};function F(t){const f=t.getRenderTarget();if(f)m.value=[f.width,f.height];else{const e=t.getDrawingBufferSize(M);m.value=[e.x,e.y]}}const N=`
	vFootCover = 1.0;
	if ( dot( lookAcross, lookAcross ) > 1e-10 ) {
		vec4 footAxis = projectionMatrix * modelViewMatrix * vec4( transformed - vec3( lookAcross.x, 0.0, lookAcross.y ), 1.0 );
		if ( footAxis.w > 0.0 && gl_Position.w > 0.0 ) {
			float halfPixels = length( ( gl_Position.xy / gl_Position.w - footAxis.xy / footAxis.w ) * 0.5 * footViewport );
			float k = halfPixels <= 1e-6 ? 1.0 : min( ${w.most.toFixed(1)}, max( 1.0, ${w.half.toFixed(3)} / halfPixels ) );
			gl_Position = footAxis + ( gl_Position - footAxis ) * k;
			vFootCover = 1.0 / k;
		}
	}`,n={step:.05,never:255},O=t=>Math.max(0,Math.min(n.never-1,Math.round(t/n.step))),_={footTone:[0,0,0,1],footNormal:[0,0]},y={value:1},A=`
attribute vec4 footTone;
attribute vec2 footNormal;
uniform vec2 footViewport;
uniform float footPartGain;
float footPartKeep = 1.0;
`,b=`
	if ( footTone.a < 0.999 ) {
		vec4 footAt = modelViewMatrix * vec4( position, 1.0 );
		float footPixel = isPerspectiveMatrix( projectionMatrix ) ? - footAt.z * 2.0 / ( projectionMatrix[ 1 ][ 1 ] * footViewport.y ) : 2.0 / ( projectionMatrix[ 1 ][ 1 ] * footViewport.y );
		// What of the part is thin, turned towards the eye, spans fewer pixels: its depth seen from in front (a cornice's top
		// from above the roofs, a balcony's slab from the street) is a line much thinner than the depth. The thin way of a face
		// that stands is up (its height); of one that lies, out of the wall round it.
		vec3 footRound = vec3( footNormal.x, sqrt( max( 0.0, 1.0 - dot( footNormal, footNormal ) ) ), footNormal.y );
		vec3 footWorld = ( modelMatrix * vec4( position, 1.0 ) ).xyz, footOwn = normalize( mat3( modelMatrix ) * objectNormal );
		vec3 footOut = mat3( modelMatrix ) * vec3( footRound.x, 0.0, footRound.z );
		vec3 footThin = abs( footOwn.y ) < 0.5 ? vec3( 0.0, 1.0, 0.0 ) : dot( footOut, footOut ) > 0.01 ? normalize( footOut ) : vec3( 0.0 );
		float footAlong = dot( footThin, normalize( cameraPosition - footWorld ) );
		footPixel /= sqrt( max( 1.0 - footAlong * footAlong, 0.01 ) );
		footPartKeep = footFine( footPixel * footPartGain, 2.0 * footTone.a * ${(n.never*n.step).toFixed(2)} );
		footRound *= dot( footRound, objectNormal ) < 0.0 ? - 1.0 : 1.0;
		objectNormal = normalize( mix( footRound, objectNormal, footPartKeep ) );
		// Its colour leant to the one round it (three's color_vertex, before this, has set vColor).
		#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
		vColor.rgb = mix( footTone.rgb, vColor.rgb, footPartKeep );
		#endif
	}`;function T(t,f="defined( USE_ENVMAP )"){t.uniforms.footViewport=m,t.uniforms.footPartGain=y;const e=["#include <common>","#include <beginnormal_vertex>"];for(const i of e)if(t.vertexShader.split(i).length!==2)throw new Error(`footParts: no single ${i} in the vertex shader`);t.vertexShader=t.vertexShader.replace(e[0],`${e[0]}
#if ${f}
${A}${g}#endif`).replace(e[1],`${e[1]}
#if ${f}
${b}
#endif`)}export{_ as a,F as b,T as c,$ as d,n as e,g as f,O as g,z as h,m as i,P as j,k,N as t};
