// Habilidades por categoría, alineadas con «Habilidades técnicas» de las hojas de vida
// de diciembre de 2026: solo lo que se usa en la experiencia o en los proyectos destacados.
// «IA y ML» suma lo que usa FindMyWorker (backend master 9943232) y «Datos», lo que usa el pipeline de la CAR.
// Cada habilidad es un texto o, si cambia según el idioma, { es, en }.

export const skillCategories = [
  {
    es: 'Lenguajes',
    en: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'],
  },
  {
    es: 'Backend',
    en: 'Backend',
    skills: [
      'Node.js',
      'NestJS',
      'Django',
      'Django REST Framework',
      'Spring Boot',
      'Prisma',
      'REST',
      'OpenAPI',
      'JWT',
      'OAuth 2.0',
      'WebSockets',
    ],
  },
  {
    es: 'Frontend y móvil',
    en: 'Frontend & Mobile',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'TanStack Query', 'React Native', 'Expo'],
  },
  {
    es: 'Datos',
    en: 'Data',
    skills: ['PostgreSQL', 'PostGIS', 'Redis', 'BigQuery', 'dbt'],
  },
  {
    es: 'IA y ML',
    en: 'AI & ML',
    skills: [
      { es: 'Agentes con LLM (tool calling)', en: 'LLM agents (tool calling)' },
      'RAG (embeddings, pgvector)',
      'MCP',
      { es: 'Salida estructurada (JSON Schema)', en: 'Structured output (JSON Schema)' },
      { es: 'Evaluación de LLM', en: 'LLM evaluation' },
      { es: 'Defensa contra inyección de instrucciones', en: 'Prompt-injection guardrails' },
      'TF-IDF',
      'scikit-learn',
      'pandas',
    ],
  },
  {
    es: 'Nube y DevOps',
    en: 'Cloud & DevOps',
    skills: ['Docker', 'GitHub Actions', 'CI/CD', 'AWS (S3, IAM)', 'Git'],
  },
  {
    es: 'Pruebas',
    en: 'Testing',
    skills: [
      'Jest',
      { es: 'Pruebas unitarias y end-to-end', en: 'Unit and end-to-end testing' },
      { es: 'Cobertura de código', en: 'Code coverage' },
    ],
  },
  {
    es: 'Seguridad',
    en: 'Security',
    skills: ['OWASP API Top 10', { es: 'Auditoría de seguridad', en: 'Security review' }, 'Burp Suite'],
  },
]
