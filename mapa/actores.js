/* Ecosistema CTeI de Caldas — ubicaciones de referencia (nivel de sede o campus).
   Para corregir una ubicación, cambie lat/lng. Fuente de los textos: Catálogo de Capacidades (caldasciencia.co). */
window.MAPA_ACTORES = {
  actualizado: "2026-12-15",
  tipos: {
    parque:      { es: "Parque científico y tecnológico", en: "Science and technology park", c: "#12294a" },
    universidad: { es: "Universidad",                     en: "University",                  c: "#17839f" },
    centro:      { es: "Centro de investigación",         en: "Research center",             c: "#6a9a2e" },
    lab:         { es: "Laboratorio de prototipado",      en: "Prototyping lab",             c: "#8a3f8f" }
  },
  actores: [
    { id: "futura", s: "FUTURA", tipo: "parque", lat: 5.0446, lng: -75.5128, mun: "Villamaría",
      n: { es: "FUTURA – Parque Científico, Tecnológico y de Innovación", en: "FUTURA – Science, Technology and Innovation Park" },
      d: { es: "Hub tecnológico del departamento: datacenter, ciberseguridad, laboratorios IoT y coworking.", en: "The department's technology hub: data center, cybersecurity, IoT labs and coworking." },
      como: { es: "Desde Manizales por carretera, o en cable aéreo: Línea 2 hasta la estación Villamaría.", en: "From Manizales by road, or by cable car: Line 2 to Villamaría station." },
      web: "https://www.parquefutura.com" },
    { id: "unal", s: "UNAL Palogrande", tipo: "universidad", lat: 5.0557, lng: -75.4917, mun: "Manizales",
      n: { es: "UNAL Manizales – Campus Palogrande", en: "UNAL Manizales – Palogrande Campus" },
      d: { es: "Sede central de la Universidad Nacional en Manizales. Ingeniería, materiales y manufactura avanzada; aquí funciona LAPAIT.", en: "Main site of the National University in Manizales. Engineering, materials and advanced manufacturing; home to LAPAIT." },
      como: { es: "Cable aéreo Línea 3 (estación Universidades), buses urbanos por la Avenida Santander y la Paralela. A pie desde la U. de Caldas y LAPAIT.", en: "Cable car Line 3 (Universidades station) and city buses along Avenida Santander and Avenida Paralela. Walking distance from U. de Caldas and LAPAIT." },
      web: "https://manizales.unal.edu.co" },
    // Ubicación aproximada del campus La Nubia (junto al aeropuerto); confirmar.
    { id: "unalnubia", s: "UNAL La Nubia", tipo: "universidad", lat: 5.0318, lng: -75.4682, mun: "Manizales",
      n: { es: "UNAL Manizales – Campus La Nubia", en: "UNAL Manizales – La Nubia Campus" },
      d: { es: "Segundo campus de la Universidad Nacional en Manizales, junto al aeropuerto La Nubia. Laboratorios de ingeniería química, eléctrica, electrónica y estructuras, y zona deportiva.", en: "The National University's second campus in Manizales, next to La Nubia Airport. Chemical, electrical, electronic and structural engineering labs, and sports grounds." },
      como: { es: "Por la vía al Magdalena (sector La Enea – La Nubia): buses urbanos con destino La Nubia o taxi.", en: "Via the road to Magdalena (La Enea – La Nubia area): city buses to La Nubia or taxi." },
      web: "https://manizales.unal.edu.co" },
    { id: "lapait", s: "LAPAIT", tipo: "lab", lat: 5.0549, lng: -75.4903, mun: "Manizales",
      n: { es: "LAPAIT – Laboratorio de Prototipado (UNAL)", en: "LAPAIT – Prototyping Lab (UNAL)" },
      d: { es: "Museo Interactivo Samoga, campus Palogrande. Robótica, IoT, gemelos digitales y fabricación digital.", en: "Samoga Interactive Museum, Palogrande campus. Robotics, IoT, digital twins and digital fabrication." },
      como: { es: "Dentro del campus Palogrande: cable aéreo Línea 3 (estación Universidades) o buses por la Avenida Santander.", en: "Inside the Palogrande campus: cable car Line 3 (Universidades station) or buses along Avenida Santander." },
      web: "https://app-portafolio-self.vercel.app/" },
    { id: "ucaldas", s: "U. de Caldas", tipo: "universidad", lat: 5.05611, lng: -75.49278, mun: "Manizales",
      n: { es: "Universidad de Caldas", en: "University of Caldas" },
      d: { es: "Sede central, Calle 65 #26-10. Inteligencia artificial, salud, ciencias agropecuarias y biodiversidad.", en: "Main campus, Calle 65 #26-10. Artificial intelligence, health, agricultural sciences and biodiversity." },
      como: { es: "Cable aéreo Línea 3 (estación Universidades) y buses urbanos. A pie desde la UNAL Palogrande.", en: "Cable car Line 3 (Universidades station) and city buses. Walking distance from UNAL Palogrande." },
      web: "https://www.ucaldas.edu.co" },
    { id: "ucm", s: "UCM · INNEO", tipo: "universidad", lat: 5.0597, lng: -75.4879, mun: "Manizales",
      n: { es: "Universidad Católica de Manizales y Centro INNEO", en: "Catholic University of Manizales and INNEO Center" },
      d: { es: "Carrera 23 #60-63. Biotecnología con enfoque social y el Centro de Innovación INNEO.", en: "Carrera 23 #60-63. Biotechnology with a social focus and the INNEO Innovation Center." },
      como: { es: "Sobre el corredor de la Avenida Santander, cerca de la estación El Cable (Línea 3); buses urbanos.", en: "On the Avenida Santander corridor, near El Cable station (Line 3); city buses." },
      web: "https://www.ucm.edu.co" },
    { id: "uam", s: "UAM", tipo: "universidad", lat: 5.0679, lng: -75.5062, mun: "Manizales",
      n: { es: "Universidad Autónoma de Manizales (UAM)", en: "Autonomous University of Manizales (UAM)" },
      d: { es: "Funciona en la antigua Estación del Ferrocarril. Ingeniería biomédica, salud y diseño.", en: "Housed in the old railway station. Biomedical engineering, health and design." },
      como: { es: "Cerca del centro de Manizales: buses urbanos, taxi o cable aéreo Línea 1 (estación Fundadores).", en: "Close to downtown Manizales: city buses, taxi or cable car Line 1 (Fundadores station)." },
      web: "https://www.autonoma.edu.co" },
    { id: "umanizales", s: "U. de Manizales", tipo: "universidad", lat: 5.0651, lng: -75.5091, mun: "Manizales",
      n: { es: "Universidad de Manizales", en: "University of Manizales" },
      d: { es: "Carrera 9 #19-03, Campohermoso. Sostenibilidad, ambiente y ciencias sociales.", en: "Carrera 9 #19-03, Campohermoso. Sustainability, environment and social sciences." },
      como: { es: "Cerca del centro de Manizales: buses urbanos, taxi o cable aéreo Línea 1 (estación Fundadores).", en: "Close to downtown Manizales: city buses, taxi or cable car Line 1 (Fundadores station)." },
      web: "https://umanizales.edu.co" },
    { id: "bios", s: "BIOS", tipo: "centro", lat: 5.0613, lng: -75.4795, mun: "Manizales",
      n: { es: "BIOS – Centro de Bioinformática y Biología Computacional", en: "BIOS – Bioinformatics and Computational Biology Center" },
      d: { es: "Ecoparque Los Yarumos. Supercómputo, ciencia de datos y bioinformática.", en: "Los Yarumos Eco-park. Supercomputing, data science and bioinformatics." },
      como: { es: "En el Ecoparque Los Yarumos, en la parte alta de la ciudad: taxi o bus urbano.", en: "At Los Yarumos Eco-park, in the upper part of the city: taxi or city bus." },
      web: "https://www.bios.co" },
    { id: "cenicafe", s: "Cenicafé", tipo: "centro", lat: 4.9920, lng: -75.5960, mun: "Chinchiná",
      n: { es: "Cenicafé – Centro Nacional de Investigaciones de Café", en: "Cenicafé – National Coffee Research Center" },
      d: { es: "Sede Planalto, en el Paisaje Cultural Cafetero. Referente mundial en investigación del café.", en: "Planalto headquarters, in the Coffee Cultural Landscape. A world reference in coffee research." },
      como: { es: "Por la vía Panamericana (Autopista del Café) hacia Chinchiná: carro o bus intermunicipal desde la Terminal Los Cámbulos.", en: "Along the Pan-American Highway (Autopista del Café) toward Chinchiná: car or intercity bus from Los Cámbulos terminal." },
      web: "https://www.cenicafe.org" }
  ],
  /* Transporte (trazado esquemático; estaciones de referencia) */
  transporte: {
    cable: [
      /* Estaciones ubicadas a partir de sus direcciones oficiales (cableaereomanizales.gov.co):
         Fundadores Cra 23 #31 · Betania · Los Cámbulos Calle 65A Cra 42 (Terminal) · Villamaría Cra 4 #81 (parque principal)
         Fátima Cra 32C #65 · Universidades Calle 64B · El Cable Av. Santander #63 */
      { id: "L1", c: "#d9480f", n: { es: "Cable aéreo · Línea 1 (Fundadores–Betania–Los Cámbulos)", en: "Cable car · Line 1 (Fundadores–Betania–Los Cámbulos)" },
        est: [[5.0656,-75.5098,"Fundadores"],[5.0588,-75.5112,"Betania"],[5.0512,-75.5088,"Los Cámbulos"]] },
      { id: "L2", c: "#e8890c", n: { es: "Cable aéreo · Línea 2 (Los Cámbulos–Villamaría)", en: "Cable car · Line 2 (Los Cámbulos–Villamaría)" },
        est: [[5.0512,-75.5088,"Los Cámbulos"],[5.0462,-75.5133,"Villamaría (parque principal)"]] },
      { id: "L3", c: "#b02a6b", n: { es: "Cable aéreo · Línea 3 (Los Cámbulos–Fátima–Universidades–El Cable)", en: "Cable car · Line 3 (Los Cámbulos–Fátima–Universidades–El Cable)" },
        est: [[5.0512,-75.5088,"Los Cámbulos"],[5.0537,-75.4990,"Fátima"],[5.0553,-75.4935,"Universidades"],[5.0566,-75.4893,"El Cable"]] }
    ],
    vias: [
      { c: "#5b6b7b", n: { es: "Vía Panamericana · Autopista del Café (Manizales–Chinchiná–Pereira)", en: "Pan-American Highway · Autopista del Café (Manizales–Chinchiná–Pereira)" },
        p: [[5.0512,-75.5088],[5.0350,-75.5400],[5.0120,-75.5720],[4.9920,-75.5960],[4.9600,-75.6300],[4.9000,-75.6800],[4.8127,-75.7395]] }
    ],
    terminal: { lat: 5.0509, lng: -75.5080, n: { es: "Terminal de Transporte Los Cámbulos (buses intermunicipales y cable aéreo)", en: "Los Cámbulos Bus Terminal (intercity buses and cable car)" } },
    modos: [
      { i: "🚡", es: ["Cable aéreo", "Tres líneas parten de Los Cámbulos, junto a la Terminal: Línea 1 al centro (Betania y Fundadores), Línea 2 a Villamaría y Línea 3 al sector universitario (Fátima, Universidades y El Cable, en la Avenida Santander), en unos 9 minutos."], en: ["Cable car", "Three lines start at Los Cámbulos, next to the bus terminal: Line 1 downtown (Betania and Fundadores), Line 2 to Villamaría and Line 3 to the university district (Fátima, Universidades and El Cable, on Avenida Santander), in about 9 minutes."] },
      { i: "🚌", es: ["Buses urbanos", "Recorren el corredor de la Avenida Santander y la Avenida Paralela, donde se concentran las universidades."], en: ["City buses", "They run along the Avenida Santander and Avenida Paralela corridor, where the universities are concentrated."] },
      { i: "🚶", es: ["A pie", "UNAL Palogrande, LAPAIT y la Universidad de Caldas están a pocas cuadras entre sí."], en: ["On foot", "UNAL Palogrande, LAPAIT and the University of Caldas are a few blocks apart."] },
      { i: "🚕", es: ["Taxi", "La opción más directa para BIOS (Ecoparque Los Yarumos) y para moverse entre sedes."], en: ["Taxi", "The most direct option for BIOS (Los Yarumos Eco-park) and for moving between campuses."] },
      { i: "🚐", es: ["Bus intermunicipal", "Desde la Terminal Los Cámbulos hacia Chinchiná (Cenicafé) y Pereira por la Autopista del Café."], en: ["Intercity bus", "From Los Cámbulos terminal to Chinchiná (Cenicafé) and Pereira along the Autopista del Café."] },
      { i: "✈️", es: ["Avión", "Aeropuerto La Nubia en Manizales y Aeropuerto Matecaña en Pereira, a unos 38 km en línea recta."], en: ["Plane", "La Nubia Airport in Manizales and Matecaña Airport in Pereira, about 38 km away in a straight line."] }
    ]
  },
  /* Puntos de referencia para quien no conoce el territorio */
  referencias: [
    { lat: 5.0689, lng: -75.5174, n: { es: "Centro de Manizales (Plaza de Bolívar)", en: "Downtown Manizales (Plaza de Bolívar)" }, base: true },
    { lat: 5.0297, lng: -75.4647, n: { es: "Aeropuerto La Nubia (Manizales)", en: "La Nubia Airport (Manizales)" } },
    { lat: 4.8127, lng: -75.7395, n: { es: "Aeropuerto Matecaña (Pereira)", en: "Matecaña Airport (Pereira)" } },
    { lat: 4.8950, lng: -75.3220, n: { es: "Volcán Nevado del Ruiz", en: "Nevado del Ruiz volcano" } }
  ]
};
