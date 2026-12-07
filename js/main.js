/* ============================================
   1. ANIMACIÓN DE ENTRADA AL HACER SCROLL
   ============================================ */
// Esta clase activa las reglas ".js .revelar" del CSS
document.documentElement.classList.add('js');

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        observador.unobserve(entrada.target); // se anima una sola vez
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.revelar').forEach((el) => observador.observe(el));


/* ============================================
   2. CAMBIO DE IDIOMA (ES / EN)
   El español vive en el HTML; aquí solo va el inglés.
   ============================================ */
const traduccionesEn = {
  'nav.about': 'About me',
  'nav.projects': 'Projects',
  'nav.design': 'Design',
  'nav.photo': 'Photography',
  'nav.cta': 'Contact me',

  'hero.eyebrow': 'Design · Web development · Photography',
  'hero.title': 'Design and code that',
  'hero.accent': 'connect',
  'hero.lead': 'Front-End Developer and UI/UX Designer focused on turning ideas and prototypes into functional web products.',
  'hero.cta': 'See my work',
  'hero.cv': 'Download CV',

  'about.hello': "Hi, I'm",
  'about.role': 'Front-End Web and UI/UX Designer',
  'about.text': 'I graduated in Design and Visual Communication from UNAM, with a specialization in Front-End Web Development from the FAD and Generation México. I think through the visual architecture and usability of an interface and then build it myself, so that what is designed is exactly what gets published.',
  'about.tools': 'Tools',
  'tools.adobe': 'Adobe Suite',
  'tools.git': 'Git and GitHub',

  'services.eyebrow': 'Services',
  'services.title': 'What I can do for your brand',
  'services.identity.title': 'Brand identity',
  'services.identity.text': 'Logos, color palettes and signage so your brand is recognized at first sight.',
  'services.uxui.title': 'UX/UI design',
  'services.uxui.text': 'Wireframes, Figma prototypes and interfaces designed to be easy to use.',
  'services.frontend.title': 'Front-end development',
  'services.frontend.text': 'Responsive websites with HTML, CSS, JavaScript and Bootstrap, clean and fast.',
  'services.photo.title': 'Product photography',
  'services.photo.text': 'Carefully crafted images that make your products look as good as they are.',

  'projects.eyebrow': 'Projects',
  'projects.title': 'Web development projects',
  'projects.intro': 'A selection of sites I designed and built, from the first sketch to the final code.',
  'projects.ceramic.category': 'Diploma project',
  'projects.ceramic.title': 'Ceramic Workshop website, FES Cuautitlán',
  'projects.ceramic.text': 'A website that simplifies enrollment, shares information about the workshop and allows piece sales. It includes UX/UI design, brand identity and product photography.',
  'projects.apex.category': 'Capstone project · Generation México',
  'projects.apex.title': 'Apex Iron, a hardware e-commerce',
  'projects.apex.text': 'Online store for computer components. I defined the design guide and information architecture with Figma wireframes, built the responsive interface and collaborated on the back end. I was Scrum Master of a team of 9, with 100% on-time deliveries.',
  'projects.hydra.category': 'Hackathon',
  'projects.hydra.title': 'Hydra, a swimming landing page',
  'projects.hydra.text': 'Landing page for a sports store specialized in swimming. I developed the brand identity and coded sections of the site as a team, using Git and GitHub for version control.',
  'projects.link.site': 'View site',
  'projects.link.code': 'View code',

  'ux.eyebrow': 'UX/UI case study',
  'ux.title': 'Ceramic Workshop: from sketch to site',
  'ux.intro': 'This is how I worked on the design side of the workshop website, from understanding users to delivering an interface ready to code.',
  'ux.step1.title': 'Research',
  'ux.step1.text': 'Understanding the workshop and its users: what they need to know, how they enroll and how they buy.',
  'ux.step2.title': 'Information architecture',
  'ux.step2.text': 'Organizing content and journeys: site map and enrollment and purchase flows.',
  'ux.step3.title': 'Wireframes',
  'ux.step3.text': 'Low-fidelity sketches in Figma to validate the structure before designing.',
  'ux.step4.title': 'Visual design',
  'ux.step4.text': "Palette, typography and components based on the workshop's brand identity.",
  'ux.step5.title': 'Development',
  'ux.step5.text': 'Responsive build faithful to the design, with HTML, CSS and JavaScript.',
  'ux.wire1': 'Home',
  'ux.wire2': 'Workshops and enrollment',
  'ux.wire3': 'Piece shop',
  'ux.figma': 'View prototype in Figma',

  'design.eyebrow': 'Design',
  'design.title': 'Brand identity and signage',
  'design.intro': 'Brands, visual systems and pieces that help a business look and be understood better.',
  'design.ceramic.title': 'Ceramic Workshop, FES Cuautitlán',
  'design.ceramic.text': 'Complete brand identity, a signage manual for safe use of the space and tools, and educational infographics for beginner ceramists.',
  'design.tezal.text': 'I created the brand name through thorough research and designed its corporate identity, which allowed the company to register copyright and trademark. I also collaborated on the packaging design.',
  'design.omoyal.text': 'Collaboration on the design of its brand identity.',
  'design.ventures.title': 'Small businesses',
  'design.ventures.text': 'Logos and visual systems for businesses that are just getting started.',
  'chip.identity': 'Identity',
  'chip.signage': 'Signage',
  'chip.infographics': 'Infographics',
  'chip.naming': 'Naming',
  'chip.packaging': 'Packaging',
  'chip.logos': 'Logos',

  'photo.eyebrow': 'Photography',
  'photo.title': 'Product photography',
  'photo.intro': 'Images designed so that every product tells its story.',

  'contact.eyebrow': 'Contact',
  'contact.title': "Let's build",
  'contact.accent': 'something amazing',
  'contact.text': "Have a project in mind? I'd love to hear about it and help bring it to life.",
  'contact.email': 'Email me',
  'contact.portfolio': 'Download portfolio (PDF, 85 KB)',

  'footer.rights': 'All rights reserved.'
};

const elementosTraducibles = document.querySelectorAll('[data-i18n]');
const botonesIdioma = document.querySelectorAll('.lang-btn');

// Guardamos el texto original en español leyéndolo del HTML
const textosEs = {};
elementosTraducibles.forEach((el) => {
  textosEs[el.dataset.i18n] = el.textContent.trim();
});

function cambiarIdioma(idioma) {
  document.documentElement.lang = idioma;

  elementosTraducibles.forEach((el) => {
    const clave = el.dataset.i18n;
    const texto = idioma === 'en' ? traduccionesEn[clave] : textosEs[clave];
    if (texto) el.textContent = texto;
  });

  botonesIdioma.forEach((boton) => {
    const activo = boton.dataset.lang === idioma;
    boton.classList.toggle('is-active', activo);
    boton.setAttribute('aria-pressed', activo);
  });

  try { localStorage.setItem('idioma', idioma); } catch (e) { /* sin almacenamiento */ }
}

botonesIdioma.forEach((boton) => {
  boton.addEventListener('click', () => cambiarIdioma(boton.dataset.lang));
});

// Al cargar, recupera el idioma elegido la última vez
let idiomaGuardado = 'es';
try { idiomaGuardado = localStorage.getItem('idioma') || 'es'; } catch (e) { /* sin almacenamiento */ }
cambiarIdioma(idiomaGuardado);


/* ============================================
   3. VISOR DE FOTOGRAFÍAS
   ============================================ */
const visorFoto = document.getElementById('visorFoto');
const visorImagen = document.getElementById('visorImagen');

visorFoto.addEventListener('show.bs.modal', (evento) => {
  const imagen = evento.relatedTarget.querySelector('img'); // la foto en la que se hizo clic
  visorImagen.src = imagen.src;
  visorImagen.alt = imagen.alt;
});


/* ============================================
   4. AÑO DEL FOOTER
   ============================================ */
document.getElementById('anio').textContent = new Date().getFullYear();

/* Video de Hydra: se reproduce al abrir la ventana y se pausa al cerrarla */
const ventanaVideo = document.getElementById('visorVideo');
const videoHydra = document.getElementById('videoHydra');

if (ventanaVideo && videoHydra) {
  ventanaVideo.addEventListener('shown.bs.modal', () => {
    videoHydra.play().catch(() => {});
  });

  ventanaVideo.addEventListener('hidden.bs.modal', () => {
    videoHydra.pause();
    videoHydra.currentTime = 0;
  });
}