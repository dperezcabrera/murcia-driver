import{w as u,o as d,p as m,x as h}from"./shadow-tiles-B1cgwt6n.js";const l=({desde:t,hasta:i},n)=>{const r=Math.max(0,Math.min(1,n));return t+(i-t)*r*r*(3-2*r)},p=["Laguna · barcas y pesqueras","Laguna · mud","Relieve continuo","Entorno · laguna"],f=["Laguna · duck"];function x(t,i,n,r){const e=[],o=new Set;if(t.traverse(a=>{const s=a.material;(s?.uniforms?.uShore||f.includes(a.name)&&a.parent?.name!==a.name)&&e.push({o:a,y:a.position.y}),s&&p.some(c=>a.name.startsWith(c))&&o.add(s)}),n.estacas){const a=M();a.position.copy(r(...n.estacas,0)),t.add(a),o.add(a.material)}if(!e.length)throw new Error("marea: no encuentro el agua de Qart");for(const a of o)g(a,i+(n.marca??n.desde));return a=>{for(const{o:s,y:c}of e)s.position.y=c+l(n,a),s.updateMatrix(),s.updateMatrixWorld(!0)}}function M(){const n=new u(new d(.045,.055,2.4,9),new m({color:9072720,roughness:.95}),39),r=new h;for(let e=0;e<39;e++){const o=Math.ceil(e/2),a=e%2?1:-1;r.position.set(o*.62,.86+Math.sin(e*3.7)*.12-2.4/2,a*o*.42),r.rotation.set(Math.sin(e*7)*.05,e,Math.cos(e*5)*.05),r.updateMatrix(),n.setMatrixAt(e,r.matrix)}return n.name="Pesquera",n.castShadow=n.receiveShadow=!0,n.computeBoundingSphere(),n}function g(t,i){const n=t.onBeforeCompile,r=t.customProgramCacheKey();t.onBeforeCompile=(e,o)=>{n.call(t,e,o),e.vertexShader=`varying vec3 vMarea;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vec4 enMarea = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
 enMarea = instanceMatrix * enMarea;
#endif
 vMarea = (modelMatrix * enMarea).xyz;`),e.fragmentShader=`varying vec3 vMarea;
`+e.fragmentShader.replace(/#include <lights_(?:physical|lambert|phong|toon)_fragment>/,a=>`
      diffuseColor.rgb *= mix(0.42, 1.0, smoothstep(-0.03, 0.03, vMarea.y - ${i.toFixed(3)} + 0.02 * sin(vMarea.x * 9.0 + vMarea.z * 7.0)));
      ${a}`)},t.customProgramCacheKey=()=>`${r}marea${i.toFixed(3)}`,t.needsUpdate=!0}export{x as baja,l as nivelEn};
