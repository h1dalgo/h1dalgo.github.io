{
/* ---------- CONFIG: datos de contacto públicos (déjalos vacíos para ocultarlos) ---------- */
const CONTACT = {
  email: 'josxx42@gmail.com',
  whatsapp: '',         // solo dígitos con código de país, ej. '584141234567'
  github: 'https://github.com/h1dalgo',
  linkedin: ''
};

const BASE = { bg:'#0B0B0C', fg:'#EDEDED', mu:'#8B8B90', ac:'#EDEDED', ln:'#222225' };

const PROJECTS = [
  {
    id:'deux', name:'Tienda DEUX', type:'E-commerce de moda',
    theme:{ bg:'#050506', fg:'#EEF0F4', mu:'#A0A6B3', ac:'#3D8BFF', ln:'#1C1E24' }, on:'#fff', solid:'#0160F0',
    label:'Comercio electrónico · Cloudflare', year:'2026',
    img:'assets/img/deux-home.jpg', chip:'deuxshop · sitio en vivo',
    live:'https://deux-shop-prueba.deuxshop.workers.dev',
    scene:{ img:'assets/img/deux-full.jpg', url:'deux-shop-prueba.deuxshop.workers.dev', notes:[
      ['Portada','Campañas a pantalla completa y acceso directo al catálogo.'],
      ['Destacados','Precio en dólares y en bolívares, calculado al momento.'],
      ['Categorías','Camisas, pantalones, chemise y suéteres, cada uno con su colección.'],
      ['Recién llegados','Lo nuevo aparece solo, sin tocar código.'] ] },
    problem:'Una marca de ropa que vendía por Instagram y WhatsApp: pedidos perdidos entre chats, tallas confundidas y ningún control real del inventario.',
    problem2:'Cada venta dependía de que alguien respondiera a tiempo y anotara bien talla, color y cantidad.',
    solution:'Una tienda en línea rápida, pensada para el teléfono, donde el cliente elige talla y color y el pedido le llega al dueño por WhatsApp, ya ordenado y listo para cobrar.',
    solution2:'Sin pasarela de pago: se adapta a cómo pagan sus clientes de verdad (pago móvil, transferencia, Zelle, efectivo o Binance).',
    feats:[
      ['Pedido directo a WhatsApp','El carrito arma un mensaje claro con prendas, tallas, colores y total.'],
      ['Stock por variante','Cada talla y color tiene su propio inventario; se descuenta al confirmar el pedido.'],
      ['Panel de administración','Productos, fotos, pedidos, ventas en tienda y ajustes, sin tocar código.'],
      ['Urgencia sin revelar datos','El cliente ve “¡Últimas unidades!” al quedar 3 o menos, nunca la cantidad exacta.'],
      ['Aviso por correo','Cada pedido nuevo le llega también al correo del dueño.'],
      ['En el borde de la red','Corre en Cloudflare Workers: carga rápida y costo casi cero.']
    ],
    demo:{ kind:'deux', title:'Del catálogo al chat en segundos.', text:'Así viaja un pedido: el cliente elige su prenda, la agrega y el mensaje sale armado hacia el WhatsApp de la tienda. Nada de “¿qué talla era?”.' },
    tech:['Next.js 16','React 19','TypeScript','Tailwind CSS 4','Cloudflare Workers','OpenNext','Cloudflare D1','Cloudflare KV','Resend']
  },
  {
    id:'padel', name:'Padel Haus Club', type:'Reservas y torneos',
    theme:{ bg:'#0B0E0D', fg:'#EEF0EF', mu:'#93A09A', ac:'#D7FF3F', ln:'#1E2523' }, on:'#0B0E0D', solid:'#D7FF3F',
    label:'Sistema de gestión · Web + IA', year:'2026',
    img:'assets/img/padel-home.jpg', chip:'Página pública de torneos · en vivo',
    live:'https://padel-haus.onrender.com/torneos',
    scene:{ img:'assets/img/padel-full.jpg', url:'padel-haus.onrender.com', notes:[
      ['Portada del club','Torneos, inscripción y resultados en vivo, sin crear cuenta.'],
      ['Cifras en tiempo real','Torneos, parejas inscritas y partidos jugados, salen de la base de datos.'],
      ['Inscripción en un minuto','Una sola persona inscribe a la pareja desde el teléfono.'],
      ['Resultados públicos','Cuadros e historial abiertos para que todos sigan el torneo.'] ] },
    problem:'Un club de pádel con 3 pistas que manejaba reservas, pagos y torneos por WhatsApp y a mano: choques de horario, cobros sin registrar y torneos en hojas sueltas.',
    problem2:'Con tarifas distintas según la hora y pagos en dólares y bolívares, cada error costaba dinero.',
    solution:'Un sistema web de gestión donde el personal ve la agenda de las pistas, registra clientes y pagos, cierra caja y organiza torneos completos con su página pública.',
    solution2:'Preparado para que un agente de IA por WhatsApp (n8n) tome las reservas usando las mismas reglas del sistema.',
    feats:[
      ['Agenda sin choques','Ninguna pista puede reservarse dos veces, ni siquiera con solicitudes simultáneas.'],
      ['Tarifas por franja','El precio se calcula solo según la hora de inicio y la duración.'],
      ['Pagos en USD y Bs','Con tasa del día, abonos, confirmación automática al 50 % y cierre de caja.'],
      ['Torneos completos','Categorías, cuadros con cabezas de serie, grupos, liga y super tie-break.'],
      ['Página pública del torneo','Los jugadores siguen cuadros y resultados desde su teléfono.'],
      ['Roles y seguridad','Gerencia y recepción con permisos distintos.']
    ],
    demo:{ kind:'padel', title:'Dos personas, el mismo turno, el mismo segundo.', text:'Recepción y el agente de WhatsApp intentan reservar la misma pista a la vez. Una restricción de exclusión en PostgreSQL deja pasar solo una. Una prueba automática lo comprueba con 10 solicitudes simultáneas.' },
    tech:['Next.js 15','React','TypeScript','PostgreSQL','Prisma','Tailwind CSS','Vitest','n8n (agente IA)','Render']
  },
  {
    id:'resto', name:'Sistema para restaurantes', type:'Pedidos en tiempo real',
    theme:{ bg:'#0F0D0A', fg:'#F2E9DA', mu:'#A89C88', ac:'#E2BD7E', ln:'#2A231B' }, on:'#17130F', solid:'#D8AD66',
    label:'Punto de venta · Tiempo real', year:'2026',
    img:'assets/img/burger-menu.jpg', chip:'Menú del cliente · en vivo',
    live:'https://burger-pos.onrender.com/menu',
    scene:{ img:'assets/img/resto-full.jpg', url:'burger-pos.onrender.com/menu', notes:[
      ['Buscador y alérgenos','Busca un plato o filtra sin lácteos, sin gluten o sin picante.'],
      ['Plato destacado','Foto, ingredientes y botón para agregar en un solo toque.'],
      ['Carta completa','Cada plato con su precio en dólares y en bolívares.'],
      ['Bebidas y postres','El pedido se arma en la mesa y llega directo a la cocina.'] ] },
    problem:'En un restaurante con mesas llenas, los pedidos en papel se pierden, la cocina no sabe qué va primero y el cliente espera para pedir… y para pagar.',
    problem2:'El dueño, mientras tanto, no tiene forma de ver ventas ni existencias en el momento.',
    solution:'El cliente escanea el QR de su mesa y pide desde su teléfono, sin instalar nada. El pedido aparece al instante en la pantalla de cocina y en el teléfono del mesero.',
    solution2:'Una sola web para cuatro personas: comensal, mesero, cocina y dueño, cada una con su vista.',
    feats:[
      ['Menú con platos en 3D','Hamburguesas, pizzas y sushi en 3D para antojar antes de pedir.'],
      ['Cocina en tablero Kanban','Pedidos que avanzan de “en espera” a “entregado” en tiempo real.'],
      ['Llamar al mesero','Desde la mesa: pedir atención o la cuenta con un toque.'],
      ['Precios en $ y Bs','Con la tasa del día y filtros por alérgenos.'],
      ['Stock en vivo','Si algo se agota, desaparece del menú de todos al instante.'],
      ['Panel del dueño','Ventas, pedidos, existencias, mesas y ajustes del negocio.']
    ],
    demo:{ kind:'resto', title:'Del teléfono del cliente a la cocina, sin papel.', text:'Cada pedido viaja por WebSockets (Socket.io): la cocina lo ve llegar, lo prepara y el mesero sabe cuándo está listo. Todos ven lo mismo, al mismo tiempo.' },
    tech:['Next.js 16','React 19','TypeScript','Socket.io','Prisma 7','PostgreSQL','Three.js','Tailwind CSS 4','Cloudinary','Render']
  },
  {
    id:'nata', name:'Brazada · Natación', type:'Clases y gestión para un instructor',
    theme:{ bg:'#061F30', fg:'#EAF5F7', mu:'#8FB0BE', ac:'#FFC23D', ln:'#123A52' }, on:'#08304A', solid:'#FFC23D',
    label:'Plataforma web · Inscripciones y agenda', year:'2026',
    img:'assets/img/nata-home.jpg', chip:'Web pública · en vivo',
    live:'https://project-natacion.vercel.app',
    scene:{ img:'assets/img/nata-full.jpg', url:'project-natacion.vercel.app', notes:[
      ['Portada con agua animada','Títulos que emergen del agua y los datos clave a la vista.'],
      ['Un carril por etapa','Bebés, niños y adultos: cada programa con edad, nivel y duración.'],
      ['Modalidad y piscina','Privada, semiprivada o en grupo, en la piscina que quede más cerca.'],
      ['Tarifas y contacto','Paquetes de 6 a 24 clases, eventos con salvavidas y contacto directo.'] ] },
    problem:'Un instructor de natación independiente que lo coordina todo por WhatsApp: horarios en varias piscinas, paquetes de clases contados a mano, pagos parciales y padres pidiendo cupo a toda hora.',
    problem2:'Sin un registro claro, una clase descontada dos veces o un horario cruzado le cuesta la confianza de una familia.',
    solution:'Una web comercial que explica programas, modalidades y tarifas, con una inscripción guiada en 9 pasos. Detrás, un panel donde el instructor aprueba solicitudes, arma su calendario y lleva paquetes y pagos.',
    solution2:'Textos, fotos, precios y políticas se editan desde el panel, en español y en inglés, sin tocar código.',
    feats:[
      ['Inscripción en 9 pasos','Varios alumnos por solicitud; el precio se calcula en el servidor, nunca en el navegador.'],
      ['Calendario sin cruces','Vista de día, semana y mes, clases semanales y bloqueos, sin solapamientos.'],
      ['Paquetes de clases','Cada clase completada descuenta una sola vez del paquete, aunque se marque dos veces.'],
      ['Avisos honestos','Cada notificación guarda su estado real: nunca se marca como enviada si no salió.'],
      ['Consentimiento firmado','Cada política se acepta con nombre escrito, versión y fecha; datos borrables a petición.'],
      ['Seguridad revisada','Contraseñas con Argon2id, sesiones protegidas, CSP y auditoría OWASP.']
    ],
    demo:{ kind:'nata', title:'Doce clases son doce, ni una más.', text:'Al completar una clase, el paquete del alumno descuenta una. Si alguien la marca dos veces, un registro único en PostgreSQL impide el segundo descuento.' },
    tech:['Next.js 16','React 19','TypeScript','PostgreSQL','Prisma 7','Zod 4','Tailwind CSS 4','Argon2id','Nodemailer','Vercel']
  },
  {
    id:'rv', name:'Simulador RV', type:'Capacitación en realidad virtual',
    theme:{ bg:'#0E0F11', fg:'#EEEEEC', mu:'#9A9C9F', ac:'#FF7A1A', ln:'#23252A' }, on:'#111', solid:'#FF7A1A',
    label:'Realidad virtual · Seguridad industrial', year:'2026',
    img:'assets/img/rv-panel.jpg', chip:'Nivel 3 · dentro del visor',
    problem:'Entrenar técnicos para reparar fallas en paneles eléctricos es peligroso y caro: practicar con tensión real puede costar un accidente.',
    problem2:'Los protocolos de seguridad se aprenden en papel, pero se olvidan en el campo.',
    solution:'Un simulador para Meta Quest 3S donde el técnico practica fallas reales en un tablero virtual, siguiendo el protocolo de seguridad paso a paso, con calificación al final.',
    solution2:'Proyecto de investigación en equipo (5 integrantes) del IUPSM; participé en el desarrollo del simulador.',
    feats:[
      ['Tutorial + 3 niveles','Sobrecarga, fusible quemado y conexión floja, de menor a mayor dificultad.'],
      ['Las 5 reglas de oro','Corte efectivo, bloqueo con candado (LOTO), verificación y señalización.'],
      ['Equipo de protección','Guantes, casco con careta y lentes: sin EPP no se avanza.'],
      ['Entrenamiento y evaluación','Guía visual para aprender; modo examen con puntaje para medir.'],
      ['Resultados exportables','Cada práctica queda registrada en CSV y JSON para los instructores.'],
      ['Autoprueba incluida','Un modo automático recorre todos los niveles y verifica que todo funcione.']
    ],
    demo:{ kind:'rv', title:'Un error aquí no lastima a nadie.', text:'El simulador sigue cada paso del protocolo, cronometra la práctica y descuenta puntos por errores leves, graves o críticos. Se aprueba con 70 y sin accidentes.' },
    gallery:['assets/img/rv-menu.jpg','assets/img/rv-accion.jpg','assets/img/rv-fin.jpg'],
    tech:['Unity 6','C#','OpenXR','XR Hands','Input System','Meta Quest 3S','Android']
  }
];

const STACK = [
  ['Frontend','Interfaces rápidas, accesibles y pensadas primero para el teléfono.',['React','Next.js','TypeScript','Tailwind CSS','Three.js']],
  ['Backend y datos','Reglas de negocio en el servidor, donde no se pueden saltar.',['Node.js','PostgreSQL','Prisma','Socket.io','API REST']],
  ['Nube y despliegue','Publicado, medido y barato de mantener.',['Cloudflare Workers','D1 y KV','Render','Neon','Git y GitHub']],
  ['3D y realidad virtual','Experiencias inmersivas para entrenar y vender.',['Unity','C#','OpenXR','Meta Quest','Three.js']],
  ['Automatización e IA','Agentes y flujos que trabajan mientras el negocio duerme.',['n8n','Agentes por WhatsApp','Resend','Webhooks']],
  ['Calidad','Pruebas que cuidan el dinero y el tiempo del cliente.',['Vitest','Pruebas de concurrencia','ESLint','Revisiones de accesibilidad']]
];

const STEPS = [
  ['Semana 1','Entiendo el negocio','Hablo con quien vive el problema: el dueño, la recepción, la cocina. Defino qué debe pasar y qué nunca puede fallar.'],
  ['Diseño','Lo diseño contigo','Pantallas, colores y flujo con tu identidad. Ves cómo será antes de escribir una línea de código.'],
  ['Desarrollo','Lo construyo con pruebas','Las reglas importantes (cobros, reservas, inventario) quedan protegidas por pruebas automáticas.'],
  ['Lanzamiento','Lo publico y te acompaño','En la nube, con tu dominio. Ajusto con el uso real y te enseño a administrarlo.']
];

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const root = document.documentElement;
const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

/* ---------- RENDER ---------- */
const techList = ['Next.js','React','TypeScript','PostgreSQL','Prisma','Socket.io','Three.js','Cloudflare','Unity','C#','OpenXR','n8n','Tailwind CSS','Vitest'];
$('#marquee').innerHTML = [...techList, ...techList].map(t => `<span>${esc(t)}</span>`).join('');

$('#projIndex').innerHTML = PROJECTS.map(p => `
  <li><a href="#${p.id}" data-img="${p.img}" style="--c:${p.solid};--on:${p.on}">
    <span class="ix-name">${esc(p.name)}</span>
    <span class="ix-type">${esc(p.type)}</span>
    <span class="ix-arrow" aria-hidden="true">→</span>
  </a></li>`).join('');

const demoHTML = {
  deux: () => `
    <div class="dx">
      <div class="dx-card">
        <div class="dx-img">DEUX</div>
        <div class="dx-name">Camisa Oxford manga larga</div>
        <div class="dx-row" id="dxSizes">${['S','M','L','XL'].map(s=>`<span class="dx-pill" data-s="${s}">${s}</span>`).join('')}</div>
        <div class="dx-row" id="dxColors">${[['Azul','#0160F0'],['Negro','#1b1b1f'],['Blanco','#f3f4f7']].map(([n,c])=>`<span class="dx-sw" data-c="${n}" style="background:${c}" title="${n}"></span>`).join('')}</div>
        <div class="dx-add" id="dxAdd">Agregar al carrito</div>
      </div>
      <div class="dx-chat">
        <header><i>DX</i> DEUX · WhatsApp</header>
        <div class="dx-msg" id="dxMsg"></div>
      </div>
    </div>
    <span class="dx-cart" id="dxCart">Carrito · 0</span>`,
  padel: () => {
    const courts = ['Moncler','Iselitas','Farmavida'], hours = ['18:00','19:30','21:00','22:30'];
    return `<div class="pd-grid" id="pdGrid"><span></span>${hours.map(h=>`<span class="h">${h}</span>`).join('')}
      ${courts.map((c,ci)=>`<span class="c">${c}</span>${hours.map((h,hi)=>`<div class="pd-slot ${(ci+hi)%3===0?'busy':''}" data-k="${ci}-${hi}"></div>`).join('')}`).join('')}
      </div><div class="pd-log" id="pdLog">Esperando solicitudes…</div>`;
  },
  resto: () => `<div class="kb" id="kb">${[['En espera','w'],['Preparando','p'],['Listo','r'],['Entregado','d']].map(([t,k])=>`<div class="kb-col" data-k="${k}"><h4>${t}<i>0</i></h4></div>`).join('')}</div>
    <div class="kb-toast" id="kbToast">Mesa 7 pide la cuenta</div>`,
  nata: () => `<div class="nt">
    <div class="nt-week">${[['Lun','4:00 pm'],['Mié','4:00 pm'],['Vie','4:00 pm'],['Lun','4:00 pm'],['Mié','4:00 pm']].map(([d,h],i)=>`<div class="nt-row" data-i="${i}"><span class="nt-day">${d}<small>${h}</small></span><span class="nt-who">Sofía · Niños principiantes</span><span class="nt-st">Programada</span></div>`).join('')}</div>
    <div class="nt-pack"><small>Paquete 12 clases</small><b id="ntLeft">12</b><span>clases restantes</span><div class="nt-dots" id="ntDots">${'<i></i>'.repeat(12)}</div></div>
    <div class="nt-log" id="ntLog">Agenda de la semana</div></div>`,
  rv: () => `<div class="rv"><ol class="rv-list" id="rvList">${['Colocarse el EPP completo','Señalizar y delimitar la zona','Abrir el interruptor principal','Bloquear con candado y tarjeta','Verificar ausencia de tensión','Ajustar el borne flojo de C1'].map(s=>`<li><i></i>${s}</li>`).join('')}</ol>
    <div class="rv-side"><div class="rv-box" id="rvBox">ANALIZADOR DE RED<br>C1 8,1 A<br>C2 5,8 A<br>C3 14,2 A<br>V 120 V</div>
    <div class="rv-score" id="rvScore"><b id="rvPts">0</b><span id="rvTime">Tiempo 00:00</span></div></div></div>`
};

const sceneHTML = p => `
  <div class="scene" data-scene>
    <div class="scene-stage">
      <div class="scene-frame">
        <div class="scene-bar"><i></i><i></i><i></i><span>${esc(p.scene.url)}</span></div>
        <div class="scene-view"><img class="scene-long" src="${p.scene.img}" alt="Página completa de ${esc(p.name)}"></div>
      </div>
      <ol class="scene-notes">${p.scene.notes.map(([h,t],i) => `<li${i ? '' : ' class="on"'}><span class="scene-fill"><i></i></span><b>${esc(h)}</b><p>${esc(t)}</p></li>`).join('')}</ol>
    </div>
  </div>`;

$('#projects').innerHTML = PROJECTS.map((p, i) => `
<section class="proj" id="${p.id}" data-i="${i}" aria-labelledby="t-${p.id}">
  <div class="proj-head">
    <div>
      <p class="proj-label reveal-up"><b>${esc(p.label)}</b> · ${p.year}</p>
      <h2 class="proj-title split" id="t-${p.id}">${esc(p.name)}</h2>
    </div>
    <div class="proj-links reveal-up">
      ${p.live ? `<a class="btn btn-solid magnetic" href="${p.live}" target="_blank" rel="noopener" data-cursor="Abrir">Ver en vivo ↗</a>` : ''}
    </div>
  </div>
  ${p.scene ? sceneHTML(p) : `<figure class="proj-hero" ${p.live ? 'data-cursor="En vivo"' : ''}>
    <img src="${p.img}" alt="Captura de ${esc(p.name)}" loading="lazy" onerror="this.closest('figure').remove()">
    <figcaption class="chip">${esc(p.chip)}</figcaption>
  </figure>`}
  <div class="proj-grid">
    <div class="ps reveal-up"><h3>El problema</h3><p>${esc(p.problem)}</p><p>${esc(p.problem2)}</p></div>
    <div class="ps reveal-up"><h3>La solución</h3><p>${esc(p.solution)}</p><p>${esc(p.solution2)}</p></div>
  </div>
  <ul class="feats">${p.feats.map(([b,s]) => `<li class="reveal-up"><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ul>
  <div class="demo-wrap">
    <div class="demo-copy reveal-up"><h3>${esc(p.demo.title)}</h3><p>${esc(p.demo.text)}</p><small>Simulación animada del funcionamiento real.</small></div>
    <div class="demo reveal-up" data-demo="${p.demo.kind}">${demoHTML[p.demo.kind]()}</div>
  </div>
  ${p.gallery ? `<div class="gallery">${p.gallery.map(g=>`<img class="reveal-up" src="${g}" alt="Captura del simulador" loading="lazy">`).join('')}</div>` : ''}
  <div class="tech-row reveal-up"><h3>Tecnologías</h3><div class="tech">${p.tech.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>
</section>`).join('');

$('#steps').insertAdjacentHTML('beforeend', STEPS.map(([s,h,p]) => `<div class="step"><span class="dot"></span><small>${s}</small><h3>${h}</h3><p>${p}</p></div>`).join(''));
$('#stackGrid').innerHTML = STACK.map(([h,p,l]) => `<div class="sg reveal-up"><h3>${h}</h3><p>${p}</p><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');

const links = [];
if (CONTACT.email) links.push(`<a class="btn btn-solid magnetic" href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a>`);
if (CONTACT.whatsapp) links.push(`<a class="btn btn-line magnetic" href="https://wa.me/${esc(CONTACT.whatsapp)}" target="_blank" rel="noopener">WhatsApp ↗</a>`);
if (CONTACT.github) links.push(`<a class="btn ${links.length ? 'btn-line' : 'btn-solid'} magnetic" href="${esc(CONTACT.github)}" target="_blank" rel="noopener" data-cursor="Abrir">GitHub ↗</a>`);
if (CONTACT.linkedin) links.push(`<a class="btn btn-line magnetic" href="${esc(CONTACT.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);
$('#contactLinks').innerHTML = links.join('');
$('#year').textContent = new Date().getFullYear();

/* ---------- SPLIT TEXT ---------- */
$$('.split').forEach(el => {
  const walk = node => [...node.childNodes].map(n => {
    if (n.nodeType === 3) return n.textContent.split(/(\s+)/).map(w => /^\s+$/.test(w) ? w : w ? `<span class="w"><span>${esc(w)}</span></span>` : '').join('');
    if (n.nodeType === 1) return `<${n.tagName.toLowerCase()}>${walk(n)}</${n.tagName.toLowerCase()}>`;
    return '';
  }).join('');
  el.innerHTML = walk(el);
});

/* ---------- CLOCK ---------- */
const tick = () => { $('#clock').textContent = new Intl.DateTimeFormat('es-VE',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'America/Caracas'}).format(new Date()) + ' · VET'; };
tick(); setInterval(tick, 1000);

/* ---------- THEME PER PROJECT ---------- */
const setTheme = (t) => { for (const k in t) root.style.setProperty('--' + k, t[k]); };
const navNow = $('#navNow');
let current = -1;
const themeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const i = e.target.dataset.i;
    if (i === undefined) { if (current !== -1) { current = -1; setTheme(BASE); navNow.textContent = 'José Hidalgo'; } return; }
    if (+i !== current) { current = +i; setTheme(PROJECTS[i].theme); navNow.textContent = PROJECTS[i].name; }
  });
}, { rootMargin: '-45% 0px -45% 0px' });
$$('.proj, .hero, .projects-intro, .process, .stack, .contact, .stats').forEach(s => themeObs.observe(s));

/* ---------- NAV ---------- */
const nav = $('#nav'); let lastY = 0;
const onScroll = () => {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 40);
  nav.classList.toggle('hide', y > lastY && y > 400);
  lastY = y;
  const h = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${h > 0 ? y / h : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });

/* ---------- CURSOR ---------- */
if (fine) {
  document.documentElement.classList.add('has-cursor');
  const cur = $('#cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring'), lab = $('#cursorLabel');
  let mx = innerWidth/2, my = innerHeight/2, rx = mx, ry = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
  const loop = () => { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('pointerover', e => {
    const l = e.target.closest('[data-cursor]'), a = e.target.closest('a,button,.tech span,.index a');
    cur.classList.toggle('label', !!l); lab.textContent = l ? l.dataset.cursor : '';
    cur.classList.toggle('hover', !!a && !l);
  });
}

/* ---------- MAGNETIC ---------- */
if (fine && !reduce) {
  $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .25}px,${(e.clientY - r.top - r.height/2) * .35}px)`; });
    el.addEventListener('pointerleave', () => { el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 600); });
  });
}

/* ---------- HERO DECK TILT ---------- */
const deck = $('#deck'), stage = $('#stage');
if (fine && !reduce && deck) {
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    deck.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
  });
}

/* ---------- INDEX HOVER PREVIEW ---------- */
if (fine) {
  const pv = document.createElement('div'); pv.className = 'ix-preview'; pv.innerHTML = '<img alt="">'; document.body.appendChild(pv);
  const img = pv.querySelector('img'); let px = 0, py = 0, tx = 0, ty = 0, raf;
  const follow = () => { px += (tx - px) * .15; py += (ty - py) * .15; pv.style.transform = `translate(${px + 24}px,${py - 110}px) rotate(${(tx - px) * .04}deg)`; raf = requestAnimationFrame(follow); };
  $$('#projIndex a').forEach(a => {
    a.addEventListener('pointerenter', e => { img.src = a.dataset.img; px = tx = e.clientX; py = ty = e.clientY; pv.classList.add('on'); cancelAnimationFrame(raf); follow(); });
    a.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
    a.addEventListener('pointerleave', () => { pv.classList.remove('on'); cancelAnimationFrame(raf); });
  });
}

/* ---------- STACK SPOTLIGHT ---------- */
$$('.sg').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px'); }));

/* ---------- COUNTERS ---------- */
const countUp = el => {
  const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), d = 1600;
  const step = t => { const p = Math.min((t - t0) / d, 1), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step); };
  reduce ? el.textContent = end + suf : requestAnimationFrame(step);
};
const cObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); cObs.unobserve(e.target); } }), { threshold: .6 });
$$('[data-count]').forEach(el => cObs.observe(el));

/* ---------- DEMOS ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
const demos = {
  async deux(el, alive) {
    const sizes = $$('.dx-pill', el), sw = $$('.dx-sw', el), add = $('#dxAdd', el), msg = $('#dxMsg', el), cart = $('#dxCart', el);
    let n = 0;
    while (alive()) {
      sizes.forEach(s => s.classList.remove('on')); sw.forEach(s => s.classList.remove('on')); msg.classList.remove('on'); msg.textContent = '';
      await sleep(700);
      const s = sizes[1 + (n % 2)], c = sw[n % 3];
      s.classList.add('on'); await sleep(600); c.classList.add('on'); await sleep(700);
      add.classList.add('press'); await sleep(180); add.classList.remove('press');
      n++; cart.textContent = 'Carrito · ' + n; cart.classList.add('bump'); setTimeout(() => cart.classList.remove('bump'), 300);
      await sleep(500);
      const text = `¡Hola DEUX! Quiero hacer este pedido:\n• 1 × Camisa Oxford manga larga\n   Talla ${s.dataset.s} · Color ${c.dataset.c}\nPago: Pago móvil\n¿Me confirman disponibilidad?`;
      msg.classList.add('on');
      for (let i = 0; i <= text.length && alive(); i += 2) { msg.textContent = text.slice(0, i); await sleep(18); }
      msg.textContent = text;
      await sleep(2600);
    }
  },
  async padel(el, alive) {
    const log = $('#pdLog', el), grid = $('#pdGrid', el);
    const free = $$('.pd-slot:not(.busy)', el);
    let k = 0;
    while (alive()) {
      free.forEach(s => { s.classList.remove('win'); s.textContent = ''; });
      $$('.pd-req', el).forEach(r => r.remove());
      const slot = free[(k * 3) % free.length]; k++;
      const gr = el.getBoundingClientRect(), sr = slot.getBoundingClientRect();
      const mk = (txt, x, y) => { const r = document.createElement('span'); r.className = 'pd-req'; r.textContent = txt; r.style.left = x + 'px'; r.style.top = y + 'px'; el.appendChild(r); return r; };
      const a = mk('Recepción', 8, gr.height - 48), b = mk('Agente WhatsApp', gr.width - 150, gr.height - 48);
      log.innerHTML = 'Dos solicitudes para el mismo turno…';
      await sleep(500);
      const tx = sr.left - gr.left + sr.width / 2, ty = sr.top - gr.top + 8;
      a.style.transform = `translate(${tx - 8 - a.offsetWidth / 2}px,${ty - (gr.height - 48)}px)`;
      b.style.transform = `translate(${tx - (gr.width - 150) - b.offsetWidth / 2}px,${ty - (gr.height - 48)}px)`;
      await sleep(850);
      const winA = k % 2 === 0, w = winA ? a : b, l = winA ? b : a;
      w.style.opacity = 0; slot.classList.add('win'); slot.textContent = 'Reservado';
      l.classList.add('bad'); l.textContent = 'Turno ocupado';
      log.innerHTML = `<b>✓ ${winA ? 'Recepción' : 'El agente'} reservó la pista.</b> <s>✕ La otra solicitud fue rechazada por la base de datos.</s>`;
      await sleep(900); l.style.opacity = 0;
      await sleep(2200);
    }
  },
  async resto(el, alive) {
    const cols = Object.fromEntries($$('.kb-col', el).map(c => [c.dataset.k, c])), toast = $('#kbToast', el);
    const items = [['Mesa 4','2 × Cheese Burger'],['Mesa 2','Pizza Margarita'],['Mesa 9','Roll de salmón'],['Mesa 5','Alitas Chill'],['Mesa 1','Chicken Buffalo']];
    const count = () => Object.values(cols).forEach(c => c.querySelector('i').textContent = c.querySelectorAll('.kb-t').length);
    const order = ['w','p','r','d']; let n = 0;
    while (alive()) {
      const [m, d] = items[n % items.length]; n++;
      const t = document.createElement('div'); t.className = 'kb-t'; t.innerHTML = `<b>${m}</b>${d}`;
      cols.w.appendChild(t); count();
      // avanzar los tickets existentes
      for (const k of ['r','p','w']) {
        const tickets = $$('.kb-t', cols[k]).filter(x => x !== t);
        for (const x of tickets) { await sleep(350); if (!alive()) return; const nx = cols[order[order.indexOf(k) + 1]]; x.remove(); const y = x.cloneNode(true); nx.appendChild(y); count(); }
      }
      $$('.kb-t', cols.d).slice(0, -2).forEach(x => x.remove()); count();
      if (n % 3 === 0) { toast.classList.add('on'); setTimeout(() => toast.classList.remove('on'), 1800); }
      await sleep(1500);
    }
  },
  async nata(el, alive) {
    const rows = $$('.nt-row', el), dots = $$('#ntDots i', el), left = $('#ntLeft', el), log = $('#ntLog', el);
    while (alive()) {
      rows.forEach(r => { r.className = 'nt-row'; $('.nt-st', r).textContent = 'Programada'; });
      dots.forEach(d => d.className = ''); left.textContent = '12'; log.className = 'nt-log'; log.textContent = 'Agenda de la semana';
      let rest = 12;
      await sleep(900);
      for (let i = 0; i < rows.length && alive(); i++) {
        const r = rows[i];
        r.classList.add('now'); await sleep(700);
        r.classList.remove('now'); r.classList.add('done'); $('.nt-st', r).textContent = 'Completada';
        rest--; dots[11 - rest].className = 'used'; left.textContent = rest;
        left.classList.add('tick'); setTimeout(() => left.classList.remove('tick'), 300);
        log.className = 'nt-log'; log.textContent = `Clase ${12 - rest} completada · el paquete descuenta 1`;
        await sleep(900);
        if (i === 2 && alive()) {
          r.classList.add('again'); log.className = 'nt-log warn';
          log.textContent = 'Se marcó otra vez la misma clase → ya registrada, no se descuenta';
          await sleep(1900); r.classList.remove('again');
        }
      }
      log.className = 'nt-log ok'; log.textContent = `${12 - rest} clases dadas, ${12 - rest} descontadas. Quedan ${rest}.`;
      await sleep(3000);
    }
  },
  async rv(el, alive) {
    const li = $$('#rvList li', el), pts = $('#rvPts', el), time = $('#rvTime', el), sc = $('#rvScore', el), box = $('#rvBox', el);
    while (alive()) {
      li.forEach(l => { l.className = ''; l.querySelector('i').textContent = ''; }); sc.classList.remove('pass'); pts.textContent = '0';
      box.innerHTML = 'ANALIZADOR DE RED<br>C1 8,1 A<br>C2 5,8 A<br>C3 14,2 A<br>V 120 V';
      let s = 0;
      for (let i = 0; i < li.length && alive(); i++) {
        li[i].className = 'now'; await sleep(800);
        li[i].className = 'ok'; li[i].querySelector('i').textContent = '✓';
        s += 3; time.textContent = `Tiempo 00:${String(s).padStart(2, '0')}`;
        pts.textContent = Math.round((i + 1) / li.length * 100);
        if (i === 2) box.innerHTML = 'ANALIZADOR DE RED<br>C1 0,0 A<br>C2 0,0 A<br>C3 0,0 A<br>V 0 V';
      }
      sc.classList.add('pass'); time.textContent = 'Aprobado · sin errores';
      await sleep(2800);
    }
  }
};
$$('[data-demo]').forEach(el => {
  let on = false, running = false;
  const io = new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on && !running) { running = true; demos[el.dataset.demo](el, () => on).finally(() => running = false); }
  }, { threshold: .35 });
  io.observe(el);
});

/* ---------- SCROLL ANIMATIONS ---------- */
const revealAll = () => document.body.classList.add('no-anim');
let lenis;
if (hasGsap && !reduce) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -20, duration: 1.4 }); } }));
  }
  $$('.split').forEach(el => {
    if (el.closest('.hero')) return;
    gsap.to($$('.w>span', el), { y: 0, duration: 1.1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  ScrollTrigger.batch('.reveal-up:not(.hero .reveal-up)', { start: 'top 90%', onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: 'expo.out', stagger: .08 }) });
  $$('.proj-hero img').forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.proj-hero').forEach(f => gsap.from(f, { clipPath: 'inset(12% 8% 12% 8% round 24px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 85%' } }));
  gsap.to('#stepsLine', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 75%', end: 'bottom 60%', scrub: true,
    onUpdate: s => $$('.step').forEach((st, i) => st.classList.toggle('on', s.progress >= i / 4)) } });
  gsap.to('.deck', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.proj-title').forEach(t => gsap.to(t, { xPercent: -4, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true } }));
} else {
  revealAll();
  $$('.step').forEach(s => s.classList.add('on'));
  const sl = $('#stepsLine'); if (sl) sl.style.transform = 'none';
}

/* ---------- ESCENA DE SCROLL (va ligada al scroll del usuario, por eso corre siempre) ---------- */
if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
  $$('[data-scene]').forEach(sc => {
    const frame = $('.scene-frame', sc), view = $('.scene-view', sc), img = $('.scene-long', sc), notes = $$('.scene-notes li', sc), n = notes.length;
    sc.classList.add('is-anim');
    const dist = () => innerHeight * 1.2 + gsap.utils.clamp(innerHeight, innerHeight * 2.2, (img.offsetHeight - view.offsetHeight) * .6);
    const size = () => { sc.style.height = Math.round(innerHeight + dist()) + 'px'; };
    size(); ScrollTrigger.addEventListener('refreshInit', size);
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
      trigger: sc, start: 'top top', end: 'bottom bottom', scrub: .8, invalidateOnRefresh: true,
      onUpdate: st => {
        const q = gsap.utils.clamp(0, 1, (st.progress - .22) / .78);
        const cur = Math.min(n - 1, Math.floor(q * n));
        notes.forEach((li, i) => { li.classList.toggle('on', i === cur); li.style.setProperty('--f', gsap.utils.clamp(0, 1, q * n - i)); });
      } } });
    tl.fromTo(frame, { scale: .62, rotateX: 24, yPercent: 14, borderRadius: 32 }, { scale: 1, rotateX: 0, yPercent: 0, borderRadius: 16, duration: .22, ease: 'power2.out' })
      .fromTo($('.scene-notes', sc), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .08 }, .12)
      .to(img, { y: () => -(img.offsetHeight - view.offsetHeight), duration: .78 }, .22);
    img.complete ? ScrollTrigger.refresh() : img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  });
  // Recalcular cuando todo terminó de cargar: las alturas de las escenas dependen de sus imágenes y de las fuentes.
  addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
}

/* ---------- LOADER + HERO INTRO ---------- */
const intro = () => {
  if (hasGsap && !reduce) {
    const tl = gsap.timeline();
    tl.to('.hero-title .w>span', { y: 0, duration: 1.2, ease: 'expo.out', stagger: .05 })
      .to('.hero .reveal-up', { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .1 }, '-=.9')
      .from('.shot', { opacity: 0, y: 80, rotate: 0, duration: 1.4, ease: 'expo.out', stagger: .12 }, '-=1.1')
      .from('.tag', { opacity: 0, scale: .8, duration: .8, ease: 'back.out(2)', stagger: .08 }, '-=.8')
      .from('.nav', { y: -30, opacity: 0, duration: .8, ease: 'expo.out' }, '-=1.2');
  } else revealAll();
};
const loader = $('#loader'), lc = $('#loaderCount'), lb = $('#loaderBar');
document.body.classList.add('loading');
if (reduce) { loader.remove(); document.body.classList.remove('loading'); intro(); }
else {
  const t0 = performance.now(), d = 1500;
  const run = t => {
    const p = Math.min((t - t0) / d, 1), e = 1 - Math.pow(1 - p, 3);
    lc.textContent = Math.round(e * 100); lb.style.width = e * 100 + '%';
    if (p < 1) requestAnimationFrame(run);
    else { loader.classList.add('done'); document.body.classList.remove('loading'); setTimeout(intro, 350); setTimeout(() => loader.remove(), 1300); }
  };
  requestAnimationFrame(run);
}
onScroll();
}
