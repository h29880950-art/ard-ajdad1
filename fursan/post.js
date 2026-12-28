// رسوم three.js: تنعيم حواف، توهج ناعم للضوء، وتدريج ألوان سينمائي
let composer=null,postOff=false;
function setupPost(){try{if(mobile||!R.capabilities.isWebGL2)return;const s=R.getDrawingBufferSize(new THREE.Vector2()),rt=new THREE.WebGLMultisampleRenderTarget(s.x,s.y,{format:THREE.RGBAFormat,encoding:THREE.sRGBEncoding});rt.samples=4;
 composer=new THREE.EffectComposer(R,rt);composer.renderTarget2.samples=4;composer.addPass(new THREE.RenderPass(scene,cam));
 composer.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),.2,.55,.86));
 composer.addPass(new THREE.ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D tDiffuse;varying vec2 v;void main(){vec3 c=texture2D(tDiffuse,v).rgb;float l=dot(c,vec3(.299,.587,.114));
   c=mix(vec3(l),c,1.06);c*=mix(vec3(.95,.98,1.05),vec3(1.05,1.0,.94),smoothstep(.15,.8,l));c=mix(c,c*c*(3.-2.*c),.18);
   vec2 d=v-.5;c*=1.-dot(d,d)*.42;gl_FragColor=vec4(c,1.);}`}))}catch(e){console.warn('post',e.message);composer=null}}
function draw3d(){if(composer&&!postOff)composer.render();else R.render(scene,cam)}
addEventListener('resize',()=>composer?.setSize(innerWidth,innerHeight));
setupPost();
