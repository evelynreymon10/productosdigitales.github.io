
// â”€â”€ STARS ANIMATION â”€â”€
const canvas = document.getElementById('starsCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const stars = [];
const NUM_STARS = 200;

function createStar() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    size: Math.random() * 1.5 + 0.5,
    opacity: Math.random() * 0.7 + 0.3,
    twinkleSpeed: Math.random() * 0.03 + 0.01,
    twinklePhase: Math.random() * Math.PI * 2
  };
}

for (let i = 0; i < NUM_STARS; i++) stars.push(createStar());

function drawStar(star) {
  const twinkle = (Math.sin(star.twinklePhase) + 1) / 2;
  const alpha = star.opacity * twinkle;
  
  ctx.beginPath();
  ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.fill();
  
  // Glow effect
  ctx.beginPath();
  ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(200, 255, 255, ${alpha * 0.3})`;
  ctx.lineWidth = 0.5;
  ctx.stroke();
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(26, 0, 48, 0.02)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  stars.forEach(star => {
    star.x += star.vx;
    star.y += star.vy;
    star.twinklePhase += star.twinkleSpeed;
    
    if (star.x < 0) star.x = canvas.width;
    if (star.x > canvas.width) star.x = 0;
    if (star.y < 0) star.y = canvas.height;
    if (star.y > canvas.height) star.y = 0;
    
    drawStar(star);
  });
  
  requestAnimationFrame(animateStars);
}
animateStars();

// â”€â”€ DRONE FOLLOWS CURSOR â”€â”€
const droneContainer = document.getElementById('droneContainer');
let droneX = window.innerWidth / 2;
let droneY = window.innerHeight / 2;
let targetX = droneX;
let targetY = droneY;

document.addEventListener('mousemove', (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateDroneFollow() {
  droneX += (targetX - droneX) * 0.08;
  droneY += (targetY - droneY) * 0.08;
  
  droneContainer.style.left = droneX + 'px';
  droneContainer.style.top = droneY + 'px';
  
  requestAnimationFrame(animateDroneFollow);
}

animateDroneFollow();

// â”€â”€ PARTICLES â”€â”€
const particlesEl = document.getElementById('particles');
for (let i = 0; i < 40; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.cssText = `
    left: ${Math.random() * 100}%;
    width: ${1 + Math.random() * 3}px;
    height: ${1 + Math.random() * 3}px;
    animation-duration: ${8 + Math.random() * 15}s;
    animation-delay: ${Math.random() * 10}s;
    background: ${Math.random() > 0.5 ? '#bf7fff' : '#00f0ff'};
  `;
  particlesEl.appendChild(p);
}

// â”€â”€ MENU â”€â”€
function toggleMenu() {
  document.getElementById('sideMenu').classList.toggle('open');
  document.getElementById('menuOverlay').classList.toggle('show');
}
function closeMenu() {
  document.getElementById('sideMenu').classList.remove('open');
  document.getElementById('menuOverlay').classList.remove('show');
}
function scrollTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// â”€â”€ PRODUCT DATA â”€â”€
const WA = 'https://wa.me/522222174277?text=Hola%20quiero%20m%C3%A1s%20informaci%C3%B3n%20del%20producto%3A%20';

function waBuy(prod) {
  window.location.href = WA + encodeURIComponent(prod);
}

function makeCard(p) {
  return `
    <div class="product-card">
      <div class="card-img-placeholder">
        ${p.emoji}
        <span class="card-badge">${p.badge||'DIGITAL'}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-price">$${p.price} <span>$${Math.round(p.price*1.3)}</span></div>
        <a class="btn-buy" onclick="waBuy('${p.name.replace(/'/g,'')}')">ðŸ›’ COMPRAR</a>
      </div>
    </div>`;
}

// â”€â”€ BEST SELLERS (5) â”€â”€
const bestsellers = [
  {emoji:'ðŸ“º',name:'Netflix Premium 1 Mes',desc:'4 pantallas Â· 4K Ultra HD',price:149,badge:'TOP 1'},
  {emoji:'ðŸŽ®',name:'Robux 800 Unidades',desc:'Roblox Â· Entrega inmediata',price:99,badge:'TOP 2'},
  {emoji:'ðŸŽµ',name:'Spotify Premium 3 Meses',desc:'Sin anuncios Â· Descarga',price:129,badge:'TOP 3'},
  {emoji:'ðŸ’»',name:'Office 365 Licencia',desc:'Word, Excel, PowerPoint',price:299,badge:'TOP 4'},
  {emoji:'ðŸŽ',name:'Combo Gamer Ultimate',desc:'Steam $50 + Discord Nitro',price:349,badge:'TOP 5'},
];

// â”€â”€ NEW PRODUCTS (5) â”€â”€
const newproducts = [
  {emoji:'ðŸ¤–',name:'ChatGPT Plus 1 Mes',desc:'GPT-4 Â· Acceso prioritario',price:199,badge:'NUEVO'},
  {emoji:'ðŸŽ¬',name:'Disney+ Premium',desc:'Paquete completo 6 meses',price:249,badge:'NUEVO'},
  {emoji:'ðŸ”‘',name:'Adobe Creative Cloud',desc:'Photoshop Â· Illustrator Â· +20',price:499,badge:'NUEVO'},
  {emoji:'ðŸ“±',name:'iCloud 200GB 3 Meses',desc:'Almacenamiento Apple seguro',price:89,badge:'NUEVO'},
  {emoji:'ðŸŽ§',name:'YouTube Premium 1 Mes',desc:'Sin anuncios Â· YouTube Music',price:79,badge:'NUEVO'},
];

const track1 = document.getElementById('track1');
const track2 = document.getElementById('track2');
bestsellers.forEach(p => track1.innerHTML += makeCard(p));
newproducts.forEach(p => track2.innerHTML += makeCard(p));

// â”€â”€ CAROUSEL â”€â”€
const carouselPos = {};
function moveCarousel(id, dir) {
  if (!carouselPos[id]) carouselPos[id] = 0;
  const track = document.getElementById(id);
  const cardW = 220;
  const maxCards = track.children.length;
  carouselPos[id] = Math.max(0, Math.min(carouselPos[id] + dir, maxCards - 4));
  track.style.transform = `translateX(-${carouselPos[id] * cardW}px)`;
}

// â”€â”€ CATEGORIES DATA â”€â”€
const categoryData = {

  recargasjuegos: {
    icon:'ðŸŽ®', name:'Recargas de Juegos',
    products:[
      {emoji:'ðŸŽ®',name:'Robux 400 Roblox',desc:'Entrega inmediata Â· CÃ³digo digital',price:59,badge:'HOT'},
      {emoji:'ðŸŽ®',name:'Robux 800 Roblox',desc:'Entrega inmediata Â· MÃ¡s popular',price:99,badge:'TOP'},
      {emoji:'ðŸŽ®',name:'Robux 1700 Roblox',desc:'Pack intermedio Â· Mejor precio/cantidad',price:189,badge:''},
      {emoji:'ðŸ’Ž',name:'Gemas 500 Free Fire',desc:'Garena Â· Entrega en minutos',price:69,badge:'FF'},
      {emoji:'ðŸ’Ž',name:'Gemas 1000 Free Fire',desc:'Garena Â· Paquete popular',price:129,badge:'FF'},
      {emoji:'âš¡',name:'V-Bucks 1000 Fortnite',desc:'Epic Games Â· CÃ³digo digital',price:149,badge:'EPIC'},
      {emoji:'âš¡',name:'V-Bucks 2800 Fortnite',desc:'Epic Games Â· Pack grande',price:329,badge:'EPIC'},
      {emoji:'ðŸ’°',name:'Monedas 1200 PUBG Mobile',desc:'Entrega inmediata',price:179,badge:'PUBG'},
      {emoji:'ðŸ”µ',name:'Diamantes 325 Mobile Legends',desc:'Moonton Â· CÃ³digo digital',price:89,badge:'ML'},
      {emoji:'ðŸ”µ',name:'Diamantes 1000 Mobile Legends',desc:'Moonton Â· Paquete grande',price:249,badge:'ML'},
      {emoji:'ðŸƒ',name:'Oro 3200 Clash Royale',desc:'Supercell Â· Gemas incluidas',price:79,badge:'CR'},
      {emoji:'âš”ï¸',name:'Tokens 500 Clash of Clans',desc:'Supercell Â· Recursos premium',price:69,badge:'COC'},
      {emoji:'ðŸŽ¯',name:'Points 1600 Call of Duty',desc:'COD Mobile Â· Operadores Â· Skins',price:189,badge:'COD'},
      {emoji:'ðŸŒŸ',name:'Genesis Crystals 328 Genshin',desc:'HoYoverse Â· Primogems',price:89,badge:'GI'},
      {emoji:'ðŸŒŸ',name:'Genesis Crystals 1680 Genshin',desc:'HoYoverse Â· Paquete grande',price:389,badge:'GI'},
      {emoji:'ðŸ…',name:'Nintendo eShop $10 USD',desc:'CÃ³digo para cualquier juego',price:199,badge:''},
      {emoji:'ðŸ…',name:'Nintendo eShop $20 USD',desc:'CÃ³digo para cualquier juego',price:379,badge:''},
      {emoji:'ðŸŸ¡',name:'Xbox Game Pass 1 Mes',desc:'100+ juegos Â· PC y Consola',price:149,badge:'XBOX'},
      {emoji:'ðŸ”·',name:'PlayStation Plus 1 Mes',desc:'Juegos gratis + Multijugador',price:149,badge:'PS'},
      {emoji:'ðŸ’°',name:'Steam Wallet $10 USD',desc:'CÃ³digo para Steam Â· Juegos PC',price:199,badge:'PC'},
      {emoji:'ðŸ’°',name:'Steam Wallet $20 USD',desc:'CÃ³digo para Steam Â· Juegos PC',price:379,badge:'PC'},
      {emoji:'ðŸŽ®',name:'Puntos 1000 Microsoft',desc:'Xbox Â· Apps Â· Microsoft Store',price:159,badge:'MS'},
    ]
  },
  disenos: {
    icon:'ðŸŽ¨', name:'DiseÃ±os',
    products:[
      {emoji:'ðŸŽ¨',name:'Logo Profesional',desc:'Hasta 3 propuestas Â· Archivos AI/PNG',price:299,badge:'POPULAR'},
      {emoji:'ðŸ“±',name:'Pack Redes Sociales',desc:'10 diseÃ±os Â· Instagram Â· Facebook',price:199,badge:''},
      {emoji:'ðŸ–¼ï¸',name:'Banner Web Premium',desc:'1200x628px Â· Editable Â· PSD',price:149,badge:''},
      {emoji:'ðŸ“„',name:'Flyer Promocional',desc:'Digital Â· Imprimible Â· A4/Letter',price:99,badge:'HOT'},
      {emoji:'ðŸƒ',name:'Tarjeta de PresentaciÃ³n',desc:'DiseÃ±o ambos lados Â· Listo para impresiÃ³n',price:149,badge:''},
      {emoji:'ðŸ“Š',name:'PresentaciÃ³n PowerPoint',desc:'20 slides profesionales Â· TemÃ¡tica',price:249,badge:''},
      {emoji:'ðŸŒ',name:'Portada YouTube',desc:'2560x1440px Â· Optimizada',price:99,badge:'YT'},
      {emoji:'ðŸ“¸',name:'Story Instagram Animado',desc:'Pack 5 stories Â· Formato MP4',price:179,badge:'ANIM'},
      {emoji:'ðŸŽ­',name:'Identidad de Marca Completa',desc:'Logo + Colores + TipografÃ­as',price:599,badge:'PRO'},
      {emoji:'ðŸ›ï¸',name:'Etiqueta Producto',desc:'DiseÃ±o profesional Â· Imprimible',price:149,badge:''},
      {emoji:'ðŸ“‹',name:'MenÃº Digital Restaurante',desc:'PDF interactivo Â· QR incluido',price:199,badge:''},
      {emoji:'ðŸŽª',name:'Cartel/Poster Evento',desc:'A3 Â· Digital + Print Â· Alta resoluciÃ³n',price:179,badge:''},
      {emoji:'ðŸ–¥ï¸',name:'Mockup Producto 3D',desc:'PresentaciÃ³n realista Â· 5 Ã¡ngulos',price:299,badge:'3D'},
      {emoji:'ðŸ“°',name:'InfografÃ­a Profesional',desc:'Datos visuales Â· Lista para compartir',price:199,badge:''},
      {emoji:'ðŸŽ¬',name:'Intro/Outro YouTube',desc:'AnimaciÃ³n 10 seg Â· Logo incluido',price:349,badge:'VIDEO'},
      {emoji:'ðŸŒŸ',name:'Pack Completo Marketing',desc:'Logo + Flyer + Banner + Redes',price:699,badge:'MEGA'},
      {emoji:'ðŸ’¼',name:'CurrÃ­culum Vitae Premium',desc:'DiseÃ±o moderno Â· Word + PDF',price:149,badge:''},
      {emoji:'ðŸŽ¯',name:'Thumbnail YouTube',desc:'Click-bait optimizado Â· 1280x720',price:99,badge:''},
      {emoji:'ðŸ–¼ï¸',name:'Wallpaper Personalizado',desc:'4K Â· Tema a elecciÃ³n Â· Digital',price:79,badge:''},
      {emoji:'ðŸ’¡',name:'DiseÃ±o PublicaciÃ³n FB/IG',desc:'Pack 6 publicaciones Â· Cohesivas',price:249,badge:''},
      {emoji:'ðŸ“±',name:'Template WhatsApp Business',desc:'CatÃ¡logo visual Â· Lista de precios',price:149,badge:'WA'},
      {emoji:'ðŸ”–',name:'Sello/Stamp Empresa',desc:'DiseÃ±o digital Â· SVG + PNG',price:99,badge:''},
    ]
  },
  cursos: {
    icon:'ðŸ“š', name:'Cursos',
    products:[
      {emoji:'ðŸ',name:'Python desde Cero',desc:'80 horas Â· Certificado incluido',price:199,badge:'HOT'},
      {emoji:'âš›ï¸',name:'React.js Avanzado',desc:'60 horas Â· Proyectos reales',price:249,badge:''},
      {emoji:'ðŸŽ¨',name:'Photoshop Completo',desc:'40 horas Â· TÃ©cnicas pro',price:179,badge:''},
      {emoji:'ðŸ“±',name:'Marketing Digital 2024',desc:'Estrategias Â· Redes Sociales Â· SEO',price:299,badge:'NUEVO'},
      {emoji:'ðŸ¤–',name:'Inteligencia Artificial',desc:'Prompt engineering Â· ChatGPT Â· IA',price:349,badge:'TRENDING'},
      {emoji:'ðŸ’°',name:'Finanzas Personales',desc:'Ahorro Â· InversiÃ³n Â· Libertad financiera',price:199,badge:''},
      {emoji:'ðŸŽ¬',name:'EdiciÃ³n de Video Adobe Premiere',desc:'35 horas Â· TÃ©cnicas cinematogrÃ¡ficas',price:229,badge:''},
      {emoji:'ðŸŒ',name:'Desarrollo Web Full Stack',desc:'100 horas Â· HTML CSS JS Node',price:399,badge:'PRO'},
      {emoji:'ðŸ“Š',name:'Excel Avanzado',desc:'Macros Â· Tablas dinÃ¡micas Â· FÃ³rmulas',price:149,badge:''},
      {emoji:'ðŸ”’',name:'Ciberseguridad BÃ¡sica',desc:'Hacking Ã©tico Â· ProtecciÃ³n datos',price:299,badge:''},
      {emoji:'ðŸŽ¯',name:'SEO y Posicionamiento Web',desc:'Google Â· TrÃ¡fico orgÃ¡nico Â· 2024',price:249,badge:''},
      {emoji:'ðŸŽ¨',name:'Illustrator Vectorial',desc:'Logos Â· Iconos Â· IlustraciÃ³n digital',price:179,badge:''},
      {emoji:'ðŸ“²',name:'TikTok para Negocios',desc:'CreaciÃ³n de contenido viral',price:149,badge:''},
      {emoji:'ðŸ›’',name:'eCommerce y Dropshipping',desc:'Crear tienda online desde cero',price:349,badge:''},
      {emoji:'ðŸ’¼',name:'Emprendimiento Digital',desc:'Idea â†’ Negocio â†’ Ingresos',price:299,badge:''},
      {emoji:'ðŸ§ ',name:'Productividad y OrganizaciÃ³n',desc:'GTD Â· Notion Â· Time management',price:149,badge:''},
      {emoji:'ðŸŽµ',name:'ProducciÃ³n Musical FL Studio',desc:'Beats Â· Mezcla Â· Mastering',price:229,badge:''},
      {emoji:'ðŸ“¸',name:'FotografÃ­a Profesional',desc:'ComposiciÃ³n Â· Luz Â· EdiciÃ³n',price:199,badge:''},
      {emoji:'ðŸ¤',name:'Ventas y Copywriting',desc:'PersuasiÃ³n Â· Cierre de ventas',price:249,badge:''},
      {emoji:'ðŸŒ',name:'InglÃ©s Acelerado',desc:'Nivel A1 a B2 Â· Audio + Video',price:299,badge:''},
      {emoji:'ðŸ“±',name:'Desarrollo Apps Flutter',desc:'iOS + Android Â· 1 curso',price:349,badge:''},
      {emoji:'ðŸ”¥',name:'Pack 5 Cursos Premium',desc:'Los mÃ¡s vendidos en 1 paquete',price:799,badge:'MEGA'},
    ]
  },
  combos: {
    icon:'ðŸŽ', name:'Combos',
    products:[
      {emoji:'ðŸŒŸ',name:'Combo Gamer Pro',desc:'Steam $20 + Xbox 1 Mes + Robux 800',price:549,badge:'HOT'},
      {emoji:'ðŸŽ¬',name:'Combo Entretenimiento',desc:'Netflix + Disney+ + Spotify 1 Mes',price:349,badge:'POPULAR'},
      {emoji:'ðŸ’»',name:'Combo Oficina',desc:'Office 365 + Adobe CC BÃ¡sico',price:649,badge:'PRO'},
      {emoji:'ðŸ“±',name:'Combo Social Media',desc:'Canva Pro + Buffer + Hootsuite',price:299,badge:''},
      {emoji:'ðŸŽ“',name:'Combo Estudiante',desc:'Office 365 + Cursos Python + Excel',price:449,badge:'ESTUD'},
      {emoji:'ðŸš€',name:'Combo Emprendedor',desc:'Canva + Curso Marketing + Dominio',price:499,badge:'NEGOCIO'},
      {emoji:'ðŸŽ®',name:'Combo PlayStation',desc:'PS Plus + 2 Juegos PSN $15',price:399,badge:'PS'},
      {emoji:'ðŸŸ¡',name:'Combo Xbox Ultimate',desc:'Game Pass + 2000 Puntos Xbox',price:349,badge:'XBOX'},
      {emoji:'ðŸŽµ',name:'Combo MÃºsica Premium',desc:'Spotify + Tidal + Apple Music 1 Mes',price:249,badge:''},
      {emoji:'ðŸ›¡ï¸',name:'Combo Seguridad Digital',desc:'VPN 1 AÃ±o + Antivirus Premium',price:399,badge:''},
      {emoji:'ðŸ“¸',name:'Combo Creador',desc:'Adobe CC + Curso Premiere + Lightroom',price:599,badge:'CREATOR'},
      {emoji:'ðŸ¤–',name:'Combo IA Premium',desc:'ChatGPT+ + Midjourney + Copilot',price:549,badge:'IA'},
      {emoji:'ðŸ“Š',name:'Combo Business',desc:'Office 365 + Curso Excel + LinkedIn',price:499,badge:''},
      {emoji:'ðŸŒ',name:'Combo Web Developer',desc:'Hosting + Dominio + Curso React',price:599,badge:'DEV'},
      {emoji:'ðŸŽ',name:'Combo Familiar',desc:'Netflix + Spotify Familiar + Disney+',price:449,badge:'FAM'},
      {emoji:'ðŸ’Ž',name:'Combo VIP Todo Incluido',desc:'Netflix+Spotify+Office+Steam $20',price:799,badge:'VIP'},
      {emoji:'ðŸ”¥',name:'Combo Streamer',desc:'OBS Pro + Discord Nitro + Twitch Sub',price:349,badge:'STREAM'},
      {emoji:'ðŸŽ¯',name:'Combo Marketing',desc:'Canva Pro + Curso SEO + Semrush',price:499,badge:''},
      {emoji:'ðŸ“±',name:'Combo Apps',desc:'5 aplicaciones premium a elecciÃ³n',price:299,badge:''},
      {emoji:'ðŸ†',name:'Combo CampeÃ³n',desc:'El paquete mÃ¡s completo disponible',price:999,badge:'MEGA'},
      {emoji:'ðŸŒ™',name:'Combo Noche de Viernes',desc:'Netflix + HBO + Pizza (descuento)',price:249,badge:'COOL'},
      {emoji:'âš¡',name:'Combo Productividad MAX',desc:'Notion + Evernote + LastPass 1 AÃ±o',price:349,badge:''},
    ]
  },
  programas: {
    icon:'ðŸ’»', name:'Programas',
    products:[
      {emoji:'ðŸ’»',name:'Microsoft Office 2021',desc:'Word Â· Excel Â· PowerPoint Â· Outlook',price:399,badge:'TOP'},
      {emoji:'ðŸŽ¨',name:'Adobe Photoshop 2024',desc:'EdiciÃ³n foto profesional Â· Activado',price:499,badge:''},
      {emoji:'ðŸ–‹ï¸',name:'Adobe Illustrator 2024',desc:'DiseÃ±o vectorial Â· Activado',price:499,badge:''},
      {emoji:'ðŸŽ¬',name:'Adobe Premiere Pro 2024',desc:'EdiciÃ³n video profesional',price:499,badge:''},
      {emoji:'âš¡',name:'Adobe After Effects 2024',desc:'Motion graphics Â· VFX',price:499,badge:''},
      {emoji:'ðŸ“Š',name:'AutoCAD 2024',desc:'DiseÃ±o arquitectÃ³nico y mecÃ¡nico',price:599,badge:'PRO'},
      {emoji:'ðŸ”§',name:'CorelDRAW 2024',desc:'Suite de diseÃ±o completa',price:449,badge:''},
      {emoji:'ðŸŽµ',name:'FL Studio 21 Producer',desc:'ProducciÃ³n musical completa',price:549,badge:''},
      {emoji:'ðŸ—ï¸',name:'SketchUp Pro 2024',desc:'Modelado 3D arquitectura',price:499,badge:'3D'},
      {emoji:'ðŸ“¸',name:'Lightroom Classic 2024',desc:'EdiciÃ³n y organizaciÃ³n de fotos',price:299,badge:''},
      {emoji:'ðŸ›¡ï¸',name:'Windows 11 Pro',desc:'Licencia digital activada',price:349,badge:'WIN'},
      {emoji:'ðŸ”’',name:'Kaspersky Total Security',desc:'Antivirus premium 1 aÃ±o 3 PCs',price:299,badge:''},
      {emoji:'ðŸ“¹',name:'DaVinci Resolve Studio',desc:'EdiciÃ³n color y audio pro',price:399,badge:''},
      {emoji:'ðŸŒ',name:'Wondershare Filmora 13',desc:'EdiciÃ³n video fÃ¡cil y potente',price:299,badge:''},
      {emoji:'ðŸ–¥ï¸',name:'Parallels Desktop 19',desc:'Windows en Mac Â· Activado',price:449,badge:'MAC'},
      {emoji:'ðŸ—œï¸',name:'WinRAR + WinZip Pack',desc:'CompresiÃ³n avanzada Â· Licencias',price:99,badge:''},
      {emoji:'ðŸ”„',name:'AOMEI Backupper Pro',desc:'Backup y clonaciÃ³n de disco',price:199,badge:''},
      {emoji:'ðŸ”‘',name:'1Password 1 AÃ±o',desc:'Gestor de contraseÃ±as premium',price:249,badge:''},
      {emoji:'ðŸ“¡',name:'NordVPN 1 AÃ±o',desc:'VPN premium Â· 6 dispositivos',price:349,badge:'VPN'},
      {emoji:'ðŸ–¨ï¸',name:'Adobe Acrobat Pro 2024',desc:'PDF editor avanzado completo',price:399,badge:'PDF'},
      {emoji:'ðŸŽ®',name:'Unity Pro 2024',desc:'Desarrollo de videojuegos',price:599,badge:'DEV'},
      {emoji:'ðŸ”µ',name:'Malwarebytes Premium',desc:'ProtecciÃ³n malware Â· 1 aÃ±o',price:199,badge:''},
    ]
  },
  licencias: {
    icon:'ðŸ”‘', name:'Licencias',
    products:[
      {emoji:'ðŸ”‘',name:'Windows 11 Pro OEM',desc:'Licencia digital permanente',price:299,badge:'TOP'},
      {emoji:'ðŸ”‘',name:'Windows 10 Pro',desc:'Licencia permanente Â· Oficial',price:199,badge:''},
      {emoji:'ðŸ”‘',name:'Office 365 Personal 1 AÃ±o',desc:'Apps completas + 1TB OneDrive',price:349,badge:''},
      {emoji:'ðŸ”‘',name:'Office 365 Family 1 AÃ±o',desc:'6 usuarios + 6TB OneDrive',price:499,badge:'FAM'},
      {emoji:'ðŸ”‘',name:'Office 2021 Hogar',desc:'Licencia permanente Â· 1 PC',price:399,badge:''},
      {emoji:'ðŸ”‘',name:'Adobe CC Completo 1 Mes',desc:'Todas las apps Adobe incluidas',price:399,badge:'ADOBE'},
      {emoji:'ðŸ”‘',name:'Canva Pro 1 AÃ±o',desc:'DiseÃ±o sin lÃ­mites Â· Equipo',price:349,badge:'HOT'},
      {emoji:'ðŸ”‘',name:'Malwarebytes Premium 1 AÃ±o',desc:'Anti-malware Â· Multi-dispositivo',price:199,badge:''},
      {emoji:'ðŸ”‘',name:'Bitdefender Total 1 AÃ±o',desc:'ProtecciÃ³n total 5 dispositivos',price:299,badge:''},
      {emoji:'ðŸ”‘',name:'NordVPN 2 AÃ±os',desc:'Mejor precio Â· 6 dispositivos',price:549,badge:'VPN'},
      {emoji:'ðŸ”‘',name:'ExpressVPN 1 AÃ±o',desc:'Alta velocidad Â· 5 dispositivos',price:499,badge:'VPN'},
      {emoji:'ðŸ”‘',name:'1Password Teams 1 AÃ±o',desc:'GestiÃ³n contraseÃ±as empresarial',price:299,badge:''},
      {emoji:'ðŸ”‘',name:'LastPass Premium 1 AÃ±o',desc:'ContraseÃ±as seguras Â· Sync',price:199,badge:''},
      {emoji:'ðŸ”‘',name:'Grammarly Premium 1 AÃ±o',desc:'Corrector inglÃ©s avanzado IA',price:299,badge:'IA'},
      {emoji:'ðŸ”‘',name:'Notion Plus 1 AÃ±o',desc:'Workspace completo Â· Sin lÃ­mites',price:249,badge:''},
      {emoji:'ðŸ”‘',name:'Monday.com Basic 1 AÃ±o',desc:'GestiÃ³n proyectos profesional',price:399,badge:''},
      {emoji:'ðŸ”‘',name:'Figma Professional 1 AÃ±o',desc:'DiseÃ±o UI/UX Â· Colaborativo',price:399,badge:''},
      {emoji:'ðŸ”‘',name:'Zoom Pro 1 AÃ±o',desc:'Reuniones sin lÃ­mite de tiempo',price:349,badge:''},
      {emoji:'ðŸ”‘',name:'Slack Pro 3 Meses',desc:'Historial Â· Apps Â· Videollamadas',price:299,badge:''},
      {emoji:'ðŸ”‘',name:'Dropbox Plus 1 AÃ±o',desc:'2TB almacenamiento en la nube',price:349,badge:''},
      {emoji:'ðŸ”‘',name:'iCloud 200GB 1 AÃ±o',desc:'Almacenamiento Apple Â· Compartido',price:199,badge:''},
      {emoji:'ðŸ”‘',name:'Google One 200GB 1 AÃ±o',desc:'Google Drive Â· Gmail Â· Fotos',price:179,badge:''},
    ]
  },
  consolasjuegos: {
    icon:'ðŸ•¹ï¸', name:'Juegos de Consolas',
    products:[
      {emoji:'ðŸ•¹ï¸',name:'GTA V Premium PS4/PS5',desc:'CÃ³digo digital Â· Online incluido',price:299,badge:'HOT'},
      {emoji:'ðŸ•¹ï¸',name:'FIFA 25 PS5',desc:'CÃ³digo digital Â· Ultimate Team',price:499,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Spider-Man 2 PS5',desc:'Exclusivo PlayStation Â· Digital',price:549,badge:'EXCL'},
      {emoji:'ðŸ•¹ï¸',name:'Elden Ring PS4/Xbox',desc:'CÃ³digo digital Â· DLC Shadow incluido',price:399,badge:'GOTY'},
      {emoji:'ðŸ•¹ï¸',name:'God of War RagnarÃ¶k',desc:'PS4/PS5 Â· CÃ³digo digital',price:449,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'The Last of Us Part I',desc:'PS5 Â· Remake completo Â· Digital',price:449,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Hogwarts Legacy',desc:'PS4/PS5/Xbox Â· Magia sin lÃ­mites',price:399,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Resident Evil 4 Remake',desc:'PS4/PS5/Xbox Â· Terror y acciÃ³n',price:399,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Call of Duty MW3',desc:'PS4/PS5/Xbox Â· Multijugador',price:499,badge:'COD'},
      {emoji:'ðŸ•¹ï¸',name:'Forza Horizon 5 Xbox',desc:'El mejor juego de autos',price:449,badge:'XBOX'},
      {emoji:'ðŸ•¹ï¸',name:'Minecraft Bedrock Edition',desc:'PS4/Xbox/Switch Â· Digital',price:249,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'It Takes Two',desc:'PS4/PS5/Xbox Â· Co-op 2 jugadores',price:299,badge:'COOP'},
      {emoji:'ðŸ•¹ï¸',name:'Returnal PS5',desc:'Roguelike de ciencia ficciÃ³n',price:399,badge:'PS5'},
      {emoji:'ðŸ•¹ï¸',name:'Cyberpunk 2077 + Phantom Liberty',desc:'PS5/Xbox Â· EdiciÃ³n completa',price:449,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Sea of Thieves Xbox/PC',desc:'Aventura pirata multijugador',price:349,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Nintendo Switch Online 1 AÃ±o',desc:'Multijugador Â· Juegos retro',price:249,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Zelda: Tears of the Kingdom',desc:'Switch Â· Aventura Ã©pica digital',price:499,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Mario Kart 8 Deluxe Switch',desc:'Pack carreras clÃ¡sico completo',price:399,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Diablo IV',desc:'PS4/PS5/Xbox Â· Temporada activa',price:399,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Baldur\'s Gate 3',desc:'PS5/PC Â· RPG del aÃ±o',price:449,badge:'GOTY'},
      {emoji:'ðŸ•¹ï¸',name:'FIFA 25 Xbox',desc:'CÃ³digo digital Ultimate Edition',price:499,badge:''},
      {emoji:'ðŸ•¹ï¸',name:'Pack 2 Juegos PS5 a ElecciÃ³n',desc:'Elige tus 2 favoritos',price:799,badge:'PACK'},
    ]
  },
  publicidad: {
    icon:'ðŸ“¢', name:'Publicidad',
    products:[
      {emoji:'ðŸ“¢',name:'GestiÃ³n Facebook Ads 1 Mes',desc:'CampaÃ±as optimizadas Â· ROI mÃ¡ximo',price:699,badge:'PRO'},
      {emoji:'ðŸ“¢',name:'Google Ads Setup',desc:'CampaÃ±a configurada + 1 semana gestiÃ³n',price:499,badge:''},
      {emoji:'ðŸ“¢',name:'Instagram Ads 15 dÃ­as',desc:'SegmentaciÃ³n precisa Â· Creativos',price:399,badge:'IG'},
      {emoji:'ðŸ“¢',name:'TikTok Ads BÃ¡sico',desc:'1 campaÃ±a Â· 15 dÃ­as Â· Creativos',price:349,badge:'TT'},
      {emoji:'ðŸ“Š',name:'AnÃ¡lisis de Cuenta Publicitaria',desc:'AuditorÃ­a completa con recomendaciones',price:299,badge:''},
      {emoji:'ðŸŽ¯',name:'Estrategia Publicidad Digital',desc:'Plan completo 3 meses Â· Canales mix',price:599,badge:''},
      {emoji:'ðŸ“±',name:'Pack Publicaciones OrgÃ¡nicas',desc:'20 posts diseÃ±ados y programados',price:449,badge:'SOCIAL'},
      {emoji:'ðŸŽ¬',name:'Video Ad Corto 30seg',desc:'Guion + DiseÃ±o + AnimaciÃ³n',price:799,badge:'VIDEO'},
      {emoji:'ðŸ“§',name:'Email Marketing 5000 contactos',desc:'DiseÃ±o + EnvÃ­o + Reporte',price:299,badge:'EMAIL'},
      {emoji:'ðŸ”',name:'SEO On-Page Completo',desc:'OptimizaciÃ³n de 10 pÃ¡ginas web',price:499,badge:'SEO'},
      {emoji:'ðŸŒ',name:'Google My Business Setup',desc:'Perfil optimizado + Fotos + ReseÃ±as',price:249,badge:''},
      {emoji:'ðŸ“²',name:'WhatsApp Business Marketing',desc:'CatÃ¡logo + MensajerÃ­a automatizada',price:349,badge:'WA'},
      {emoji:'ðŸ’¬',name:'GestiÃ³n Redes 1 Mes',desc:'FB + IG + TW Â· 3 posts/semana',price:799,badge:''},
      {emoji:'ðŸŽ¨',name:'Pack Creativos Publicitarios',desc:'10 banners para anuncios',price:249,badge:''},
      {emoji:'ðŸ“Š',name:'Reporte Analytics Mensual',desc:'Datos Â· KPIs Â· Recomendaciones',price:199,badge:''},
      {emoji:'ðŸ”—',name:'Link Building 20 enlaces',desc:'SEO Off-Page Â· Dominios DA40+',price:499,badge:''},
      {emoji:'ðŸŒŸ',name:'Influencer Marketing Micro',desc:'Contacto + NegociaciÃ³n + Reporte',price:599,badge:'INFL'},
      {emoji:'ðŸ“£',name:'DifusiÃ³n Grupos WhatsApp',desc:'1000 grupos segmentados por regiÃ³n',price:299,badge:''},
      {emoji:'ðŸŽ¯',name:'Retargeting Setup Facebook',desc:'Pixel + Audiencias personalizadas',price:399,badge:''},
      {emoji:'ðŸ†',name:'Pack Publicidad Completo',desc:'Redes + SEO + Email + Reportes',price:1499,badge:'MEGA'},
      {emoji:'ðŸ“±',name:'ASO App Store Optimization',desc:'Posicionamiento apps mÃ³viles',price:399,badge:''},
      {emoji:'ðŸŽª',name:'DiseÃ±o Publicidad Impresa',desc:'Lonas Â· Flyers Â· Rollups',price:299,badge:''},
    ]
  },
  peliculas: {
    icon:'ðŸŽ¬', name:'PelÃ­culas',
    products:[
      {emoji:'ðŸŽ¬',name:'Paquete 10 PelÃ­culas 4K',desc:'Los mejores estrenos Â· Digital',price:149,badge:'HOT'},
      {emoji:'ðŸŽ¬',name:'Pack Marvel Completo',desc:'30 pelÃ­culas MCU Â· 4K Digital',price:299,badge:'MARVEL'},
      {emoji:'ðŸŽ¬',name:'Pack Star Wars Saga',desc:'12 pelÃ­culas + series Â· 4K',price:249,badge:'SW'},
      {emoji:'ðŸŽ¬',name:'Top 20 PelÃ­culas 2024',desc:'Los mayores estrenos del aÃ±o',price:199,badge:'2024'},
      {emoji:'ðŸŽ¬',name:'ColecciÃ³n DC Universe',desc:'20 pelÃ­culas DC Â· Digital HD',price:249,badge:'DC'},
      {emoji:'ðŸŽ¬',name:'Pack AcciÃ³n Premium',desc:'Mission Impossible Â· John Wick Â· +10',price:199,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Terror ClÃ¡sico',desc:'Halloween Â· Saw Â· A Nightmare',price:149,badge:'TERROR'},
      {emoji:'ðŸŽ¬',name:'Pack AnimaciÃ³n Pixar',desc:'20 pelÃ­culas Pixar completas',price:199,badge:'PIXAR'},
      {emoji:'ðŸŽ¬',name:'Pack Studio Ghibli',desc:'Toda la filmografÃ­a Ghibli',price:199,badge:'GHIBLI'},
      {emoji:'ðŸŽ¬',name:'Pack Comedia 15 Films',desc:'Las mÃ¡s vistas y divertidas',price:149,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Romance Premium',desc:'15 pelÃ­culas romÃ¡nticas HD',price:149,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Ciencia FicciÃ³n',desc:'Interstellar Â· Dune Â· Matrix +10',price:199,badge:'SCIFI'},
      {emoji:'ðŸŽ¬',name:'Nolan Collection',desc:'10 pelÃ­culas de Christopher Nolan',price:179,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Oscars 2024',desc:'15 nominadas y ganadoras',price:199,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Anime PelÃ­culas',desc:'Dragon Ball Â· Naruto Â· One Piece',price:149,badge:'ANIME'},
      {emoji:'ðŸŽ¬',name:'ClÃ¡sicos de Hollywood',desc:'50 pelÃ­culas Ã©picas histÃ³ricas',price:249,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Thrillers Premium',desc:'Gone Girl Â· Seven Â· +10 tÃ­tulos',price:149,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Documentales',desc:'20 documentales premiados',price:149,badge:''},
      {emoji:'ðŸŽ¬',name:'Pack Familia Completo',desc:'Disney ClÃ¡sicos + Dreamworks',price:199,badge:''},
      {emoji:'ðŸŽ¬',name:'Mega Pack 100 PelÃ­culas',desc:'Todas las categorÃ­as Â· 4K HD',price:499,badge:'MEGA'},
      {emoji:'ðŸŽ¬',name:'Pack Western ClÃ¡sico',desc:'Clint Eastwood Â· Leone Trilogy',price:149,badge:''},
      {emoji:'ðŸŽ¬',name:'Film Noir Collection',desc:'Misterio Â· 1940-1960 Â· ClÃ¡sicos',price:99,badge:''},
    ]
  },
  libros: {
    icon:'ðŸ“–', name:'Libros',
    products:[
      {emoji:'ðŸ“–',name:'Pack 50 Libros Autoayuda',desc:'Los mÃ¡s vendidos Â· PDF/EPUB',price:149,badge:'HOT'},
      {emoji:'ðŸ“–',name:'Biblioteca ProgramaciÃ³n',desc:'Python Â· JS Â· Java Â· 30 libros',price:199,badge:'DEV'},
      {emoji:'ðŸ“–',name:'Pack Marketing Digital',desc:'20 libros estrategia y negocios',price:149,badge:''},
      {emoji:'ðŸ“–',name:'ColecciÃ³n Stephen King',desc:'30 novelas Â· PDF Â· Ã‰pica total',price:149,badge:''},
      {emoji:'ðŸ“–',name:'Pack Finanzas e InversiÃ³n',desc:'Rich Dad Â· Padre Rico + 15 libros',price:149,badge:''},
      {emoji:'ðŸ“–',name:'Libros Universitarios Medicina',desc:'Pack 25 libros medicina general',price:299,badge:'MED'},
      {emoji:'ðŸ“–',name:'Pack Desarrollo Personal',desc:'HÃ¡bitos AtÃ³micos + Mindset +20',price:149,badge:''},
      {emoji:'ðŸ“–',name:'ColecciÃ³n Harry Potter',desc:'Los 7 libros + extras Â· EPUB',price:99,badge:''},
      {emoji:'ðŸ“–',name:'Pack AdministraciÃ³n MBA',desc:'30 libros Â· GestiÃ³n empresarial',price:199,badge:'MBA'},
      {emoji:'ðŸ“–',name:'Biblioteca PsicologÃ­a',desc:'25 libros clÃ¡sicos y modernos',price:149,badge:''},
      {emoji:'ðŸ“–',name:'Pack FilosofÃ­a Completo',desc:'PlatÃ³n a Nietzsche Â· 40 textos',price:149,badge:''},
      {emoji:'ðŸ“–',name:'Libros de DiseÃ±o GrÃ¡fico',desc:'15 libros teorÃ­a y prÃ¡ctica',price:149,badge:''},
      {emoji:'ðŸ“–',name:'Pack Novelas FantasÃ­a',desc:'Tolkien Â· Martin Â· Sanderson',price:149,badge:''},
      {emoji:'ðŸ“–',name:'ColecciÃ³n Coelho Completa',desc:'El Alquimista + toda la obra',price:99,badge:''},
      {emoji:'ðŸ“–',name:'Pack Historia Universal',desc:'30 libros historia del mundo',price:149,badge:''},
      {emoji:'ðŸ“–',name:'Libros GastronomÃ­a',desc:'Cocina internacional Â· 20 libros',price:99,badge:'FOOD'},
      {emoji:'ðŸ“–',name:'Pack Arquitectura y DiseÃ±o',desc:'15 libros conceptos y proyectos',price:179,badge:''},
      {emoji:'ðŸ“–',name:'Libros de InglÃ©s',desc:'GramÃ¡tica Â· Vocabulario Â· IELTS',price:129,badge:''},
      {emoji:'ðŸ“–',name:'Cuentos Infantiles Pack',desc:'50 cuentos ilustrados Â· PDF',price:99,badge:'KIDS'},
      {emoji:'ðŸ“–',name:'Mega Biblioteca 500+',desc:'Todas las categorÃ­as Â· Epub+PDF',price:399,badge:'MEGA'},
      {emoji:'ðŸ“–',name:'Novela GrÃ¡fica/CÃ³mic Pack',desc:'Marvel Â· DC Â· Manga Â· 30 tomos',price:149,badge:'COMIC'},
      {emoji:'ðŸ“–',name:'Pack Ciencia y TecnologÃ­a',desc:'Hawking Â· Sagan Â· Tesla + 15 mÃ¡s',price:149,badge:''},
    ]
  },
  actas: {
    icon:'ðŸ“„', name:'Actas y Recetas',
    products:[
      {emoji:'ðŸ“„',name:'Acta de Nacimiento CDMX',desc:'TrÃ¡mite exprÃ©s Â· Apostillado',price:299,badge:'HOT'},
      {emoji:'ðŸ“„',name:'Acta de Matrimonio',desc:'Certificada Â· Entrega digital y fÃ­sica',price:349,badge:''},
      {emoji:'ðŸ“„',name:'Acta de DefunciÃ³n',desc:'TrÃ¡mite oficial Â· Apostillado op.',price:299,badge:''},
      {emoji:'ðŸ“„',name:'Acta de Nacimiento ForÃ¡nea',desc:'Cualquier estado de MÃ©xico',price:399,badge:''},
      {emoji:'ðŸ“„',name:'Curp CorrecciÃ³n/ActualizaciÃ³n',desc:'Datos actualizados Â· Digital',price:149,badge:''},
      {emoji:'ðŸ“„',name:'RFC con Homoclave',desc:'SAT Â· TrÃ¡mite digital Â· Llave',price:199,badge:'SAT'},
      {emoji:'ðŸ“„',name:'INE/IFE AsesorÃ­a de TrÃ¡mite',desc:'GuÃ­a completa paso a paso',price:99,badge:''},
      {emoji:'ðŸ“„',name:'Pasaporte MÃ©xico AsesorÃ­a',desc:'Citas Â· Documentos Â· Proceso',price:149,badge:''},
      {emoji:'ðŸ“„',name:'Carta de No Antecedentes',desc:'TrÃ¡mite y seguimiento completo',price:199,badge:''},
      {emoji:'ðŸ“„',name:'Constancia de SituaciÃ³n Fiscal',desc:'SAT Â· Digital Â· Inmediata',price:99,badge:'SAT'},
      {emoji:'ðŸ½ï¸',name:'Recetario Mexicano Digital',desc:'100 recetas autÃ©nticas Â· PDF',price:99,badge:''},
      {emoji:'ðŸ½ï¸',name:'Recetas ReposterÃ­a Premium',desc:'50 pasteles y postres Â· PDF',price:79,badge:'DULCE'},
      {emoji:'ðŸ½ï¸',name:'Recetario Saludable 2024',desc:'Keto Â· Vegano Â· MediterrÃ¡neo',price:99,badge:''},
      {emoji:'ðŸ½ï¸',name:'Recetas de Tamales y Atoles',desc:'Tradicionales mexicanos Â· 30 recetas',price:69,badge:''},
      {emoji:'ðŸ½ï¸',name:'Salsas y Chiles Mexicanos',desc:'50 salsas autÃ©nticas Â· PDF',price:69,badge:''},
      {emoji:'ðŸ“‹',name:'Contrato de Arrendamiento',desc:'Plantilla legal Word Â· Editable',price:149,badge:'LEGAL'},
      {emoji:'ðŸ“‹',name:'Contrato de Compraventa',desc:'Bienes Â· VehÃ­culos Â· Inmuebles',price:149,badge:'LEGAL'},
      {emoji:'ðŸ“‹',name:'Carta Poder Simple',desc:'Plantilla notarial Â· Word editable',price:99,badge:''},
      {emoji:'ðŸ“‹',name:'Acuse IMSS AfiliaciÃ³n',desc:'AsesorÃ­a trÃ¡mite completo',price:149,badge:''},
      {emoji:'ðŸ“‹',name:'Contrato Laboral BÃ¡sico',desc:'Plantilla RH lista para usar',price:99,badge:''},
      {emoji:'ðŸ½ï¸',name:'Recetas PanaderÃ­a Artesanal',desc:'Pan dulce Â· Bolillos Â· 40 recetas',price:79,badge:'PAN'},
      {emoji:'ðŸ“‹',name:'Pack 10 Documentos Legales',desc:'Los mÃ¡s solicitados en pack',price:399,badge:'PACK'},
    ]
  },
  celulares: {
    icon:'ðŸ“±', name:'Celulares',
    products:[
      {emoji:'ðŸ“±',name:'iPhone 15 Pro Max 256GB',desc:'Titanio Â· Nuevo de caja Â· Factura',price:21999,badge:'APPLE'},
      {emoji:'ðŸ“±',name:'iPhone 15 128GB',desc:'Negro Â· GarantÃ­a 1 aÃ±o Â· Sellado',price:14999,badge:'APPLE'},
      {emoji:'ðŸ“±',name:'Samsung S24 Ultra 256GB',desc:'Galaxy AI Â· Snapdragon Â· Negro',price:18999,badge:'SAMSUNG'},
      {emoji:'ðŸ“±',name:'Samsung A55 5G 128GB',desc:'Snapdragon Â· 50MP cÃ¡mara Â· 5G',price:7999,badge:''},
      {emoji:'ðŸ“±',name:'Xiaomi 14 Pro',desc:'Leica Camera Â· Snapdragon 8 Gen 3',price:14999,badge:'XIAOMI'},
      {emoji:'ðŸ“±',name:'Redmi Note 13 Pro 256GB',desc:'200MP Â· AMOLED Â· Carga 67W',price:4999,badge:''},
      {emoji:'ðŸ“±',name:'Motorola Edge 50 Pro',desc:'Snapdragon Â· 144Hz Â· 5G',price:7999,badge:'MOTO'},
      {emoji:'ðŸ“±',name:'Motorola Moto G84',desc:'Dolby Atmos Â· 50MP Â· 5G',price:4499,badge:''},
      {emoji:'ðŸ“±',name:'POCO X6 Pro 256GB',desc:'Gaming Â· Dimensity 8300 Â· 67W',price:5999,badge:'GAMING'},
      {emoji:'ðŸ“±',name:'OnePlus 12 256GB',desc:'Hasselblad Â· Snapdragon 8 Gen 3',price:15999,badge:''},
      {emoji:'ðŸ“±',name:'Google Pixel 8 Pro',desc:'IA avanzada Â· Tensor G3',price:16999,badge:'GOOGLE'},
      {emoji:'ðŸ“±',name:'iPhone 14 128GB Reacondicionado',desc:'Grado A Â· BaterÃ­a nueva Â· Sellado',price:10999,badge:'REAC'},
      {emoji:'ðŸ“±',name:'Samsung A35 5G 128GB',desc:'5G Â· 50MP Â· AMOLED Bright',price:5999,badge:''},
      {emoji:'ðŸ“±',name:'Tecno Spark 20 Pro',desc:'Helio G99 Â· 256GB Â· AMOLED',price:3499,badge:'BUDGET'},
      {emoji:'ðŸ“±',name:'Realme 12 Pro+ 5G',desc:'Periscope zoom Â· 200MP',price:7499,badge:''},
      {emoji:'ðŸ“±',name:'iPhone 15 Plus 256GB',desc:'Dynamic Island Â· CÃ¡mara 48MP',price:17999,badge:''},
      {emoji:'ðŸ“±',name:'Samsung S23 FE 128GB',desc:'Snapdragon Â· Fan Edition',price:8999,badge:''},
      {emoji:'ðŸ“±',name:'Xiaomi Redmi 13 128GB',desc:'Helio G91 Â· 50MP Â· NFC',price:2999,badge:'HOT'},
      {emoji:'ðŸ“±',name:'OPPO Reno 11 5G',desc:'Dimensity 7050 Â· 64MP',price:6499,badge:''},
      {emoji:'ðŸ“±',name:'Asus ROG Phone 8 Pro',desc:'Gaming Extremo Â· 165Hz Â· 5G',price:19999,badge:'GAMING'},
      {emoji:'ðŸ“±',name:'Samsung Z Flip 5 256GB',desc:'Plegable Â· Compact Â· 5G',price:16999,badge:'FLIP'},
      {emoji:'ðŸ“±',name:'iPhone 13 128GB Reacondicionado',desc:'Grado A+ Â· BaterÃ­a 100% Â· Caja',price:8999,badge:'REAC'},
    ]
  },
  recargas: {
    icon:'ðŸ”‹', name:'Recargas',
    products:[
      {emoji:'ðŸ”‹',name:'Recarga Telcel $50',desc:'Vigencia 7 dÃ­as Â· Llamadas + SMS',price:52,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga Telcel $100',desc:'Vigencia 15 dÃ­as Â· 1GB datos',price:103,badge:'HOT'},
      {emoji:'ðŸ”‹',name:'Recarga Telcel $200',desc:'Vigencia 30 dÃ­as Â· 3GB datos',price:203,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga Movistar $50',desc:'Vigencia 7 dÃ­as Â· Llamadas ilimitadas',price:52,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga Movistar $100',desc:'Vigencia 15 dÃ­as Â· Redes ilimitadas',price:103,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga AT&T $100',desc:'1GB + Llamadas + SMS 15 dÃ­as',price:103,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga AT&T $200',desc:'5GB + Todo ilimitado 30 dÃ­as',price:203,badge:''},
      {emoji:'ðŸ”‹',name:'Paquete Telcel Amigo $299',desc:'20GB + Redes ilimitadas 30 dÃ­as',price:305,badge:'MEGA'},
      {emoji:'ðŸ”‹',name:'Pack Netflix + Telcel $150',desc:'Datos + Netflix bÃ¡sico incluido',price:155,badge:'COMBO'},
      {emoji:'ðŸ”‹',name:'Recarga Unefon $100',desc:'Telcel Â· 1GB + Llamadas 15 dÃ­as',price:103,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga Virgin Mobile $100',desc:'Datos + Llamadas 15 dÃ­as',price:103,badge:''},
      {emoji:'ðŸ”‹',name:'Plan Telcel Prepago 15GB',desc:'30 dÃ­as Â· Redes sociales free',price:205,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga $500 Saldo Universal',desc:'Cualquier operador nacional',price:505,badge:'UNIV'},
      {emoji:'ðŸ”‹',name:'eSIM Internacional 10GB',desc:'VÃ¡lida en +50 paÃ­ses Â· 30 dÃ­as',price:349,badge:'VIAJE'},
      {emoji:'ðŸ”‹',name:'eSIM USA 5GB',desc:'T-Mobile USA Â· 15 dÃ­as',price:199,badge:'USA'},
      {emoji:'ðŸ”‹',name:'Recarga Dish $100',desc:'Datos mÃ³viles Â· 15 dÃ­as vigencia',price:103,badge:''},
      {emoji:'ðŸ”‹',name:'Paquete FaceTime Telcel',desc:'Videollamadas internacionales 1 mes',price:149,badge:''},
      {emoji:'ðŸ”‹',name:'Recarga Movistar $300',desc:'Ilimitado total 30 dÃ­as',price:303,badge:''},
      {emoji:'ðŸ”‹',name:'Datos 10GB Telcel',desc:'Sin vigencia hasta agotar',price:179,badge:''},
      {emoji:'ðŸ”‹',name:'Pack 3 Recargas $100 Telcel',desc:'3 recargas para dÃ­as distintos',price:295,badge:'PACK'},
      {emoji:'ðŸ”‹',name:'Recarga Internacional WhatsApp',desc:'Minutos internacionales + WA',price:149,badge:'INT'},
      {emoji:'ðŸ”‹',name:'Plan Familia Telcel 4 LÃ­neas',desc:'20GB cada lÃ­nea + redes ilimitadas',price:799,badge:'FAM'},
    ]
  },
  musica: {
    icon:'ðŸŽµ', name:'MÃºsica',
    products:[
      {emoji:'ðŸŽµ',name:'Spotify Premium 1 Mes',desc:'Sin anuncios Â· Descarga offline',price:79,badge:'HOT'},
      {emoji:'ðŸŽµ',name:'Spotify Premium 3 Meses',desc:'Ahorra vs mensual Â· Descarga',price:199,badge:''},
      {emoji:'ðŸŽµ',name:'Apple Music 1 Mes',desc:'90M canciones Â· Spatial Audio',price:69,badge:''},
      {emoji:'ðŸŽµ',name:'Apple Music 3 Meses',desc:'Dolby Atmos Â· Lyrics en tiempo real',price:179,badge:''},
      {emoji:'ðŸŽµ',name:'Tidal HiFi 1 Mes',desc:'Audio sin pÃ©rdidas Â· Videos MV',price:99,badge:'HIFI'},
      {emoji:'ðŸŽµ',name:'YouTube Music Premium 1 Mes',desc:'Sin anuncios Â· Letras Â· Offline',price:79,badge:''},
      {emoji:'ðŸŽµ',name:'Deezer Premium 3 Meses',desc:'90M canciones Â· Flow personalizado',price:159,badge:''},
      {emoji:'ðŸŽµ',name:'Amazon Music Unlimited 1 Mes',desc:'100M canciones Â· HD Audio',price:79,badge:''},
      {emoji:'ðŸŽµ',name:'Beatport Pro 1 Mes',desc:'MÃºsica electrÃ³nica Â· DJ sets',price:149,badge:'DJ'},
      {emoji:'ðŸŽµ',name:'SoundCloud Go+ 1 Mes',desc:'Underground Â· Artistas indie',price:99,badge:'INDIE'},
      {emoji:'ðŸŽ¸',name:'Guitar Pro 8 Licencia',desc:'Tablatura y partitura profesional',price:299,badge:''},
      {emoji:'ðŸŽ¹',name:'GarageBand Tutoriales Pack',desc:'20 cursos Â· ProducciÃ³n Mac/iOS',price:149,badge:''},
      {emoji:'ðŸŽ§',name:'FL Studio 20 Fruity',desc:'DAW producciÃ³n musical bÃ¡sica',price:399,badge:'DAW'},
      {emoji:'ðŸŽ¹',name:'Ableton Live 11 Suite',desc:'DAW profesional Â· Licencia',price:599,badge:'PRO'},
      {emoji:'ðŸŽ¤',name:'Pack Samples HipHop 2024',desc:'2000 samples loops y kits',price:149,badge:''},
      {emoji:'ðŸ¥',name:'Pack Drums & Percussion Kit',desc:'500 samples hi-res Â· WAV',price:99,badge:''},
      {emoji:'ðŸŽµ',name:'Landr Mastering 1 Mes',desc:'MasterizaciÃ³n IA profesional',price:199,badge:'IA'},
      {emoji:'ðŸŽ¶',name:'Splice Sounds 1 Mes',desc:'+ 4M samples Â· royalty free',price:149,badge:''},
      {emoji:'ðŸŽ¸',name:'Pack Loops Reggaeton Latino',desc:'1000 loops urbanos Â· WAV',price:99,badge:'LATIN'},
      {emoji:'ðŸŽµ',name:'Spotify Duo Premium 1 Mes',desc:'2 cuentas premium separadas',price:119,badge:'DUO'},
      {emoji:'ðŸŽµ',name:'Spotify Familiar 1 Mes',desc:'6 cuentas Â· Familia en 1 direcciÃ³n',price:129,badge:'FAM'},
      {emoji:'ðŸŽµ',name:'Combo Spotify + YouTube Music',desc:'Los 2 servicios 1 mes',price:139,badge:'COMBO'},
    ]
  },
  seguidores: {
    icon:'ðŸ‘¥', name:'Seguidores',
    products:[
      {emoji:'ðŸ‘¥',name:'500 Seguidores Instagram',desc:'Reales Â· Entrega gradual Â· Permanentes',price:79,badge:''},
      {emoji:'ðŸ‘¥',name:'1000 Seguidores Instagram',desc:'Perfil activo Â· Alta retenciÃ³n',price:129,badge:'HOT'},
      {emoji:'ðŸ‘¥',name:'5000 Seguidores Instagram',desc:'Paquete grande Â· 30 dÃ­as entrega',price:449,badge:''},
      {emoji:'â¤ï¸',name:'1000 Likes Instagram',desc:'Post a elecciÃ³n Â· Entrega rÃ¡pida',price:69,badge:''},
      {emoji:'ðŸ‘ï¸',name:'5000 Vistas Reels Instagram',desc:'Boost de alcance orgÃ¡nico',price:79,badge:''},
      {emoji:'ðŸ‘¥',name:'1000 Seguidores TikTok',desc:'Cuenta real Â· Entrega 3-7 dÃ­as',price:99,badge:'TT'},
      {emoji:'â¤ï¸',name:'1000 Likes TikTok',desc:'Video a elecciÃ³n Â· RÃ¡pido',price:69,badge:'TT'},
      {emoji:'ðŸ‘ï¸',name:'10000 Vistas TikTok',desc:'Boost algoritmo Â· RÃ¡pido',price:59,badge:'TT'},
      {emoji:'ðŸ‘¥',name:'1000 Suscriptores YouTube',desc:'Alta retenciÃ³n Â· Reales graduales',price:299,badge:'YT'},
      {emoji:'ðŸ‘ï¸',name:'10000 Vistas YouTube',desc:'RetenciÃ³n 50%+ Â· OrgÃ¡nico',price:149,badge:'YT'},
      {emoji:'ðŸ‘¥',name:'500 Seguidores Twitter/X',desc:'Reales Â· Entrega 7 dÃ­as',price:79,badge:''},
      {emoji:'â¤ï¸',name:'500 Likes Twitter/X',desc:'Tweets a elecciÃ³n',price:59,badge:''},
      {emoji:'ðŸ‘¥',name:'1000 Seguidores Facebook',desc:'Perfil o Fanpage Â· Graduales',price:99,badge:'FB'},
      {emoji:'ðŸ‘',name:'500 Likes Fanpage Facebook',desc:'Post o pÃ¡gina a elecciÃ³n',price:59,badge:'FB'},
      {emoji:'ðŸ‘¥',name:'500 Seguidores Spotify',desc:'Artista o Playlist Â· Reales',price:79,badge:''},
      {emoji:'â–¶ï¸',name:'1000 Reproducciones Spotify',desc:'CanciÃ³n a elecciÃ³n Â· Royalties',price:59,badge:''},
      {emoji:'ðŸ‘¥',name:'500 Seguidores LinkedIn',desc:'Perfil profesional Â· Graduales',price:149,badge:''},
      {emoji:'ðŸ‘',name:'Reacciones LinkedIn 200',desc:'Post profesional Â· Mix de reacciones',price:79,badge:''},
      {emoji:'ðŸŒŸ',name:'Pack Redes Sociales Combo',desc:'IG+TT+FB 1000 seguidores cada uno',price:349,badge:'COMBO'},
      {emoji:'ðŸš€',name:'Crecimiento OrgÃ¡nico 1 Mes',desc:'Estrategia real sin comprar seguidores',price:599,badge:'PRO'},
      {emoji:'ðŸ‘ï¸',name:'50000 Vistas Instagram Stories',desc:'Boost masivo de historias',price:149,badge:''},
      {emoji:'ðŸ’¬',name:'100 Comentarios Instagram',desc:'Comentarios positivos variados',price:149,badge:''},
    ]
  },
  plantillas: {
    icon:'ðŸ—‚ï¸', name:'Plantillas',
    products:[
      {emoji:'ðŸ—‚ï¸',name:'Pack 50 Templates Instagram',desc:'Canva Â· Editable Â· Historias + Posts',price:149,badge:'HOT'},
      {emoji:'ðŸ—‚ï¸',name:'Pack 20 Presentaciones PowerPoint',desc:'Profesionales Â· Temas variados',price:199,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack CV/CurrÃ­culum 10 DiseÃ±os',desc:'Word + PDF Â· Modernos Â· ATS ready',price:99,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Flyers Canva 30 DiseÃ±os',desc:'Negocios Â· Eventos Â· Promociones',price:149,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Stories Instagram 100',desc:'Animadas Â· Canva Â· Editable total',price:199,badge:'ANIM'},
      {emoji:'ðŸ—‚ï¸',name:'Pack TikTok Templates 20',desc:'CapCut Â· Transiciones Â· Efectos',price:149,badge:'TT'},
      {emoji:'ðŸ—‚ï¸',name:'Pack MenÃºs Restaurante 10',desc:'Canva + Photoshop Â· Editables',price:199,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Logos Editables 50',desc:'Illustrator + Canva Â· Vectoriales',price:249,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Invitaciones Boda 10',desc:'Canva Â· Digital + Imprimible',price:99,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Facturas y Recibos Excel',desc:'10 formatos automÃ¡ticos Â· FÃ³rmulas',price:99,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Contratos Word 15',desc:'Laborales Â· Servicios Â· Renta',price:149,badge:'LEGAL'},
      {emoji:'ðŸ—‚ï¸',name:'Pack Thumbnails YouTube 30',desc:'PSD + Canva Â· Alta conversiÃ³n',price:149,badge:'YT'},
      {emoji:'ðŸ—‚ï¸',name:'Pack Banners Web HTML5',desc:'Animados Â· 10 tamaÃ±os estÃ¡ndar',price:199,badge:'WEB'},
      {emoji:'ðŸ—‚ï¸',name:'Pack Cartas de MenÃº Digital',desc:'QR + PDF Â· 5 diseÃ±os gourmet',price:149,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Email Marketing Figma',desc:'20 plantillas newsletter Â· Responsive',price:199,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack UI Kit Mobile App',desc:'Figma Â· 100+ componentes',price:299,badge:'UI'},
      {emoji:'ðŸ—‚ï¸',name:'Pack Propuestas Comerciales',desc:'Word Â· 5 formatos profesionales',price:149,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Planillas Excel Negocios',desc:'Finanzas Â· Control Â· KPIs Â· 15 arch',price:199,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Mockups Dispositivos',desc:'iPhone Â· MacBook Â· Android Â· PSD',price:149,badge:'MOCK'},
      {emoji:'ðŸ—‚ï¸',name:'Pack Iconos Vectoriales 500',desc:'SVG + PNG Â· UI Â· Web Â· Apps',price:99,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Pack Fondos/Backgrounds 200',desc:'4K Â· PNG transparentes Â· TemÃ¡ticos',price:79,badge:''},
      {emoji:'ðŸ—‚ï¸',name:'Mega Pack DiseÃ±o Completo',desc:'Todos los packs anteriores',price:999,badge:'MEGA'},
    ]
  }
};

function showCategory(catId) {
  const data = categoryData[catId];
  if (!data) return;
  const display = document.getElementById('categoryDisplay');
  const catTitle = document.getElementById('catTitle');
  const catProducts = document.getElementById('catProducts');
  catTitle.innerHTML = `${data.icon} <span>${data.name.toUpperCase()}</span>`;
  catProducts.innerHTML = data.products.map(makeCard).join('');
  display.style.display = 'block';
  setTimeout(() => display.scrollIntoView({ behavior: 'smooth' }), 100);
  // Update active cat btn
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
}

function closeCategory() {
  document.getElementById('categoryDisplay').style.display = 'none';
}

