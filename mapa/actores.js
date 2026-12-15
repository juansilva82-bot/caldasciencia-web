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
    { id: "futura", tipo: "parque", lat: 5.0446, lng: -75.5128, mun: "Villamaría",
      n: { es: "FUTURA – Parque Científico, Tecnológico y de Innovación", en: "FUTURA – Science, Technology and Innovation Park" },
      d: { es: "Hub tecnológico del departamento: datacenter, ciberseguridad, laboratorios IoT y coworking.", en: "The department's technology hub: data center, cybersecurity, IoT labs and coworking." },
      web: "https://www.parquefutura.com" },
    { id: "unal", tipo: "universidad", lat: 5.0557, lng: -75.4917, mun: "Manizales",
      n: { es: "Universidad Nacional de Colombia, sede Manizales", en: "National University of Colombia, Manizales campus" },
      d: { es: "Campus Palogrande. Ingeniería, materiales y manufactura avanzada; también tiene los campus La Nubia y El Cable.", en: "Palogrande campus. Engineering, materials and advanced manufacturing; it also has the La Nubia and El Cable campuses." },
      web: "https://manizales.unal.edu.co" },
    { id: "lapait", tipo: "lab", lat: 5.0549, lng: -75.4903, mun: "Manizales",
      n: { es: "LAPAIT – Laboratorio de Prototipado (UNAL)", en: "LAPAIT – Prototyping Lab (UNAL)" },
      d: { es: "Museo Interactivo Samoga, campus Palogrande. Robótica, IoT, gemelos digitales y fabricación digital.", en: "Samoga Interactive Museum, Palogrande campus. Robotics, IoT, digital twins and digital fabrication." },
      web: "https://app-portafolio-self.vercel.app/" },
    { id: "ucaldas", tipo: "universidad", lat: 5.05611, lng: -75.49278, mun: "Manizales",
      n: { es: "Universidad de Caldas", en: "University of Caldas" },
      d: { es: "Sede central, Calle 65 #26-10. Inteligencia artificial, salud, ciencias agropecuarias y biodiversidad.", en: "Main campus, Calle 65 #26-10. Artificial intelligence, health, agricultural sciences and biodiversity." },
      web: "https://www.ucaldas.edu.co" },
    { id: "ucm", tipo: "universidad", lat: 5.0597, lng: -75.4879, mun: "Manizales",
      n: { es: "Universidad Católica de Manizales y Centro INNEO", en: "Catholic University of Manizales and INNEO Center" },
      d: { es: "Carrera 23 #60-63. Biotecnología con enfoque social y el Centro de Innovación INNEO.", en: "Carrera 23 #60-63. Biotechnology with a social focus and the INNEO Innovation Center." },
      web: "https://www.ucm.edu.co" },
    { id: "uam", tipo: "universidad", lat: 5.0679, lng: -75.5062, mun: "Manizales",
      n: { es: "Universidad Autónoma de Manizales (UAM)", en: "Autonomous University of Manizales (UAM)" },
      d: { es: "Funciona en la antigua Estación del Ferrocarril. Ingeniería biomédica, salud y diseño.", en: "Housed in the old railway station. Biomedical engineering, health and design." },
      web: "https://www.autonoma.edu.co" },
    { id: "umanizales", tipo: "universidad", lat: 5.0651, lng: -75.5091, mun: "Manizales",
      n: { es: "Universidad de Manizales", en: "University of Manizales" },
      d: { es: "Carrera 9 #19-03, Campohermoso. Sostenibilidad, ambiente y ciencias sociales.", en: "Carrera 9 #19-03, Campohermoso. Sustainability, environment and social sciences." },
      web: "https://umanizales.edu.co" },
    { id: "bios", tipo: "centro", lat: 5.0613, lng: -75.4795, mun: "Manizales",
      n: { es: "BIOS – Centro de Bioinformática y Biología Computacional", en: "BIOS – Bioinformatics and Computational Biology Center" },
      d: { es: "Ecoparque Los Yarumos. Supercómputo, ciencia de datos y bioinformática.", en: "Los Yarumos Eco-park. Supercomputing, data science and bioinformatics." },
      web: "https://www.bios.co" },
    { id: "cenicafe", tipo: "centro", lat: 4.9920, lng: -75.5960, mun: "Chinchiná",
      n: { es: "Cenicafé – Centro Nacional de Investigaciones de Café", en: "Cenicafé – National Coffee Research Center" },
      d: { es: "Sede Planalto, en el Paisaje Cultural Cafetero. Referente mundial en investigación del café.", en: "Planalto headquarters, in the Coffee Cultural Landscape. A world reference in coffee research." },
      web: "https://www.cenicafe.org" }
  ],
  /* Puntos de referencia para quien no conoce el territorio */
  referencias: [
    { lat: 5.0689, lng: -75.5174, n: { es: "Centro de Manizales (Plaza de Bolívar)", en: "Downtown Manizales (Plaza de Bolívar)" }, base: true },
    { lat: 5.0297, lng: -75.4647, n: { es: "Aeropuerto La Nubia (Manizales)", en: "La Nubia Airport (Manizales)" } },
    { lat: 4.8127, lng: -75.7395, n: { es: "Aeropuerto Matecaña (Pereira)", en: "Matecaña Airport (Pereira)" } },
    { lat: 4.8950, lng: -75.3220, n: { es: "Volcán Nevado del Ruiz", en: "Nevado del Ruiz volcano" } }
  ]
};
