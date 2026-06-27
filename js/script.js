const DATOS = {
  // Contacto
  telefono: "+51 972 865 276",
  whatsapp: "51972865276", 
  correo: "contacto@automax.pe",
  
  // Ubicacion
  direccion: "Av. las Americas Mz.D - Lt.25, Ayacucho",
  direccionMapa: "Av. las Americas Mz.D Lt 25, Ayacucho, Peru",
  
  // Horarios
  horarioLunesViernes: "8:00 am - 7:00 pm",
  horarioSabado: "8:00 am - 2:00 pm",
  
  // Precios de servicios
  precios: {
    mantenimiento: 85,
    diagnostico: 55,
    frenos: 130,
    aire: 95,
    electrico: 75,
    alineamiento: 65
  },
  
  // Redes y enlaces
  googleMapsUrl: "https://maps.app.goo.gl/HPqMGuREsBDNdU9Y8",
  
  // Ano para el footer
  ano: new Date().getFullYear()
};

function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const body = document.body;
  
  // Verificar preferencia guardada
  const savedTheme = localStorage.getItem('automax-theme');
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
  }
  
  // Alternar tema
  toggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('automax-theme', isLight ? 'light' : 'dark');
    
    // Actualizar particulas para que se vean bien en ambos temas
    updateParticlesForTheme();
  });
}

// ========================================
// 2. CARGAR DATOS EN LA PAGINA
// ========================================
function cargarDatos() {
  // Ubicacion
  const elDireccion = document.getElementById('dato-direccion');
  const elHorario = document.getElementById('dato-horario');
  const elTelefono = document.getElementById('dato-telefono');
  const elCorreo = document.getElementById('dato-correo');
  const elMapaDir = document.getElementById('mapa-direccion');
  
  if (elDireccion) elDireccion.textContent = DATOS.direccion;
  if (elHorario) elHorario.innerHTML = `Lun - Vie: ${DATOS.horarioLunesViernes}<br>Sabados: ${DATOS.horarioSabado}`;
  if (elTelefono) elTelefono.textContent = DATOS.telefono;
  if (elCorreo) elCorreo.textContent = DATOS.correo;
  if (elMapaDir) elMapaDir.textContent = DATOS.direccion;
  
  // Contacto
  const elContactoWA = document.getElementById('contacto-whatsapp');
  const elContactoDir = document.getElementById('contacto-direccion');
  const elContactoHor = document.getElementById('contacto-horario');
  
  if (elContactoWA) {
    elContactoWA.innerHTML = `${DATOS.telefono}<br><span style="color:var(--muted);font-size:.85rem;">Respuesta inmediata</span>`;
  }
  if (elContactoDir) {
    elContactoDir.innerHTML = `${DATOS.direccion}<br>San Juan Bautista, Ayacucho`;
  }
  if (elContactoHor) {
    elContactoHor.innerHTML = `Lun-Vie: ${DATOS.horarioLunesViernes.replace(/ /g, '').replace('am', 'am-').replace('pm', 'pm')}<br>Sab: ${DATOS.horarioSabado.replace(/ /g, '').replace('am', 'am-').replace('pm', 'pm')}`;
  }
  
  // Precios de servicios
  const elPrecioMant = document.getElementById('precio-mantenimiento');
  const elPrecioDiag = document.getElementById('precio-diagnostico');
  const elPrecioFrenos = document.getElementById('precio-frenos');
  const elPrecioAire = document.getElementById('precio-aire');
  const elPrecioElec = document.getElementById('precio-electrico');
  const elPrecioAlin = document.getElementById('precio-alineamiento');
  
  if (elPrecioMant) elPrecioMant.textContent = `Desde S/ ${DATOS.precios.mantenimiento}`;
  if (elPrecioDiag) elPrecioDiag.textContent = `Desde S/ ${DATOS.precios.diagnostico}`;
  if (elPrecioFrenos) elPrecioFrenos.textContent = `Desde S/ ${DATOS.precios.frenos}`;
  if (elPrecioAire) elPrecioAire.textContent = `Desde S/ ${DATOS.precios.aire}`;
  if (elPrecioElec) elPrecioElec.textContent = `Desde S/ ${DATOS.precios.electrico}`;
  if (elPrecioAlin) elPrecioAlin.textContent = `Desde S/ ${DATOS.precios.alineamiento}`;
  
  // Footer - ano
  const elFooterCopy = document.getElementById('footer-copy');
  if (elFooterCopy) {
    elFooterCopy.innerHTML = `&copy; ${DATOS.ano} Taller Mecanico "RUJIM". Todos los derechos reservados.`;
  }
}

let particleCtx = null;
let particles = [];

function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  
  particleCtx = canvas.getContext('2d');
  
  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  
  // Crear particulas
  const isLight = document.body.classList.contains('light-mode');
  const count = window.innerWidth < 768 ? 30 : 60;
  
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2
    });
  }
  
  function draw() {
    const isLightMode = document.body.classList.contains('light-mode');
    const baseColor = isLightMode ? '255, 107, 26' : '255, 107, 26';
    
    particleCtx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      
      particleCtx.beginPath();
      particleCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      particleCtx.fillStyle = `rgba(${baseColor}, ${p.opacity})`;
      particleCtx.fill();
      
      // Conexiones
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[j].x - p.x;
        const dy = particles[j].y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          particleCtx.beginPath();
          particleCtx.moveTo(p.x, p.y);
          particleCtx.lineTo(particles[j].x, particles[j].y);
          particleCtx.strokeStyle = `rgba(${baseColor}, ${0.1 * (1 - dist / 120)})`;
          particleCtx.lineWidth = 0.5;
          particleCtx.stroke();
        }
      }
    });
    
    requestAnimationFrame(draw);
  }
  
  draw();
}

function updateParticlesForTheme() {
  // Las particulas se actualizan automaticamente en el loop de draw
}

// ========================================
// 4. CONTADORES ANIMADOS
// ========================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
  const duration = 2000;
  const start = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * easeOut);
    
    el.textContent = current.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString();
    }
  }
  
  requestAnimationFrame(update);
}

// ========================================
// 5. SCROLL REVEAL
// ========================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  reveals.forEach(el => observer.observe(el));
}

// ========================================
// 6. NAVBAR SCROLL EFFECT
// ========================================
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
}

// ========================================
// 7. MENU HAMBURGUESA
// ========================================
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('active');
}

// ========================================
// 8. WHATSAPP
// ========================================
function openWhatsApp() {
  // Validamos si DATOS y whatsapp existen antes de continuar
  if (typeof DATOS === 'undefined' || !DATOS.whatsapp) {
    console.error("Error: No se ha configurado el número de WhatsApp en el objeto 'DATOS'.");
    alert("Lo sentimos, el servicio de WhatsApp no está disponible en este momento.");
    return;
  }

  const message = encodeURIComponent('Hola "RUJIM", quisiera agendar una cita para mi vehiculo.');
  window.open(`https://wa.me/${DATOS.whatsapp}?text=${message}`, '_blank');
}
function sendContactWA() {
  const name = document.getElementById('f-name')?.value || '';
  const phone = document.getElementById('f-phone')?.value || '';
  const service = document.getElementById('f-service')?.value || '';
  const msg = document.getElementById('f-msg')?.value || '';
  
  let message = 'Hola "RUJIM", quisiera agendar una cita.';
  if (name) message += `%0A%0ANombre: ${name}`;
  if (phone) message += `%0ATelefono: ${phone}`;
  if (service) message += `%0AServicio: ${service}`;
  if (msg) message += `%0AMensaje: ${msg}`;
  
  window.open(`https://wa.me/${DATOS.whatsapp}?text=${message}`, '_blank');
}

// ========================================
// 9. GOOGLE MAPS
// ========================================
function openMaps() {
  window.open(DATOS.googleMapsUrl, '_blank');
}

// ========================================
// 10. CERRAR MENU AL HACER CLICK EN LINK
// ========================================
function initNavLinks() {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('active');
    });
  });
}

// ========================================
// INICIALIZACION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Tema oscuro/claro
  initThemeToggle();
  
  // 2. Cargar datos - ESTO ACTUALIZA TODA LA PAGINA
  cargarDatos();
  
  // 3. Particulas
  initParticles();
  
  // 4. Contadores
  initCounters();
  
  // 5. Scroll reveal
  initScrollReveal();
  
  // 6. Navbar scroll
  initNavbarScroll();
  
  // 7. Nav links
  initNavLinks();
  
  console.log('RUJIM cargado correctamente. Modo oscuro activo por defecto.');
  console.log('Datos cargados:', DATOS);
});
