// featured: true → grid principal de 2 columnas con imagen
// featured: false → grid compacto de académicos/colaborativos
// images: { src, alt, alt_en }. 'src' es la ruta sin sufijo: se sirven src-640.webp y src-1280.webp
// (ver ProjectImage en components/Projects.jsx).

export const projects = [
  {
    title: 'FindMyWorker: Marketplace de Servicios',
    title_en: 'FindMyWorker: Services Marketplace',
    // Cifras de FindMyWorkerBackend/docs (master 7c1aa60):
    // búsqueda, RECOMMENDATION_ARCHITECTURE.md §4.4, medida el 2026-12-07 (híbrido, top_n=10);
    // asistente, PROBLEM_INTAKE.md: prompt v3 con gpt-oss-20b, test (26), medido el 2026-12-15;
    // de punta a punta (tfidf, 59 descripciones) y ataques del filtro, medidos el 2026-12-14 y el 2026-12-16.
    description:
      'Marketplace publicado que conecta clientes con trabajadores de oficios del hogar en Santa Marta. Búsqueda en lenguaje natural con TF-IDF, PostGIS y corrección ortográfica: las búsquedas sin resultados bajaron del 18 % al 0 % y el NDCG@5 pasó de 0,48 a 0,76. «Cuéntame qué pasa», un asistente con un modelo de lenguaje (gpt-oss en Groq), convierte la descripción del problema en una búsqueda: en el conjunto de prueba acertó el 100 % de los oficios y el 96 % de las urgencias, y subió el NDCG@5 de los trabajadores que ve el cliente de 0,57 a 0,80. Un filtro quita los datos personales y las instrucciones escondidas antes de llamar al modelo: ninguno de los 21 ataques de prueba consiguió lo que pedía. Además, chat en tiempo real con WebSockets, pago en garantía, un panel de calidad de la IA para administradores y un servidor MCP.',
    description_en:
      'Live marketplace connecting clients with home service workers in Santa Marta, Colombia. Natural-language search with TF-IDF, PostGIS and spelling correction: searches with no results dropped from 18% to 0% and NDCG@5 rose from 0.48 to 0.76. "Cuéntame qué pasa", an LLM assistant (gpt-oss on Groq), turns a description of the problem into a search: on the test set it got 100% of the trades and 96% of the urgencies right, and raised the NDCG@5 of the workers the client sees from 0.57 to 0.80. A filter strips personal data and hidden instructions before the model is called: none of the 21 test attacks got what it asked for. Also real-time WebSocket chat, escrow payments, an AI quality panel for admins and an MCP server.',
    // Capturas del 2026-12-18, con master (frontend 8b01100, backend 7c1aa60; el perfil, con backend 76e9091)
    // en local, los datos de seed_demo y el modelo en modo simulado (respuestas grabadas, sin red).
    images: [
      {
        src: '/Projects/FindMyWorker/Inicio',
        alt: 'Página de inicio de FindMyWorker: «Gente de oficio en Santa Marta, con tarifa y reseñas a la vista», con los botones para buscar trabajador u ofrecer un oficio',
        alt_en: 'FindMyWorker home page: "Gente de oficio en Santa Marta, con tarifa y reseñas a la vista" (tradespeople in Santa Marta, with rates and reviews in plain sight), with buttons to find a worker or offer a trade',
      },
      {
        src: '/Projects/FindMyWorker/CuentameQuePasa',
        alt: 'Asistente «Cuéntame qué pasa»: el cliente escribe «Se me tapó el lavaplatos y el agua no baja» y el modelo responde oficio plomero, urgencia pronto y un resumen para el trabajador; al lado, la búsqueda por palabras',
        alt_en: '«Cuéntame qué pasa» assistant: the client writes that the sink is clogged and the model answers trade plumber, urgency soon and a summary for the worker',
      },
      {
        src: '/Projects/FindMyWorker/Recomendacion',
        alt: 'Resultado de la búsqueda armada por el asistente: un plomero con 74 % de coincidencia y las palabras que coinciden',
        alt_en: 'Result of the search built by the assistant: a plumber with a 74% match and the matching words',
      },
      {
        src: '/Projects/FindMyWorker/DashboardCliente',
        alt: 'Panel del cliente: «¿Qué necesitas arreglar, Ana?», el botón para describir el problema, filtros y tarjetas de tres trabajadores verificados con su tarifa por hora',
        alt_en: 'Client dashboard with the button to describe the problem, filters by trade and cards for three verified workers with their hourly rate',
      },
      {
        src: '/Projects/FindMyWorker/PerfilTrabajador',
        alt: 'Perfil público de un plomero con su calificación, la tarifa por hora, los botones para contratar o enviar mensaje y las fotos de sus trabajos',
        alt_en: 'Public profile of a plumber with his rating, hourly rate, buttons to hire or send a message, and photos of his work',
      },
      {
        src: '/Projects/FindMyWorker/Chat',
        alt: 'Detalle de una orden en curso con el chat en tiempo real abierto: el cliente pregunta cuándo puede venir la electricista y ella propone una hora',
        alt_en: 'Detail of an order in progress with the real-time chat open: the client asks when the electrician can come and she proposes a time',
      },
      {
        src: '/Projects/FindMyWorker/DashboardTrabajador',
        alt: 'Panel del trabajador con sus ganancias, los trabajos activos, la calificación y sus órdenes filtradas por estado',
        alt_en: 'Worker dashboard with earnings, active jobs, rating and orders filtered by status',
      },
      {
        src: '/Projects/FindMyWorker/MetricasAdmin',
        alt: 'Panel de métricas del administrador con usuarios, órdenes, la comisión de la plataforma y barras por tipo de usuario y por oficio',
        alt_en: 'Admin metrics panel with users, orders, the platform fee, and bars by user type and by trade',
      },
      {
        src: '/Projects/FindMyWorker/CalidadIA',
        alt: 'Panel «Calidad de la IA» para administradores: quién contestó cada interpretación (el modelo, la caché, las reglas o el filtro), la latencia y los datos personales y frases quitados antes de llamar al modelo',
        alt_en: '"Calidad de la IA" (AI quality) admin panel: who answered each interpretation (the model, the cache, the rules or the filter), latency, and the personal data and sentences removed before calling the model',
      },
    ],
    tags: ['Python', 'Django', 'PostGIS', 'Redis', 'WebSockets', 'scikit-learn', 'LLM (Groq)', 'MCP', 'React'],
    github: 'https://github.com/anuarthr/FindMyWorkerBackend',
    githubFrontend: 'https://github.com/anuarthr/FindMyWorkerFrontend',
    demo: 'https://find-my-worker-frontend.vercel.app',
    featured: true,
  },
  {
    title: 'AeroMagdalena: Aerolínea Regional',
    title_en: 'AeroMagdalena: Regional Airline',
    description:
      'Sistema full stack para una aerolínea regional colombiana. API REST en Spring Boot 3.3 con JWT, autorización por roles, documentación OpenAPI y Docker. SPA en React + TypeScript con arquitectura por dominio, caché con TanStack Query, panel admin y flujo completo de reserva de vuelos.',
    description_en:
      'Full stack system for a Colombian regional airline. REST API in Spring Boot 3.3 with JWT, role-based authorization, OpenAPI documentation, and Docker. SPA in React + TypeScript with domain-driven architecture, TanStack Query caching, admin panel, and complete flight booking flow.',
    images: [
      {
        src: '/Projects/AeroMagdalena/HomePage',
        alt: 'Página de inicio de AeroMagdalena con el lema «Vuela con Aero Magdalena», la foto de un avión, rutas populares entre ciudades colombianas y los tres pasos para reservar',
        alt_en: 'AeroMagdalena home page with the headline "Vuela con Aero Magdalena", a photo of a plane, popular routes between Colombian cities and the three steps to book',
      },
      {
        src: '/Projects/AeroMagdalena/DashboardAdministrador',
        alt: 'Panel administrativo con accesos a los módulos de vuelos, reservas, aerolíneas, clientes y aeropuertos',
        alt_en: 'Admin panel with shortcuts to the flights, bookings, airlines, customers and airports modules',
      },
      {
        src: '/Projects/AeroMagdalena/DashboardUsuario',
        alt: 'Panel de control del cliente con accesos para hacer una reserva, explorar vuelos y editar el perfil',
        alt_en: 'Customer dashboard with shortcuts to make a booking, browse flights and edit the profile',
      },
      {
        src: '/Projects/AeroMagdalena/Vuelos',
        alt: 'Lista de vuelos disponibles con buscador y una tabla de origen, destino, fecha, duración, capacidad, aerolínea y aeropuerto, con un botón para reservar cada vuelo',
        alt_en: 'List of available flights with a search box and a table of origin, destination, date, duration, capacity, airline and airport, with a button to book each flight',
      },
      {
        src: '/Projects/AeroMagdalena/Reservas',
        alt: 'Página «Vuelos y reservas» con la tabla de vuelos disponibles y, debajo, las reservas del usuario con su estado',
        alt_en: '"Vuelos y reservas" page with the table of available flights and, below it, the user\'s bookings with their status',
      },
      {
        src: '/Projects/AeroMagdalena/ConfirmaReserva',
        alt: 'Ventana para confirmar la reserva del vuelo de Bogotá a Medellín, con la fecha de reserva y el número de pasajeros',
        alt_en: 'Dialog to confirm the booking of the Bogotá to Medellín flight, with the booking date and the number of passengers',
      },
      {
        src: '/Projects/AeroMagdalena/VuelosAdministrador',
        alt: 'Gestión de vuelos del administrador: formulario para crear un vuelo y tabla de vuelos programados con botones para editar y eliminar',
        alt_en: 'Admin flight management: a form to create a flight and a table of scheduled flights with edit and delete buttons',
      },
      {
        src: '/Projects/AeroMagdalena/AeropuertosAdministrador',
        alt: 'Gestión de aeropuertos: formulario con nombre, ciudad y país, y tabla de aeropuertos colombianos con opciones para editar y eliminar',
        alt_en: 'Airport management: a form with name, city and country, and a table of Colombian airports with edit and delete options',
      },
    ],
    tags: ['Spring Boot', 'Java', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'OpenAPI'],
    github: 'https://github.com/anuarthr/aeromagdalena-backend-v2',
    githubFrontend: 'https://github.com/anuarthr/aeromagdalena-frontend-v2',
    demo: '',
    featured: true,
  },
  {
    title: 'SafeHaven: Clínica de Psicología',
    title_en: 'SafeHaven: Psychology Clinic',
    description:
      'Sistema full stack de gestión para una clínica de psicología. API REST con Spring Boot 3.3, Spring Security + JWT y PostgreSQL. SPA en React + TypeScript con roles diferenciados (Administrador, Psicólogo, Paciente), agenda de citas, facturación e historial clínico.',
    description_en:
      'Full stack management system for a psychology clinic. REST API with Spring Boot 3.3, Spring Security + JWT, and PostgreSQL. SPA in React + TypeScript with differentiated roles (Administrator, Psychologist, Patient), appointment scheduling, billing, and clinical history.',
    images: [
      {
        src: '/Projects/SafeHaven/Login',
        alt: 'Pantalla de inicio de sesión de SafeHaven con un personaje animado de médico y el formulario de correo y contraseña',
        alt_en: 'SafeHaven sign-in screen with an animated doctor character and the email and password form',
      },
      {
        src: '/Projects/SafeHaven/AdminDashboard',
        alt: 'Panel del psicólogo con accesos a su agenda de citas, sus pacientes y su perfil profesional',
        alt_en: 'Psychologist panel with shortcuts to their appointment schedule, their patients and their professional profile',
      },
      {
        src: '/Projects/SafeHaven/DashboardPsicologo',
        alt: 'Panel de gestión del administrador con accesos a pacientes, psicólogos, citas y consultorios',
        alt_en: 'Admin management panel with shortcuts to patients, psychologists, appointments and consulting rooms',
      },
      {
        src: '/Projects/SafeHaven/DashboardPaciente',
        alt: 'Panel del paciente con accesos a sus citas, al directorio de psicólogos y a su perfil',
        alt_en: 'Patient panel with shortcuts to their appointments, the psychologist directory and their profile',
      },
      {
        src: '/Projects/SafeHaven/Citas',
        alt: 'Tabla de citas con motivo, tipo presencial o virtual, estado, fecha, hora, duración, paciente, psicólogo y consultorio',
        alt_en: 'Appointments table with reason, in-person or virtual type, status, date, time, duration, patient, psychologist and consulting room',
      },
      {
        src: '/Projects/SafeHaven/CreacionCita',
        alt: 'Formulario «Nueva cita» con motivo, duración, tipo de cita, fecha, hora, paciente, psicólogo y consultorio',
        alt_en: '"Nueva cita" form with reason, duration, appointment type, date, time, patient, psychologist and consulting room',
      },
      {
        src: '/Projects/SafeHaven/Pacientes',
        alt: 'Tabla de pacientes con nombre, correo, teléfono, aseguradora y estado de salud, con botones para editar y eliminar',
        alt_en: 'Patients table with name, email, phone, insurer and health status, with edit and delete buttons',
      },
      {
        src: '/Projects/SafeHaven/Psicologos',
        alt: 'Directorio de psicólogos con especialidad, años de experiencia y horario de atención',
        alt_en: 'Psychologist directory with specialty, years of experience and office hours',
      },
      {
        src: '/Projects/SafeHaven/PerfilPaciente',
        alt: 'Perfil de un paciente con el formulario para editar sus datos personales, su aseguradora y su estado de salud',
        alt_en: 'Patient profile with the form to edit personal details, insurer and health status',
      },
      {
        src: '/Projects/SafeHaven/CursosSaludMental',
        alt: 'Catálogo de cursos de salud mental con la duración, los cupos y el nivel de cada curso',
        alt_en: 'Mental health course catalog showing the duration, seats and level of each course',
      },
      {
        src: '/Projects/SafeHaven/Contacto',
        alt: 'Página de contacto con formulario de mensaje, datos de la clínica y un recuadro con la línea de crisis',
        alt_en: "Contact page with a message form, the clinic's details and a box with the crisis line",
      },
    ],
    tags: ['Spring Boot', 'Java', 'PostgreSQL', 'React', 'TypeScript', 'JWT'],
    github: 'https://github.com/anuarthr/safehaven-backend-v2',
    githubFrontend: 'https://github.com/anuarthr/safehaven-frontend-v2',
    demo: '',
    featured: true,
  },

  // Proyectos académicos / colaborativos
  {
    title: 'Dígitos Manuscritos: Machine Learning',
    title_en: 'Handwritten Digits: Machine Learning',
    description:
      'Proyecto en equipo de la materia de Inteligencia Artificial. Clasificación de unas 21 600 imágenes de dígitos manuscritos de estilo europeo: manejo de datos con pandas, reducción de dimensionalidad con PCA y comparación de Random Forest, árbol de decisión, regresión logística y MLP con scikit-learn. La mejor exactitud (accuracy) fue del 78,5 %, con MLP.',
    description_en:
      'Team project for the Artificial Intelligence course. Classification of about 21,600 European-style handwritten digit images: data handling with pandas, dimensionality reduction with PCA, and a comparison of Random Forest, Decision Tree, Logistic Regression and MLP with scikit-learn. Best accuracy: 78.5%, with MLP.',
    images: [],
    tags: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'PCA', 'Jupyter'],
    github: 'https://github.com/anuarthr/digits-classification-ML',
    githubFrontend: '',
    demo: '',
    featured: false,
  },
  {
    title: 'Seguridad en APIs: Hacking Ético',
    title_en: 'API Security: Ethical Hacking',
    description:
      'Proyecto individual de la materia de Hacking Ético. Análisis de una API REST deliberadamente vulnerable (FastAPI, PostgreSQL, Docker) según OWASP API Security Top 10 (2023): exploté tres vulnerabilidades, diseñé un nivel nuevo que encadena otras dos y apliqué mitigaciones validadas antes y después con scripts de explotación en Python.',
    description_en:
      'Individual project for the Ethical Hacking course. Analysis of a deliberately vulnerable REST API (FastAPI, PostgreSQL, Docker) against the OWASP API Security Top 10 (2023): exploited three vulnerabilities, designed a new level that chains two more, and applied mitigations validated before and after with Python exploit scripts.',
    images: [],
    tags: ['Python', 'FastAPI', 'OWASP API Top 10', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/anuarthr/api-security-project',
    githubFrontend: '',
    demo: '',
    featured: false,
  },
  {
    title: 'SenseAble: Accesibilidad Visual',
    title_en: 'SenseAble: Visual Accessibility',
    description:
      'App Android de accesibilidad que convierte texto de imágenes a audio para personas con discapacidad visual. Arquitectura Clean/MVVM con Kotlin, OCR automático con Google ML Kit (cámara) y narración por Text-to-Speech.',
    description_en:
      'Android accessibility app converting text from images to audio for visually impaired users. Clean/MVVM architecture in Kotlin, automatic OCR via Google ML Kit (camera), and Text-to-Speech narration.',
    images: [],
    tags: ['Kotlin', 'Android Studio', 'Google ML Kit', 'TTS', 'MVVM'],
    github: 'https://github.com/anuarthr/SenseAble',
    githubFrontend: '',
    demo: '',
    featured: false,
  },
  {
    title: 'Pokémon Team: DevOps & Full-Stack',
    title_en: 'Pokémon Team: DevOps & Full-Stack',
    description:
      'Proyecto colaborativo de consumo de APIs bajo metodologías ágiles. Gestioné ramas, pull requests y code reviews con Azure DevOps. Implementé consumo de datos externos y manejo de estado en React.',
    description_en:
      'Collaborative API consumption project under agile methodologies. Managed branches, pull requests, and code reviews with Azure DevOps. Implemented external data consumption and state management in React.',
    images: [],
    tags: ['React', 'Azure DevOps', 'REST APIs', 'Git'],
    github: '',
    githubFrontend: '',
    demo: '',
    featured: false,
  },
]
