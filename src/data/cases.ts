import type { Lang } from "./home";

export type CaseSlug = "mendoza-por-mi" | "cumbre";

export const caseHref = (lang: Lang, slug: CaseSlug) => (lang === "es" ? `/casos/${slug}` : `/case-studies/${slug}`);

interface CaseContent {
	title: string;
	summary: string;
	site: { label: string; href: string };
	stack: string[];
	context: string[];
	challenge: string[];
	decisions: { title: string; text: string; cost?: string }[];
	layers?: { title: string; before: string; items: { name: string; text: string }[] };
	role?: { title: string; text: string }[];
	results: string[];
	differently?: string[];
}

export const labels: Record<Lang, { context: string; challenge: string; decisions: string; decisionsCost: string; cost: string; role: string; results: string; differently: string; back: string; other: string }> = {
	es: { context: "Contexto", challenge: "El desafío", decisions: "Qué decidimos", decisionsCost: "Qué decidimos y qué costó", cost: "Qué costó:", role: "Quién hizo qué", results: "Qué cambió", differently: "Qué haría distinto", back: "Volver al inicio", other: "Otro caso:" },
	en: { context: "Context", challenge: "The challenge", decisions: "What we decided", decisionsCost: "What we decided and what it cost", cost: "What it cost:", role: "Who did what", results: "What changed", differently: "What I’d do differently", back: "Back to home", other: "Another case:" },
};

export const cases: Record<CaseSlug, Record<Lang, CaseContent>> = {
	"mendoza-por-mi": {
		es: {
			title: "Mendoza por Mí: de Vite a Next.js, módulo por módulo",
			summary: "La app de la provincia para trámites, turnos y documentos, con más de 600.000 usuarios.",
			site: { label: "Ver Mendoza por Mí", href: "https://mxm.mendoza.gov.ar/" },
			stack: ["Next.js", "React", "TypeScript", "Material UI", "TanStack Query", "Zod", "NextAuth", "Keycloak", "Playwright"],
			context: [
				"Somos siete desarrolladores. El resto del equipo trabaja sobre todo en backend. Yo lidero el frontend, el sistema de diseño y el chatbot.",
				"El frontend consume más de diez microservicios: turnos, trámites, encuestas, archivos, firma digital e identidad, entre otros.",
			],
			challenge: [
				"La app estaba hecha en Vite. Cada pantalla pedía sus datos a su manera, combinando useState y useEffect, y la sesión vivía en Redux.",
				"Con tantos servicios, había que ordenar cómo se piden los datos, sin frenar una app en uso.",
			],
			decisions: [
				{
					title: "Next.js en lugar de seguir con Vite",
					text: "Usamos el servidor de Next.js como intermediario: con server actions, los pedidos a los microservicios pasan por ahí, para proteger la identidad del usuario. Es un framework completo, con rutas anidadas por carpetas y soporte para sumar IA, y seguimos en React, así que el equipo no empezaba de cero.",
					cost: "la adaptación del equipo. Fue lo más difícil de toda la migración.",
				},
				{
					title: "Migrar por módulos",
					text: "Pasamos la app de a partes, no toda junta, y en el camino pasamos de JavaScript a TypeScript. Cuando empezamos, el equipo era más chico que hoy y todavía no usábamos tanto la IA.",
					cost: "unos cuatro meses. Con cómo trabajamos hoy con IA, creo que lo haríamos en semanas.",
				},
				{
					title: "Un solo camino para pedir datos",
					text: "Armamos un patrón de tres capas con TanStack Query, igual para todos los microservicios.",
				},
				{
					title: "La sesión, fuera de Redux",
					text: "Sacar Redux también fue difícil. Ahora la sesión la maneja NextAuth, conectado a Keycloak.",
					cost: "mucha configuración repartida entre el middleware, el backend y el gateway.",
				},
				{
					title: "Probar primero los recorridos completos",
					text: "Tests de integración con Playwright para más de 20 flujos críticos, como crear y validar una cuenta, constituir una SAS o pedir una partida, con usuarios de distintos niveles de identidad. En cada pull request corren el build, el lint y algunos tests. La mayoría la lanzamos a mano, en local, dev, test y producción.",
					cost: "la app tiene pocos tests unitarios y de humo.",
				},
			],
			layers: {
				title: "Las tres capas",
				before: "Antes, cada componente combinaba useState y useEffect con su propia función getFetchData.",
				items: [
					{ name: "Hook", text: "Lo que usa la pantalla. Entrega los datos con useQuery." },
					{ name: "Servicio", text: "Llama a la API con fetch y maneja los errores con try/catch." },
					{ name: "Repositorio", text: "Un fetch común. Acá vive toda la configuración de cada backend." },
				],
			},
			results: [
				"Todo el frontend corre en la última versión de Next.js y se conecta a más de diez microservicios con el mismo patrón.",
				"La app móvil muestra este mismo frontend, dentro de una app hecha con React Native y Expo.",
				"El sistema de diseño tiene 46 componentes, 184 tokens, Storybook y más de 140 tests. Se instala como paquete de npm.",
			],
			differently: [
				"Arrancaría con una landing page. Hoy la app no tiene.",
				"Pondría desde el primer día el manejo de errores con error boundaries y el sistema de diseño. Hoy los tenemos, pero fueron surgiendo sobre la marcha, porque al principio no vimos el proyecto tan completo.",
			],
		},
		en: {
			title: "Mendoza por Mí: from Vite to Next.js, one module at a time",
			summary: "The province’s app for procedures, appointments and documents, with 600,000+ users.",
			site: { label: "Visit Mendoza por Mí", href: "https://mxm.mendoza.gov.ar/" },
			stack: ["Next.js", "React", "TypeScript", "Material UI", "TanStack Query", "Zod", "NextAuth", "Keycloak", "Playwright"],
			context: [
				"We are seven developers. The rest of the team works mostly on the backend. I lead the frontend, the design system and the chatbot.",
				"The frontend consumes more than ten microservices: appointments, procedures, surveys, files, digital signature and identity, among others.",
			],
			challenge: [
				"The app was built with Vite. Each screen fetched its data in its own way, mixing useState and useEffect, and the session lived in Redux.",
				"With that many services, we had to bring order to how data is fetched, without stopping an app in use.",
			],
			decisions: [
				{
					title: "Next.js instead of staying on Vite",
					text: "We use the Next.js server as a go-between: with server actions, requests to the microservices go through it, to protect the user’s identity. It’s a complete framework, with folder-based nested routes and support for adding AI, and we stayed in React, so the team wasn’t starting over.",
					cost: "getting the team used to it. It was the hardest part of the whole migration.",
				},
				{
					title: "Migrate module by module",
					text: "We moved the app in parts, not all at once, and switched from JavaScript to TypeScript along the way. When we started, the team was smaller than today and we weren’t using AI that much yet.",
					cost: "about four months. With the way we work with AI today, I think we’d do it in weeks.",
				},
				{
					title: "One way to fetch data",
					text: "We built a three-layer pattern with TanStack Query, the same for every microservice.",
				},
				{
					title: "The session, out of Redux",
					text: "Removing Redux was hard too. Now the session is handled by NextAuth, connected to Keycloak.",
					cost: "a lot of configuration spread across the middleware, the backend and the gateway.",
				},
				{
					title: "Test the full journeys first",
					text: "Integration tests with Playwright for 20+ critical flows, such as creating and verifying an account, registering a company or requesting a civil certificate, with users at different identity levels. Each pull request runs the build, the linter and some of the tests. We launch most of them by hand, in local, dev, test and production.",
					cost: "the app has few unit and smoke tests.",
				},
			],
			layers: {
				title: "The three layers",
				before: "Before, each component mixed useState and useEffect with its own getFetchData function.",
				items: [
					{ name: "Hook", text: "What the screen uses. It delivers the data with useQuery." },
					{ name: "Service", text: "Calls the API with fetch and handles errors with try/catch." },
					{ name: "Repository", text: "A shared fetch. This is where all the settings of each backend live." },
				],
			},
			results: [
				"The whole frontend runs on the latest version of Next.js and connects to more than ten microservices with the same pattern.",
				"The mobile app shows this same frontend, inside an app built with React Native and Expo.",
				"The design system has 46 components, 184 tokens, Storybook and 140+ tests. It installs as an npm package.",
			],
			differently: [
				"I’d start with a landing page. The app still doesn’t have one.",
				"I’d set up error handling with error boundaries and the design system from day one. We have both today, but they came up along the way, because at first we didn’t see the whole project.",
			],
		},
	},
	cumbre: {
		es: {
			title: "Cumbre: 27 maneras de practicar inglés",
			summary: "Una plataforma para aprender inglés en las escuelas de Mendoza, hecha desde cero.",
			site: { label: "Ver Cumbre", href: "https://cumbre.mendoza.edu.ar/inicio" },
			stack: ["Next.js", "React", "TypeScript", "Material UI", "CSS", "React Hook Form", "Zod", "Django REST Framework"],
			context: [
				"Los docentes asignan temas a sus cursos y ven el avance de cada estudiante. Los estudiantes leen, escuchan, practican y reciben la corrección en el momento.",
				"Fuimos un equipo chico: dos desarrolladores, una diseñadora UX/UI y una artista visual.",
			],
			challenge: [
				"Cada tema combina teoría y juegos muy distintos entre sí, y todos tienen que corregirse solos.",
				"También tenía que verse como un mundo propio, con la fauna y los colores de Mendoza, y no como un formulario.",
			],
			decisions: [
				{ title: "Un módulo de actividades", text: "Desarrollé el módulo de evaluaciones y 27 tipos de actividades: sopa de letras, crucigrama, memoria, ordenar oraciones, escuchar y repetir." },
				{ title: "Nuestra propia librería de componentes", text: "Partimos de Material UI y armamos componentes propios sobre esa base, para respetar el diseño sin rehacer todo." },
				{ title: "CSS nativo, también para animar", text: "Todos los estilos y las animaciones están hechos con CSS, sin librerías de animación." },
			],
			role: [
				{ title: "Yo", text: "Frontend Engineer. Trabajé en el frontend en Next.js durante todo el proyecto y arranqué el backend en Django con su API REST." },
				{ title: "El otro desarrollador", text: "Empezó en el frontend y después tomó el backend." },
				{ title: "Diseño", text: "Una diseñadora hizo la experiencia y la interfaz. Una artista visual creó los personajes." },
			],
			results: ["En mi etapa llegó a más de 400 instituciones educativas y 40.000 usuarios.", "27 tipos de actividades que se corrigen solas."],
		},
		en: {
			title: "Cumbre: 27 ways to practice English",
			summary: "A platform for learning English in Mendoza’s schools, built from scratch.",
			site: { label: "Visit Cumbre", href: "https://cumbre.mendoza.edu.ar/inicio" },
			stack: ["Next.js", "React", "TypeScript", "Material UI", "CSS", "React Hook Form", "Zod", "Django REST Framework"],
			context: [
				"Teachers assign topics to their classes and see each student’s progress. Students read, listen, practice and get corrected right away.",
				"We were a small team: two developers, a UX/UI designer and a visual artist.",
			],
			challenge: [
				"Each topic combines theory with very different games, and all of them have to grade themselves.",
				"It also had to feel like a world of its own, with Mendoza’s wildlife and colors, and not like a form.",
			],
			decisions: [
				{ title: "An activities module", text: "I built the assessment module and 27 types of activities: word search, crossword, memory, sentence ordering, listen and repeat." },
				{ title: "Our own component library", text: "We started from Material UI and built our own components on top, to respect the design without redoing everything." },
				{ title: "Native CSS, for animation too", text: "All styles and animations are made with CSS, with no animation libraries." },
			],
			role: [
				{ title: "Me", text: "Frontend Engineer. I worked on the Next.js frontend for the whole project, and started the Django backend with its REST API." },
				{ title: "The other developer", text: "Started on the frontend and later took over the backend." },
				{ title: "Design", text: "A designer shaped the experience and the interface. A visual artist created the characters." },
			],
			results: ["During my time there it reached 400+ educational institutions and 40,000 users.", "27 types of activities that grade themselves."],
		},
	},
};
