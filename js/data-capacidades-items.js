/**
 * Inventario de capacidades a nivel de servicio, laboratorio o línea (Catálogo 2026).
 * Cada capacidad se desprende de la ficha de su nodo en data-capacidades.js (servicios,
 * infraestructura y líneas de capacidad). n = id del nodo. k = tipo. s = sectores o retos.
 */
"use strict";
window.CC_CAP_ITEMS = {
  sectores: {
    agro: "Agro y café", salud: "Salud y biomedicina", manu: "Manufactura, materiales e Industria 4.0",
    tic: "Datos, IA y ciberseguridad", amb: "Ambiente, riesgo y territorio", soc: "Innovación social y educación", emp: "Emprendimiento y empresas de base tecnológica"
  },
  tipos: {
    serv: ["Servicio técnico", "#17839f"], lab: ["Laboratorio y equipos", "#c8892e"], id: ["I+D conjunta", "#6a9a2e"],
    dat: ["Datos y cómputo", "#12294a"], form: ["Formación", "#8a3f8f"], aloj: ["Espacios y alojamiento", "#b5452f"]
  },
  retos: [
    ["Quiero automatizar o modernizar mi planta", { s: "manu", k: "serv" }],
    ["Necesito caracterizar o ensayar un material", { s: "manu", k: "lab" }],
    ["Quiero analizar datos o entrenar inteligencia artificial", { s: "tic" }],
    ["Busco mejorar un producto agrícola o del café", { s: "agro" }],
    ["Desarrollo un dispositivo o solución de salud", { s: "salud" }],
    ["Necesito medir riesgo, clima o ambiente", { s: "amb" }],
    ["Tengo una startup y busco dónde instalarme o prototipar", { s: "emp" }]
  ],
  items: [
    { n: "CAL-08", k: "dat", s: ["tic", "emp"], t: "Alojamiento de cómputo e inteligencia artificial", d: "Datacenter hiperconvergente HPE para alojar servidores, procesar datos y correr modelos de IA." },
    { n: "CAL-08", k: "serv", s: ["tic"], t: "Centro de operaciones de ciberseguridad (SOC)", d: "Monitoreo y servicios de seguridad digital desde el Hub de Ciberseguridad." },
    { n: "CAL-08", k: "form", s: ["tic"], t: "Entrenamiento en ciber range", d: "Escenarios simulados para entrenar equipos en respuesta a incidentes de ciberseguridad." },
    { n: "CAL-08", k: "lab", s: ["tic", "manu"], t: "Laboratorios de Internet de las cosas", d: "Espacios para desarrollar y probar soluciones IoT." },
    { n: "CAL-08", k: "aloj", s: ["emp", "tic"], t: "Coworking tecnológico y alojamiento de empresas", d: "300 puestos de coworking tecnológico para empresas de base tecnológica, en 9.790 m² construidos." },
    { n: "CAL-08", k: "form", s: ["soc"], t: "Aula STEAM", d: "Formación en ciencia, tecnología, ingeniería, artes y matemáticas para niños, jóvenes y docentes." },

    { n: "CAL-01", k: "serv", s: ["manu", "agro", "amb", "salud", "tic"], t: "Asesoría especializada para retos técnicos de empresas", d: "Especialistas de la sede atienden retos técnicos concretos de las empresas." },
    { n: "CAL-01", k: "lab", s: ["manu"], t: "Microscopía electrónica (STEM) y de fuerza atómica", d: "Observación y análisis de la estructura de materiales a escala micro y nanométrica." },
    { n: "CAL-01", k: "lab", s: ["manu", "amb"], t: "Difracción de rayos X y espectroscopía FTIR y UV-visible", d: "Identificación de fases, compuestos y propiedades ópticas de materiales y muestras." },
    { n: "CAL-01", k: "lab", s: ["manu", "agro"], t: "Análisis térmico (TGA y DSC) y dispersión dinámica de luz", d: "Comportamiento térmico de materiales y tamaño de partículas en suspensión." },
    { n: "CAL-01", k: "lab", s: ["manu"], t: "Ensayos mecánicos con máquina universal", d: "Pruebas de tracción, compresión y flexión de materiales y componentes." },
    { n: "CAL-01", k: "lab", s: ["manu"], t: "Recubrimientos por sputtering y medidas electroquímicas", d: "Depósito de películas delgadas por magnetrón y ensayos con potenciostato." },
    { n: "CAL-01", k: "lab", s: ["manu"], t: "Laboratorios remotos de caracterización", d: "Acceso remoto a equipos para caracterizar materiales." },
    { n: "CAL-01", k: "id", s: ["manu", "agro", "amb", "salud", "tic"], t: "Proyectos de desarrollo conjunto", d: "I+D con empresas en materiales, alimentos, medio ambiente, metalmecánica, IA y big data, salud, diseño y biotecnología." },
    { n: "CAL-01", k: "id", s: ["manu", "tic"], t: "Sensores e IoT industrial", d: "Desarrollo de sensores y soluciones de Internet de las cosas para la industria." },

    { n: "CAL-09", k: "serv", s: ["manu"], t: "Ingeniería inversa con escaneo y metrología 3D", d: "Digitalización de piezas con escáneres Revopoint y Artec 3D para rediseñarlas o fabricarlas." },
    { n: "CAL-09", k: "lab", s: ["manu", "emp"], t: "Impresión 3D en filamento y resina", d: "Cinco impresoras FDM y una de resina SLA para prototipos y piezas." },
    { n: "CAL-09", k: "lab", s: ["manu", "emp"], t: "Corte láser y router CNC", d: "Cortadora láser CNC y router CNC para fabricación digital." },
    { n: "CAL-09", k: "serv", s: ["manu", "tic"], t: "Gemelos digitales para validación predictiva", d: "Modelos virtuales de procesos y equipos para validar antes de invertir." },
    { n: "CAL-09", k: "serv", s: ["manu"], t: "Integración de robots industriales", d: "Robots SZGH y ABB: soldadura de seis ejes y paletizado de hasta 180 kg." },
    { n: "CAL-09", k: "serv", s: ["salud", "agro"], t: "Automatización de laboratorios clínicos y de biotecnología", d: "Soluciones para automatizar procesos de laboratorio." },
    { n: "CAL-09", k: "serv", s: ["manu", "tic", "agro"], t: "IoT industrial e IA en el borde para control de calidad", d: "Sensores LoRaWAN y NB-IoT, y modelos de IA que inspeccionan en línea." },
    { n: "CAL-09", k: "form", s: ["manu", "soc"], t: "Formación con realidad virtual y aumentada", d: "Entrenamiento con Oculus, Pico y HoloLens." },
    { n: "CAL-09", k: "serv", s: ["manu", "emp"], t: "Consultoría en Industria 4.0 para pymes", d: "Diagnóstico y ruta de adopción tecnológica para pequeñas y medianas empresas." },
    { n: "CAL-09", k: "lab", s: ["emp", "manu"], t: "Prototipado funcional hasta TRL 5–6", d: "Mesas de prototipado, kits de automatización y banco de calibración para llegar a un prototipo validado." },

    { n: "CAL-02", k: "form", s: ["tic"], t: "Formación en inteligencia artificial, del técnico al doctorado", d: "Seis programas en la primera Facultad de Inteligencia Artificial e Ingenierías del país." },
    { n: "CAL-02", k: "id", s: ["tic"], t: "Investigación aplicada en IA y ciberseguridad", d: "Centro de investigación CI2DT2." },
    { n: "CAL-02", k: "id", s: ["salud", "tic"], t: "Salud digital", d: "Investigación en ciencias de la salud digitales." },
    { n: "CAL-02", k: "id", s: ["agro", "salud"], t: "Biotecnología", d: "Investigación en biotecnología." },
    { n: "CAL-02", k: "dat", s: ["salud"], t: "Datos de salud para investigación", d: "Inventario de datos de salud procesado con BIOS, en alianzas con protocolos de protección de datos." },
    { n: "CAL-02", k: "form", s: ["soc"], t: "Centro de Ciencia Francisco José de Caldas", d: "Apropiación social de la ciencia para públicos de todas las edades." },

    { n: "CAL-03", k: "id", s: ["salud", "manu"], t: "Ingeniería biomédica y prótesis inteligentes", d: "Investigación y desarrollo de dispositivos biomédicos." },
    { n: "CAL-03", k: "id", s: ["manu"], t: "Automatización y robótica", d: "Investigación aplicada en automatización." },
    { n: "CAL-03", k: "serv", s: ["emp", "salud"], t: "Transferencia tecnológica universidad–empresa", d: "Centro CIP-TRIUAM, conectado con el clúster Mantix y con escalamiento de prototipos en FUTURA." },

    { n: "CAL-04", k: "serv", s: ["soc"], t: "Laboratorio y Observatorio de Innovación Social", d: "Soluciones con comunidades y medición de la innovación social." },
    { n: "CAL-04", k: "serv", s: ["soc", "emp"], t: "Innovación educativa, tecnológica y de procesos", d: "Convocatorias abiertas con empresas, sociedad y Estado desde el Centro de Innovación INNEO." },
    { n: "CAL-04", k: "id", s: ["amb"], t: "Teledetección, gestión del riesgo y alertas tempranas", d: "Grupo GIDTA (categoría A1) en sostenibilidad ambiental y riesgo." },
    { n: "CAL-04", k: "id", s: ["agro"], t: "Biotecnología agroindustrial", d: "Investigación aplicada para la agroindustria." },
    { n: "CAL-04", k: "form", s: ["emp", "soc"], t: "Emprendimiento tecnológico de mujeres", d: "Línea propia de INNEO para emprendedoras tecnológicas." },

    { n: "CAL-05", k: "id", s: ["amb"], t: "Desarrollo sostenible y economía circular", d: "Centro CIMAD (grupo A1)." },
    { n: "CAL-05", k: "serv", s: ["soc", "tic"], t: "Bioética, protección de datos y política pública de CTeI", d: "Marco ético y jurídico para proyectos de ciencia y tecnología." },
    { n: "CAL-05", k: "form", s: ["soc"], t: "Posgrados virtuales y humanidades digitales", d: "Doctorados y maestrías virtuales para el país y la diáspora." },

    { n: "CAL-06", k: "dat", s: ["tic", "salud", "agro"], t: "Almacenamiento y procesamiento de datos con supercómputo", d: "Capacidad de supercómputo para datos de investigación." },
    { n: "CAL-06", k: "serv", s: ["tic"], t: "Desarrollo de software científico", d: "Herramientas de software a la medida para proyectos de investigación." },
    { n: "CAL-06", k: "id", s: ["salud", "agro"], t: "Bioinformática: genómica y proteómica", d: "Análisis de datos genéticos y de proteínas." },
    { n: "CAL-06", k: "serv", s: ["tic"], t: "Asesoría en uso e interpretación de datos", d: "Acompañamiento y formación para sacar provecho de los datos." },
    { n: "CAL-06", k: "id", s: ["agro", "amb"], t: "Biotecnología y bioprospección", d: "Proyectos con gobierno, academia e industria." },

    { n: "CAL-07", k: "id", s: ["agro"], t: "Mejoramiento genético y biotecnología del café", d: "Investigación de variedades y biotecnología cafetera." },
    { n: "CAL-07", k: "dat", s: ["agro", "amb"], t: "Series históricas de rendimiento, clima y fitosanidad", d: "Base de datos agrícola de gran valor para entrenar modelos de IA, procesada con BIOS y FUTURA." },
    { n: "CAL-07", k: "serv", s: ["agro"], t: "Trazabilidad de origen y calidad del café", d: "Conocimiento para certificar origen y calidad." },
    { n: "CAL-07", k: "id", s: ["agro"], t: "Bioeconomía cafetera", d: "Nuevos usos y valor agregado de la cadena del café." }
  ]
};
