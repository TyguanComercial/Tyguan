/* Tyguan · globo 3D do topo
   - Continentes em pontos prateados sobre esfera azul-noite, rede de locais ligados entre si,
     algumas rotas marítimas com pulso discreto e o anel dourado do logo. Brilho externo dourado e suave.
   - Fica parado e só gira junto com a rolagem da página (não gira sozinho nem pode ser arrastado).
   - three.js vem da CDN. Um mapa básico dos continentes está embutido abaixo; um mais detalhado vem da mesma CDN (grade de 1°, Natural Earth 1:110m,
     domínio público). Se algo falhar, fica o globo simples em SVG. */
const TERRA_RLE = '89,25,3,41,1,8,193;84,27,2,51,34,8,21,3,42,7,81;84,23,7,47,30,15,67,7,80;68,1,6,5,2,2,2,6,1,11,3,53,32,7,3,1,77,5,75;61,3,3,2,15,1,7,10,7,52,33,4,4,1,79,3,75;58,5,1,1,5,2,7,3,1,6,2,10,9,50,84,4,31,14,67;63,11,4,4,2,2,1,13,21,39,77,7,25,25,23,8,2,1,32;57,2,8,2,16,1,3,10,24,37,75,4,27,25,69;56,8,9,2,4,3,2,5,2,3,2,2,1,4,21,35,75,3,24,38,4,5,13,2,37;55,16,1,3,3,5,1,3,3,9,1,4,21,32,75,4,13,4,2,1,5,48,10,8,33;0,2,53,5,1,14,5,3,1,3,3,18,17,33,74,4,11,5,1,56,3,19,29;19,12,31,16,5,5,3,20,14,30,1,2,45,7,37,6,1,86,20;17,24,4,15,3,16,2,3,1,4,5,5,4,10,13,2,1,27,42,16,26,4,3,6,1,94,2,8,2;0,2,12,52,1,1,3,4,7,2,1,7,2,5,5,8,15,26,43,23,5,1,7,2,1,13,1,4,2,105;0,5,11,76,1,6,4,2,2,9,10,21,47,27,3,2,2,25,1,106;0,9,6,1,1,80,9,12,8,20,17,2,28,28,1,1,1,28,1,107;1,8,3,81,1,1,10,7,3,2,10,14,15,10,26,10,3,10,5,140;5,2,7,4,1,73,2,4,4,13,13,11,18,8,25,11,3,11,2,142,1;18,72,4,2,2,1,9,7,13,11,21,2,26,12,2,157,1;15,73,8,2,4,2,6,3,17,7,49,12,3,158,1;14,72,16,6,23,6,48,12,4,137,1,3,2,10,6;15,17,2,52,16,9,23,3,48,13,4,133,7,9,9;18,9,1,2,10,45,17,9,3,2,69,13,6,131,5,4,16;22,4,16,45,15,10,1,4,58,2,9,3,2,6,7,117,18,3,18;22,2,2,2,18,42,15,15,56,4,14,5,5,1,1,116,17,6,17;20,2,25,45,11,16,55,4,10,3,1,4,5,117,18,7,17;17,3,28,47,7,18,55,3,10,2,1,3,7,116,18,7,18;49,49,3,22,48,3,2,3,9,3,1,1,3,121,19,5,19;47,1,2,48,3,23,46,4,2,4,6,135,1,1,13,4,20;51,48,2,23,46,4,1,7,2,139,13,3,21;52,72,51,6,2,138,1,1,13,2,22;52,69,1,2,51,3,3,140,1,2,36;53,60,3,2,4,4,52,142,2,2,36;55,1,1,59,5,6,48,145,2,1,37;56,59,6,6,50,142,3,1,37;56,61,2,1,58,38,2,12,3,85,4,1,37;56,64,59,31,3,3,1,11,5,84,43;56,57,1,3,62,14,2,14,9,9,4,85,6,1,37;56,54,61,16,3,4,2,12,12,8,3,84,6,4,35;55,54,62,12,6,1,1,4,3,10,13,7,4,79,9,4,36;56,53,62,12,9,4,3,10,3,5,4,8,5,76,10,1,39;56,50,65,10,7,2,5,3,1,5,2,24,3,68,1,7,11,2,38;56,50,65,9,8,2,6,1,3,3,3,24,3,66,2,2,2,3,12,2,38;57,48,66,9,16,1,4,3,2,23,5,64,7,4,10,2,39;57,47,67,8,14,2,6,2,4,23,4,65,1,2,4,3,9,3,39;58,46,70,2,5,10,11,1,6,2,1,89,5,4,6,5,39;59,45,70,1,3,13,25,84,6,3,4,8,39;60,43,70,18,25,84,7,1,3,6,43;62,39,71,19,24,86,9,5,45;63,37,71,24,5,3,12,86,9,2,48;63,36,71,26,4,7,3,2,2,88,8,1,49;64,1,2,32,71,132,58;65,1,1,19,2,3,6,2,71,58,2,72,58;66,1,1,16,13,2,70,60,2,71,58;65,3,1,14,14,3,67,47,1,14,3,69,59;67,2,1,13,15,2,66,48,2,14,4,1,2,63,60;68,1,2,12,16,1,65,50,2,15,3,1,3,60,61;68,2,2,10,83,50,2,15,2,3,10,52,2,1,58;69,2,2,9,82,52,2,21,9,49,3,2,58;74,8,14,1,1,4,61,53,3,21,9,46,5,1,59;75,8,8,2,8,2,60,54,2,20,11,18,4,16,1,3,68;74,9,6,4,9,3,58,54,3,18,15,14,5,15,3,1,69;24,1,50,9,5,4,14,3,54,53,4,17,15,12,8,13,3,2,69;76,9,1,6,10,1,4,4,2,1,50,54,3,16,16,11,10,12,3,1,11,1,58;78,14,72,55,3,13,18,10,11,13,13,2,58;81,11,71,56,4,10,20,9,12,14,12,2,58;87,9,67,57,3,9,22,6,18,11,11,2,58;88,9,66,58,2,7,24,6,18,11,11,2,58;90,7,66,59,1,4,28,5,18,11,12,3,56;93,4,66,61,31,5,18,2,1,8,71;94,2,11,2,1,1,53,59,6,2,24,5,19,1,3,6,13,1,2,1,54;94,3,7,10,2,1,1,1,46,66,25,4,18,1,5,4,14,2,56;96,2,2,1,3,4,1,10,47,65,25,3,1,1,17,1,6,1,74;97,3,1,19,47,63,27,1,2,1,17,2,23,3,54;99,1,2,19,46,63,30,2,17,2,21,5,53;102,20,47,60,31,2,18,2,14,2,6,2,54;102,25,43,10,5,44,51,3,12,4,61;103,25,43,2,13,42,48,2,2,4,10,4,62;102,27,60,38,50,2,2,3,9,5,62;102,27,61,36,52,2,2,2,7,7,62;101,29,59,36,54,5,5,9,9,1,52;100,30,59,35,55,4,6,9,2,4,3,2,51;99,32,58,34,57,4,5,9,14,1,47;99,36,54,33,58,5,5,7,2,3,9,3,46;99,38,53,31,60,5,4,7,2,3,10,3,1,5,39;99,42,49,30,62,4,8,2,3,4,3,1,1,2,3,11,36;99,44,48,29,63,3,13,2,1,1,12,11,6,1,27;99,46,47,27,65,2,32,8,3,3,28;99,46,47,27,67,3,29,10,7,1,24;100,45,48,26,68,6,25,10,32;101,44,48,26,74,2,2,2,1,1,4,2,13,4,2,2,32;101,44,48,27,84,1,22,3,30;102,42,49,27,140;102,41,51,27,91,1,9,1,37;103,39,51,28,8,1,81,6,5,1,37;103,38,51,29,7,2,80,6,5,3,36;104,37,51,29,7,2,75,3,1,7,6,3,35;105,36,51,29,5,4,74,12,5,4,35;107,34,51,28,4,6,73,15,3,5,33,1;108,33,51,26,6,6,72,24,34;109,32,51,25,7,5,73,24,34;110,30,53,22,9,5,72,27,32;110,30,53,22,9,5,69,31,15,1,15;110,29,55,21,8,5,67,34,16,1,14;110,28,56,22,7,5,66,37,29;110,25,59,22,8,4,66,37,29;109,24,61,21,9,3,66,39,28;109,23,63,18,12,1,68,39,27;109,23,63,18,80,40,27;109,23,63,18,81,39,27;109,22,65,16,82,40,26;108,22,67,14,84,38,27;108,22,67,14,84,38,27;108,21,69,12,85,38,27;108,20,70,11,87,10,8,19,27;108,19,71,9,88,9,11,17,28;108,18,73,2,95,3,16,1,1,14,29;107,16,195,13,22,1,6;107,16,197,10,24,1,5;106,17,197,10,25,1,4;106,16,200,2,1,2,27,4,2;106,12,236,3,3;106,12,237,2,3;106,9,210,3,24,2,1,1,4;106,10,209,3,23,3,6;107,8,211,1,23,3,7;106,9,233,4,8;105,8,234,4,9;105,8,235,2,10;105,9,246;104,9,247;104,8,137,1,110;105,6,249;105,6,8,3,238;105,7,248;106,6,248;108,6,246;111,1,248';

(async function () {
  const caixa = document.querySelector('.hero__orbita');
  if (!caixa || !window.WebGLRenderingContext) return;
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let THREE;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  } catch (e) {
    console.warn('Globo 3D indisponível, mantendo o desenho simples.', e);
    return;
  }

  // Paleta discreta: prata levemente dourada sobre azul-noite, brilho externo dourado suave
  const OURO = new THREE.Color('#C5A059');
  const OURO_CLARO = new THREE.Color('#E6CF96');
  const R = 1.32;
  const DIST = 8.6;                       // distância da câmera: deixa folga para o anel e o brilho não cortarem

  // ---------- cena ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.className = 'globo3d';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  caixa.appendChild(renderer.domElement);

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, DIST);

  const palco = new THREE.Group();
  palco.rotation.set(0.32, 0, -0.12);
  cena.add(palco);
  const terra = new THREE.Group();
  palco.add(terra);

  const xyz = (lat, lon, r = R) => {
    const f = (90 - lat) * Math.PI / 180, t = (lon + 180) * Math.PI / 180;
    return new THREE.Vector3(-r * Math.sin(f) * Math.cos(t), r * Math.cos(f), r * Math.sin(f) * Math.sin(t));
  };

  // brilho externo dourado, leve
  palco.add(new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.13, 64, 64),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec3 vN; void main(){
        float i = clamp(pow(0.62 - dot(vN, vec3(0.0,0.0,1.0)), 3.0), 0.0, 1.6);
        gl_FragColor = vec4(0.77,0.63,0.35,1.0) * i * 0.22; }`,
    })
  ));

  // mapa básico dos continentes (grade de 1°)
  const grade = new Uint8Array(138 * 360);
  TERRA_RLE.split(';').forEach((linha, y) => {
    let x = 0, v = 0;
    linha.split(',').forEach(n => { n = +n; if (v) grade.fill(1, y * 360 + x, y * 360 + x + n); x += n; v ^= 1; });
  });
  const naTerra = (lat, lon) => {
    const y = Math.floor(90 - lat) - 8; if (y < 0 || y >= 138) return false;
    const x = ((Math.floor(lon + 180) % 360) + 360) % 360;
    return grade[y * 360 + x] === 1;
  };
  const tamanho = { value: 1 };
  const pontos = (posicoes, brilhos, cor, base) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(posicoes, 3));
    g.setAttribute('brilho', new THREE.Float32BufferAttribute(brilhos, 1));
    return new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { cor: { value: cor }, escala: tamanho, base: { value: base } },
      vertexShader: `attribute float brilho; varying float vB; varying float vF; varying float vLuz; varying float vReflexo;
        uniform float escala; uniform float base;
        void main(){ vB = brilho; vec4 mv = modelViewMatrix * vec4(position,1.0);
          vec3 n = normalize(normalMatrix * normalize(position)); vec3 v = normalize(-mv.xyz);
          vF = smoothstep(-0.02, 0.4, dot(n, v));
          vec3 L = normalize(vec3(-0.55, 0.6, 0.6));
          vLuz = 0.6 + 0.6 * max(dot(n, L), 0.0);
          vReflexo = pow(max(dot(reflect(-L, n), v), 0.0), 10.0);
          gl_PointSize = base * escala * (${DIST.toFixed(1)} / -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 cor; varying float vB; varying float vF; varying float vLuz; varying float vReflexo;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
          vec3 metal = cor * vLuz + vec3(0.92, 0.94, 0.97) * vReflexo * 0.6;
          gl_FragColor = vec4(metal, min(1.0, vB * vF * (1.0 - d * 2.0) * (1.2 + vReflexo))); }`,
    }));
  };

  // ---------- continentes em pontos prateados ----------
  // esfera escura, quase da cor do fundo, com borda dourada bem sutil
  terra.add(new THREE.Mesh(
    new THREE.SphereGeometry(R, 96, 96),
    new THREE.ShaderMaterial({
      uniforms: { luz: { value: new THREE.Vector3(-0.5, 0.5, 0.75).normalize() } },
      vertexShader: `varying vec3 vN; varying vec3 vV;
        void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0);
        vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 luz; varying vec3 vN; varying vec3 vV;
        void main(){
          float d = max(dot(vN, luz), 0.0);
          float rim = pow(1.0 - max(dot(vN, vV), 0.0), 3.0);
          vec3 base = mix(vec3(0.030,0.045,0.085), vec3(0.070,0.100,0.190), d);
          base += vec3(0.77,0.63,0.35) * rim * 0.28;
          gl_FragColor = vec4(base, 1.0); }`,
    })
  ));
  const posTerra = [], brilhoTerra = [];
  const passo = 1.05;
  for (let lat = -58; lat <= 82; lat += passo) {
    const dl = passo / Math.max(Math.cos(lat * Math.PI / 180), 0.2);
    for (let lon = -180; lon < 180; lon += dl) {
      if (!naTerra(lat, lon)) continue;
      const p = xyz(lat, lon, R * 1.003); posTerra.push(p.x, p.y, p.z);
      brilhoTerra.push(0.45 + Math.random() * 0.4);
    }
  }
  terra.add(pontos(posTerra, brilhoTerra, new THREE.Color('#B9B3A4'), 1.7));

  // ---------- rede de comércio da Tyguan (branca) ----------
  // Pontos reais: sede em Hortolândia, portos brasileiros e os grandes polos de polímeros e de logística do mundo.
  const locais = {
    // Brasil e Cone Sul
    hortolandia: [-22.86, -47.22], santos: [-23.96, -46.33], rio: [-22.89, -43.18], salvador: [-12.97, -38.51],
    pecem: [-3.54, -38.81], manaus: [-3.12, -60.02], paranagua: [-25.52, -48.51], riogrande: [-32.04, -52.10],
    buenosaires: [-34.60, -58.38],
    // Américas
    sanantonio: [-33.59, -71.61], callao: [-12.05, -77.15], colon: [9.36, -79.90], cartagena: [10.39, -75.51],
    manzanillo: [19.05, -104.32], losangeles: [33.74, -118.27], vancouver: [49.29, -123.11], houston: [29.76, -95.37],
    savannah: [32.08, -81.09], novayork: [40.67, -74.04], montreal: [45.50, -73.55],
    // Europa e África
    roterda: [51.92, 4.48], hamburgo: [53.55, 9.99], sampetersburgo: [59.93, 30.25], algeciras: [36.13, -5.45],
    genova: [44.41, 8.93], abidjan: [5.29, -4.01], lagos: [6.44, 3.39], durban: [-29.86, 31.03], mombasa: [-4.06, 39.67],
    // Oriente Médio e Ásia
    jidda: [21.48, 39.17], jubail: [27.01, 49.66], dubai: [25.01, 55.06], mumbai: [18.95, 72.95], colombo: [6.95, 79.84],
    singapura: [1.29, 103.85], hongkong: [22.30, 114.17], xangai: [31.23, 121.47], tianjin: [39.00, 117.72],
    busan: [35.10, 129.04], toquio: [35.45, 139.65], vladivostok: [43.11, 131.89],
    // Oceania
    perth: [-32.06, 115.74], sydney: [-33.97, 151.21], auckland: [-36.84, 174.77],
    // Pacífico
    honolulu: [21.31, -157.87], papeete: [-17.54, -149.57], guam: [13.44, 144.79],
  };
  // ligações equilibradas pelo globo: malhas regionais + travessias oceânicas (estas com o brilho passando)
  const ligacoes = [
    ['hortolandia', 'santos', 'local'], ['manaus', 'pecem', 'local'], ['pecem', 'salvador', 'local'], ['salvador', 'rio', 'local'],
    ['rio', 'santos', 'local'], ['santos', 'paranagua', 'local'], ['paranagua', 'riogrande', 'local'], ['riogrande', 'buenosaires', 'local'],
    ['buenosaires', 'sanantonio', 'local'], ['sanantonio', 'callao', 'local'], ['callao', 'colon', 'local'], ['colon', 'cartagena', 'local'],
    ['colon', 'manzanillo', 'local'], ['manzanillo', 'losangeles', 'local'], ['losangeles', 'vancouver', 'local'],
    ['cartagena', 'houston', 'local'], ['houston', 'savannah', 'local'], ['savannah', 'novayork', 'local'], ['novayork', 'montreal', 'local'],
    ['houston', 'losangeles', 'local'],
    ['roterda', 'hamburgo', 'local'], ['hamburgo', 'sampetersburgo', 'local'], ['roterda', 'algeciras', 'local'], ['algeciras', 'genova', 'local'],
    ['algeciras', 'abidjan', 'local'], ['abidjan', 'lagos', 'local'], ['durban', 'mombasa', 'local'],
    ['genova', 'jidda', 'local'], ['jidda', 'jubail', 'local'], ['jubail', 'dubai', 'local'], ['dubai', 'mumbai', 'local'],
    ['mumbai', 'colombo', 'local'], ['colombo', 'singapura', 'local'], ['singapura', 'hongkong', 'local'], ['hongkong', 'xangai', 'local'],
    ['xangai', 'tianjin', 'local'], ['xangai', 'busan', 'local'], ['busan', 'vladivostok', 'local'], ['busan', 'toquio', 'local'],
    ['perth', 'sydney', 'local'], ['sydney', 'auckland', 'local'],
    ['santos', 'houston', 'rota'], ['santos', 'algeciras', 'rota'], ['salvador', 'lagos', 'rota'], ['santos', 'durban', 'rota'],
    ['novayork', 'roterda', 'rota'], ['mombasa', 'mumbai', 'rota'], ['durban', 'perth', 'rota'], ['singapura', 'perth', 'rota'],
    ['losangeles', 'honolulu', 'rota'], ['honolulu', 'toquio', 'rota'], ['vancouver', 'busan', 'rota'], ['honolulu', 'guam', 'rota'],
    ['guam', 'hongkong', 'rota'], ['guam', 'sydney', 'rota'], ['honolulu', 'papeete', 'rota'], ['callao', 'papeete', 'rota'],
    ['papeete', 'auckland', 'rota'],
  ];
  const PRATA_REDE = new THREE.Color('#FFFFFF');   // rede em branco
  const arco = (va, vb, n, alt) => {
    const ang = va.angleTo(vb), pts = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const v = va.clone().multiplyScalar(Math.sin((1 - t) * ang) / Math.sin(ang))
        .add(vb.clone().multiplyScalar(Math.sin(t * ang) / Math.sin(ang)));
      pts.push(v.normalize().multiplyScalar(R * (1.004 + Math.sin(Math.PI * t) * alt * Math.min(ang, 0.9))));  // rotas longas não sobem demais
    }
    return pts;
  };
  const tempo = { value: 0 };
  ligacoes.forEach(([a, b, tipo], i) => {
    const va = xyz(...locais[a], 1).normalize(), vb = xyz(...locais[b], 1).normalize();
    const n = tipo === 'rota' ? 140 : 48;
    const pts = arco(va, vb, n, tipo === 'rota' ? 0.09 : 0.04);
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    g.setAttribute('t', new THREE.Float32BufferAttribute(pts.map((_, k) => k / n), 1));
    terra.add(new THREE.Line(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { tempo, fase: { value: i * 0.29 }, cor: { value: PRATA_REDE },
                  base: { value: tipo === 'rota' ? 0.3 : 0.26 }, comPulso: { value: tipo === 'rota' ? 1 : 0 } },
      vertexShader: `attribute float t; varying float vT; varying float vF;
        void main(){ vT = t; vec4 mv = modelViewMatrix * vec4(position,1.0);
          vec3 n = normalize(normalMatrix * normalize(position)); vF = smoothstep(-0.05, 0.3, dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float tempo; uniform float fase; uniform vec3 cor; uniform float base; uniform float comPulso; varying float vT; varying float vF;
        void main(){ float p = fract(tempo * 0.04 + fase);
          float pulso = comPulso * smoothstep(0.08, 0.0, abs(vT - p));
          gl_FragColor = vec4(cor, (base + pulso * 0.32) * vF); }`,
    })));
  });
  // vértices: a sede um pouco maior; demais locais menores
  const lp = [], lb = [], sp = [];
  Object.entries(locais).forEach(([nome, [la, lo]]) => {
    const p = xyz(la, lo, R * 1.006);
    if (nome === 'hortolandia') sp.push(p.x, p.y, p.z); else { lp.push(p.x, p.y, p.z); lb.push(0.95); }
  });
  terra.add(pontos(lp, lb, PRATA_REDE, 2.8));
  terra.add(pontos(sp, [1.0], PRATA_REDE, 5.2));

  // anel dourado do logo
  const anel = new THREE.Group(); anel.rotation.set(1.06, 0.2, -0.42); palco.add(anel);
  anel.add(new THREE.Mesh(new THREE.TorusGeometry(R * 1.42, 0.012, 12, 260),
    new THREE.MeshBasicMaterial({ color: '#C9A862', transparent: true, opacity: 0.9 })));
  anel.add(new THREE.Mesh(new THREE.TorusGeometry(R * 1.55, 0.004, 8, 260),
    new THREE.MeshBasicMaterial({ color: OURO, transparent: true, opacity: 0.3 })));
  const halo = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,236,190,.95)'); r.addColorStop(.3, 'rgba(220,190,120,.45)'); r.addColorStop(1, 'rgba(197,160,89,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  })();
  const satelite = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  satelite.scale.setScalar(0.18); anel.add(satelite);

  // ---------- tamanho ----------
  function ajustar() {
    const w = caixa.clientWidth;
    renderer.setSize(w, w, false);
    camera.updateProjectionMatrix();
    tamanho.value = Math.max(w / 700, 0.55) * Math.min(window.devicePixelRatio || 1, 2);
  }
  ajustar();
  new ResizeObserver(ajustar).observe(caixa);

  // ---------- interação ----------
  // A rolagem é lida dentro do próprio quadro de animação e suavizada pelo tempo,
  // o que evita os "tiques" de quando o evento de rolagem e o desenho não andam juntos.
  const base = -Math.PI / 4;
  // O planeta só se move com a rolagem da página: não gira sozinho e não pode ser arrastado.
  let rolagem = window.scrollY;
  const tela3d = renderer.domElement;

  let visivel = true;
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(caixa);

  // O globo já aparece pronto, sem surgir aos poucos: desenha o primeiro quadro e só então troca o desenho simples por ele.
  const relogio = new THREE.Clock();
  function posicionar() {
    terra.rotation.y = base + rolagem * 0.0011;
    palco.rotation.x = 0.32 + Math.min(rolagem * 0.0001, 0.1);
    satelite.position.set(Math.cos(tempo.value * 0.14) * R * 1.42, Math.sin(tempo.value * 0.14) * R * 1.42, 0);
  }
  posicionar(); renderer.render(cena, camera);
  tela3d.style.opacity = 1;
  caixa.classList.add('globo-pronto');
  function quadro() {
    requestAnimationFrame(quadro);
    const dt = Math.min(relogio.getDelta(), 0.05);
    if (!visivel) return;
    const k = 1 - Math.exp(-dt * 4);           // suavização independente da taxa de quadros
    rolagem += (window.scrollY - rolagem) * k;
    if (!calmo) tempo.value += dt;
    posicionar();
    renderer.render(cena, camera);
  }
  quadro();
})();
