export type Lang = "es" | "en";

type Point = { title: string; text: string };

export interface HomeContent {
	meta: { title: string; description: string };
	nav: { label: string; story: string; about: string; contact: string; language: string };
	hero: { heading: string; from: string; paper: string; to: string; ai: string; intro: string; cta: string; portraitAlt: string };
	steps: { label: string; paper: string; digital: string; automatic: string; ai: string };
	paper: {
		title: string; lede: string; heading: string; text: string; points: Point[];
		link: string; caseLink: string; dotsAlt: string; dotsCaption: string; paths: string[]; destination: string;
	};
	digital: {
		title: string; lede: string;
		cumbre: { heading: string; text: string[]; link: string; caseLink: string };
		animals: { condor: string; choique: string; vizcacha: string; lechucita: string };
		onaf: { heading: string; text: string; link: string; drawingAlt: string };
		local: string;
	};
	automatic: {
		title: string; lede: string;
		system: { heading: string; text: string; drawingAlt: string };
		agents: { heading: string; text: string; lead: string; leadText: string; list: Point[] };
	};
	ai: {
		title: string; lede: string; heading: string; text: string; points: Point[];
		demo: { question: string; reply: string; ticketLabel: string; ticket: string; result: string; note: string };
	};
	teacher: { title: string; text: string };
	contact: { title: string; links: string; cv: string };
}

export const home: Record<Lang, HomeContent> = {
	es: {
		meta: {
			title: "Lucas Zarandón: del papel a la IA",
			description:
				"Lidero el frontend de Mendoza por Mí. Ayudo a que los productos dejen el papel, den gusto de usar y aprovechen la IA.",
		},
		nav: { label: "Principal", story: "Historia", about: "Sobre mí", contact: "Contacto", language: "Idioma" },
		hero: {
			heading: "Del papel a la IA",
			from: "Del", paper: "PAPEL", to: "a la", ai: "IA.",
			intro: "Ese es el camino que ayudo a recorrer. Soy Lucas, lidero el frontend de Mendoza por Mí, con un ojo en el producto y el otro en lo que la IA puede hacer después.",
			cta: "Escribime",
			portraitAlt: "Lucas mirando a cámara con una sonrisa leve, camisa crema abierta y remera blanca",
		},
		steps: { label: "Capítulos", paper: "Sin papel", digital: "Digital", automatic: "Automático", ai: "IA" },
		paper: {
			title: "Primero, sacar el\u00a0papel",
			lede: "Un trámite puede ser un formulario, una cola y un viaje a una oficina. Mendoza por Mí lleva trámites, turnos, pagos y documentos a tu celular.",
			heading: "Lidero su frontend",
			text: "Elegí este proyecto porque quiero construir cosas que ayuden al lugar donde vivo.",
			points: [
				{ title: "Un buscador para todo.", text: "La gente busca lo que necesita sin saber qué oficina lo maneja." },
				{ title: "Muchas entradas.", text: "El buscador, el menú y el chatbot llevan al mismo lugar." },
				{ title: "Descargas más livianas.", text: "Mejoré cómo el sitio carga sus recursos." },
				{ title: "Accesible.", text: "Ayudas para quienes ven, leen o se mueven distinto." },
			],
			link: "Ver Mendoza por Mí",
			caseLink: "Caso técnico, en inglés",
			dotsAlt: "600 puntos, cada uno representa mil usuarios",
			dotsCaption: "Más de 600.000 personas. Cada punto son mil.",
			paths: ["Buscador", "Menú", "Chatbot"],
			destination: "Tu turno",
		},
		digital: {
			title: "Después, que dé gusto\u00a0usarlo",
			lede: "Pasar algo a una pantalla no alcanza. Tiene que sentirse hecho para la gente que lo usa.",
			cumbre: {
				heading: "Cumbre, con un cóndor de profe",
				text: [
					"Quería un lugar donde cualquiera pudiera aprender a programar por su cuenta. La idea creció, se volvió una forma de aprender inglés, y entre dos la llevamos de cero a producción.",
					"Los profes son los animales de Mendoza. Hoy funciona en más de 600 escuelas, con más de 60.000 usuarios.",
				],
				link: "Ver Cumbre",
				caseLink: "Caso técnico, en inglés",
			},
			animals: {
				condor: "Un cóndor con las alas abiertas",
				choique: "Un choique",
				vizcacha: "Una vizcacha de orejas largas",
				lechucita: "Una lechucita vizcachera",
			},
			onaf: {
				heading: "ONAF, una cara nueva para 14 años de trabajo",
				text: "Un observatorio universitario de niñez, adolescencia y familia. Aseguré su WordPress y ahora rehago en React lo que ven los lectores. El equipo sigue con el panel que ya conoce.",
				link: "Leer ONAF",
				drawingAlt: "Dibujo de una nota con un gráfico",
			},
			local: "También para negocios de acá:",
		},
		automatic: {
			title: "Luego, dejar de repetir",
			lede: "Cuando algo funciona, lo convierto en un sistema, para que el equipo use su tiempo en lo nuevo.",
			system: {
				heading: "Un sistema de diseño",
				text: "46 componentes y 184 tokens, de Figma a npm. Nadie diseña dos veces el mismo botón.",
				drawingAlt: "Piezas de interfaz: un botón, un interruptor, un campo y colores",
			},
			agents: {
				heading: "Un orquestador, muchos especialistas",
				text: "Cada agente tiene una sola tarea y su propio conocimiento. Una persona aprueba el plan antes de escribir código.",
				lead: "Orquestador",
				leadText: "Lee la tarea, elige al especialista, revisa el resultado",
				list: [
					{ title: "Explorador", text: "Conoce las reglas del repo, Figma y los contratos de la API" },
					{ title: "Arquitecto", text: "Escribe el plan: módulos, contratos y estados" },
					{ title: "Una persona", text: "Aprueba el plan o lo devuelve" },
					{ title: "Programador", text: "Construye lo que dice el plan, en Next.js o NestJS" },
					{ title: "Revisor", text: "Controla convenciones, tipos y accesibilidad" },
				],
			},
		},
		ai: {
			title: "Ahora, que\u00a0aprenda",
			lede: "Sin papel, con el producto andando y la rutina automatizada, la IA tiene dónde apoyarse.",
			heading: "Estoy tomando el chatbot",
			text: "El equipo confía en mí para la IA, así que me estoy haciendo cargo de lo que sabe el asistente de Mendoza por Mí y de cómo responde.",
			points: [
				{ title: "Conocimiento.", text: "Escribo y mantengo la documentación que lee." },
				{ title: "Respuestas.", text: "Defino las reglas y la lógica detrás de cada una." },
				{ title: "Conversaciones.", text: "Las estudio a fondo para encontrar dónde falla." },
				{ title: "Tickets.", text: "En proceso: vincularlos con las conversaciones, para que el chatbot aprenda de lo que no pudo resolver." },
			],
			demo: {
				question: "No me aparece el turno",
				reply: "Todavía no tengo esa información",
				ticketLabel: "Ticket de soporte",
				ticket: "Saqué un turno y no lo veo en la app",
				result: "Es el mismo problema. Faltaba la respuesta en la documentación.",
				note: "Ejemplo ilustrativo, no son datos reales de usuarios.",
			},
		},
		teacher: {
			title: "Antes de todo esto, fui profe",
			text: "Les enseñé a programar a más de 400 personas. En un aula ves enseguida cuando alguien se pierde. Sigo construyendo con esa cara en mente.",
		},
		contact: { title: "¿Qué te queda en papel?", links: "Otros lugares donde encontrarme", cv: "CV en inglés" },
	},
	en: {
		meta: {
			title: "Lucas Zarandón: from paper to AI",
			description:
				"Frontend lead at Mendoza por Mí. I help products leave paper behind, become worth using and make good use of AI.",
		},
		nav: { label: "Main", story: "Story", about: "About", contact: "Contact", language: "Language" },
		hero: {
			heading: "From paper to AI",
			from: "From", paper: "PAPER", to: "to", ai: "AI.",
			intro: "That’s the path I help products walk. I’m Lucas, frontend lead at Mendoza por Mí, with one eye on product and the other on what AI can do next.",
			cta: "Get in touch",
			portraitAlt: "Lucas looking at the camera with a slight smile, in an open cream shirt over a white tee",
		},
		steps: { label: "Chapters", paper: "Paperless", digital: "Digital", automatic: "Automatic", ai: "AI" },
		paper: {
			title: "First, take the paper\u00a0away",
			lede: "A procedure can mean a form, a queue and a trip to an office. Mendoza por Mí brings procedures, appointments, payments and documents to your phone.",
			heading: "I lead its frontend",
			text: "I chose this project because I want to build things that help the place I live in.",
			points: [
				{ title: "One search for everything.", text: "People look for what they need without knowing which office owns it." },
				{ title: "Many ways in.", text: "The search, the menu and the chatbot lead to the same place." },
				{ title: "Lighter downloads.", text: "I improved how the site loads its resources." },
				{ title: "Accessible.", text: "Help for people who see, read or move differently." },
			],
			link: "Visit Mendoza por Mí",
			caseLink: "Technical case study",
			dotsAlt: "600 dots, each one standing for a thousand users",
			dotsCaption: "600,000+ people. One dot is a thousand of them.",
			paths: ["Search", "Menu", "Chatbot"],
			destination: "Your appointment",
		},
		digital: {
			title: "Then, make it worth\u00a0using",
			lede: "Moving something to a screen is not enough. It has to feel like it was made for the people who use it.",
			cumbre: {
				heading: "Cumbre, with a condor for a teacher",
				text: [
					"I wanted a place where people could teach themselves to code. The idea grew into learning English, and two of us built it from scratch and took it to production.",
					"Its teachers are the animals of Mendoza. Today it runs in 600+ schools, with more than 60,000 users.",
				],
				link: "Visit Cumbre",
				caseLink: "Technical case study",
			},
			animals: {
				condor: "A condor with open wings",
				choique: "A choique, the small rhea of the Andes",
				vizcacha: "A viscacha with long ears",
				lechucita: "A burrowing owl",
			},
			onaf: {
				heading: "ONAF, a new face for 14 years of work",
				text: "A university observatory of childhood, adolescence and family. I secured its WordPress, and now I’m rebuilding what readers see in React. The team keeps the admin it already knows.",
				link: "Read ONAF",
				drawingAlt: "Drawing of an article with a chart",
			},
			local: "Also built for local businesses:",
		},
		automatic: {
			title: "Next, stop repeating yourself",
			lede: "When something works, I turn it into a system, so the team can spend its time on what is new.",
			system: {
				heading: "A design system",
				text: "46 components and 184 tokens, from Figma to npm. Nobody designs the same button twice.",
				drawingAlt: "Interface pieces: a button, a switch, a field and color tokens",
			},
			agents: {
				heading: "One orchestrator, many specialists",
				text: "Each agent has one job and its own knowledge. A person approves the plan before any code is written.",
				lead: "Orchestrator",
				leadText: "Reads the task, picks the specialist, checks the result",
				list: [
					{ title: "Explorer", text: "Knows the repo rules, Figma and the API contracts" },
					{ title: "Architect", text: "Writes the spec: modules, contracts and states" },
					{ title: "A person", text: "Approves the plan, or sends it back" },
					{ title: "Coder", text: "Builds what the spec says, in Next.js or NestJS" },
					{ title: "Reviewer", text: "Checks conventions, types and accessibility" },
				],
			},
		},
		ai: {
			title: "Now, let it\u00a0learn",
			lede: "With the paper gone, the product in place and the routine automated, AI has something solid to stand on.",
			heading: "I’m taking on the chatbot",
			text: "The team trusts me with AI, so I’m taking charge of what the Mendoza por Mí assistant knows and how it answers.",
			points: [
				{ title: "Knowledge.", text: "I write and maintain the documentation it reads." },
				{ title: "Answers.", text: "I shape the rules and the logic behind each reply." },
				{ title: "Conversations.", text: "I study them in depth to find where it fails." },
				{ title: "Tickets.", text: "In progress: linking them to conversations, so the chatbot learns from what it couldn’t solve." },
			],
			demo: {
				question: "My appointment doesn’t show up",
				reply: "I don’t have that information yet",
				ticketLabel: "Support ticket",
				ticket: "I booked a visit and I can’t see it in the app",
				result: "Same problem. The answer was missing from the docs.",
				note: "Illustrative example, not real user data.",
			},
		},
		teacher: {
			title: "Before all this, I was a teacher",
			text: "I taught 400+ people to code. In a classroom you see right away when someone gets lost. I still build with that face in mind.",
		},
		contact: { title: "What’s still on paper?", links: "Other places to find me", cv: "Résumé" },
	},
};
