// featured: true → grid principal de 2 columnas con imagen
// featured: false → grid compacto de académicos/colaborativos
// images: { src, alt, alt_en }. 'src' es la ruta sin sufijo: se sirven src-640.webp y src-1280.webp
// (ver ProjectImage en components/Projects.jsx).
// docs: enlace a la documentación publicada (opcional).

export const projects = [
  {
    title: 'FindMyWorker: Marketplace de Servicios',
    title_en: 'FindMyWorker: Services Marketplace',
    // Cifras leídas el 2026-12-30 en FindMyWorkerBackend (master 9943232), README.md y docs/:
    // agente, HIRING_AGENT.md: versión a3 en los 8 escenarios reservados, el 2026-12-21 (las reglas, 5 ese día y 6 con el código de hoy);
    // oficio y ataques, PROBLEM_INTAKE.md: gpt-oss-20b, el 2026-12-15 y el 2026-12-16;
    // búsqueda, RECOMMENDATION_ARCHITECTURE.md: sin resultados, del 18 % al 0 % (§6.3, medida del 2026-12-04); NDCG@5 en 40 consultas
    // de prueba, 0,755 solo con TF-IDF y 0,861 con el híbrido (tabla de «¿Por qué TF-IDF y no Embeddings?», medidos el 2026-12-21 y el 2026-12-22).
    // Las personas de la demo son inventadas y el pago es simulado.
    description:
      'Proyecto propio con demo pública: un marketplace para encontrar trabajadores de oficios del hogar en Santa Marta. Un agente con un modelo de lenguaje busca trabajadores, lee sus reseñas y propone hasta tres, sin poder contratar ni pagar: completó 7 de 8 escenarios que no se usaron para ajustarlo (las reglas sin modelo, 6). La ayuda contesta con fuentes citadas (RAG) y «Cuéntame qué pasa» convierte la descripción del problema en una búsqueda: acertó el oficio en 23 de 23 pruebas, y ninguno de 21 ataques de inyección de instrucciones consiguió lo que pedía. Las búsquedas sin resultados bajaron del 18 % al 0 % y, al ordenar también por oficio y calificación, la calidad del orden (NDCG@5) subió de 0,76 a 0,86. Además: pasarela de modelos con cuotas, servidor MCP, trazas con OpenTelemetry, evaluaciones en la CI y chat en tiempo real.',
    description_en:
      'Personal project with a public demo: a marketplace to find home service workers in Santa Marta, Colombia. An agent built on a language model searches workers, reads their reviews and proposes up to three, and cannot hire or pay: it completed 7 of 8 scenarios that were not used to tune it (rules without a model, 6). The help section answers with cited sources (RAG), and "Tell me what\'s wrong" turns a description of the problem into a search: it got the trade right in 23 of 23 test cases, and none of 21 prompt-injection attacks got what it asked for. Searches with no results dropped from 18% to 0%, and ranking by trade and rating as well as text raised ranking quality (NDCG@5) from 0.76 to 0.86. Also a model gateway with quotas, an MCP server, OpenTelemetry traces, evaluations in CI and real-time chat.',
    // Capturas del 2026-12-18, con master (frontend 8b01100, backend 7c1aa60; el perfil, con backend 76e9091)
    // en local, los datos de seed_demo y el modelo en modo simulado (respuestas grabadas, sin red).
    // AsistenteContratar es docs/images/agent.es.png del backend (master 9943232): copia local con personas
    // inventadas, que repite lo que contestó gpt-oss-20b el 2026-12-22.
    images: [
      {
        src: '/Projects/FindMyWorker/AsistenteContratar',
        alt: 'Asistente para contratar: alguien pide un plomero puntual y el agente propone a tres, cada uno con su calificación, su tarifa por hora y lo que encontró en las reseñas sobre su puntualidad',
        alt_en: 'Hiring assistant: someone asks for a punctual plumber and the agent proposes three, each with a rating, an hourly rate and what it found in the reviews about their punctuality',
      },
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
    tags: ['Python', 'Django', 'PostGIS', 'pgvector', 'Redis', 'WebSockets', 'scikit-learn', 'LLM (Groq)', 'RAG', 'MCP', 'OpenTelemetry', 'React'],
    github: 'https://github.com/anuarthr/FindMyWorkerBackend',
    githubFrontend: 'https://github.com/anuarthr/FindMyWorkerFrontend',
    demo: 'https://find-my-worker-frontend.vercel.app',
    featured: true,
  },
  {
    title: 'Quejas Ambientales de la CAR: Pipeline de Datos',
    title_en: 'CAR Environmental Complaints: Data Pipeline',
    // Cifras leídas el 2026-12-30 en car-environmental-complaints (main 2fd6801), README.md y docs/findings.md.
    // Salen de la versión que la CAR publicó el 2026-11-10, la vigente ese día en datos.gov.co, donde se
    // comprobaron las 75 240 quejas y el 84,1 % «en términos». El 41 % es la lectura estricta del plazo
    // legal: sería el 52 % si todos los plazos se hubieran duplicado.
    // Pruebas de dbt: 95 de datos y 19 unitarias en la ejecución programada del 2026-12-28 (52390673303).
    // El tablero de Looker Studio aún no está publicado: por eso no se menciona.
    description:
      'Proyecto propio, en curso, con datos abiertos: un pipeline sobre 75 240 quejas ambientales presentadas ante la CAR de Cundinamarca entre 2009 y 2025. Cada semana, GitHub Actions busca una versión nueva en datos.gov.co y, si la hay, la carga en BigQuery con Python y dlt. Luego dbt la transforma en un modelo en estrella documentado, con más de 100 pruebas. El hallazgo principal: la CAR marca a tiempo el 84 % de sus respuestas, pero solo el 41 % llegó dentro del plazo legal general, de 15 días hábiles (30 durante la pandemia).',
    description_en:
      'Personal project, in progress, on open data: a pipeline over 75,240 environmental complaints filed with CAR, the regional environmental authority of Cundinamarca, Colombia, between 2009 and 2025. Every week, GitHub Actions looks for a new release on datos.gov.co and, if there is one, loads it into BigQuery with Python and dlt. dbt then turns it into a documented star schema with more than 100 tests. The main finding: CAR labels 84% of its answers as on time, but only 41% came within the general legal term of 15 business days (30 during the pandemic).',
    // Capturas del 2026-12-30: la documentación de dbt publicada en GitHub Pages y docs/findings.md en GitHub.
    images: [
      {
        src: '/Projects/QuejasCAR/Linaje',
        alt: 'Grafo de dbt con el recorrido de los datos: de las fuentes de la CAR y el DANE a la tabla de quejas y a los resúmenes por mes y por municipio',
        alt_en: 'dbt lineage graph: the data goes from the CAR and DANE sources to the complaints table and to the summaries by month and by municipality',
      },
      {
        src: '/Projects/QuejasCAR/Hallazgos',
        alt: 'Tabla de tiempos de respuesta por semestre, de 2009 a 2025: quejas, mediana, p90, media, porcentaje a tiempo según la CAR y porcentaje dentro del plazo legal, con las conclusiones debajo',
        alt_en: 'Table of answer times by half-year, from 2009 to 2025: complaints, median, p90, mean, share on time by the CAR label and share within the legal term, with the conclusions below',
      },
      {
        src: '/Projects/QuejasCAR/TablaHechos',
        alt: 'Documentación de la tabla fct_complaints: 75 240 filas, una por queja, con su descripción y la lista de modelos del proyecto',
        alt_en: 'Documentation of the fct_complaints table: 75,240 rows, one per complaint, with its description and the list of models in the project',
      },
    ],
    tags: ['Python', 'SQL', 'BigQuery', 'dbt', 'dlt', 'GitHub Actions', 'pytest'],
    github: 'https://github.com/anuarthr/car-environmental-complaints',
    githubFrontend: '',
    demo: '',
    docs: 'https://anuarthr.github.io/car-environmental-complaints/',
    featured: true,
  },
  {
    title: 'AeroMagdalena: Aerolínea Regional',
    title_en: 'AeroMagdalena: Regional Airline',
    description:
      'Sistema full stack para una aerolínea regional colombiana. API REST en Spring Boot 3.3 con JWT, autorización por roles, documentación OpenAPI y Docker. SPA en React + TypeScript con arquitectura por dominio, caché con TanStack Query, panel admin y flujo completo de reserva de vuelos. Empezó como proyecto en equipo en 2024; la versión 2, de 2026, la hice por mi cuenta.',
    description_en:
      'Full stack system for a Colombian regional airline. REST API in Spring Boot 3.3 with JWT, role-based authorization, OpenAPI documentation, and Docker. SPA in React + TypeScript with domain-driven architecture, TanStack Query caching, admin panel, and complete flight booking flow. It began as a team project in 2024; I built version 2 on my own in 2026.',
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
      'Sistema full stack de gestión para una clínica de psicología. API REST con Spring Boot 3.3, Spring Security + JWT y PostgreSQL. SPA en React + TypeScript con roles diferenciados (Administrador, Psicólogo, Paciente), agenda de citas, facturación e historial clínico. Empezó como proyecto en equipo en 2024; la versión 2, de 2026, la hice por mi cuenta.',
    description_en:
      'Full stack management system for a psychology clinic. REST API with Spring Boot 3.3, Spring Security + JWT, and PostgreSQL. SPA in React + TypeScript with differentiated roles (Administrator, Psychologist, Patient), appointment scheduling, billing, and clinical history. It began as a team project in 2024; I built version 2 on my own in 2026.',
    images: [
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
      'Proyecto en equipo: app Android de accesibilidad que convierte texto de imágenes a audio para personas con discapacidad visual. Arquitectura Clean/MVVM con Kotlin, OCR automático con Google ML Kit (cámara) y narración por Text-to-Speech.',
    description_en:
      'Team project: an Android accessibility app that converts text from images to audio for visually impaired users. Clean/MVVM architecture in Kotlin, automatic OCR via Google ML Kit (camera), and Text-to-Speech narration.',
    images: [],
    tags: ['Kotlin', 'Android Studio', 'Google ML Kit', 'TTS', 'MVVM'],
    github: 'https://github.com/anuarthr/SenseAble',
    githubFrontend: '',
    demo: '',
    featured: false,
  },
]
