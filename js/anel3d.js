// Anel Aro aberto em 3D (WebGL, sem bibliotecas): arraste para girar.
// O anel é desenhado por "raymarching": uma faixa de alumínio aberta em cima,
// mais larga embaixo e afinando nas pontas, com reflexos de estúdio.
(() => {
  const sec = document.querySelector('#aro');
  const cv = document.querySelector('.anel3d canvas');
  if (!sec || !cv) return;
  if (matchMedia('(max-width: 860px)').matches) return; // no celular fica a ilustração
  const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) return;

  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 res;uniform float yaw,pitch,modelo;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float anel(vec3 p){
  float ang=atan(p.x,-p.y);                 // 0 embaixo, +-pi em cima (abertura)
  float k=abs(ang)/3.14159;                  // 0 embaixo, 1 nas pontas
  float w=mix(.30,.13,smoothstep(.15,.95,k)); // largura da faixa
  float t=mix(.085,.06,k);                    // espessura
  vec2 q=vec2(length(p.xy)-1.,p.z);
  float d=sdRB(q,vec2(t,w),min(t,w)*.95);
  vec2 pa=vec2(abs(p.x),p.y);float g=.30;     // meia-abertura em radianos
  float corte=-(pa.x*cos(g)-pa.y*sin(g));
  d=max(d,corte-.0);
  return d*.8;
}
float dot2(vec2 v){return dot(v,v);}
float sdHeart(vec2 p){p.x=abs(p.x);
  if(p.y+p.x>1.)return sqrt(dot2(p-vec2(.25,.75)))-sqrt(2.)/4.;
  return sqrt(min(dot2(p-vec2(0.,1.)),dot2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);}
// Anel Coração vazado: faixa larga com um coração recortado que abre o anel
float coracao(vec3 p){
  p.xy*=rot(-1.5708);                              // abertura virada para o lado
  float w=.5,t=.05;
  vec2 q=vec2(length(p.xy)-1.,p.z);
  float d=sdRB(q,vec2(t,w),.04);
  float ang=atan(p.x,-p.y);                       // pi = em cima
  float u=(ang>0.?ang-3.14159:ang+3.14159);        // distância angular até o topo
  float S=(w+.035)/.6;                             // coração na volta do anel, largo como a faixa
  vec2 h=vec2(p.z/S,-u/S+.52);
  float dh=sdHeart(h)*S;
  return max(d,-dh)*.8;
}
// Anel envolvente: a faixa dá mais de uma volta e as pontas, largas e arredondadas, passam uma ao lado da outra
float faixa(vec3 p,float th){
  float L=3.14159+.95, exc=abs(th)-L, s=min(abs(th)/L,1.);
  th=clamp(th,-L,L);
  float w=mix(.1,.3,smoothstep(.35,.8,s));
  w*=sqrt(max(1.-pow(max(s-.78,0.)/.22,2.),0.));         // ponta arredondada
  float k=.12;
  vec2 q=vec2(length(p.xy)-1.,p.z-k*th);
  return max(sdRB(q,vec2(.045,max(w,.001)),.04),exc*length(p.xy));
}
float envolve(vec3 p){
  float a=atan(p.x,-p.y);
  float d=min(faixa(p,a),min(faixa(p,a+6.28318),faixa(p,a-6.28318)));
  return d*.6;
}
float mapa(vec3 p){
  if(modelo>1.5){p.yz*=rot(1.2+pitch);p.xy*=rot(yaw);return envolve(p);}   // deitado, gira sobre si mesmo
  p.yz*=rot(pitch);p.xz*=rot(yaw);return modelo<.5?anel(p):coracao(p);}
vec3 normal(vec3 p){vec2 e=vec2(.0015,0);return normalize(vec3(mapa(p+e.xyy)-mapa(p-e.xyy),mapa(p+e.yxy)-mapa(p-e.yxy),mapa(p+e.yyx)-mapa(p-e.yyx)));}
vec3 estudio(vec3 r){
  float topo=smoothstep(-.1,.9,r.y);
  float caixa1=exp(-pow((r.x-.55)*3.2,2.)-pow((r.y-.35)*2.2,2.));
  float caixa2=exp(-pow((r.x+.7)*4.,2.)-pow((r.y-.1)*3.,2.))*.7;
  float chao=smoothstep(.1,-.6,r.y)*.25;
  vec3 c=vec3(.42,.44,.5)+vec3(.7,.72,.78)*topo*.7+vec3(1.)*caixa1*1.3+vec3(1.,.95,.85)*caixa2+vec3(.55,.58,.66)*chao;
  return c;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;
  vec3 ro=vec3(0,0,4.2),rd=normalize(vec3(uv*1.05,-1.6));
  float t=0.,d;
  for(int i=0;i<90;i++){d=mapa(ro+rd*t);if(d<.0008||t>8.)break;t+=d;}
  if(t>8.){gl_FragColor=vec4(0);return;}
  vec3 p=ro+rd*t,n=normal(p),r=reflect(rd,n);
  float fres=.6+.4*pow(1.-max(dot(-rd,n),0.),3.);
  vec3 base=vec3(.93,.94,.97);
  vec3 col;
  if(modelo>1.5){
    // acetinado escovado: riscos finos ao longo da faixa, reflexo mais difuso
    vec3 q=p;q.yz*=rot(1.2+pitch);q.xy*=rot(yaw);
    float a=atan(q.x,-q.y);
    float risco=fract(sin(floor(q.z*260.+a*3.)*12.9898)*43758.5453);
    vec3 r2=normalize(r+n*.35);
    col=base*mix(estudio(r2),vec3(.82,.84,.88),.35)*(.92+.08*risco)*(.85+.15*fres);
    col+=pow(max(dot(r2,normalize(vec3(.5,.6,.6))),0.),12.)*.35;
  } else {
    col=base*estudio(r)*fres;
    col+=pow(max(dot(r,normalize(vec3(.5,.6,.6))),0.),60.)*.9;
  }
  col=pow(col,vec3(.9));
  gl_FragColor=vec4(col,1.);
}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(pr, 'res'), uYaw = gl.getUniformLocation(pr, 'yaw'), uPit = gl.getUniformLocation(pr, 'pitch'), uMod = gl.getUniformLocation(pr, 'modelo');
  let modelo = 2;
  const fig = document.querySelector('.anel3d');
  fig.querySelectorAll('[data-modelo]').forEach(b => b.addEventListener('click', () => {
    modelo = +b.dataset.modelo; quieto = 0;
    if (modelo === 2) { yaw = .6; pitch = 0; } else { yaw = .75; pitch = -.25; }
    fig.querySelectorAll('[data-modelo]').forEach(x => x.setAttribute('aria-pressed', x === b));
    fig.querySelector('b').textContent = b.dataset.nome;
  }));

  sec.classList.add('tem-3d');
  let yaw = .6, pitch = 0, vy = 0, arrastando = false, x0 = 0, y0 = 0, ultimo = 0, visivel = false, quieto = 0;
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function tamanho() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
  }
  function quadro(ts) {
    if (!visivel) return;
    const dt = Math.min(.05, (ts - ultimo) / 1000 || 0); ultimo = ts;
    if (!arrastando) {
      quieto += dt;
      if (!parado && quieto > 1.5) yaw += dt * .45;      // gira sozinho, devagar
      yaw += vy; vy *= .94;                                // inércia depois de soltar
    }
    gl.uniform2f(uRes, cv.width, cv.height); gl.uniform1f(uYaw, yaw); gl.uniform1f(uPit, pitch); gl.uniform1f(uMod, modelo);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(quadro);
  }
  cv.addEventListener('pointerdown', e => { arrastando = true; x0 = e.clientX; y0 = e.clientY; vy = 0; cv.setPointerCapture(e.pointerId); cv.classList.add('segurando'); });
  cv.addEventListener('pointermove', e => {
    if (!arrastando) return;
    const dx = (e.clientX - x0) * .012, dy = (e.clientY - y0) * .008;
    yaw += dx; vy = dx; pitch = Math.max(-1.2, Math.min(1.2, pitch + dy)); x0 = e.clientX; y0 = e.clientY; quieto = 0;
    document.querySelector('.anel3d').classList.add('tocado');
  });
  const solta = () => { arrastando = false; quieto = 0; cv.classList.remove('segurando'); };
  cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
  addEventListener('resize', tamanho);
  new IntersectionObserver(([e]) => {
    const era = visivel; visivel = e.isIntersecting;
    if (visivel && !era) { tamanho(); ultimo = performance.now(); requestAnimationFrame(quadro); }
  }).observe(cv);
})();
