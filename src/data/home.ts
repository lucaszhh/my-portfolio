export type Lang = "es" | "en";

type Point = { title: string; text: string };

export interface HomeContent {
	meta: { title: string; description: string };
	nav: { label: string; story: string; experience: string; contact: string; cv: string; language: string };
	hero: { role: string; tagline: string; stack: string; cv: string; from: string; paper: string; to: string; ai: string; intro: string; cta: string; portraitAlt: string };
	steps: { label: string; paper: string; digital: string; automatic: string; ai: string };
	paper: {
		title: string; lede: string; heading: string; text: string; points: Point[];
		link: string; caseLink: string; dotsAlt: string; dotsCaption: string; paths: string[]; destination: string;
	};
	digital: {
		title: string; lede: string;
		cumbre: { heading: string; text: string[]; link: string; caseLink: string; shotAlt: string };
		animals: { choique: string; lechucita: string };
		onaf: { heading: string; text: string; link: string; drawingAlt: string };
		local: { heading: string; oroNegro: string; fuego: string; rincon: string };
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
	experience: { title: string; jobs: { role: string; place: string; dates: string; impact: string }[] };
	contact: { title: string; text: string; write: string; links: string; cv: string };
}

export const home: Record<Lang, HomeContent> = {
	es: {
		meta: {
			title: "Lucas Zarandón, frontend con foco en producto",
			description:
				"Frontend con foco en producto. Lidero el frontend de Mendoza por Mí, una app con más de 600.000 usuarios. React, Next.js y TypeScript.",
		},
		nav: { label: "Principal", story: "Historia", experience: "Experiencia", contact: "Contacto", cv: "CV", language: "Idioma" },
		hero: {
			role: "Frontend con foco en producto",
			tagline: "Del papel a la IA",
			stack: "React · Next.js · TypeScript",
			cv: "Descargar CV",
			from: "Del", paper: "PAPEL", to: "a la", ai: "IA.",
			intro: "Construí, en un equipo de dos desarrolladores, una plataforma que llegó a más de 400 instituciones educativas. Hoy lidero el frontend de una app con más de 600.000 usuarios.",
			cta: "Escribime",
			portraitAlt: "Lucas mirando a cámara con una sonrisa leve, camisa crema abierta y remera blanca",
		},
		steps: { label: "Capítulos", paper: "Sin papel", digital: "Digital", automatic: "Automático", ai: "IA" },
		paper: {
			title: "Primero, sacar el\u00a0papel",
			lede: "Un trámite puede ser un formulario, una cola y un viaje a una oficina. Mendoza por Mí lleva trámites, turnos, pagos y documentos a tu celular.",
			heading: "Lidero su frontend",
			text: "Somos siete desarrolladores. Estoy a cargo del frontend, el sistema de diseño y el chatbot. Elegí este proyecto porque ayuda al lugar donde vivo.",
			points: [
				{ title: "Un buscador para todo.", text: "La gente busca lo que necesita sin saber qué oficina lo maneja." },
				{ title: "Muchas entradas.", text: "El buscador, el menú y el chatbot llevan al mismo lugar." },
				{ title: "Descargas más livianas.", text: "Mejoré cómo el sitio carga sus recursos." },
				{ title: "Accesible.", text: "Ayudas para quienes ven, leen o se mueven distinto." },
			],
			link: "Ver Mendoza por Mí",
			caseLink: "Cómo lo hicimos",
			dotsAlt: "600 puntos, cada uno representa mil usuarios",
			dotsCaption: "Más de 600.000 personas. Cada punto son mil.",
			paths: ["Buscador", "Menú", "Chatbot"],
			destination: "Tu turno",
		},
		digital: {
			title: "Después, que dé gusto\u00a0usarlo",
			lede: "Pasar algo a una pantalla no alcanza. Tiene que sentirse hecho para la gente que lo usa.",
			cumbre: {
				heading: "Cumbre, inglés con acento mendocino",
				text: [
					"Una plataforma para aprender inglés en las escuelas de Mendoza, con personajes inspirados en la fauna local. La hicimos desde cero entre dos desarrolladores, una diseñadora UX/UI y una artista visual.",
					"Arranqué el backend en Django y el frontend en Next.js, y desarrollé 27 tipos de actividades que se corrigen solas. En mi etapa llegó a más de 400 instituciones educativas y 40.000 usuarios.",
				],
				link: "Ver Cumbre",
				caseLink: "Cómo lo hicimos",
				shotAlt: "Pantalla de Cumbre con tarjetas de actividades: verdadero o falso, crucigrama y palabreo",
			},
			animals: { choique: "Un choique", lechucita: "Una lechucita vizcachera" },
			onaf: {
				heading: "ONAF, una cara nueva para 14 años de trabajo",
				text: "Un observatorio universitario de niñez, adolescencia y familia. Aseguré su WordPress y ahora rehago en React lo que ven los lectores. El equipo sigue con el panel que ya conoce.",
				link: "Leer ONAF",
				drawingAlt: "Dibujo de una nota con un gráfico",
			},
			local: {
				heading: "También para negocios de acá",
				oroNegro: "Venta de pasajes turísticos con Mercado Pago. Cientos de ventas por semana.",
				fuego: "Carta digital con QR y un panel para cambiar productos y precios.",
				rincon: "Reservas para una bodega, con pagos en dólares.",
			},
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
				text: "Hice 16 de las 23 skills y 9 de los 10 flujos de agentes que usa el equipo todos los días. Una persona aprueba el plan antes de escribir código.",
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
			heading: "Lidero el chatbot",
			text: "Estoy a cargo de lo que sabe el asistente de Mendoza por Mí y de cómo responde.",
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
		experience: {
			title: "Dónde trabajé",
			jobs: [
				{ role: "Referente de frontend", place: "Necta, Mendoza por Mí", dates: "Ago. 2025 a hoy", impact: "Migración de Vite a Next.js, sistema de diseño de 46 componentes y chatbot, en una app con más de 600.000 usuarios." },
				{ role: "Frontend y backend", place: "Necta, Cumbre", dates: "Sept. 2024 a ago. 2025", impact: "Plataforma educativa desde cero, con 27 tipos de actividades que se corrigen solas." },
				{ role: "Desarrollo de productos", place: "Freelance", dates: "Mar. 2024 a hoy", impact: "ONAF, venta de pasajes, cartas digitales y reservas, desde el pedido hasta la puesta en marcha." },
				{ role: "Profesor de programación", place: "Municipalidad de Godoy Cruz", dates: "Oct. 2022 a sept. 2024", impact: "Cuatro cursos de desarrollo web certificados por la UTN, con más de 400 estudiantes." },
			],
		},
		contact: {
			title: "¿Buscás frontend con criterio de producto?",
			text: "Contame qué están construyendo y dónde se traba.",
			write: "Escribime", links: "Otros lugares donde encontrarme", cv: "Descargar CV",
		},
	},
	en: {
		meta: {
			title: "Lucas Zarandón, frontend with a product mindset",
			description:
				"Frontend with a product mindset. I lead the frontend of Mendoza por Mí, an app with 600,000+ users. React, Next.js and TypeScript.",
		},
		nav: { label: "Main", story: "Story", experience: "Experience", contact: "Contact", cv: "Résumé", language: "Language" },
		hero: {
			role: "Frontend with a product mindset",
			tagline: "From paper to AI",
			stack: "React · Next.js · TypeScript",
			cv: "Download résumé",
			from: "From", paper: "PAPER", to: "to", ai: "AI.",
			intro: "In a team of two developers, I built a platform that reached 400+ educational institutions. Today I lead the frontend of an app with 600,000+ users.",
			cta: "Get in touch",
			portraitAlt: "Lucas looking at the camera with a slight smile, in an open cream shirt over a white tee",
		},
		steps: { label: "Chapters", paper: "Paperless", digital: "Digital", automatic: "Automatic", ai: "AI" },
		paper: {
			title: "First, take the paper\u00a0away",
			lede: "A procedure can mean a form, a queue and a trip to an office. Mendoza por Mí brings procedures, appointments, payments and documents to your phone.",
			heading: "I lead its frontend",
			text: "We are seven developers. I’m in charge of the frontend, the design system and the chatbot. I chose this project because it helps the place I live in.",
			points: [
				{ title: "One search for everything.", text: "People look for what they need without knowing which office owns it." },
				{ title: "Many ways in.", text: "The search, the menu and the chatbot lead to the same place." },
				{ title: "Lighter downloads.", text: "I improved how the site loads its resources." },
				{ title: "Accessible.", text: "Help for people who see, read or move differently." },
			],
			link: "Visit Mendoza por Mí",
			caseLink: "How we did it",
			dotsAlt: "600 dots, each one standing for a thousand users",
			dotsCaption: "600,000+ people. One dot is a thousand of them.",
			paths: ["Search", "Menu", "Chatbot"],
			destination: "Your appointment",
		},
		digital: {
			title: "Then, make it worth\u00a0using",
			lede: "Moving something to a screen is not enough. It has to feel like it was made for the people who use it.",
			cumbre: {
				heading: "Cumbre, English with a Mendoza accent",
				text: [
					"A platform for learning English in Mendoza’s schools, with characters inspired by local wildlife. We built it from scratch: two developers, a UX/UI designer and a visual artist.",
					"I started the Django backend and the Next.js frontend, and built 27 types of self-grading activities. During my time there it reached 400+ educational institutions and 40,000 users.",
				],
				link: "Visit Cumbre",
				caseLink: "How we did it",
				shotAlt: "Cumbre screen with activity cards: true or false, crossword and word guess",
			},
			animals: { choique: "A choique, the small rhea of the Andes", lechucita: "A burrowing owl" },
			onaf: {
				heading: "ONAF, a new face for 14 years of work",
				text: "A university observatory of childhood, adolescence and family. I secured its WordPress, and now I’m rebuilding what readers see in React. The team keeps the admin it already knows.",
				link: "Read ONAF",
				drawingAlt: "Drawing of an article with a chart",
			},
			local: {
				heading: "Also for local businesses",
				oroNegro: "Tourist transport tickets with Mercado Pago. Hundreds of sales a week.",
				fuego: "A QR menu with a panel to change products and prices.",
				rincon: "Bookings for a winery, with payments in US dollars.",
			},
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
				text: "I built 16 of the 23 skills and 9 of the 10 agent workflows the team uses every day. A person approves the plan before any code is written.",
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
			heading: "I lead the chatbot",
			text: "I’m in charge of what the Mendoza por Mí assistant knows and how it answers.",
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
		experience: {
			title: "Where I’ve worked",
			jobs: [
				{ role: "Frontend lead", place: "Necta, Mendoza por Mí", dates: "Aug 2025 to today", impact: "Vite to Next.js migration, a 46-component design system and the chatbot, in an app with 600,000+ users." },
				{ role: "Frontend and backend", place: "Necta, Cumbre", dates: "Sep 2024 to Aug 2025", impact: "A learning platform from scratch, with 27 types of self-grading activities." },
				{ role: "Product development", place: "Freelance", dates: "Mar 2024 to today", impact: "ONAF, ticket sales, digital menus and bookings, from first request to launch." },
				{ role: "Programming teacher", place: "City of Godoy Cruz", dates: "Oct 2022 to Sep 2024", impact: "Four web development courses certified by UTN, with 400+ students." },
			],
		},
		contact: {
			title: "Looking for frontend with product judgment?",
			text: "Tell me what you’re building and where it gets stuck.",
			write: "Get in touch", links: "Other places to find me", cv: "Download résumé",
		},
	},
};
