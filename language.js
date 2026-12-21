// Keep English in the HTML so all content and links also work without JavaScript.
(() => {
  'use strict';
  const spanish = {
    "Skip to content": "Saltar al contenido",
    "Menu": "Menú",
    "Timeline": "Hitos",
    "Publications": "Publicaciones",
    "Research": "Investigación",
    "Education": "Formación",
    "Teaching": "Docencia",
    "Conferences": "Congresos",
    "Contact": "Contacto",
    "Electrical Engineering: Artificial Intelligence and Automation Specialization": "Ingeniería Eléctrica · Especialización en Inteligencia Artificial y Automatización",
    "Remote Sensing": "Teledetección",
    "Generative AI": "IA generativa",
    "Physics AI": "IA y física",
    "Graph Neural Networks": "Redes neuronales de grafos",
    "Efficient Machine Learning": "Aprendizaje automático eficiente",
    "Electrical Civil Engineer": "Ingeniero Civil Eléctrico",
    "M.Sc. in Electrical Engineering": "Magíster en Ingeniería Eléctrica",
    "PhD Candidate in Electrical Engineering": "Candidato a Doctor en Ingeniería Eléctrica",
    "I study how physics can guide machine learning. I’ve used graph neural networks to estimate voltages in power grids and combined satellite imagery with geographic data to assess the stability of tailings storage facilities in Chile.": "Investigo cómo la física puede guiar el aprendizaje automático. He usado redes neuronales de grafos para estimar tensiones en redes eléctricas y he combinado imágenes satelitales con datos geográficos para evaluar la estabilidad física de depósitos de relaves en Chile.",
    "I’m a researcher at the Robotics and Vision Laboratory at Pontificia Universidad Católica de Valparaíso (PUCV).": "Soy investigador del Laboratorio de Robótica y Visión de la Pontificia Universidad Católica de Valparaíso (PUCV).",
    "Download CV": "Descargar CV",
    "Research timeline": "Hitos de investigación",
    "Oct 2023": "Oct 2023",
    "Dec 2023": "Dic 2023",
    "Undergraduate": "Pregrado",
    "Nov 2024": "Nov 2024",
    "Mar 2025": "Mar 2025",
    "Jul 2025": "Jul 2025",
    "Master’s": "Magíster",
    "20 Jul 2026": "20 jul 2026",
    "Oct 2026": "Oct 2026",
    "Dec 2026": "Dic 2026",
    "PhD Candidate": "Candidatura",
    "Comparing Graph Neural Network and Newton-Raphson for Power Flow": "Comparación de una red neuronal de grafos y el método de Newton–Raphson para el cálculo del flujo de potencia",
    "This work was presented at the 42nd IEEE International Conference of the Chilean Computer Science Society (SCCC 2023).": "Este trabajo fue presentado en la 42.ª Conferencia Internacional IEEE de la Sociedad Chilena de Ciencia de la Computación (SCCC 2023).",
    "In my undergraduate research, I used a graph neural network to estimate bus voltages and compared the results with Newton–Raphson solutions.": "En mi trabajo de pregrado estimé las tensiones en las barras con una red neuronal de grafos y comparé los resultados con las soluciones del método de Newton–Raphson.",
    "In a follow-up study, we trained a graph transformer on both high- and low-voltage grids. The R² scores shown here cover the high-voltage test cases.": "En un estudio posterior entrenamos un transformador de grafos con redes de alta y baja tensión. Los valores de R² corresponden a los casos de prueba de alta tensión.",
    "Conference details": "Ver conferencia",
    "High-voltage transmission network and graph": "Red de transmisión de alta tensión y su grafo",
    "Bus voltages · test sample 1": "Tensiones en barras · Muestra 1",
    "Follow-up study · HV test set": "Estudio posterior · Prueba en alta tensión",
    "Voltage": "Tensión",
    "Magnitude": "Magnitud",
    "0.994": "0,994",
    "Phase angle": "Ángulo de fase",
    "0.999": "0,999",
    "Supervised Learning for Power Flow with Graph Transformer Network Architecture": "Aprendizaje supervisado para el flujo de potencia con una arquitectura de transformadores de grafos",
    "This work was presented at the Summer School in Computational Intelligence (EVIC 2023).": "Este trabajo fue presentado en la Escuela de Verano en Inteligencia Computacional (EVIC 2023).",
    "I used 200,000 simulated graphs with a fixed topology to train and evaluate a transformer that predicts voltage magnitude and phase at each bus.": "Entrené y evalué un transformador con 200.000 grafos simulados de topología fija para predecir la magnitud y el ángulo de la tensión en cada barra.",
    "First prize in the EVIC 2023 poster competition. The transformer averaged 2.11 ms per case, compared with 15.34 ms for Newton–Raphson.": "Obtuve el primer lugar en el concurso de pósteres de EVIC 2023. El transformador tardó en promedio 2,11 ms por caso, frente a los 15,34 ms de Newton–Raphson.",
    "Summer School in Computational Intelligence": "Escuela de Verano en Inteligencia Computacional",
    "Poster award": "Ver premiación",
    "Network and graph transformer architecture": "Red eléctrica y arquitectura del transformador de grafos",
    "Evaluation metrics": "Métricas de evaluación",
    "Mean execution time": "Tiempo medio de ejecución",
    "Topological study and application of neural networks associated with the graph of a power system": "Estudio topológico y aplicación de redes neuronales asociadas al grafo de un sistema eléctrico de potencia",
    "This work is part of my undergraduate thesis.": "Este trabajo forma parte de mi tesis de pregrado.",
    "I used 120,000 simulated cases to train and test a graph attention network that predicts voltage magnitude and phase at all 39 buses. In the six snapshots, node color shows voltage and line color shows loading.": "Usé 120.000 casos simulados para entrenar y evaluar una red de atención sobre grafos que predice la magnitud y el ángulo de la tensión en las 39 barras. En los seis escenarios, el color de los nodos indica la tensión y el de las líneas, su nivel de carga.",
    "The network averaged 10.6 ms per case, compared with 14.4 ms for Newton–Raphson.": "La red tardó en promedio 10,6 ms por caso, frente a los 14,4 ms de Newton–Raphson.",
    "Fig. 16 · IEEE 39-bus system": "Fig. 16 · Sistema IEEE de 39 barras",
    "The map and the bidirectional graph show the same 39 buses. The network model comes from pandapower (Thurner et al., 2018).": "El mapa y el grafo bidireccional representan las mismas 39 barras. El modelo de red proviene de pandapower (Thurner et al., 2018).",
    "Fig. 23 · Graph attention network": "Fig. 23 · Red de atención sobre grafos",
    "Two graph attention layers combine information from neighboring buses. The two output branches estimate voltage magnitude and phase angle.": "Dos capas de atención combinan la información de las barras vecinas. Dos ramas de salida estiman la magnitud y el ángulo de la tensión.",
    "Fig. 26 · Bus voltages and line loading": "Fig. 26 · Tensiones y carga de líneas",
    "Node colors show bus voltage (0.9–1.1 p.u.). Line colors show loading (0–100%). The six panels vary active power while keeping reactive power fixed.": "El color de los nodos indica la tensión (0,9–1,1 p.u.) y el de las líneas, su carga (0–100 %). En los seis paneles varía la potencia activa y se mantiene fija la reactiva.",
    "Fig. 28 · Power flow execution time": "Fig. 28 · Tiempo de cálculo del flujo",
    "Each point shows the time for one sample. Blue marks the graph attention network and orange marks Newton–Raphson.": "Cada punto representa el tiempo de una muestra. El azul corresponde a la red de atención sobre grafos y el naranja a Newton–Raphson.",
    "Assessing the Energy Impact and Carbon Footprint of AI Model Training: A Case Study Using GPU Servers": "Impacto energético y huella de carbono del entrenamiento de modelos de IA en servidores con GPU",
    "This work was presented at the XV Latin American Congress on Generation and Transmission of Electrical Energy (CLAGTEE 2024).": "Este trabajo fue presentado en el XV Congreso Latinoamericano de Generación y Transmisión de Energía Eléctrica (CLAGTEE 2024).",
    "We monitored two NVIDIA H100 GPUs at PUCV for a week and matched their power use to the carbon intensity of Chile’s grid. Shading marks the period from 6 pm to 3 am.": "Durante una semana monitoreamos dos GPU NVIDIA H100 en la PUCV. Relacionamos su consumo con la intensidad de carbono de la red eléctrica chilena. La franja sombreada abarca de las 18:00 a las 03:00.",
    "The GPUs used 40.81 kWh over the week, with estimated emissions of 9.52 kg CO₂e.": "Las GPU consumieron 40,81 kWh en una semana, con emisiones estimadas de 9,52 kg de CO₂e.",
    "Full paper (PDF)": "Artículo completo (PDF)",
    "GPU emissions, generation mix and marginal cost": "Emisiones de las GPU, matriz de generación y costo marginal",
    "PUCV server and GPUs": "Servidor y GPU de la PUCV",
    "Monitoring workflow": "Proceso de monitoreo",
    "Symmetry-Enhanced AI: Improving Mine Waste Storage Facilities Detection and Segmentation for Simplified Physical Stability Assessment in Chile": "IA con simetrías para mejorar la detección y segmentación de depósitos de residuos mineros y evaluar su estabilidad física en Chile",
    "This work was presented at the Latin American Meeting in Artificial Intelligence (KHIPU 2025).": "Este trabajo fue presentado en el Encuentro Latinoamericano de Inteligencia Artificial (KHIPU 2025).",
    "Tailings facilities vary in shape, color and orientation. We rotated each Sentinel-2 image together with its mask to teach the model how the boundary should move.": "Los depósitos de relaves varían en forma, color y orientación. Rotamos cada imagen de Sentinel-2 junto con su máscara para que el modelo aprendiera cómo cambian los límites del depósito al girar la imagen.",
    "In the KHIPU experiment, rotation augmentation increased segmentation mean average precision from 0.555 to 0.922.": "En el experimento de KHIPU, el aumento de datos mediante rotaciones elevó la precisión media de segmentación (mAP) de 0,555 a 0,922.",
    "Latin American Meeting in Artificial Intelligence": "Encuentro Latinoamericano de Inteligencia Artificial",
    "Poster 131 abstract": "Resumen del póster 131",
    "Sentinel-2 · four sites": "Sentinel-2 · Cuatro sitios",
    "Mine waste segmentation": "Segmentación de residuos mineros",
    "Segmentation results · IoU 0.50–0.95": "Segmentación · IoU 0,50–0,95",
    "Training": "Entrenamiento",
    "Without rotations": "Sin rotaciones",
    "0.555": "0,555",
    "0.461": "0,461",
    "With rotations": "Con rotaciones",
    "0.922": "0,922",
    "0.668": "0,668",
    "Simplified Physical Stability Assessment of Chilean Mine Waste Storage Facilities Using GIS and AI: Application in the Antofagasta Region": "Evaluación simplificada de la estabilidad física de depósitos de residuos mineros en Chile mediante SIG e IA. Aplicación en la Región de Antofagasta",
    "This work is part of my master’s thesis.": "Este trabajo forma parte de mi tesis de magíster.",
    "I used Sentinel-2 imagery to map waste rock and leaching waste deposits. I then combined their outlines with six GIS layers to assess physical stability and set inspection priorities.": "Usé imágenes de Sentinel-2 para cartografiar botaderos de estériles y depósitos de ripios de lixiviación. Combiné sus contornos con seis capas de información geográfica para evaluar su estabilidad física y priorizar las inspecciones.",
    "Of the 124 deposits we assessed in Antofagasta, 105 received moderate inspection priority. Only one, a leaching waste deposit, received high priority.": "De los 124 depósitos evaluados en Antofagasta, 105 recibieron prioridad moderada de inspección. Solo un depósito de ripios de lixiviación recibió prioridad alta.",
    "Fig. 8 · Physical stability assessment workflow": "Fig. 8 · Evaluación de la estabilidad física",
    "Four matrices score foundation conditions, deposit geometry, material properties and regional hazards. Their combined score guides inspection priorities.": "Cuatro matrices evalúan la fundación, la geometría del depósito, las propiedades del material y las amenazas regionales. El puntaje conjunto orienta la prioridad de inspección.",
    "Waste rock dumps (WRD)": "Estériles (WRD)",
    "Leaching waste dumps (LWD)": "Ripios de lixiviación (LWD)",
    "Table 7 · Inspection priority": "Tabla 7 · Prioridad de inspección",
    "Priority": "Prioridad",
    "Low": "Baja",
    "Moderate": "Media",
    "High": "Alta",
    "Symmetry-Enhanced AI and GIS Framework Using Open Data for Simplified Physical Stability Assessment of Tailings Storage Facilities in Chile": "Marco de IA y SIG basado en simetrías y datos abiertos para la evaluación simplificada de la estabilidad física de depósitos de relaves en Chile",
    "This work was published in the IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (IEEE JSTARS).": "Este trabajo fue publicado en la revista IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (IEEE JSTARS).",
    "We used Sentinel-2 imagery to map tailings facilities in Chile. We combined these maps with GIS layers and the national inventory to identify which sites to inspect first.": "Usamos imágenes de Sentinel-2 para cartografiar depósitos de relaves en Chile. Combinamos estos mapas con capas de información geográfica y el catastro nacional para definir qué depósitos inspeccionar primero.",
    "The red outlines extend 1 km beyond each purple mask to capture nearby features such as faults.": "Los contornos rojos se extienden 1 km más allá de cada máscara morada para incluir elementos cercanos, como fallas geológicas.",
    "Read paper": "Leer artículo",
    "Fig. 4 · Tailings stability assessment": "Fig. 4 · Estabilidad de depósitos de relaves",
    "Fig. 9 · Detection results": "Fig. 9 · Resultados de detección",
    "Fig. 11 · 1 km buffers": "Fig. 11 · Zonas de 1 km",
    "A Physics-AI Framework for Video-Assisted Electric Potential Mapping Using 2D FEM: A Tesla Coil Case Study": "Mapeo del potencial eléctrico asistido por video mediante física, IA y elementos finitos en 2D. Caso de estudio de una bobina de Tesla",
    "This work was presented at the XVI Latin American Congress on Electricity Generation and Transmission (CLAGTEE 2026).": "Este trabajo fue presentado en el XVI Congreso Latinoamericano de Generación y Transmisión de Energía Eléctrica (CLAGTEE 2026).",
    "We estimated electric potential from the geometry of a Tesla coil and a metal ruler. We then tested whether visual features from DINOv3 or I-JEPA could improve that estimate.": "Estimamos el potencial eléctrico a partir de la geometría de una bobina de Tesla y una regla metálica. Luego evaluamos si las características visuales extraídas con DINOv3 o I-JEPA mejoraban la estimación.",
    "Across 92 video frames, the physical adapter matched the finite element simulations most closely. Its mean absolute error was 0.0182 LED-equivalent volts.": "En 92 fotogramas, el adaptador físico fue el que más se acercó a las simulaciones por elementos finitos. Su error absoluto medio fue de 0,0182 voltios equivalentes de LED.",
    "Abstract (PDF)": "Resumen (PDF)",
    "Fig. 12 · Physical and visual residual adapters": "Fig. 12 · Adaptadores residuales físicos y visuales",
    "Discharge": "Descarga",
    "Field strength": "Intensidad",
    "Potential": "Potencial",
    "Field lines": "Líneas de campo",
    "LED calibration and fit": "Calibración y ajuste de LED",
    "LED-equivalent volts": "Voltios equivalentes de LED",
    "Adapter": "Adaptador",
    "Test MAE": "MAE de prueba",
    "Physical": "Físico",
    "0.0182": "0,0182",
    "0.0212": "0,0212",
    "0.0186": "0,0186",
    "Ongoing Doctoral Research": "Investigación doctoral en curso",
    "This work is part of my doctoral research proposal.": "Este trabajo forma parte de mi propuesta doctoral.",
    "I study how energy-based models can help assess the physical stability of mine waste facilities in Chile. I examine how these models learn relationships across different data sources and modalities.": "Estudio cómo los modelos basados en energía pueden ayudar a evaluar la estabilidad física de los depósitos de residuos mineros en Chile. Investigo cómo estos modelos aprenden relaciones entre datos de diversas fuentes y modalidades.",
    "For cases A and B, I vary one input at a time and hold the others fixed. Each curve traces how the two model outputs change together.": "En los casos A y B, varío una entrada a la vez y mantengo las demás constantes. Cada curva muestra cómo cambian en conjunto las dos salidas del modelo.",
    "Prediction trajectories · Cases A and B": "Trayectorias de predicción · Casos A y B",
    "Each curve varies one input at a time. Both outputs are scaled to the range 0–1. Dashed lines mark category boundaries.": "Cada curva se obtiene al variar una sola entrada. Ambas salidas se escalan de 0 a 1. Las líneas discontinuas indican los límites entre categorías.",
    "Representation space": "Espacio de representaciones",
    "Each point represents one case. The shaded contours show where model outputs cluster. Both axes use the same 0–1 scale as the trajectories.": "Cada punto representa un caso. Las curvas de nivel muestran dónde se agrupan las salidas del modelo. Ambos ejes usan la misma escala de 0 a 1 que las trayectorias.",
    "Energy landscape": "Paisaje energético",
    "Illustrative energy surface": "Superficie de energía ilustrativa",
    "Path 1": "Ruta 1",
    "Path 2": "Ruta 2",
    "Peer-reviewed publications": "Publicaciones con revisión por pares",
    "Thermal Face Recognition from Synthetic Data: FLUX.1 Kontext Image-to-Image Adaptation and Cross-Sensor Evaluation": "Reconocimiento facial térmico a partir de datos sintéticos mediante adaptación de imagen a imagen con FLUX.1 Kontext y evaluación entre sensores",
    "G. Hermosilla, A. Jara, G. Olmos, L. Soto, and": "G. Hermosilla, A. Jara, G. Olmos, L. Soto y",
    "Symmetry-enhanced AI and GIS framework using open data for simplified physical stability assessment of tailings storage facilities in Chile": "Marco de IA y SIG basado en simetrías y datos abiertos para la evaluación simplificada de la estabilidad física de depósitos de relaves en Chile",
    ", G. Villavicencio, G. Hermosilla, V. Minatogawa, J. Rojas-Vivanco, M. Silva, G. Olmos, and P. Breul": ", G. Villavicencio, G. Hermosilla, V. Minatogawa, J. Rojas-Vivanco, M. Silva, G. Olmos y P. Breul",
    "AsyncMultiQuery TSF-RAG: Improving retrieval robustness in Spanish technical reports for tailings storage facility physical stability evaluation": "AsyncMultiQuery TSF-RAG para una recuperación de información más robusta en informes técnicos en español sobre la estabilidad física de depósitos de relaves",
    ", M. Silva, V. Minatogawa, and P. Breul": ", M. Silva, V. Minatogawa y P. Breul",
    "· vol. 332, article 133465 · 2026": "· vol. 332, artículo 133465 · 2026",
    "Automated detection of Chilean mine waste storage facilities using advanced deep learning models and Sentinel-2 satellite imagery": "Detección automatizada de depósitos de residuos mineros en Chile mediante modelos avanzados de aprendizaje profundo e imágenes satelitales de Sentinel-2",
    ", P. Breul, and V. Aprigliano": ", P. Breul y V. Aprigliano",
    "Simplified physical stability assessment of Chilean mine waste storage facilities using GIS and AI: Application in the Antofagasta region": "Evaluación simplificada de la estabilidad física de depósitos de residuos mineros en Chile mediante SIG e IA. Aplicación en la Región de Antofagasta",
    ", V. Aprigliano, M. Silva, J. C. Quezada, P. Breul, V. Minatogawa, and J. Morales": ", V. Aprigliano, M. Silva, J. C. Quezada, P. Breul, V. Minatogawa y J. Morales",
    "Research projects and visits": "Proyectos y estancias de investigación",
    "Feb–Jul 2027": "Feb–jul 2027",
    "Visiting PhD Researcher": "Investigador doctoral visitante",
    "Upcoming": "Próximamente",
    "Institut Pascal · Université Clermont Auvergne · France": "Institut Pascal · Université Clermont Auvergne · Francia",
    "I will work with Prof. Pierre Breul on using satellite imagery and machine learning to assess the physical stability of tailings storage facilities.": "Trabajaré con el profesor Pierre Breul en la evaluación de la estabilidad física de depósitos de relaves mediante imágenes satelitales y aprendizaje automático.",
    "2026–Present": "2026–actualidad",
    "Research Assistant": "Asistente de investigación",
    "DI-PUCV Interdisciplinary Grant · PUCV": "Proyecto Interdisciplinario DI-PUCV · PUCV",
    "Explainable artificial intelligence to estimate the probability of incidents in Chilean tailings storage facilities during seismic events.": "Inteligencia artificial explicable para estimar la probabilidad de incidentes en depósitos de relaves de Chile durante eventos sísmicos.",
    "2024–Present": "2024–actualidad",
    "Project Engineer": "Ingeniero de proyecto",
    "ANID / Fondecyt Regular Grant 1240573 · PUCV": "ANID / Proyecto Fondecyt Regular 1240573 · PUCV",
    "AI-Minesafe: Safety in Mining Waste Management Through Artificial Intelligence.": "AI-Minesafe · Seguridad en la gestión de residuos mineros mediante inteligencia artificial.",
    "DI-PUCV Centenary & Interdisciplinary Grants · PUCV": "Proyectos Centenario e Interdisciplinario DI-PUCV · PUCV",
    "Research on the physical stability of tailings storage facilities using open-source data.": "Investigación sobre la estabilidad física de depósitos de relaves a partir de datos abiertos.",
    "ANID / Fondecyt Regular Grant 1211968 · University of Chile": "ANID / Proyecto Fondecyt Regular 1211968 · Universidad de Chile",
    "Energy Center, FCFM. Decentralized solutions in energy system planning.": "Centro de Energía, FCFM. Soluciones descentralizadas para la planificación de sistemas energéticos.",
    "AI Engineer": "Ingeniero en inteligencia artificial",
    "CORFO / ITP Grant 24ITP-I-273138 · SERNAGEOMIN": "CORFO / Proyecto ITP 24ITP-I-273138 · SERNAGEOMIN",
    "National Observatory of Geological and Mining Hazards.": "Observatorio Nacional de Peligros Geológicos y Mineros.",
    "2025–Present": "2025–actualidad",
    "Ph.D. in Electrical Engineering": "Doctorado en Ingeniería Eléctrica",
    "Thesis:": "Tesis:",
    "Simplified Physical Stability Assessment of Chilean Mine Waste Storage Facilities Using GIS and AI: Application in the Antofagasta Region.": "Evaluación simplificada de la estabilidad física de depósitos de residuos mineros en Chile mediante SIG e IA. Aplicación en la Región de Antofagasta.",
    "Advisors:": "Profesores guía:",
    "Dr. Gabriel Hermosilla and Dr. Gabriel Villavicencio.": "Dr. Gabriel Hermosilla y Dr. Gabriel Villavicencio.",
    "B.Sc. & Professional Degree · Pontificia Universidad Católica de Valparaíso": "Licenciatura y título profesional · Pontificia Universidad Católica de Valparaíso",
    "Topological study and application of neural networks associated with the graph of a power system.": "Estudio topológico y aplicación de redes neuronales asociadas al grafo de un sistema eléctrico de potencia.",
    "Dr. Gabriel Hermosilla and Dr. Héctor Vargas.": "Dr. Gabriel Hermosilla y Dr. Héctor Vargas.",
    "Open-source tools": "Herramientas de código abierto",
    "2026 · Education": "2026 · Docencia",
    "Interactive Maxwell Equations Simulator": "Simulador interactivo de las ecuaciones de Maxwell",
    "A pedagogical web application to simulate electromagnetic fields in real time for Circuit Theory I.": "Aplicación web para simular campos electromagnéticos en tiempo real en el curso de Teoría de Circuitos I.",
    "Launch simulator ↗": "Abrir simulador ↗",
    "Source code": "Código fuente",
    "2026 · Research": "2026 · Investigación",
    "2D Maxwell Solver FEM": "Solución de las ecuaciones de Maxwell en 2D mediante elementos finitos",
    "A Python finite element method solver for two-dimensional electromagnetic problems and self-supervised learning research.": "Herramienta en Python que utiliza el método de los elementos finitos para resolver problemas electromagnéticos bidimensionales e investigar el aprendizaje autosupervisado.",
    "View repository ↗": "Ver repositorio ↗",
    "Teaching & technical experience": "Docencia y experiencia técnica",
    "Lead Instructor · Circuit Theory I": "Profesor a cargo · Teoría de Circuitos I",
    "PUCV · School of Electrical Engineering": "PUCV · Escuela de Ingeniería Eléctrica",
    "Lead instructor for the undergraduate course.": "Responsable de la asignatura de pregrado.",
    "Teaching Assistant · AI Outreach Program v2.0": "Ayudante · Programa de divulgación de IA v2.0",
    "Bringing artificial intelligence closer to schools and universities.": "Acercando la inteligencia artificial a colegios y universidades.",
    "Teaching Assistant · Signals and Systems": "Ayudante · Señales y Sistemas",
    "Undergraduate course assistant for Dr. Sebastián Fingerhuth and Dr. Mauricio Rodríguez.": "Ayudante del curso de pregrado impartido por el Dr. Sebastián Fingerhuth y el Dr. Mauricio Rodríguez.",
    "Graduate Intern": "Pasante de posgrado",
    "Configured and managed Slurm workloads on high-capacity servers equipped with NVIDIA H100 GPUs for deep learning applications.": "Configuré y administré cargas de trabajo con Slurm en servidores con GPU NVIDIA H100 para aplicaciones de aprendizaje profundo.",
    "Conferences & presentations": "Congresos y presentaciones",
    "XVI Latin American Congress on Electricity Generation and Transmission · Santiago, Chile": "XVI Congreso Latinoamericano de Generación y Transmisión de Energía Eléctrica · Santiago, Chile",
    "Oral presentation of “A Physics-AI Framework for Video-Assisted Electric Potential Mapping Using 2D FEM: A Tesla Coil Case Study”.": "Presentación oral de «Mapeo del potencial eléctrico asistido por video mediante física, IA y elementos finitos en 2D. Caso de estudio de una bobina de Tesla».",
    "CLAGTEE 2026 Book of Abstracts, CIE-10, p. 121.": "Libro de resúmenes de CLAGTEE 2026, CIE-10, p. 121.",
    "Poster: “Symmetry-Enhanced AI: Improving Mine Waste Storage Facilities Detection and Segmentation for Simplified Physical Stability Assessment in Chile”.": "Póster «IA con simetrías para mejorar la detección y segmentación de depósitos de residuos mineros y evaluar su estabilidad física en Chile».",
    "XV Latin American Congress on Generation and Transmission of Electrical Energy": "XV Congreso Latinoamericano de Generación y Transmisión de Energía Eléctrica",
    "Speaker & abstract: “Assessing the Energy Impact and Carbon Footprint of AI Model Training: A Case Study Using GPU Servers”.": "Ponencia y resumen de «Impacto energético y huella de carbono del entrenamiento de modelos de IA en servidores con GPU».",
    "Book of Abstracts and Proceedings of CLAGTEE 2024, vol. 15, no. 071, p. 54.": "Libro de resúmenes y actas de CLAGTEE 2024, vol. 15, n.º 071, p. 54.",
    "Poster: “Supervised Learning for Power Flow with Graph Transformer Network Architecture”.": "Póster «Aprendizaje supervisado para el flujo de potencia con una arquitectura de transformadores de grafos».",
    "42nd International Conference of the Chilean Computer Science Society": "42.ª Conferencia Internacional de la Sociedad Chilena de Ciencia de la Computación",
    "Speaker: “Comparing Graph Neural Network and Newton-Raphson for Power Flow”.": "Ponencia «Comparación de una red neuronal de grafos y el método de Newton–Raphson para el cálculo del flujo de potencia».",
    "Honors & awards": "Distinciones y premios",
    "PUCV Doctoral Scholarship": "Beca de doctorado PUCV",
    "Full tuition and living stipend fellowship for Ph.D. studies in Electrical Engineering.": "Beca de arancel completo y manutención para el Doctorado en Ingeniería Eléctrica.",
    "PUCV Master’s Scholarship": "Beca de magíster PUCV",
    "Full tuition waiver fellowship for M.Sc. studies in Electrical Engineering.": "Exención total del arancel del Magíster en Ingeniería Eléctrica.",
    "1st Place · EVIC Poster Competition": "Primer lugar · Concurso de pósteres EVIC",
    "“Supervised Learning for Power Flow with Graph Transformer Networks”.": "«Aprendizaje supervisado para el flujo de potencia con transformadores de grafos».",
    "Mar 2012": "Mar 2012",
    "Academic Excellence Scholarship (BEA)": "Beca de Excelencia Académica (BEA)",
    "Chilean Ministry of Education. Awarded for ranking in the top 10% of the graduating class.": "Ministerio de Educación de Chile. Otorgada por pertenecer al 10 % de mejores promedios de la promoción.",
    "Certifications & training": "Certificaciones y formación complementaria",
    "2025 · Summer School 2025": "2025 · Escuela de verano",
    "2024 · PLP Modeling and Data Analysis": "2024 · Modelación y análisis de datos con PLP",
    "— Energy Center, University of Chile": "— Centro de Energía, Universidad de Chile",
    "2023 · Deep Learning Specialization": "2023 · Especialización en aprendizaje profundo",
    "2023 · Machine Learning Specialization": "2023 · Especialización en aprendizaje automático",
    "2023 · Mathematics for Machine Learning and Data Science": "2023 · Matemáticas para el aprendizaje automático y la ciencia de datos",
    "Back to top ↑": "Volver arriba ↑",
    "Waste\nrock": "Estériles",
    "Leaching\nwaste": "Ripios",
    "Giovanni Cocca-Guardia, home": "Giovanni Cocca-Guardia, inicio",
    "Main navigation": "Navegación principal",
    "Research topics": "Temas de investigación",
    "Portrait of Giovanni Cocca-Guardia": "Retrato de Giovanni Cocca-Guardia",
    "carousel": "Carrusel",
    "Previous milestone": "Hito anterior",
    "Next milestone": "Hito siguiente",
    "Research milestones": "Hitos de investigación",
    "Oct 2023, SCCC, Talk. Comparing Graph Neural Network and Newton-Raphson for Power Flow": "Oct 2023, SCCC, ponencia. Comparación de una red neuronal de grafos y el método de Newton–Raphson para el cálculo del flujo de potencia",
    "Dec 2023, EVIC, Poster. Supervised Learning for Power Flow with Graph Transformer Network Architecture": "Dic 2023, EVIC, póster. Aprendizaje supervisado para el flujo de potencia con una arquitectura de transformadores de grafos",
    "2024, Undergraduate, Professional degree. Topological study and application of neural networks associated with the graph of a power system": "2024, Pregrado, título profesional. Estudio topológico y aplicación de redes neuronales asociadas al grafo de un sistema eléctrico de potencia",
    "Nov 2024, CLAGTEE, Talk. Assessing the Energy Impact and Carbon Footprint of AI Model Training: A Case Study Using GPU Servers": "Nov 2024, CLAGTEE, ponencia. Impacto energético y huella de carbono del entrenamiento de modelos de IA en servidores con GPU",
    "Mar 2025, KHIPU, Poster. Symmetry-Enhanced AI: Improving Mine Waste Storage Facilities Detection and Segmentation for Simplified Physical Stability Assessment in Chile": "Mar 2025, KHIPU, póster. IA con simetrías para mejorar la detección y segmentación de depósitos de residuos mineros y evaluar su estabilidad física en Chile",
    "Jul 2025, Master’s, Master’s degree. Simplified Physical Stability Assessment of Chilean Mine Waste Storage Facilities Using GIS and AI: Application in the Antofagasta Region": "Jul 2025, Magíster, grado académico. Evaluación simplificada de la estabilidad física de depósitos de residuos mineros en Chile mediante SIG e IA. Aplicación en la Región de Antofagasta",
    "20 Jul 2026, IEEE JSTARS, Paper. Symmetry-Enhanced AI and GIS Framework Using Open Data for Simplified Physical Stability Assessment of Tailings Storage Facilities in Chile": "20 jul 2026, IEEE JSTARS, artículo. Marco de IA y SIG basado en simetrías y datos abiertos para la evaluación simplificada de la estabilidad física de depósitos de relaves en Chile",
    "Oct 2026, CLAGTEE, Talk. A Physics-AI Framework for Video-Assisted Electric Potential Mapping Using 2D FEM: A Tesla Coil Case Study": "Oct 2026, CLAGTEE, ponencia. Mapeo del potencial eléctrico asistido por video mediante física, IA y elementos finitos en 2D. Caso de estudio de una bobina de Tesla",
    "Dec 2026, PhD Candidate, Doctoral candidacy. Ongoing Doctoral Research": "Dic 2026, candidatura doctoral. Investigación doctoral en curso",
    "Conference details · SCCC 2023 (opens in a new tab)": "Ver conferencia · SCCC 2023 (se abre en una pestaña nueva)",
    "CIGRE high-voltage transmission network in a single-line diagram.": "Diagrama unilineal de la red de transmisión de alta tensión de CIGRE.",
    "The equivalent graph represents buses as nodes and branches as edges.": "El grafo equivalente representa las barras como nodos y las ramas como aristas.",
    "Follow-up study, figure 10. Graph transformer and Newton–Raphson estimates nearly overlap for this high-voltage test case.": "Figura 10 del estudio posterior. Las estimaciones del transformador de grafos y las de Newton–Raphson casi coinciden en este caso de alta tensión.",
    "Poster award · EVIC 2023 (opens in a new tab)": "Ver premiación · EVIC 2023 (se abre en una pestaña nueva)",
    "Two-bus circuit, input graph, graph transformer layers, attention and voltage predictions from the EVIC poster.": "Póster de EVIC con un circuito de dos barras, el grafo de entrada, las capas del transformador de grafos, la atención y las predicciones de tensión.",
    "Training, validation and test results. On the test set the root mean square errors were 0.421 kV and 1.118 degrees.": "Resultados de entrenamiento, validación y prueba. En la prueba, las raíces del error cuadrático medio fueron 0,421 kV y 1,118 grados.",
    "Newton–Raphson took 15.34 ms on average and the transformer took 2.11 ms.": "Newton–Raphson tardó en promedio 15,34 ms y el transformador, 2,11 ms.",
    "The map locates generators and buses with and without loads on the IEEE 39-bus test system.": "El mapa ubica los generadores y las barras con y sin carga en el sistema de prueba IEEE de 39 barras.",
    "The same network as a bidirectional graph. Numbered nodes represent buses and the lines show connections.": "La misma red como grafo bidireccional. Los nodos numerados representan barras y las líneas muestran las conexiones.",
    "Two graph attention layers process bus and branch features. Separate outputs estimate voltage magnitude and phase angle at each bus.": "Dos capas de atención procesan los atributos de las barras y las ramas. Dos salidas estiman la magnitud y el ángulo de fase de la tensión en cada barra.",
    "Six views of the same network as active power changes from −1.0 to −3.5 with reactive power fixed at −0.1. Node colors indicate voltage and edge colors indicate line loading.": "Seis vistas de la red al variar la potencia activa de −1,0 a −3,5 con la reactiva fija en −0,1. Los colores de los nodos indican la tensión y los de las aristas, la carga de las líneas.",
    "Execution time in milliseconds for each test sample. The graph attention network averaged 10.6 milliseconds and Newton–Raphson averaged 14.4 milliseconds.": "Tiempos de cálculo por muestra de prueba. La red de atención sobre grafos tardó en promedio 10,6 ms y Newton–Raphson, 14,4 ms.",
    "Full paper (PDF) · CLAGTEE 2024 (opens in a new tab)": "Artículo completo en PDF · CLAGTEE 2024 (se abre en una pestaña nueva)",
    "Three time series comparing the carbon footprint, electricity generation by source and marginal cost in Valparaíso.": "Tres series temporales comparan la huella de carbono, la generación eléctrica por fuente y el costo marginal en Valparaíso.",
    "The EIE server and two NVIDIA H100 80 GB GPUs.": "Servidor de la EIE y dos GPU NVIDIA H100 de 80 GB.",
    "GPU power logs and grid data are combined to estimate the carbon footprint.": "Los registros de potencia de las GPU se combinan con datos de la red eléctrica para estimar la huella de carbono.",
    "Poster 131 abstract · KHIPU 2025 (opens in a new tab)": "Resumen del póster 131 · KHIPU 2025 (se abre en una pestaña nueva)",
    "A dark tailings surface bounded by pale embankments": "Superficie oscura de relaves delimitada por muros de color claro",
    "A pale deposit surrounded by desert terrain": "Depósito de color claro rodeado de terreno desértico",
    "A site with contrasting light and dark areas": "Sitio con zonas claras y oscuras que contrastan entre sí",
    "Several mine facilities in a single satellite scene": "Varias instalaciones mineras en una misma imagen satelital",
    "Frame from the SERNAGEOMIN demonstration. Colored masks mark tailings, leach residues and waste rock.": "Fotograma de la demostración de SERNAGEOMIN. Las máscaras de colores identifican relaves, ripios de lixiviación y estériles.",
    "Satellite imagery, segmentation, GIS layers and four scoring matrices lead to a physical stability index and an inspection priority for each mine waste deposit.": "Las imágenes satelitales, la segmentación, las capas SIG y cuatro matrices de puntuación permiten calcular un índice de estabilidad física y asignar una prioridad de inspección a cada depósito.",
    "Satellite image of the Chuquicamata study area before segmentation.": "Imagen satelital del área de estudio de Chuquicamata antes de la segmentación.",
    "Six deposits segmented from the same image. Yellow marks waste rock dumps and green marks leaching waste dumps.": "Seis depósitos segmentados en la misma imagen. El amarillo identifica botaderos de estériles y el verde, depósitos de ripios de lixiviación.",
    "Read paper · IEEE JSTARS 2026 (opens in a new tab)": "Leer artículo · IEEE JSTARS 2026 (se abre en una pestaña nueva)",
    "Sentinel-2 images feed detection, segmentation and classification models. GIS layers and the Chilean inventory inform inspection priorities. Specialists provide reference data, and a language model explains results and drafts reports.": "Los modelos detectan, segmentan y clasifican depósitos en imágenes de Sentinel-2. Las capas SIG y el catastro chileno orientan la prioridad de inspección. Los especialistas aportan datos de referencia y un modelo de lenguaje explica los resultados y redacta informes.",
    "Figure 9. True positives, false positives and false negatives for small, medium and large facilities.": "Figura 9. Verdaderos positivos, falsos positivos y falsos negativos en instalaciones pequeñas, medianas y grandes.",
    "Figure 11. Two examples with highlighted masks in purple and buffer zones in red.": "Figura 11. Dos ejemplos con máscaras moradas y zonas de influencia en rojo.",
    "Abstract (PDF) · CLAGTEE 2026 (opens in a new tab)": "Resumen en PDF · CLAGTEE 2026 (se abre en una pestaña nueva)",
    "Slide 22, Section 4.5. The physical adapter predicts normalized potential from geometry and a cached FEM solution. Frozen DINOv3 and I-JEPA encoders provide visual corrections. The diagrams illustrate FEM supervision and signed residuals.": "Diapositiva 22, sección 4.5. El adaptador físico predice el potencial normalizado a partir de la geometría y una solución de elementos finitos precalculada. Los codificadores DINOv3 e I-JEPA con pesos fijos aportan correcciones visuales. Los diagramas muestran la supervisión por elementos finitos y los residuos con signo.",
    "A purple discharge between the coil terminal and a metal ruler in the laboratory.": "Descarga violeta entre el terminal de la bobina y una regla metálica en el laboratorio.",
    "The field is strongest in the gap between the spherical terminal and the metal ruler.": "El campo es más intenso en el espacio entre el terminal esférico y la regla metálica.",
    "Normalized potential around the terminal with a metal ruler nearby.": "Potencial normalizado alrededor del terminal con una regla metálica cercana.",
    "Electric field lines curve toward the ruler beside the terminal.": "Las líneas de campo eléctrico se curvan hacia la regla junto al terminal.",
    "Figure 4a. Finite element contours with five LED activation points.": "Figura 4a. Curvas de nivel obtenidas por elementos finitos con cinco puntos de activación de los LED.",
    "Figure 4b. Predictions for 736 points across 92 frames plotted against the simulation targets.": "Figura 4b. Comparación de las predicciones con los valores simulados para 736 puntos en 92 fotogramas.",
    "The circle marks case A and the diamond marks case B. Three paths show how the two model outputs change as each input varies separately.": "El círculo identifica el caso A y el rombo, el B. Tres trayectorias muestran cómo cambian las dos salidas del modelo al variar cada entrada por separado.",
    "Model outputs on two axes. The circle and diamond identify cases A and B.": "Salidas del modelo en dos ejes. El círculo y el rombo identifican los casos A y B.",
    "A conceptual surface with two valleys. Two paths from a common starting point reach different minima.": "Superficie conceptual con dos valles. Dos trayectorias que parten del mismo punto llegan a mínimos distintos.",
    "Language": "Idioma",
    "Giovanni Cocca-Guardia | Electrical Engineering & AI at PUCV": "Giovanni Cocca-Guardia | Ingeniería Eléctrica e IA en la PUCV",
    "Giovanni Cocca-Guardia is a PhD candidate in Electrical Engineering at PUCV, Chile. Explore his research on machine learning for power grids and remote sensing in mining.": "Giovanni Cocca-Guardia es candidato a Doctor en Ingeniería Eléctrica en la PUCV, Chile. Conoce sus investigaciones sobre aprendizaje automático aplicado a redes eléctricas y teledetección en minería."
  };
  const group = document.querySelector('.language-switch');
  const buttons = group.querySelectorAll('button');
  const bindings = [];
  function bind(original, write) {
    const key = original.trim();
    if (!Object.hasOwn(spanish, key)) return;
    const translated = original.replace(key, () => spanish[key]);
    bindings.push(es => write(es ? translated : original));
  }

  // Bind individual text nodes once. Links, inline formatting, focus and slides stay in place.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('script,style,.mt-count,.mt-status,.mt-playback')) {
      bind(node.data, value => { node.data = value; });
    }
  }
  for (const attribute of ['aria-label', 'aria-roledescription', 'alt', 'title']) {
    for (const el of document.querySelectorAll('[' + attribute + ']')) {
      if (!el.matches('.mp-zoom,.mt-playback')) {
        bind(el.getAttribute(attribute), value => el.setAttribute(attribute, value));
      }
    }
  }
  const title = document.querySelector('meta[property="og:title"]').content;
  bind(title, value => { document.title = value; });
  for (const meta of document.querySelectorAll('meta[name="description"],meta[property^="og:"]')) {
    bind(meta.content, value => { meta.content = value; });
  }
  for (const link of document.querySelectorAll('.pub h3 a')) {
    const original = link.textContent;
    bindings.push(es => es ? link.setAttribute('title', original) : link.removeAttribute('title'));
  }

  function changeLanguage(language) {
    if (language === document.documentElement.lang) return;
    const es = language === 'es';
    const anchor = scrollY > 0 && [...document.querySelectorAll('main > section, footer')]
      .find(section => section.getBoundingClientRect().bottom > 90);
    const top = anchor && anchor.getBoundingClientRect().top;
    document.documentElement.lang = language;
    bindings.forEach(update => update(es));
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    document.dispatchEvent(new Event('site-language-change'));
    if (anchor && top < innerHeight) {
      scrollBy({top: anchor.getBoundingClientRect().top - top, behavior: 'instant'});
    }
  }

  // Only an explicit Spanish link opts in. A plain visit always starts in English.
  group.hidden = false;
  const readLanguage = () => new URL(location.href).searchParams.get('lang') === 'es' ? 'es' : 'en';
  changeLanguage(readLanguage());
  addEventListener('popstate', () => changeLanguage(readLanguage()));
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const language = button.dataset.lang;
      changeLanguage(language);
      if (!/^https?:$/.test(location.protocol)) return;
      const url = new URL(location.href);
      if (language === 'es') url.searchParams.set('lang', 'es');
      else url.searchParams.delete('lang');
      history.replaceState(history.state, '', url);
    });
  }
})();
