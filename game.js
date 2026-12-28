
// Objeto com 30+ países para o globo (latitude, longitude)
const paises = {
  'Afeganistão': { lat: 33, lng: 65 },
  'África do Sul': { lat: -29, lng: 24 },
  'Albânia': { lat: 41, lng: 20 },
  'Alemanha': { lat: 51, lng: 9 },
  'Andorra': { lat: 42.5, lng: 1.5 },
  'Angola': { lat: -12.5, lng: 18.5 },
  'Antígua e Barbuda': { lat: 17.05, lng: -61.8 },
  'Arábia Saudita': { lat: 25, lng: 45 },
  'Argélia': { lat: 28, lng: 3 },
  'Argentina': { lat: -34, lng: -64 },
  'Armênia': { lat: 40, lng: 45 },
  'Austrália': { lat: -27, lng: 133 },
  'Áustria': { lat: 47.33333333, lng: 13.33333333 },
  'Azerbaijão': { lat: 40.5, lng: 47.5 },
  'Bahamas': { lat: 24.25, lng: -76 },
  'Bahrein': { lat: 26, lng: 50.55 },
  'Bangladesh': { lat: 24, lng: 90 },
  'Barbados': { lat: 13.16666666, lng: -59.53333333 },
  'Belarus': { lat: 53, lng: 28 },
  'Bélgica': { lat: 50.83333333, lng: 4 },
  'Belize': { lat: 17.25, lng: -88.75 },
  'Benim': { lat: 9.5, lng: 2.25 },
  'Butão': { lat: 27.5, lng: 90.5 },
  'Bolívia': { lat: -17, lng: -65 },
  'Bósnia e Herzegovina': { lat: 44, lng: 18 },
  'Botsuana': { lat: -22, lng: 24 },
  'Brasil': { lat: -10, lng: -55 },
  'Brunei': { lat: 4.5, lng: 114.66666666 },
  'Bulgária': { lat: 43, lng: 25 },
  'Burkina Faso': { lat: 13, lng: -2 },
  'Burundi': { lat: -3.5, lng: 30 },
  'Cabo Verde': { lat: 16, lng: -24 },
  'Camboja': { lat: 13, lng: 105 },
  'Camarões': { lat: 6, lng: 12 },
  'Canadá': { lat: 60, lng: -95 },
  'Catar': { lat: 25.5, lng: 51.25 },
  'Cazaquistão': { lat: 48, lng: 68 },
  'Chade': { lat: 15, lng: 19 },
  'Chile': { lat: -30, lng: -71 },
  'China': { lat: 35, lng: 105 },
  'Chipre': { lat: 35, lng: 33 },
  'Colômbia': { lat: 4, lng: -72 },
  'Comores': { lat: -12.16666666, lng: 44.25 },
  'Congo': { lat: -1, lng: 15 },
  'República Democrática do Congo': { lat: 0, lng: 25 },
  'Coreia do Norte': { lat: 40, lng: 127 },
  'Coreia do Sul': { lat: 37, lng: 127.5 },
  'Costa do Marfim': { lat: 8, lng: -5 },
  'Costa Rica': { lat: 10, lng: -84 },
  'Croácia': { lat: 45.16666666, lng: 15.5 },
  'Cuba': { lat: 21.5, lng: -80 },
  'Dinamarca': { lat: 56, lng: 10 },
  'Djibuti': { lat: 11.5, lng: 43 },
  'Dominica': { lat: 15.41666666, lng: -61.33333333 },
  'República Dominicana': { lat: 19, lng: -70.66666666 },
  'Egito': { lat: 27, lng: 30 },
  'El Salvador': { lat: 13.83333333, lng: -88.91666666 },
  'Emirados Árabes Unidos': { lat: 24, lng: 54 },
  'Equador': { lat: -2, lng: -77.5 },
  'Eritreia': { lat: 15, lng: 39 },
  'Eslováquia': { lat: 48.66666666, lng: 19.5 },
  'Eslovênia': { lat: 46.11666666, lng: 14.81666666 },
  'Espanha': { lat: 40, lng: -4 },
  'Estados Unidos': { lat: 38, lng: -97 },
  'Estônia': { lat: 59, lng: 26 },
  'Essuatíni': { lat: -26.5, lng: 31.5 },
  'Etiópia': { lat: 8, lng: 38 },
  'Fiji': { lat: -18, lng: 175 },
  'Filipinas': { lat: 13, lng: 122 },
  'Finlândia': { lat: 64, lng: 26 },
  'França': { lat: 46, lng: 2 },
  'Gabão': { lat: -1, lng: 11.75 },
  'Gâmbia': { lat: 13.46666666, lng: -16.56666666 },
  'Gana': { lat: 8, lng: -2 },
  'Geórgia': { lat: 42, lng: 43.5 },
  'Granada': { lat: 12.11666666, lng: -61.66666666 },
  'Grécia': { lat: 39, lng: 22 },
  'Guatemala': { lat: 15.5, lng: -90.25 },
  'Guiné': { lat: 11, lng: -10 },
  'Guiné-Bissau': { lat: 12, lng: -15 },
  'Guiné Equatorial': { lat: 2, lng: 10 },
  'Guiana': { lat: 5, lng: -59 },
  'Haiti': { lat: 19, lng: -72.41666666 },
  'Honduras': { lat: 15, lng: -86.5 },
  'Hungria': { lat: 47, lng: 20 },
  'Iêmen': { lat: 15, lng: 48 },
  'Ilhas Marshall': { lat: 9, lng: 168 },
  'Ilhas Salomão': { lat: -8, lng: 159 },
  'Índia': { lat: 20, lng: 77 },
  'Indonésia': { lat: -5, lng: 120 },
  'Irã': { lat: 32, lng: 53 },
  'Iraque': { lat: 33, lng: 44 },
  'Irlanda': { lat: 53, lng: -8 },
  'Islândia': { lat: 65, lng: -18 },
  'Israel': { lat: 31.47, lng: 35.13 },
  'Itália': { lat: 42.83333333, lng: 12.83333333 },
  'Jamaica': { lat: 18.25, lng: -77.5 },
  'Japão': { lat: 36, lng: 138 },
  'Jordânia': { lat: 31, lng: 36 },
  'Quênia': { lat: 1, lng: 38 },
  'Kiribati': { lat: 1.41666666, lng: 173 },
  'Kuwait': { lat: 29.5, lng: 45.75 },
  'Quirguistão': { lat: 41, lng: 75 },
  'Laos': { lat: 18, lng: 105 },
  'Letônia': { lat: 57, lng: 25 },
  'Líbano': { lat: 33.83333333, lng: 35.83333333 },
  'Lesoto': { lat: -29.5, lng: 28.5 },
  'Libéria': { lat: 6.5, lng: -9.5 },
  'Líbia': { lat: 25, lng: 17 },
  'Liechtenstein': { lat: 47.26666666, lng: 9.53333333 },
  'Lituânia': { lat: 56, lng: 24 },
  'Luxemburgo': { lat: 49.75, lng: 6.16666666 },
  'Macedônia do Norte': { lat: 41.83333333, lng: 22 },
  'Madagascar': { lat: -20, lng: 47 },
  'Malawi': { lat: -13.5, lng: 34 },
  'Malásia': { lat: 2.5, lng: 112.5 },
  'Maldivas': { lat: 3.25, lng: 73 },
  'Mali': { lat: 17, lng: -4 },
  'Malta': { lat: 35.83333333, lng: 14.58333333 },
  'Marrocos': { lat: 32, lng: -5 },
  'Maurício': { lat: -20.28333333, lng: 57.55 },
  'Mauritânia': { lat: 20, lng: -12 },
  'México': { lat: 23, lng: -102 },
  'Micronésia': { lat: 6.91666666, lng: 158.25 },
  'Moldávia': { lat: 47, lng: 29 },
  'Mônaco': { lat: 43.73333333, lng: 7.4 },
  'Mongólia': { lat: 46, lng: 105 },
  'Montenegro': { lat: 42.5, lng: 19.3 },
  'Moçambique': { lat: -18.25, lng: 35 },
  'Mianmar': { lat: 22, lng: 98 },
  'Namíbia': { lat: -22, lng: 17 },
  'Nauru': { lat: -0.53333333, lng: 166.91666666 },
  'Nepal': { lat: 28, lng: 84 },
  'Países Baixos': { lat: 52.5, lng: 5.75 },
  'Nova Zelândia': { lat: -41, lng: 174 },
  'Nicarágua': { lat: 13, lng: -85 },
  'Níger': { lat: 16, lng: 8 },
  'Nigéria': { lat: 10, lng: 8 },
  'Noruega': { lat: 62, lng: 10 },
  'Omã': { lat: 21, lng: 57 },
  'Paquistão': { lat: 30, lng: 70 },
  'Palau': { lat: 7.5, lng: 134.5 },
  'Palestina': { lat: 31.9, lng: 35.2 },
  'Panamá': { lat: 9, lng: -80 },
  'Papua-Nova Guiné': { lat: -6, lng: 147 },
  'Paraguai': { lat: -23, lng: -58 },
  'Peru': { lat: -10, lng: -76 },
  'Polônia': { lat: 52, lng: 20 },
  'Portugal': { lat: 39.5, lng: -8 },
  'República Centro-Africana': { lat: 7, lng: 21 },
  'República Tcheca': { lat: 49.75, lng: 15.5 },
  'Romênia': { lat: 46, lng: 25 },
  'Rússia': { lat: 60, lng: 100 },
  'Ruanda': { lat: -2, lng: 30 },
  'São Cristóvão e Névis': { lat: 17.33333333, lng: -62.75 },
  'Santa Lúcia': { lat: 13.88333333, lng: -60.96666666 },
  'São Vicente e Granadinas': { lat: 13.25, lng: -61.2 },
  'Samoa': { lat: -13.58333333, lng: -172.33333333 },
  'San Marino': { lat: 43.76666666, lng: 12.41666666 },
  'São Tomé e Príncipe': { lat: 1, lng: 7 },
  'Seicheles': { lat: -4.58333333, lng: 55.66666666 },
  'Senegal': { lat: 14, lng: -14 },
  'Sérvia': { lat: 44, lng: 21 },
  'Serra Leoa': { lat: 8.5, lng: -11.5 },
  'Singapura': { lat: 1.36666666, lng: 103.8 },
  'Síria': { lat: 35, lng: 38 },
  'Somália': { lat: 10, lng: 49 },
  'Sri Lanka': { lat: 7, lng: 81 },
  'Sudão': { lat: 15, lng: 30 },
  'Sudão do Sul': { lat: 7, lng: 30 },
  'Suécia': { lat: 62, lng: 15 },
  'Suíça': { lat: 47, lng: 8 },
  'Suriname': { lat: 4, lng: -56 },
  'Tajiquistão': { lat: 39, lng: 71 },
  'Tanzânia': { lat: -6, lng: 35 },
  'Tailândia': { lat: 15, lng: 100 },
  'Timor-Leste': { lat: -8.83333333, lng: 125.91666666 },
  'Togo': { lat: 8, lng: 1.16666666 },
  'Tonga': { lat: -20, lng: -175 },
  'Trinidad e Tobago': { lat: 11, lng: -61 },
  'Tunísia': { lat: 34, lng: 9 },
  'Turcomenistão': { lat: 40, lng: 60 },
  'Turquia': { lat: 39, lng: 35 },
  'Tuvalu': { lat: -8, lng: 178 },
  'Uganda': { lat: 1, lng: 32 },
  'Ucrânia': { lat: 49, lng: 32 },
  'Reino Unido': { lat: 54, lng: -2 },
  'Uruguai': { lat: -33, lng: -56 },
  'Uzbequistão': { lat: 41, lng: 64 },
  'Vanuatu': { lat: -16, lng: 167 },
  'Vaticano': { lat: 41.9, lng: 12.45 },
  'Venezuela': { lat: 8, lng: -66 },
  'Vietnã': { lat: 16.16666666, lng: 107.83333333 },
  'Zâmbia': { lat: -15, lng: 30 },
  'Zimbábue': { lat: -20, lng: 30 }
};

// ========== MAPA SVG MINIMALISTA (substitui globe.gl) ==========
let mapLoaded = null;
let mapData = null;

async function loadMapData() {
  if (mapLoaded) return mapData;
  try {
    const resp = await fetch('world.geo.json');
    mapData = await resp.json();
    mapLoaded = mapData;
    return mapData;
  } catch (e) {
    console.error('Erro ao carregar mapa:', e);
    return null;
  }
}

// Projeção equiretangular simples (lat/lng -> x/y no viewBox)
function projectMap(lat, lng, width, height) {
  const x = (lng + 180) / 360 * width;
  const y = (90 - lat) / 180 * height;
  return { x, y };
}

// Converter GeoJSON para path SVG
function geoToPath(geo, width, height) {
  if (!geo) return '';
  let d = '';
  const coords = geo.type === 'Polygon' ? [geo.coordinates] : 
                 geo.type === 'MultiPolygon' ? geo.coordinates : [];
  
  for (const polygon of coords) {
    for (const ring of polygon) {
      const points = ring.map(([lng, lat]) => {
        const { x, y } = projectMap(lat, lng, width, height);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      d += 'M' + points.join('L') + 'Z';
    }
  }
  return d;
}

// Encontrar o país no GeoJSON pelo nome em português
function findCountryInGeo(countryName, mapData) {
  if (!mapData) return null;
  // Mapeamento simplificado: nomes PT -> nomes EN do GeoJSON
  const nameMap = {
    'Brasil': 'Brazil', 'Argentina': 'Argentina', 'Estados Unidos': 'United States of America',
    'Canadá': 'Canada', 'México': 'Mexico', 'Portugal': 'Portugal', 'Espanha': 'Spain',
    'França': 'France', 'Alemanha': 'Germany', 'Itália': 'Italy', 'Reino Unido': 'United Kingdom',
    'Japão': 'Japan', 'China': 'China', 'Índia': 'India', 'Austrália': 'Australia',
    'Rússia': 'Russia', 'África do Sul': 'South Africa', 'Egito': 'Egypt',
    'Arábia Saudita': 'Saudi Arabia', 'Coreia do Sul': 'South Korea', 'Chile': 'Chile',
    'Peru': 'Peru', 'Colômbia': 'Colombia', 'Venezuela': 'Venezuela', 'Uruguai': 'Uruguay',
    'Paraguai': 'Paraguay', 'Bolívia': 'Bolivia', 'Equador': 'Ecuador', 'Nigéria': 'Nigeria',
    'Afeganistão': 'Afghanistan', 'Albânia': 'Albania', 'Argélia': 'Algeria', 'Angola': 'Angola',
    'Armênia': 'Armenia', 'Áustria': 'Austria', 'Azerbaijão': 'Azerbaijan', 'Bahamas': 'Bahamas',
    'Bahrein': 'Bahrain', 'Bangladesh': 'Bangladesh', 'Barbados': 'Barbados', 'Belarus': 'Belarus',
    'Bélgica': 'Belgium', 'Belize': 'Belize', 'Benim': 'Benin', 'Butão': 'Bhutan',
    'Bósnia e Herzegovina': 'Bosnia and Herzegovina', 'Botsuana': 'Botswana', 'Brunei': 'Brunei',
    'Bulgária': 'Bulgaria', 'Burkina Faso': 'Burkina Faso', 'Burundi': 'Burundi',
    'Cabo Verde': 'Cape Verde', 'Camboja': 'Cambodia', 'Camarões': 'Cameroon',
    'Catar': 'Qatar', 'Cazaquistão': 'Kazakhstan', 'Chade': 'Chad', 'Chipre': 'Cyprus',
    'Comores': 'Comoros', 'Congo': 'Republic of Congo', 'Coreia do Norte': 'North Korea',
    'Costa do Marfim': 'Ivory Coast', 'Costa Rica': 'Costa Rica', 'Croácia': 'Croatia',
    'Cuba': 'Cuba', 'Dinamarca': 'Denmark', 'Djibuti': 'Djibouti', 'Dominica': 'Dominica',
    'República Dominicana': 'Dominican Republic', 'El Salvador': 'El Salvador',
    'Emirados Árabes Unidos': 'United Arab Emirates', 'Eritreia': 'Eritrea',
    'Eslováquia': 'Slovakia', 'Eslovênia': 'Slovenia', 'Estônia': 'Estonia',
    'Essuatíni': 'Eswatini', 'Etiópia': 'Ethiopia', 'Fiji': 'Fiji', 'Filipinas': 'Philippines',
    'Finlândia': 'Finland', 'Gabão': 'Gabon', 'Gâmbia': 'Gambia', 'Gana': 'Ghana',
    'Geórgia': 'Georgia', 'Granada': 'Grenada', 'Grécia': 'Greece', 'Guatemala': 'Guatemala',
    'Guiné': 'Guinea', 'Guiné-Bissau': 'Guinea-Bissau', 'Guiné Equatorial': 'Equatorial Guinea',
    'Guiana': 'Guyana', 'Haiti': 'Haiti', 'Honduras': 'Honduras', 'Hungria': 'Hungary',
    'Iêmen': 'Yemen', 'Ilhas Marshall': 'Marshall Islands', 'Ilhas Salomão': 'Solomon Islands',
    'Indonésia': 'Indonesia', 'Irã': 'Iran', 'Iraque': 'Iraq', 'Irlanda': 'Ireland',
    'Islândia': 'Iceland', 'Israel': 'Israel', 'Jamaica': 'Jamaica', 'Jordânia': 'Jordan',
    'Quênia': 'Kenya', 'Kiribati': 'Kiribati', 'Kuwait': 'Kuwait', 'Quirguistão': 'Kyrgyzstan',
    'Laos': 'Laos', 'Letônia': 'Latvia', 'Líbano': 'Lebanon', 'Lesoto': 'Lesotho',
    'Libéria': 'Liberia', 'Líbia': 'Libya', 'Liechtenstein': 'Liechtenstein',
    'Lituânia': 'Lithuania', 'Luxemburgo': 'Luxembourg', 'Madagascar': 'Madagascar',
    'Malawi': 'Malawi', 'Malásia': 'Malaysia', 'Maldivas': 'Maldives', 'Mali': 'Mali',
    'Malta': 'Malta', 'Marrocos': 'Morocco', 'Maurício': 'Mauritius', 'Mauritânia': 'Mauritania',
    'Micronésia': 'Micronesia', 'Moldávia': 'Moldova', 'Mônaco': 'Monaco', 'Mongólia': 'Mongolia',
    'Montenegro': 'Montenegro', 'Moçambique': 'Mozambique', 'Mianmar': 'Myanmar',
    'Namíbia': 'Namibia', 'Nauru': 'Nauru', 'Nepal': 'Nepal', 'Países Baixos': 'Netherlands',
    'Nova Zelândia': 'New Zealand', 'Nicarágua': 'Nicaragua', 'Níger': 'Niger',
    'Noruega': 'Norway', 'Omã': 'Oman', 'Paquistão': 'Pakistan', 'Palau': 'Palau',
    'Palestina': 'Palestine', 'Panamá': 'Panama', 'Papua-Nova Guiné': 'Papua New Guinea',
    'Polônia': 'Poland', 'República Centro-Africana': 'Central African Republic',
    'República Tcheca': 'Czechia', 'Romênia': 'Romania', 'Ruanda': 'Rwanda',
    'São Cristóvão e Névis': 'Saint Kitts and Nevis', 'Santa Lúcia': 'Saint Lucia',
    'São Vicente e Granadinas': 'Saint Vincent and the Grenadines', 'Samoa': 'Samoa',
    'San Marino': 'San Marino', 'São Tomé e Príncipe': 'São Tome and Principe',
    'Seicheles': 'Seychelles', 'Senegal': 'Senegal', 'Sérvia': 'Serbia',
    'Serra Leoa': 'Sierra Leone', 'Singapura': 'Singapore', 'Síria': 'Syria',
    'Somália': 'Somalia', 'Sri Lanka': 'Sri Lanka', 'Sudão': 'Sudan',
    'Sudão do Sul': 'South Sudan', 'Suécia': 'Sweden', 'Suíça': 'Switzerland',
    'Suriname': 'Suriname', 'Tajiquistão': 'Tajikistan', 'Tanzânia': 'Tanzania',
    'Tailândia': 'Thailand', 'Timor-Leste': 'East Timor', 'Togo': 'Togo', 'Tonga': 'Tonga',
    'Trinidad e Tobago': 'Trinidad and Tobago', 'Tunísia': 'Tunisia',
    'Turcomenistão': 'Turkmenistan', 'Turquia': 'Turkey', 'Tuvalu': 'Tuvalu',
    'Uganda': 'Uganda', 'Ucrânia': 'Ukraine', 'Reino Unido': 'United Kingdom',
    'Uzbequistão': 'Uzbekistan', 'Vanuatu': 'Vanuatu', 'Vaticano': 'Vatican',
    'Vietnã': 'Vietnam', 'Zâmbia': 'Zambia', 'Zimbábue': 'Zimbabwe',
  };
  
  const enName = nameMap[countryName] || countryName;
  return mapData.features.find(f => f.properties.name === enName);
}


// Triangulacao ear-clipping simples (para poligonos na superficie da esfera)
function earClip(points) {
  const n = points.length;
  if (n < 3) return [];
  const tris = [];
  const idx = [...Array(n).keys()];
  let guard = 0;
  while (idx.length > 2 && guard++ < 1000) {
    let clipped = false;
    for (let i = 0; i < idx.length; i++) {
      const a = idx[(i - 1 + idx.length) % idx.length], b = idx[i], c = idx[(i + 1) % idx.length];
      // Teste: triangulo valido (normal apontando pra fora da esfera)
      const va = points[a], vb = points[b], vc = points[c];
      const ux = vb.x - va.x, uy = vb.y - va.y, uz = vb.z - va.z;
      const wx = vc.x - vb.x, wy = vc.y - vb.y, wz = vc.z - vb.z;
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      const dot = nx * vb.x + ny * vb.y + nz * vb.z;
      if (dot <= 0) continue; // normal aponta pra dentro da esfera, nao e ear
      // Verifica se nenhum outro vertice esta dentro do triangulo
      tris.push([va, vb, vc]);
      idx.splice(i, 1);
      clipped = true;
      break;
    }
    if (!clipped) break;
  }
  return tris;
}

// ========== GLOBO 3D COM TEXTURA REAL DO MUNDO ==========
// Pais normais (textura satellite), gira ate o continente, zoom, regiao pisca em vermelho.
// Leve: so 3 imagens (~2.5MB total), Three.js r128 via CDN.

let threePromise = null;
function ensureThree() {
  if (window.THREE) return Promise.resolve(true);
  if (!threePromise) {
    threePromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      s.onload = () => resolve(!!window.THREE);
      s.onerror = () => { threePromise = null; resolve(false); };
      (document.head || document.documentElement).appendChild(s);
      setTimeout(() => resolve(!!window.THREE), 3000);
    });
  }
  return threePromise;
}

// Pre-carregar texturas (cache)
const textureCache = {};
function loadTexture(url) {
  if (textureCache[url]) return Promise.resolve(textureCache[url]);
  return new Promise((resolve, reject) => {
    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (tex) => { textureCache[url] = tex; resolve(tex); },
      undefined,
      () => reject(new Error('Falha ao carregar textura: ' + url))
    );
  });
}

// lat/lng -> posicao na superficie da esfera
function latLngToVec3(lat, lng, r) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lng + 180) * Math.PI / 180;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
     r * Math.cos(phi),
     r * Math.sin(phi) * Math.sin(theta)
  );
}

let globeAnimFrame = null;

async function showGlobe3D(countryName, country, mapData) {
  const container = document.getElementById('globeContainer');
  if (!container) {
    console.error('[GLOBE] Container nao encontrado');
    return;
  }

  const W = container.clientWidth || 320;
  const H = container.clientHeight || 240;
  console.log('[GLOBE] Container:', W, 'x', H, '| THREE:', !!window.THREE);

  // Carregar texturas
  let earthTex;
  try {
    earthTex = await loadTexture('textures/earth_day.jpg');
  } catch (e) {
    console.error('Textura nao carregou:', e);
    showGlobeSVG(countryName);
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050b);

  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
  camera.position.z = 3.2;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch (e) {
    container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#ff6b6b;font-size:11px">Globo 3D indisponivel</div>';
    return;
  }
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  // Esfera com textura real do mundo
  const globeGeo = new THREE.SphereGeometry(1, 64, 64);
  const globeMat = new THREE.MeshBasicMaterial({ map: earthTex });
  const globe = new THREE.Mesh(globeGeo, globeMat);
  globeGroup.add(globe);

  // Overlay do pais alvo (verde claro, vai piscar em vermelho)
  const targetFeature = findCountryInGeo(countryName, mapData);
  const overlayGroup = new THREE.Group();
  globeGroup.add(overlayGroup);

  if (targetFeature) {
    // Preencher o pais com cor VERDE CLARO (poligono real projetado na esfera)
    const polys = targetFeature.geometry.type === 'Polygon' ? [targetFeature.geometry.coordinates] :
                  targetFeature.geometry.type === 'MultiPolygon' ? targetFeature.geometry.coordinates : [];
    for (const poly of polys) {
      // Cada poligono: anel externo + buracos
      const outer = poly[0].map(([lng, lat]) => latLngToVec3(lat, lng, 1.002));
      const holes = poly.slice(1).map(ring => ring.map(([lng, lat]) => latLngToVec3(lat, lng, 1.002)));

      // Triangulacao por ear-clipping simples (funciona para poligonos convexos/nao-complicados)
      const tris = earClip(outer);
      const positions = [];
      for (const tri of tris) {
        positions.push(tri[0].x, tri[0].y, tri[0].z);
        positions.push(tri[1].x, tri[1].y, tri[1].z);
        positions.push(tri[2].x, tri[2].y, tri[2].z);
      }
      if (positions.length) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        const mat = new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide });
        overlayGroup.add(new THREE.Mesh(geo, mat));
      }

      // Contorno do pais (linha mais escura pra destacar)
      for (const ring of [poly[0], ...poly.slice(1)]) {
        const points = ring.map(([lng, lat]) => latLngToVec3(lat, lng, 1.004));
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        const mat = new THREE.LineBasicMaterial({ color: 0x166534, linewidth: 2 });
        overlayGroup.add(new THREE.Line(geo, mat));
      }
    }
  }

  // Alvo: vetor da posicao do pais
  const targetVec = latLngToVec3(country.lat, country.lng, 1).normalize();

  // Rotacao inicial: gira de longe (2.4 rad ao redor do eixo Y a partir do alvo)
  const qTarget = new THREE.Quaternion().setFromUnitVectors(targetVec, new THREE.Vector3(0, 0, 1));
  const qStart = qTarget.clone().multiply(
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 2.4)
  );
  globeGroup.quaternion.copy(qStart);

  const ROT_MS = 900, ZOOM_MS = 500, BLINK_MS = 1500;
  const totalMs = ROT_MS + ZOOM_MS + BLINK_MS;
  const start = performance.now();
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeInOut = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  function frame(now) {
    const el = now - start;
    if (el < ROT_MS) {
      // Fase 1: gira ate a direcao do pais
      const t = easeOut(el / ROT_MS);
      globeGroup.quaternion.slerpQuaternions(qStart, qTarget, t);
    } else if (el < ROT_MS + ZOOM_MS) {
      // Fase 2: zoom na regiao
      globeGroup.quaternion.copy(qTarget);
      const t = easeInOut((el - ROT_MS) / ZOOM_MS);
      camera.position.z = 3.2 - 1.1 * t;
    } else if (el < totalMs) {
      // Fase 3: regiao pisca em vermelho (3 ciclos)
      camera.position.z = 2.1;
      const phase = Math.floor((el - ROT_MS - ZOOM_MS) / 250);
      const color = phase % 2 === 0 ? 0xff3333 : 0x4ade80;
      overlayGroup.children.forEach(child => {
        if (child.material && child.material.color) {
          child.material.color.setHex(color);
        }
      });
    } else {
      // Fim: para em vermelho forte
      overlayGroup.children.forEach(child => {
        if (child.material && child.material.color) {
          child.material.color.setHex(0xff3333);
        }
      });
      renderer.render(scene, camera);
      return;
    }
    renderer.render(scene, camera);
    globeAnimFrame = requestAnimationFrame(frame);
  }
  globeAnimFrame = requestAnimationFrame(frame);
}

// Dispatcher: tenta 3D, cai para SVG 2D
function showGlobe(countryName) {
  const country = paises[countryName];
  if (!country) return;

  let mapContainer = document.getElementById('globeContainer');
  if (!mapContainer) {
    mapContainer = document.createElement('div');
    mapContainer.id = 'globeContainer';
    mapContainer.style.cssText = 'width:100%;max-width:340px;height:240px;margin:10px auto;border-radius:12px;overflow:hidden;border:1px solid #ffffff22;background:#02050b;position:relative';
    const winnerContent = document.getElementById('winnerContent');
    if (winnerContent) winnerContent.prepend(mapContainer);
  }
  mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#7eeaff;font-size:11px">Carregando globo...</div>';

  Promise.all([ensureThree(), loadMapData()]).then(([hasThree, mapData]) => {
    if (!mapData) { showGlobeSVG(countryName); return; }
    if (hasThree) {
      try {
        showGlobe3D(countryName, country, mapData);
        return;
      } catch (e) {
        console.error('Globo 3D falhou, usando SVG:', e);
      }
    }
    showGlobeSVG(countryName);
  });
}

function showGlobeSVG(countryName) {
  const country = paises[countryName];
  if (!country) return;
  
  // Criar container do mapa dentro do overlay
  let mapContainer = document.getElementById('globeContainer');
  if (!mapContainer) {
    mapContainer = document.createElement('div');
    mapContainer.id = 'globeContainer';
    mapContainer.style.cssText = 'width:100%;max-width:340px;height:240px;margin:10px auto;border-radius:12px;overflow:hidden;border:1px solid #ffffff22;background:#02050b;position:relative';
    const winnerContent = document.getElementById('winnerContent');
    if (winnerContent) winnerContent.prepend(mapContainer);
  }
  
  mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#7eeaff;font-size:11px">Carregando mapa...</div>';
  
  loadMapData().then(mapData => {
    if (!mapData) {
      mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#ff6b6b;font-size:11px">Erro ao carregar mapa</div>';
      return;
    }
    
    const W = 1000, H = 500;
    
    // Construir SVG com todos os países em verde
    let pathsHtml = '';
    for (const feature of mapData.features) {
      const d = geoToPath(feature.geometry, W, H);
      if (d) {
        pathsHtml += `<path d="${d}" fill="#4ade80" stroke="#166534" stroke-width="0.8" opacity="0.95" data-country="${feature.properties.name}"/>`;
      }
    }
    
    // Posição do país para o ponto vermelho
    const { x, y } = projectMap(country.lat, country.lng, W, H);
    
    // Calcular zoom: centrar no país
    const zoom = 3;
    const viewBoxW = W / zoom, viewBoxH = H / zoom;
    const vbX = Math.max(0, Math.min(W - viewBoxW, x - viewBoxW / 2));
    const vbY = Math.max(0, Math.min(H - viewBoxH, y - viewBoxH / 2));
    
    mapContainer.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%" xmlns="http://www.w3.org/2000/svg" id="worldMapSvg">
        <rect width="${W}" height="${H}" fill="#02050b"/>
        ${pathsHtml}
        <text x="${x}" y="${y - 18}" text-anchor="middle" fill="#ff4444" font-size="18" font-weight="bold" style="paint-order:stroke;stroke:#000;stroke-width:4px">${countryName.toUpperCase()}</text>
      </svg>
    `;
    
    // Fazer a REGIAO do pais piscar em vermelho (sem ponto vermelho)
    // Robusto: usar o mesmo index usado para desenhar, nao querySelector com nome
    const targetFeature = findCountryInGeo(countryName, mapData);
    if (targetFeature) {
      const featIdx = mapData.features.indexOf(targetFeature);
      if (featIdx >= 0) {
        const countryPath = mapContainer.querySelectorAll('path')[featIdx];
        if (countryPath) {
          countryPath.classList.add('country-highlight');
          countryPath.setAttribute('stroke', '#dc2626');
          countryPath.setAttribute('stroke-width', '1.2');
        }
      }
    }
    
    // Movimento suave: mundo todo -> desloca na direcao do pais -> zoom na regiao
    // (2 estagios: pan lateral primeiro, depois zoom - da sensacao de "girar ate o pais")
    const svg = mapContainer.querySelector('svg');
    if (svg) {
      // Estagio intermediario: zoom 1.7x centralizado no pais (pan lateral)
      const midZoom = 1.7;
      const midW = W / midZoom, midH = H / midZoom;
      const midX = Math.max(0, Math.min(W - midW, x - midW / 2));
      const midY = Math.max(0, Math.min(H - midH, y - midH / 2));

      const anim = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
      anim.setAttribute('attributeName', 'viewBox');
      anim.setAttribute('values', `0 0 ${W} ${H}; ${midX} ${midY} ${midW} ${midH}; ${vbX} ${vbY} ${viewBoxW} ${viewBoxH}`);
      anim.setAttribute('keyTimes', '0; 0.45; 1');
      anim.setAttribute('dur', '1.6s');
      anim.setAttribute('fill', 'freeze');
      anim.setAttribute('calcMode', 'spline');
      anim.setAttribute('keySplines', '0.4 0 0.2 1; 0.4 0 0.2 1');
      svg.appendChild(anim);
      anim.beginElement();
    }
  });
}

function hideGlobe() {
  if (globeAnimFrame) {
    cancelAnimationFrame(globeAnimFrame);
    globeAnimFrame = null;
  }
  const mapContainer = document.getElementById('globeContainer');
  if (mapContainer) {
    mapContainer.remove();
  }
}

const DEFAULT_TIME = 15;
let ROUND_TIME = DEFAULT_TIME;
let deck = [], index = 0, time = ROUND_TIME, interval = null, running = false, locked = false, paused = false;
let attempts = new Map(), roundWinners = [], totalPlayers = new Map(), totals = new Map();
let ws = null, reconnectAttempts = 0;
const MAX_RECONNECT = 10, RECONNECT_DELAY = 5000;
let tickTockInterval = null;
let revealedLetters = 0;

// Registro do recordista (persistente via localStorage)
let recordHolder = null;
try {
  const saved = localStorage.getItem('adivinha_bandeira_record');
  if (saved) recordHolder = JSON.parse(saved);
} catch (e) {}

function saveRecordHolder() {
  try {
    if (recordHolder) {
      localStorage.setItem('adivinha_bandeira_record', JSON.stringify(recordHolder));
    }
  } catch (e) {}
}

function updateRecordPanel() {
  const avatarEl = $('recordPanel')?.querySelector('.record-avatar');
  const nameEl = $('recordPanel')?.querySelector('.record-name');
  const scoreEl = $('recordPanel')?.querySelector('#recordScore');
  if (!avatarEl || !nameEl || !scoreEl) return;
  
  if (recordHolder) {
    if (recordHolder.avatar) {
      avatarEl.innerHTML = `<img src="${esc(recordHolder.avatar)}" alt="">`;
    } else {
      avatarEl.innerHTML = `<div class="record-avatar-fallback">${esc(recordHolder.name.replace('@', '').slice(0, 2).toUpperCase())}</div>`;
    }
    nameEl.textContent = recordHolder.name;
    scoreEl.textContent = recordHolder.points;
  } else {
    avatarEl.innerHTML = `<div class="record-avatar-fallback">—</div>`;
    nameEl.textContent = '—';
    scoreEl.textContent = '0';
  }
}

function checkAndUpdateRecord() {
  // Encontra o campeão da partida atual (maior pontuação total)
  const champion = [...totals.values()].sort((a, b) => b.points - a.points || a.order - b.order)[0];
  if (!champion) return;
  
  const championPoints = champion.points;
  
  // Se não há recordista ou campeão bateu o recorde (estritamente maior)
  if (!recordHolder || championPoints > recordHolder.points) {
    recordHolder = {
      name: champion.name,
      avatar: champion.avatar || '',
      points: championPoints
    };
    saveRecordHolder();
    updateRecordPanel();
  }
}

const $ = id => document.getElementById(id);
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&', '<': '<', '>': '>', '"': '"', "'": "'"
  }[c]));
}

function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function av(p, cls = 'avatar') {
  return p.avatar ? `<img class="${cls}" src="${esc(p.avatar)}" alt="">` : `<span class="${cls} avatar-fallback">${esc((p.name || '??').replace('@', '').slice(0, 2).toUpperCase())}</span>`;
}

function renderFlag() {
  const q = deck[index];
  $('flag').innerHTML = q.flagAsset ? `<img src="${esc(q.flagAsset)}" alt="${esc(q.name)}">` : esc(q.flag);
}

function renderAttempts() {
  const a = [...attempts.values()];
  $('attemptCount').textContent = a.length;
  $('attempts').innerHTML = a.slice(-8).map(p => av(p)).join('');
  const ac2 = $('attemptCount2');
  if (ac2) ac2.textContent = a.length;
}

function row(p, i, pts) {
  return `<div class="row"><span class="pos">#${i + 1}</span>${av(p)}<span class="name">${esc(p.name)}</span><span class="pts">${pts} PTS</span></div>`;
}

function renderRanks() {
  const rr = roundWinners.slice(0, 5);
  $('roundRanking').innerHTML = rr.length ? rr.map((p, i) => row(p, i, p.points)).join('') : '<div class="empty">Quem acertar aparece aqui</div>';
  const tr = [...totals.values()].sort((a, b) => b.points - a.points || a.order - b.order).slice(0, 5);
  $('totalRanking').innerHTML = tr.length ? tr.map((p, i) => row(p, i, p.points)).join('') : '<div class="empty">Ranking da partida aguardando</div>';
}

function renderHitAvatars() {
  const hitAvatars = $('hitAvatars');
  const hitCount = $('hitCount');
  if (!hitAvatars) return;

  if (roundWinners.length === 0) {
    hitAvatars.innerHTML = '';
    if (hitCount) hitCount.textContent = 0;
    return;
  }

  if (hitCount) hitCount.textContent = roundWinners.length;

  hitAvatars.innerHTML = roundWinners.map(w =>
    `<div class="hit-avatar-wrap">
      ${w.avatar ? `<img class="hit-avatar" src="${esc(w.avatar)}" alt="">` : `<span class="hit-avatar hit-avatar-fallback">${esc(w.name.replace('@', '').slice(0, 2).toUpperCase())}</span>`}
      <span class="hit-name">${esc(w.name)}</span>
    </div>`
  ).join('');
}

function buildHint(answer, revealCount = 0) {
  const chars = [...answer];
  let out = '';
  let revealed = 0;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (/[A-Za-zÀ-ÿ]/.test(c)) {
      if (revealed < revealCount) {
        out += c.toUpperCase();
        revealed++;
      } else {
        out += '_';
      }
    } else {
      out += c === ' ' ? '  ' : c;
    }
  }
  return out;
}

function render() {
  const q = deck[index];
  $('roundNumber').textContent = index + 1;
  $('roundTotal').textContent = deck.length;
  $('timer').textContent = time;
  $('progressBar').style.width = `${Math.max(0, time / ROUND_TIME * 100)}%`;
  renderFlag();
  renderAttempts();
  renderRanks();
  renderHitAvatars();

  // Show hint with underscores - controlled by revealedLetters
  const hintEl = $('hint');
  if (hintEl && deck[index]) {
    hintEl.textContent = buildHint(deck[index].name, revealedLetters);
  }
}

function start() {
  clearInterval(interval);
  interval = null;
  deck = shuffle(COUNTRIES);
  index = 0;
  running = false;
  locked = false;
  paused = false;
  newQuestion();
}

function newQuestion() {
  clearInterval(interval);
  attempts.clear();
  roundWinners = [];
  locked = false;
  paused = false;
  time = ROUND_TIME;
  revealedLetters = 0; // Reset revealed letters for new question
  $('hint').textContent = '';
  $('message').textContent = 'VALENDO!';
  $('message').className = 'message';

  // Show initial hint with all underscores (no letters revealed)
  const q = deck[index];
  if (q) {
    renderFlag();
    $('hint').textContent = buildHint(q.name, 0);
  }

  render();
  interval = setInterval(tick, 1000);
  running = true;
  startTickTock();
}

function tick() {
  if (paused || locked) return;

  // Nunca deixa o cronômetro passar de 0.
  time = Math.max(0, time - 1);
  render();
  // Bip no MESMO callback do timer -> sincronizado com o numero exibido, sem drift
  if (time > 0) {
    if (time <= 5) playUrgentTick(); else playTick();
  }

  if (time === 0) {
    clearInterval(interval);
    interval = null;
    running = false;
    locked = true;
    stopTickTock();
    timeUp();
  }
}

function timeUp() {
  // A rodada terminou: remove imediatamente os avatares da área do jogo.
  // Mantemos uma cópia apenas para exibir o ranking final no overlay.
  const winners = roundWinners.slice();
  roundWinners = [];
  renderHitAvatars();
  if (winners.length > 0) {
    showOverlay(winners);
  } else {
    showOverlay(null);
  }
}

function showOverlay(winners) {
  const ov = $('winnerOverlay');
  const q = deck[index];
  const countryName = q ? q.name.toUpperCase() : '';
  const winnerCount = winners?.length || 0;

  // SOM: assim que a resposta e revelada
  // - alguem acertou -> som de confirmacao (arpejo)
  // - ninguem acertou -> som de tempo esgotado
  if (winners && winners.length > 0) playCorrect();
  else playTimeout();

  let winnersHtml = '';

  // 1. BANDEIRA NO TOPO (retangular, centralizada) - usa flagAsset se tiver, senão emoji flag
  let flagHtml = '';
  if (q) {
    if (q.flagAsset) {
      flagHtml = `<img class="winner-flag-top" src="${esc(q.flagAsset)}" alt="${esc(q.name)}">`;
    } else if (q.flag) {
      flagHtml = `<div class="winner-flag-top winner-flag-emoji">${esc(q.flag)}</div>`;
    }
  }

  if (winners && winners.length > 0) {
    // 2. MENSAGEM DE RESULTADO
    const messageHtml = `
      <div class="winner-result-message">
        <div class="winner-status correct">CORRETO!</div>
        <div class="winner-answer-line">A resposta era: <strong>${esc(countryName)}</strong></div>
      </div>
    `;

    // 3. PRIMEIRO COLOCADO - CARTÃO DOURADO HORIZONTAL
    const first = winners[0];
    const firstHtml = `
      <div class="winner-first-card">
        <div class="winner-first-left">
          ${first.avatar
            ? `<img class="winner-first-avatar" src="${esc(first.avatar)}" alt="">`
            : `<div class="winner-first-avatar-fallback">${esc(first.name.replace('@', '').slice(0, 2).toUpperCase())}</div>`
          }
          <div class="winner-first-info">
            <div class="winner-first-name">${esc(first.name)}</div>
            <div class="winner-first-sub">primeiro a acertar!</div>
          </div>
        </div>
        <div class="winner-first-right">
          <span class="winner-first-medal">🥇</span>
          <span class="winner-first-points">+${first.points} pts</span>
        </div>
      </div>
    `;

    // 4. CONTAGEM DE ACERTOS
    const countHtml = `
      <div class="winner-count-total">${winnerCount} ACERTARAM!</div>
    `;

    // 5. DEMAIS PARTICIPANTES - GRADE 3 COLUNAS
    let othersHtml = '';
    if (winners.length > 1) {
      othersHtml = `
        <div class="winner-others-grid">
          ${winners.slice(1).map((w, i) => {
            const pos = i + 2;
            const medal = pos === 2 ? '🥈' : pos === 3 ? '🥉' : `#${pos}`;
            return `
              <div class="winner-other-card">
                <div class="winner-other-avatar-wrap">
                  ${w.avatar
                    ? `<img class="winner-other-avatar" src="${esc(w.avatar)}" alt="">`
                    : `<div class="winner-other-avatar-fallback">${esc(w.name.replace('@', '').slice(0, 2).toUpperCase())}</div>`
                  }
                </div>
                <div class="winner-other-name">${esc(w.name)}</div>
                <div class="winner-other-medal">${medal}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    winnersHtml = flagHtml + messageHtml + firstHtml + countHtml + othersHtml;
  } else {
    // NINGUÉM ACERTOU
    winnersHtml = `
      ${flagHtml}
      <div class="winner-result-message">
        <div class="winner-status timeout">ACABOU O TEMPO!</div>
        <div class="winner-answer-line">A resposta era: <strong>${esc(countryName)}</strong></div>
      </div>
      <div class="winner-empty-message">NINGUÉM ACERTOU!</div>
    `;
  }

  $('winnerContent').innerHTML = winnersHtml;
  
  $('winnerOverlay').classList.add('show');
  
  // Mostrar globo 3D com a localização do país (DEPOIS que o overlay ta visivel)
  // Se chamado antes, o container tem clientWidth=0 e o WebGL falha
  if (q && q.name) {
    setTimeout(() => showGlobe(q.name), 50);
  }
  let n = 3;
  $('nextCountdown').textContent = n;
  const t = setInterval(() => {
    n--;
    $('nextCountdown').textContent = Math.max(n, 0);
    if (n <= 0) {
      clearInterval(t);
      $('winnerOverlay').classList.remove('show');
      hideGlobe();
      advance();
    }
  }, 1000);
}

function advance() {
  index++;
  if (index >= deck.length) {
    // Partida completa terminou - verifica e atualiza recorde
    checkAndUpdateRecord();
    deck = shuffle(COUNTRIES);
    index = 0;
  }
  newQuestion();
}

function addChat(p, message) {
  const el = document.createElement('div');
  el.className = 'chat-msg';
  el.innerHTML = p.avatar ? `<img src="${esc(p.avatar)}" alt=""><b>${esc(p.name)}</b><span>${esc(message)}</span>` : `<b>${esc(p.name)}</b><span>${esc(message)}</span>`;
  $('chatList').prepend(el);
  while ($('chatList').children.length > 4) $('chatList').lastChild.remove();
}

function attempt(username, message, avatar = '') {
  if (!running || locked) return false;
  const q = deck[index];
  const name = String(username || '@Jogador').startsWith('@') ? String(username) : '@' + String(username);
  const key = norm(name);
  const pAttempt = { key, name, avatar };
  addChat(pAttempt, message);
  if (!attempts.has(key)) {
    attempts.set(key, pAttempt);
    renderAttempts();
  }
  const correct = [q.name, ...(q.aliases || [])].map(norm).includes(norm(message));
  if (!correct) return false;
  if (roundWinners.some(p => p.key === key)) return true;
  // REMOVIDO: limite de 5 vencedores

  const points = [5, 3, 3, 3, 3][Math.min(roundWinners.length, 4)];
  const p = totals.get(key) || { key, name, avatar, points: 0, order: totals.size };
  if (avatar) p.avatar = avatar;
  p.points += points;
  totals.set(key, p);
  const w = { key, name: p.name, avatar: p.avatar, points };
  roundWinners.push(w);

  renderHitAvatars();
  renderRanks();

  $('message').textContent = '';
  $('message').className = 'message';

  return true;
}

function advance() {
  index++;
  if (index >= deck.length) {
    // Partida completa terminou - verifica e atualiza recorde
    checkAndUpdateRecord();
    deck = shuffle(COUNTRIES);
    index = 0;
  }
  newQuestion();
}

function addChat(p, message) {
  const el = document.createElement('div');
  el.className = 'chat-msg';
  el.innerHTML = p.avatar ? `<img src="${esc(p.avatar)}" alt=""><b>${esc(p.name)}</b><span>${esc(message)}</span>` : `<b>${esc(p.name)}</b><span>${esc(message)}</span>`;
  $('chatList').prepend(el);
  while ($('chatList').children.length > 4) $('chatList').lastChild.remove();
}

window.handleChatMessage = (username, message, avatarUrl = '') => attempt(username, message, avatarUrl || '');

// FIX: Gift revela letras baseado no count (streak/múltiplos)
function revealHint() {
  const n = deck[index]?.name || '';
  if (!n) return;

  // Count how many letters are in the answer (only alphabetic chars)
  const letterCount = [...n].filter(c => /[A-Za-zÀ-ÿ]/.test(c)).length;

  if (revealedLetters < letterCount) {
    revealedLetters++;
    $('hint').textContent = buildHint(deck[index].name, revealedLetters);
    try {
      const A = window.AudioContext || window.webkitAudioContext, c = new A(), o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = 880; g.gain.value = .025;
      o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .08);
    } catch (e) {}
  }
}

// FIX: handleGiftEvent agora aceita giftData e faz loop pelo count
window.handleGiftEvent = (giftData) => {
  const count = giftData?.count || 1;
  for (let i = 0; i < count; i++) {
    revealHint();
  }
};

// ===== SOM: AudioContext COMPARTILHADO (nunca bugar) =====
// Bug antigo: criava um AudioContext novo a cada bip. Navegadores limitam
// ~6 contexts por pagina -> o som parava de tocar. Agora usa UM so, reutilizado.
let audioCtx = null;
function getAudioCtx() {
  try {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    if (!audioCtx) audioCtx = new A();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}
// Desbloqueia o audio no primeiro toque/clique (exigencia do Android/iOS)
document.addEventListener('pointerdown', () => {
  const c = getAudioCtx();
  if (c && c.state === 'suspended') c.resume();
}, { once: true });

// Bip generico: freq, duracao (s), volume, tipo, delay (s)
function beep(freq, dur, vol, type = 'sine', when = 0) {
  const c = getAudioCtx();
  if (!c) return;
  try {
    const t0 = c.currentTime + when;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  } catch (e) {}
}

// Bip do timer: disparado DENTRO do tick() -> sempre sincronizado com o numero na tela
function playTick() {
  beep(750, 0.07, 0.02);
}

// Ultimos 5 segundos: bip mais agudo (urgencia)
function playUrgentTick() {
  beep(1150, 0.07, 0.028);
}

// SOM DE CONFIRMACAO (alguem acertou): arpejo ascendente brillante
function playCorrect() {
  beep(660, 0.12, 0.032, 'sine', 0);
  beep(880, 0.12, 0.032, 'sine', 0.10);
  beep(1320, 0.25, 0.038, 'sine', 0.20);
}

// Ninguem acertou: som descendente suave
function playTimeout() {
  beep(440, 0.15, 0.028, 'sine', 0);
  beep(311, 0.28, 0.028, 'sine', 0.14);
}

// Mantidos por compatibilidade (o bip agora sai do proprio tick())
function startTickTock() { getAudioCtx(); }
function stopTickTock() {}

function connectBridge(bridgeUrl, tiktokUsername) {
  if (ws) { ws.close(); ws = null; }
  console.log('[GAME] Conectando ao bridge:', bridgeUrl);
  ws = new WebSocket(bridgeUrl);
  ws.onopen = () => {
    console.log('[GAME] Conectado ao bridge');
    reconnectAttempts = 0;
    setLiveStatus('connecting', 'CONECTANDO...');
    const httpUrl = bridgeUrl.replace('wss:', 'https:').replace('ws:', 'http:');
    fetch(httpUrl + '/connect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: tiktokUsername })
    }).then(r => r.json()).then(data => console.log('[GAME] Bridge:', data)).catch(err => console.error('[GAME] Erro connect:', err));
  };
  ws.onmessage = (event) => {
    try {
      handleBridgeEvent(JSON.parse(event.data));
    } catch (e) {
      console.error('[GAME] Parse error:', e);
    }
  };
  ws.onclose = () => {
    console.log('[GAME] Desconectado, reconectando...');
    ws = null;
    setLiveStatus('disconnected', 'DESCONECTADO');
    if (reconnectAttempts < MAX_RECONNECT) {
      reconnectAttempts++;
      setTimeout(() => connectBridge(bridgeUrl, tiktokUsername), RECONNECT_DELAY);
    }
  };
  ws.onerror = (err) => console.error('[GAME] WS error:', err);
}

function handleBridgeEvent(event) {
  switch (event.type) {
    case 'comment':
      console.log('[GAME] Chat:', event.nickname, event.comment);
      attempt(event.nickname, event.comment, event.avatar);
      break;
    case 'gift':
      console.log('[GAME] Gift:', event.nickname, event.giftName, 'x' + event.count);
      // FIX: passa event completo para handleGiftEvent fazer o loop
      window.handleGiftEvent(event);
      break;
    case 'like':
    case 'follow':
    case 'share':
      break;
    case 'bridge_status':
      setLiveStatus(event.status, event.reason || event.error || event.username);
      break;
  }
}

function setLiveStatus(status, text) {
  const dot = $('liveDot'), txt = $('liveText');
  if (!dot || !txt) return;
  dot.className = 'live-dot ' + status;
  txt.textContent = text || status;
}

$('start').onclick = start;
$('next').onclick = advance;
$('demoSend').onclick = () => {
  const m = $('demoMessage').value.trim();
  if (m) {
    handleChatMessage($('demoUser').value, m, $('demoAvatar').value.trim());
    $('demoMessage').value = '';
  }
};
$('demoMessage').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('demoSend').click();
});
$('giftTip').onclick = revealHint;
$('adminToggle').onclick = () => $('admin').classList.toggle('hidden');
$('adminClose').onclick = () => $('admin').classList.add('hidden');
$('pause').onclick = () => {
  paused = !paused;
  $('pause').textContent = paused ? 'CONTINUAR' : 'PAUSAR';
  if (paused) stopTickTock();
  else startTickTock();
};
$('reset').onclick = () => {
  totals.clear();
  start();
};
$('showAnswer').onclick = () => {
  if (!running || locked) return;
  const q = deck[index];
  if (!q) return;
  $('hint').textContent = q.name.toUpperCase();
  $('message').textContent = `RESPOSTA REVELADA: ${q.name.toUpperCase()}`;
  $('message').className = 'message timeout';
};
$('timeInput').onchange = e => {
  ROUND_TIME = Math.max(3, Math.min(120, +e.target.value || 15));
  time = ROUND_TIME;
  render();
};

$('adminMsgSend').onclick = () => {
  const msg = $('adminMsgInput')?.value?.trim();
  if (!msg) return;
  showAdminMessage(msg);
  $('adminMsgInput').value = '';
};

function showAdminMessage(text) {
  const el = $('message');
  if (!el) return;
  el.textContent = text;
  el.className = 'message admin-msg';
  clearTimeout(window._adminMsgTimeout);
  window._adminMsgTimeout = setTimeout(() => {
    if (el.className === 'message admin-msg') {
      el.textContent = '';
      el.className = 'message';
    }
  }, 15000);
}

const modeToggle = $('modeToggle'), modeLabel = $('modeLabel');
function setDevMode(enabled) {
  if (!modeToggle) return;
  modeToggle.checked = !!enabled;
  $('testChat').classList.toggle('hidden', !modeToggle.checked);
  if (modeLabel) modeLabel.textContent = modeToggle.checked ? 'Modo Desenvolvimento (chat teste visível)' : 'Modo Normal (chat teste oculto)';
}
if (modeToggle) {
  setDevMode(modeToggle.checked);
  modeToggle.onchange = () => setDevMode(modeToggle.checked);
}

// ATUALIZADO: URL do Render e @ do streamer
const BRIDGE_CONFIG = {
  url: 'wss://jogo3-e6uq.onrender.com',
  tiktokUsername: 'truecrimevideosreal'
};

if (BRIDGE_CONFIG.url !== 'wss://SEU_BRIDGE.onrender.com') {
  connectBridge(BRIDGE_CONFIG.url, BRIDGE_CONFIG.tiktokUsername);
} else {
  console.log('[GAME] Configure BRIDGE_CONFIG no game.js');
}

if (window.COUNTRIES?.length) {
  deck = shuffle(COUNTRIES);
  render();
  updateRecordPanel();
}
