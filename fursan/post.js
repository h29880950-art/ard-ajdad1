// رسوم three.js: تنعيم حواف، توهج ناعم للضوء، وتدريج ألوان سينمائي
let composer=null,postOff=false;
function setupPost(){try{if(mobile||!R.capabilities.isWebGL2)return;const s=R.getDrawingBufferSize(new THREE.Vector2()),rt=new THREE.WebGLMultisampleRenderTarget(s.x,s.y,{format:THREE.RGBAFormat,encoding:THREE.sRGBEncoding});rt.samples=4;
 composer=new THREE.EffectComposer(R,rt);composer.renderTarget2.samples=4;composer.addPass(new THREE.RenderPass(scene,cam));
 composer.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),.27,.6,.85));
 composer.addPass(new THREE.ShaderPass({uniforms:{tDiffuse:{value:null},px:{value:new THREE.Vector2(1/s.x,1/s.y)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D tDiffuse;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(tDiffuse,v).rgb;
   vec3 nb=(texture2D(tDiffuse,v+vec2(px.x,0.)).rgb+texture2D(tDiffuse,v-vec2(px.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,px.y)).rgb+texture2D(tDiffuse,v-vec2(0.,px.y)).rgb)*.25;c=clamp(c+clamp(c-nb,-.08,.08)*.55,0.,1.);float l=dot(c,vec3(.299,.587,.114));
   c=mix(vec3(l),c,.96);c*=mix(vec3(.95,.98,1.05),vec3(1.05,1.0,.94),smoothstep(.15,.8,l));c=mix(c,c*c*(3.-2.*c),.22);
   vec2 d=v-.5;c*=1.-dot(d,d)*.42;gl_FragColor=vec4(c,1.);}`}))}catch(e){console.warn('post',e.message);composer=null}}
function draw3d(){if(composer&&!postOff)composer.render();else R.render(scene,cam)}
addEventListener('resize',()=>{if(!composer)return;composer.setSize(innerWidth,innerHeight);const u=composer.passes[2].uniforms.px,s=R.getDrawingBufferSize(new THREE.Vector2());u.value.set(1/s.x,1/s.y)});
setupPost();
