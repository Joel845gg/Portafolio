/* ==========================================================================
   Portfolio Interactive Logic - Joel Taipicaña
   Structure:
     1. Constants
     2. Bilingual Translations (ES / EN)
     3. Structured Datasets (Projects & Certificates)
     4. State & DOM References
     5. Shared Helpers
     6. Theme & Language Management
     7. Mobile Navigation Drawer
     8. Projects Filter & Technical Details Modal
     9. Certificates Preview Modal
    10. Clipboard & Toast Feedback
    11. Visual Effects (Intro Curtain, Spotlight, Photo Fallback, Scroll Reveal)
    12. App Bootstrap
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Constants
     ------------------------------------------------------------------------ */
  const EMAIL_ADDRESS = 'joeltaipicanaro@gmail.com';
  const STORAGE_THEME_KEY = 'portfolio_theme';
  const STORAGE_LANG_KEY = 'portfolio_lang';

  /* ------------------------------------------------------------------------
     2. Bilingual Translations (ES / EN)
     ------------------------------------------------------------------------ */
  const translations = {
    es: {
      pageTitle: 'Joel Taipicaña | Ingeniero de Software & Full-Stack Developer',
      nav: {
        home: 'Inicio',
        about: 'Sobre Mí',
        projects: 'Proyectos',
        experience: 'Experiencia',
        skills: 'Stack',
        certifications: 'Certificaciones',
        contact: 'Contacto',
        themeAria: 'Cambiar tema claro u oscuro',
        menuAria: 'Abrir o cerrar menú de navegación',
      },
      hero: {
        role: 'Ingeniero de Software • Full-Stack Developer',
        summary:
          'Especializado en arquitecturas por capas, desarrollo full-stack y soluciones digitales centradas en el usuario.',
        ctaProjects: 'Ver Proyectos',
        ctaCv: 'Descargar CV',
      },
      about: {
        title: 'Sobre Mí',
        p1: 'Soy graduado en Ingeniería de Software por la Universidad de las Fuerzas Armadas - ESPE (2021-2026), con una sólida base en el diseño e implementación de aplicaciones web escalables bajo arquitecturas por capas y buenas prácticas de ingeniería.',
        p2: 'Mi enfoque combina código limpio, metodologías de Design Thinking centradas en las personas, desarrollo de APIs REST robustas y estándares de seguridad web para entregar productos confiables, mantenibles y con una experiencia de usuario cuidada.',
        beyondTitle: 'Más allá del código',
        interest1: 'Entrenamiento físico y running',
        interest2: 'Montañismo y senderismo',
        interest3: 'Diseño y arquitectura',
        interest4: 'Aprendizaje de idiomas',
      },
      projects: {
        title: 'Proyectos Destacados',
        filterAll: 'Todos',
        filterFullstack: 'Full-Stack',
        filterBackend: 'Backend / APIs',
        viewDetails: 'Ver detalles técnicos',
        p1: {
          subtitle: 'Proyecto de Titulación',
          title: 'Plataforma Web de Estimulación Cognitiva',
          summary:
            'Juegos interactivos de memoria, atención y razonamiento; arquitectura por capas, métricas de desempeño y evaluación de usabilidad con método SUS y Design Thinking.',
        },
        p2: {
          subtitle: 'ASODAT - ESPE',
          title: 'Sistema Web de Gestión de Socios',
          summary:
            'Registro, login, recuperación de contraseña, CRUD completo, panel administrativo por roles, validación de cédula ecuatoriana y manejo seguro de sesiones.',
        },
        p3: {
          subtitle: 'ConnectaServices',
          title: 'Módulo Factura en Línea & APIs',
          summary:
            'Interfaces en Ext JS, lógica backend en PHP, integración mediante APIs REST y procesos de tokenización de pagos.',
        },
      },
      experience: {
        title: 'Experiencia y Educación',
        e1: {
          badge: 'Educación',
          title: 'Ingeniería de Software',
          org: 'Universidad de las Fuerzas Armadas - ESPE',
          desc: 'Formación integral en arquitectura de software, ingeniería de requisitos, bases de datos relacionales, seguridad informática, desarrollo web full-stack y metodologías ágiles.',
        },
        e2: {
          badge: 'Experiencia',
          title: 'Desarrollador Web (Prácticas Preprofesionales)',
          desc: 'Diseño e implementación del Sistema Web de Gestión de Socios con autenticación segura, control de acceso basado en roles, recuperación de credenciales, validación de cédula ecuatoriana y operaciones CRUD completas.',
        },
        e3: {
          badge: 'Experiencia',
          title: 'Pasante de Desarrollo de Software',
          duration: '3 meses',
          desc: 'Desarrollo de funcionalidades en el módulo de Factura en Línea utilizando Ext JS en el frontend y PHP en el backend, integrando servicios externos vía APIs REST y flujos de tokenización de pagos.',
        },
      },
      skills: {
        title: 'Stack Tecnológico',
        cat1: 'Lenguajes',
        cat2: 'Frontend',
        cat3: 'Backend',
        cat4: 'Arquitectura & Herramientas',
        layered: 'Arquitectura por capas',
        security: 'Seguridad Web',
        agile: 'Metodologías Ágiles',
      },
      certs: {
        title: 'Certificaciones y Formación',
        viewCertificate: 'Ver certificado',
        c1: {
          type: 'Bootcamp / Programa',
          title: 'Python & Backend Engineering',
          desc: 'Formación intensiva enfocada en desarrollo backend con Python, diseño de APIs, estructuración de servicios y buenas prácticas de ingeniería de datos y software.',
        },
        c2: {
          type: 'Curso / Certificación',
          title: 'Ciberseguridad y Hacking Ético',
          desc: 'Jornadas de formación (6 horas) enfocadas en técnicas de detección de vulnerabilidades, análisis de riesgos y defensa digital aplicada.',
          tag1: 'Ciberseguridad',
          tag2: 'Hacking Ético',
          tag3: 'Defensa Digital',
        },
      },
      contact: {
        title: 'Contacto',
        subtitle:
          'Abierto a oportunidades laborales en ingeniería de software y desarrollo full-stack. Quedo a su disposición para coordinar una entrevista o ampliar información sobre mi perfil.',
        whatsappTitle: 'WhatsApp',
        whatsappDesc:
          'Canal directo para coordinar entrevistas, procesos de selección o consultas rápidas.',
        whatsappBtn: 'Escribir por WhatsApp',
        emailLabel: 'Correo electrónico',
        emailDesc:
          'Disponible para recibir propuestas laborales, requerimientos o invitaciones a entrevistas.',
        copyBtn: 'Copiar correo',
        copiedBtn: '¡Correo copiado!',
        toastCopied: 'Correo copiado al portapapeles',
      },
      footer: {
        rights: 'Todos los derechos reservados.',
        backToTop: 'Volver arriba',
      },
      modal: {
        previewLabel: 'Vista Técnica & Módulos',
        roleLabel: 'Rol',
        archLabel: 'Arquitectura',
        challengesLabel: 'Retos Técnicos y Soluciones',
        techLabel: 'Tecnologías y Metodologías',
      },
    },
    en: {
      pageTitle: 'Joel Taipicaña | Software Engineer & Full-Stack Developer',
      nav: {
        home: 'Home',
        about: 'About',
        projects: 'Projects',
        experience: 'Experience',
        skills: 'Tech Stack',
        certifications: 'Certifications',
        contact: 'Contact',
        themeAria: 'Toggle dark or light theme',
        menuAria: 'Toggle navigation menu',
      },
      hero: {
        role: 'Software Engineer • Full-Stack Developer',
        summary:
          'Specialized in layered architectures, full-stack development, and user-centered digital solutions.',
        ctaProjects: 'View Projects',
        ctaCv: 'Download CV',
      },
      about: {
        title: 'About Me',
        p1: 'I am a Software Engineering graduate from Universidad de las Fuerzas Armadas - ESPE (2021-2026), with a strong foundation in designing and building scalable web applications under layered architectures and sound engineering practices.',
        p2: 'My approach combines clean code, human-centered Design Thinking methodologies, robust REST API development, and web security standards to deliver reliable, maintainable products with thoughtful user experiences.',
        beyondTitle: 'Beyond the Code',
        interest1: 'Fitness training & running',
        interest2: 'Mountaineering & hiking',
        interest3: 'Design & architecture',
        interest4: 'Language learning',
      },
      projects: {
        title: 'Featured Projects',
        filterAll: 'All',
        filterFullstack: 'Full-Stack',
        filterBackend: 'Backend / APIs',
        viewDetails: 'View technical details',
        p1: {
          subtitle: 'Capstone Thesis Project',
          title: 'Cognitive Stimulation Web Platform',
          summary:
            'Interactive memory, attention, and reasoning games; layered architecture, performance metrics, and usability evaluation using the SUS method and Design Thinking.',
        },
        p2: {
          subtitle: 'ASODAT - ESPE',
          title: 'Member Management Web System',
          summary:
            'Registration, login, password recovery, full CRUD, role-based admin dashboard, Ecuadorian national ID validation, and secure session management.',
        },
        p3: {
          subtitle: 'ConnectaServices',
          title: 'Online Invoicing Module & APIs',
          summary:
            'Ext JS user interfaces, PHP backend business logic, REST API integration, and secure payment tokenization workflows.',
        },
      },
      experience: {
        title: 'Experience & Education',
        e1: {
          badge: 'Education',
          title: 'B.S. in Software Engineering',
          org: 'Universidad de las Fuerzas Armadas - ESPE',
          desc: 'Comprehensive training in software architecture, requirements engineering, relational databases, cybersecurity, full-stack web development, and agile methodologies.',
        },
        e2: {
          badge: 'Experience',
          title: 'Web Developer (Pre-professional Internship)',
          desc: 'Designed and implemented the Member Management Web System featuring secure authentication, role-based access control, credential recovery, Ecuadorian ID validation, and full CRUD workflows.',
        },
        e3: {
          badge: 'Experience',
          title: 'Software Development Intern',
          duration: '3 months',
          desc: 'Built features for the Online Invoicing module using Ext JS on the frontend and PHP on the backend, integrating external services via REST APIs and payment tokenization flows.',
        },
      },
      skills: {
        title: 'Tech Stack',
        cat1: 'Languages',
        cat2: 'Frontend',
        cat3: 'Backend',
        cat4: 'Architecture & Tools',
        layered: 'Layered Architecture',
        security: 'Web Security',
        agile: 'Agile Methodologies',
      },
      certs: {
        title: 'Certifications & Training',
        viewCertificate: 'View certificate',
        c1: {
          type: 'Bootcamp / Program',
          title: 'Python & Backend Engineering',
          desc: 'Intensive training focused on backend engineering with Python, API design, service structuring, and software & data engineering best practices.',
        },
        c2: {
          type: 'Course / Certificate',
          title: 'Cybersecurity & Ethical Hacking',
          desc: '6-hour specialized training focused on vulnerability detection techniques, risk analysis, and applied digital defense.',
          tag1: 'Cybersecurity',
          tag2: 'Ethical Hacking',
          tag3: 'Digital Defense',
        },
      },
      contact: {
        title: 'Contact',
        subtitle:
          'Open to software engineering and full-stack development opportunities. Available to coordinate an interview or share further details about my background.',
        whatsappTitle: 'WhatsApp',
        whatsappDesc:
          'Direct channel to coordinate interviews, recruitment processes, or quick inquiries.',
        whatsappBtn: 'Message on WhatsApp',
        emailLabel: 'Email address',
        emailDesc:
          'Available to receive job opportunities, requirements, or interview invitations.',
        copyBtn: 'Copy email',
        copiedBtn: 'Email copied!',
        toastCopied: 'Email copied to clipboard',
      },
      footer: {
        rights: 'All rights reserved.',
        backToTop: 'Back to top',
      },
      modal: {
        previewLabel: 'Technical Preview & Modules',
        roleLabel: 'Role',
        archLabel: 'Architecture',
        challengesLabel: 'Technical Challenges & Solutions',
        techLabel: 'Technologies & Methodologies',
      },
    },
  };

  /* ------------------------------------------------------------------------
     3. Structured Datasets (Projects & Certificates)
     ------------------------------------------------------------------------ */
  const projectsData = {
    cognitive: {
      es: {
        category: 'Full-Stack',
        period: 'Proyecto de Titulación • ESPE • 2025',
        title: 'Plataforma Web de Estimulación Cognitiva',
        role: 'Diseñador UI/UX y Desarrollador Full-Stack responsable del levantamiento de requisitos con Design Thinking, modelado arquitectónico, desarrollo de los minijuegos y validación de usabilidad.',
        architecture:
          'Arquitectura por capas desacoplada: Capa de Presentación interactiva para ejercicios cognitivos, Capa de Lógica de Negocio para cálculo de puntajes/progreso y Capa de Persistencia conectada vía APIs REST.',
        challenges: [
          'Diseñar dinámicas accesibles y de baja fricción cognitiva para memoria, atención y razonamiento sin sobrecarga visual.',
          'Capturar métricas precisas de desempeño (tiempos de reacción, aciertos y progresión por sesión) de forma fluida.',
          'Validar objetivamente la experiencia de usuario aplicando iteraciones de Design Thinking y pruebas con la escala SUS (System Usability Scale).',
        ],
        tech: ['Arquitectura por Capas', 'Juegos Interactivos', 'REST APIs', 'Métricas de Desempeño', 'Design Thinking', 'Método SUS'],
        screens: [
          {
            badge: 'Módulo 01',
            name: 'Suite de Juegos Cognitivos',
            detail: 'Ejercicios progresivos de memoria visual, atención selectiva y razonamiento lógico.',
          },
          {
            badge: 'Módulo 02',
            name: 'Panel de Métricas',
            detail: 'Seguimiento de precisión, latencia de respuesta e historial de evolución por usuario.',
          },
          {
            badge: 'Validación',
            name: 'Evaluación SUS',
            detail: 'Pruebas estructuradas de usabilidad y retroalimentación iterativa centrada en el usuario.',
          },
        ],
      },
      en: {
        category: 'Full-Stack',
        period: 'Capstone Project • ESPE • 2025',
        title: 'Cognitive Stimulation Web Platform',
        role: 'UI/UX Designer and Full-Stack Developer responsible for requirements discovery via Design Thinking, architectural modeling, interactive game development, and usability testing.',
        architecture:
          'Decoupled layered architecture: interactive Presentation Layer for cognitive exercises, Business Logic Layer for scoring and progression tracking, and Persistence Layer exposed through REST APIs.',
        challenges: [
          'Designing accessible, low-friction mechanics for memory, attention, and reasoning without visual clutter.',
          'Capturing granular performance metrics (reaction times, accuracy, and session progression) seamlessly.',
          'Objectively validating usability through Design Thinking iterations and the System Usability Scale (SUS).',
        ],
        tech: ['Layered Architecture', 'Interactive Games', 'REST APIs', 'Performance Metrics', 'Design Thinking', 'SUS Method'],
        screens: [
          {
            badge: 'Module 01',
            name: 'Cognitive Games Suite',
            detail: 'Progressive exercises targeting visual memory, selective attention, and logical reasoning.',
          },
          {
            badge: 'Module 02',
            name: 'Metrics Dashboard',
            detail: 'Tracking accuracy, response latency, and longitudinal user progress.',
          },
          {
            badge: 'Validation',
            name: 'SUS Usability Audit',
            detail: 'Structured usability evaluation and iterative user-centered refinement.',
          },
        ],
      },
    },
    asodat: {
      es: {
        category: 'Full-Stack / Seguridad',
        period: 'ASODAT - ESPE • 2024 - 2025',
        title: 'Sistema Web de Gestión de Socios',
        role: 'Desarrollador Web (Prácticas Preprofesionales) encargado del ciclo completo de desarrollo: modelado de base de datos, backend de autenticación, panel administrativo y validaciones.',
        architecture:
          'Aplicación web modular con separación de responsabilidades entre controladores, servicios de validación, control de acceso basado en roles (RBAC) y base de datos relacional.',
        challenges: [
          'Implementar el algoritmo oficial de validación de cédula ecuatoriana tanto en cliente como en servidor para garantizar integridad de datos.',
          'Asegurar sesiones, cifrado de contraseñas y flujos confiables de recuperación de credenciales mediante tokens temporales.',
          'Estructurar un panel administrativo con permisos diferenciados por rol y operaciones CRUD auditables.',
        ],
        tech: ['PHP', 'MySQL', 'Control por Roles (RBAC)', 'Seguridad Web', 'Validación Cédula EC', 'CRUD Completo'],
        screens: [
          {
            badge: 'Seguridad',
            name: 'Auth & Recuperación',
            detail: 'Registro, inicio de sesión protegido, manejo seguro de sesiones y restablecimiento de clave.',
          },
          {
            badge: 'Validación',
            name: 'Verificador de Cédula',
            detail: 'Validación algorítmica de cédula ecuatoriana para evitar duplicados y errores de ingreso.',
          },
          {
            badge: 'Admin',
            name: 'Gestión CRUD por Roles',
            detail: 'Panel administrativo para altas, bajas, actualizaciones y consulta segmentada de socios.',
          },
        ],
      },
      en: {
        category: 'Full-Stack / Security',
        period: 'ASODAT - ESPE • 2024 - 2025',
        title: 'Member Management Web System',
        role: 'Web Developer (Pre-professional Intern) leading the end-to-end build: database modeling, authentication backend, role-based admin panel, and domain validations.',
        architecture:
          'Modular web application separating controllers, validation services, Role-Based Access Control (RBAC), and relational database persistence.',
        challenges: [
          'Implementing the official Ecuadorian national ID (cédula) verification algorithm on both client and server sides.',
          'Securing sessions, password hashing, and reliable credential recovery flows.',
          'Structuring an administrative panel with role-segmented permissions and full CRUD workflows.',
        ],
        tech: ['PHP', 'MySQL', 'Role-Based Access (RBAC)', 'Web Security', 'Ecuadorian ID Validation', 'Full CRUD'],
        screens: [
          {
            badge: 'Security',
            name: 'Auth & Recovery',
            detail: 'Registration, protected login, secure session handling, and password recovery workflow.',
          },
          {
            badge: 'Validation',
            name: 'National ID Validator',
            detail: 'Algorithmic Ecuadorian ID validation preventing duplicate or malformed records.',
          },
          {
            badge: 'Admin',
            name: 'Role-Based CRUD Panel',
            detail: 'Administrative workspace for managing member records, statuses, and permissions.',
          },
        ],
      },
    },
    connecta: {
      es: {
        category: 'Backend / APIs',
        period: 'ConnectaServices • Pasantía (3 meses)',
        title: 'Módulo Factura en Línea & APIs',
        role: 'Pasante de Desarrollo de Software colaborando en la evolución del módulo de Factura en Línea, integrando vistas empresariales e interoperabilidad con servicios de pago.',
        architecture:
          'Arquitectura cliente-servidor con componentes ricos en Ext JS comunicándose mediante peticiones asíncronas con servicios backend en PHP y APIs REST de terceros.',
        challenges: [
          'Integrar procesos de tokenización de pagos manejando respuestas asíncronas y estados de transacción de forma segura.',
          'Mantener coherencia entre la interfaz empresarial en Ext JS y las validaciones de negocio en el backend PHP.',
          'Depurar e integrar endpoints REST garantizando trazabilidad en la emisión de comprobantes.',
        ],
        tech: ['Ext JS', 'PHP', 'REST APIs', 'Tokenización de Pagos', 'JSON', 'SQL'],
        screens: [
          {
            badge: 'Frontend',
            name: 'Vistas en Ext JS',
            detail: 'Formularios y grillas interactivas orientadas a flujos operativos de facturación.',
          },
          {
            badge: 'Backend',
            name: 'Lógica en PHP & REST',
            detail: 'Controladores y consumo de APIs REST para validación y procesamiento transaccional.',
          },
          {
            badge: 'Pagos',
            name: 'Tokenización Segura',
            detail: 'Flujo de tokenización para resguardar datos sensibles durante operaciones en línea.',
          },
        ],
      },
      en: {
        category: 'Backend / APIs',
        period: 'ConnectaServices • Internship (3 months)',
        title: 'Online Invoicing Module & APIs',
        role: 'Software Development Intern contributing to the Online Invoicing module, connecting enterprise frontend views with backend billing and payment services.',
        architecture:
          'Client-server architecture featuring rich Ext JS UI components communicating asynchronously with PHP backend services and external REST APIs.',
        challenges: [
          'Integrating payment tokenization flows while handling asynchronous responses and transaction states reliably.',
          'Aligning complex Ext JS enterprise components with strict PHP backend validation rules.',
          'Integrating and debugging REST endpoints to ensure accurate invoicing workflows.',
        ],
        tech: ['Ext JS', 'PHP', 'REST APIs', 'Payment Tokenization', 'JSON', 'SQL'],
        screens: [
          {
            badge: 'Frontend',
            name: 'Ext JS Interfaces',
            detail: 'Enterprise forms and data grids tailored for streamlined invoicing operations.',
          },
          {
            badge: 'Backend',
            name: 'PHP & REST Services',
            detail: 'Server-side business rules and REST API integration for transaction processing.',
          },
          {
            badge: 'Payments',
            name: 'Payment Tokenization',
            detail: 'Tokenization workflow protecting sensitive payment data during online transactions.',
          },
        ],
      },
    },
  };

  const certificatesData = {
    python: {
      image: 'assets/Certificado2.png',
      es: {
        title: 'Semana de Python en la Práctica',
        issuer: 'Daxus LATAM • 8 horas • 16/04/2026',
        alt: 'Certificado de participación Semana de Python en la Práctica - Daxus LATAM',
      },
      en: {
        title: 'Python in Practice Week',
        issuer: 'Daxus LATAM • 8 hours • 04/16/2026',
        alt: 'Certificate of participation in Python in Practice Week - Daxus LATAM',
      },
    },
    cybersecurity: {
      image: 'assets/Certificado1.jpeg',
      es: {
        title: 'Ciberseguridad y Hacking Ético',
        issuer: 'BIG school • 6 horas • 10/04/2026',
        alt: 'Certificado de Asistencia al Curso de Ciberseguridad y Hacking Ético - BIG school',
      },
      en: {
        title: 'Cybersecurity & Ethical Hacking',
        issuer: 'BIG school • 6 hours • 04/10/2026',
        alt: 'Certificate of Attendance in Cybersecurity and Ethical Hacking - BIG school',
      },
    },
  };

  /* ------------------------------------------------------------------------
     4. State & DOM References
     ------------------------------------------------------------------------ */
  let currentLang = localStorage.getItem(STORAGE_LANG_KEY) === 'en' ? 'en' : 'es';
  let currentFilter = 'all';
  let activeProjectId = null;
  let activeCertId = null;
  let lastFocusedElement = null;
  let toastTimeout = null;
  let copyResetTimeout = null;

  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const langEsBtn = document.getElementById('lang-es-btn');
  const langEnBtn = document.getElementById('lang-en-btn');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const certCards = document.querySelectorAll('.cert-card');

  const modalEl = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCategory = document.getElementById('modal-category');
  const modalPeriod = document.getElementById('modal-period');
  const modalTitle = document.getElementById('modal-title');
  const modalPreview = document.getElementById('modal-preview');
  const modalRole = document.getElementById('modal-role');
  const modalArchitecture = document.getElementById('modal-architecture');
  const modalChallenges = document.getElementById('modal-challenges');
  const modalTech = document.getElementById('modal-tech');

  const certModalEl = document.getElementById('cert-modal');
  const certModalCloseBtn = document.getElementById('cert-modal-close-btn');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalIssuer = document.getElementById('cert-modal-issuer');
  const certModalImg = document.getElementById('cert-modal-img');

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailText = document.getElementById('copy-email-text');
  const copyToast = document.getElementById('copy-toast');

  /* ------------------------------------------------------------------------
     5. Shared Helpers
     ------------------------------------------------------------------------ */
  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function openAccessibleModal(backdropEl, closeBtnEl, triggerEl) {
    if (!backdropEl) return;
    lastFocusedElement = triggerEl || document.activeElement;
    backdropEl.classList.add('is-open');
    backdropEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtnEl) {
      closeBtnEl.focus();
    }
  }

  function closeAccessibleModal(backdropEl, onClosed) {
    if (!backdropEl || !backdropEl.classList.contains('is-open')) return;
    backdropEl.classList.remove('is-open');
    backdropEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (typeof onClosed === 'function') {
      onClosed();
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function bindCardActivation(elements, attrName, handler) {
    elements.forEach((el) => {
      const id = el.getAttribute(attrName);
      el.addEventListener('click', () => handler(id, el));
      el.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handler(id, el);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Theme & Language Management
     ------------------------------------------------------------------------ */
  function toggleTheme() {
    const isDark = htmlEl.classList.toggle('dark');
    localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
  }

  function updateLangButtons() {
    const isEs = currentLang === 'es';
    const activeClasses = ['bg-lightAccent', 'dark:bg-darkAccent', 'text-white', 'dark:text-darkBg'];
    const inactiveClasses = ['text-lightMuted', 'dark:text-darkMuted', 'hover:text-lightText', 'dark:hover:text-darkText'];

    if (!langEsBtn || !langEnBtn) return;

    langEsBtn.setAttribute('aria-pressed', String(isEs));
    langEnBtn.setAttribute('aria-pressed', String(!isEs));

    activeClasses.forEach((cls) => {
      langEsBtn.classList.toggle(cls, isEs);
      langEnBtn.classList.toggle(cls, !isEs);
    });

    inactiveClasses.forEach((cls) => {
      langEsBtn.classList.toggle(cls, !isEs);
      langEnBtn.classList.toggle(cls, isEs);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    htmlEl.setAttribute('lang', currentLang);

    const dict = translations[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = getNestedValue(dict, el.getAttribute('data-i18n'));
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const value = getNestedValue(dict, el.getAttribute('data-i18n-aria-label'));
      if (typeof value === 'string') {
        el.setAttribute('aria-label', value);
      }
    });

    updateLangButtons();

    if (activeProjectId && modalEl && modalEl.classList.contains('is-open')) {
      renderModalContent(activeProjectId);
    }
    if (activeCertId && certModalEl && certModalEl.classList.contains('is-open')) {
      renderCertModalContent(activeCertId);
    }
  }

  if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
  if (langEsBtn) langEsBtn.addEventListener('click', () => applyLanguage('es'));
  if (langEnBtn) langEnBtn.addEventListener('click', () => applyLanguage('en'));

  /* ------------------------------------------------------------------------
     7. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));

    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');
    if (menuIconOpen && menuIconClose) {
      menuIconOpen.classList.toggle('hidden', open);
      menuIconClose.classList.toggle('hidden', !open);
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      setMobileMenu(!mobileMenu.classList.contains('is-open'));
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* ------------------------------------------------------------------------
     8. Projects Filter & Technical Details Modal
     ------------------------------------------------------------------------ */
  function updateFilterButtons() {
    const activeClasses = ['bg-lightAccent', 'dark:bg-darkAccent', 'text-white', 'dark:text-darkBg', 'shadow-sm'];
    const inactiveClasses = ['text-lightMuted', 'dark:text-darkMuted', 'hover:text-lightText', 'dark:hover:text-darkText'];

    filterButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-filter') === currentFilter;
      btn.setAttribute('aria-pressed', String(isActive));

      activeClasses.forEach((cls) => btn.classList.toggle(cls, isActive));
      inactiveClasses.forEach((cls) => btn.classList.toggle(cls, !isActive));
    });
  }

  function filterProjects(filter) {
    currentFilter = filter;
    updateFilterButtons();

    projectCards.forEach((card) => {
      const categories = (card.getAttribute('data-category') || '').split(/\s+/);
      const matches = filter === 'all' || categories.includes(filter);

      card.classList.remove('fade-in');
      if (matches) {
        card.classList.remove('is-hidden');
        void card.offsetWidth;
        card.classList.add('fade-in');
      } else {
        card.classList.add('is-hidden');
      }
    });
  }

  function renderModalContent(projectId) {
    const projectSet = projectsData[projectId];
    if (!projectSet) return;

    const data = projectSet[currentLang] || projectSet.es;

    modalCategory.textContent = data.category;
    modalPeriod.textContent = data.period;
    modalTitle.textContent = data.title;
    modalRole.textContent = data.role;
    modalArchitecture.textContent = data.architecture;

    modalPreview.innerHTML = '';
    const previewGrid = document.createElement('div');
    previewGrid.className = 'grid grid-cols-1 sm:grid-cols-3 gap-3';

    data.screens.forEach((screen) => {
      const card = document.createElement('div');
      card.className =
        'rounded-lg border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-3.5 space-y-1.5';

      const badge = document.createElement('span');
      badge.className =
        'inline-block rounded bg-lightAccent/10 dark:bg-darkAccent/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-lightAccent dark:text-darkAccent';
      badge.textContent = screen.badge;

      const name = document.createElement('p');
      name.className = 'text-xs font-bold text-lightText dark:text-darkText';
      name.textContent = screen.name;

      const detail = document.createElement('p');
      detail.className = 'text-xs leading-relaxed text-lightMuted dark:text-darkMuted';
      detail.textContent = screen.detail;

      card.appendChild(badge);
      card.appendChild(name);
      card.appendChild(detail);
      previewGrid.appendChild(card);
    });

    modalPreview.appendChild(previewGrid);

    modalChallenges.innerHTML = '';
    data.challenges.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalChallenges.appendChild(li);
    });

    modalTech.innerHTML = '';
    data.tech.forEach((techName) => {
      const span = document.createElement('span');
      span.className =
        'rounded-lg border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg px-3 py-1 font-mono text-xs font-medium text-lightText dark:text-darkText';
      span.textContent = techName;
      modalTech.appendChild(span);
    });
  }

  function openProjectModal(projectId, triggerEl) {
    if (!projectsData[projectId] || !modalEl) return;
    activeProjectId = projectId;
    renderModalContent(projectId);
    openAccessibleModal(modalEl, modalCloseBtn, triggerEl);
  }

  function closeProjectModal() {
    closeAccessibleModal(modalEl, () => {
      activeProjectId = null;
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterProjects(btn.getAttribute('data-filter') || 'all');
    });
  });

  bindCardActivation(projectCards, 'data-project-id', openProjectModal);

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalEl) {
    modalEl.addEventListener('click', (event) => {
      if (event.target === modalEl) closeProjectModal();
    });
  }

  /* ------------------------------------------------------------------------
     9. Certificates Preview Modal
     ------------------------------------------------------------------------ */
  function renderCertModalContent(certId) {
    const cert = certificatesData[certId];
    if (!cert) return;
    const data = cert[currentLang] || cert.es;

    if (certModalTitle) certModalTitle.textContent = data.title;
    if (certModalIssuer) certModalIssuer.textContent = data.issuer;
    if (certModalImg) {
      certModalImg.src = cert.image;
      certModalImg.alt = data.alt;
    }
  }

  function openCertModal(certId, triggerEl) {
    if (!certificatesData[certId] || !certModalEl) return;
    activeCertId = certId;
    renderCertModalContent(certId);
    openAccessibleModal(certModalEl, certModalCloseBtn, triggerEl);
  }

  function closeCertModal() {
    closeAccessibleModal(certModalEl, () => {
      activeCertId = null;
    });
  }

  bindCardActivation(certCards, 'data-cert-id', openCertModal);

  if (certModalCloseBtn) certModalCloseBtn.addEventListener('click', closeCertModal);
  if (certModalEl) {
    certModalEl.addEventListener('click', (event) => {
      if (event.target === certModalEl) closeCertModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      closeCertModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     10. Clipboard & Toast Feedback
     ------------------------------------------------------------------------ */
  function showCopyFeedback() {
    const dict = translations[currentLang].contact;
    const copyIcon = document.getElementById('copy-icon');
    const copiedIcon = document.getElementById('copied-icon');

    if (copyEmailText) copyEmailText.textContent = dict.copiedBtn;
    if (copyIcon && copiedIcon) {
      copyIcon.classList.add('hidden');
      copiedIcon.classList.remove('hidden');
    }
    if (copyToast) copyToast.classList.add('is-visible');

    clearTimeout(copyResetTimeout);
    copyResetTimeout = setTimeout(() => {
      if (copyEmailText) {
        copyEmailText.textContent = translations[currentLang].contact.copyBtn;
      }
      const liveCopyIcon = document.getElementById('copy-icon');
      const liveCopiedIcon = document.getElementById('copied-icon');
      if (liveCopyIcon && liveCopiedIcon) {
        liveCopyIcon.classList.remove('hidden');
        liveCopiedIcon.classList.add('hidden');
      }
    }, 2400);

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      if (copyToast) copyToast.classList.remove('is-visible');
    }, 2600);
  }

  async function copyEmailToClipboard() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = EMAIL_ADDRESS;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      showCopyFeedback();
    } catch (err) {
      console.error('Could not copy email address:', err);
    }
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', copyEmailToClipboard);
  }

  /* ------------------------------------------------------------------------
     11. Visual Effects (Intro Curtain, Spotlight, Photo Fallback, Reveal)
     ------------------------------------------------------------------------ */
  function initIntroSequence() {
    const introOverlay = document.getElementById('intro-overlay');
    if (!introOverlay || !htmlEl.classList.contains('intro-pending')) {
      if (introOverlay) introOverlay.classList.add('is-done');
      htmlEl.classList.remove('intro-pending');
      return;
    }

    let finished = false;
    function dismissIntro() {
      if (finished) return;
      finished = true;
      htmlEl.classList.remove('intro-pending');
      introOverlay.classList.add('is-leaving');
      setTimeout(() => {
        introOverlay.classList.add('is-done');
      }, 680);
    }

    const autoTimer = setTimeout(dismissIntro, 1020);
    introOverlay.addEventListener('click', () => {
      clearTimeout(autoTimer);
      dismissIntro();
    });
  }

  function initHeroSpotlight() {
    const heroSection = document.getElementById('inicio');
    const spotlight = document.getElementById('hero-spotlight');
    if (!heroSection || !spotlight) return;

    let rafId = null;
    heroSection.addEventListener('mousemove', (event) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const rect = heroSection.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        spotlight.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
        spotlight.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
        rafId = null;
      });
    });
  }

  function initProfilePhotoFallback() {
    const photoEl = document.getElementById('profile-photo');
    const fallbackEl = document.getElementById('profile-fallback');
    if (!photoEl || !fallbackEl) return;

    function showFallback() {
      photoEl.classList.add('hidden');
      fallbackEl.classList.remove('hidden');
      fallbackEl.classList.add('flex');
    }

    photoEl.addEventListener('error', showFallback);

    if (photoEl.complete && photoEl.naturalWidth === 0) {
      showFallback();
    }
  }

  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initActiveNavObserver() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!('IntersectionObserver' in window) || !sections.length) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', matches);
              link.classList.toggle('text-lightText', matches);
              link.classList.toggle('dark:text-darkText', matches);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     12. App Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    initIntroSequence();
    initHeroSpotlight();
    initProfilePhotoFallback();
    applyLanguage(currentLang);
    filterProjects('all');
    initScrollReveal();
    initActiveNavObserver();
  });
})();
