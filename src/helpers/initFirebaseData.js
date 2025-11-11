// Script para agregar datos iniciales a Firebase
// Ejecuta esto en la consola del navegador (F12) cuando la app esté corriendo

// Asegúrate de que la app esté corriendo y accede a la consola del navegador

// Función para agregar tarjetas iniciales
async function agregarTarjetasIniciales() {
  const tarjetas = [
    { title: 'Sistemas Programables' },
    { title: 'Programación Web' },
    { title: 'Taller de Investigación' },
    { title: 'Desarrollo y Servicios Web' },
    { title: 'Servicio Social' }
  ];

  console.log('Agregando tarjetas...');
  
  for (const tarjeta of tarjetas) {
    try {
      await window.$store.dispatch('addCard', tarjeta);
      console.log(`✓ Tarjeta agregada: ${tarjeta.title}`);
    } catch (error) {
      console.error(`✗ Error al agregar ${tarjeta.title}:`, error);
    }
  }
  
  console.log('¡Tarjetas agregadas!');
}

// Función para agregar paneles iniciales
async function agregarPanelesIniciales() {
  const paneles = [
    {
      titulo: 'Sistemas Programables',
      contenido: 'Este curso aborda los fundamentos de sistemas embebidos, microcontroladores y programación de hardware. Se estudian arquitecturas de procesadores y desarrollo de aplicaciones en tiempo real.'
    },
    {
      titulo: 'Programación Web',
      contenido: 'Curso enfocado en el desarrollo de aplicaciones web modernas utilizando HTML, CSS, JavaScript y frameworks como Vue.js. Se aprenden conceptos de frontend y backend.'
    },
    {
      titulo: 'Taller de Investigación',
      contenido: 'Metodología de la investigación aplicada a proyectos tecnológicos. Incluye elaboración de protocolos, marco teórico y desarrollo de propuestas de investigación.'
    },
    {
      titulo: 'Desarrollo y Servicios Web',
      contenido: 'Creación de servicios web RESTful, APIs, autenticación, bases de datos y despliegue de aplicaciones web en la nube. Uso de tecnologías como Node.js y Express.'
    },
    {
      titulo: 'Servicio Social',
      contenido: 'Programa de servicio comunitario donde los estudiantes aplican sus conocimientos técnicos en proyectos que benefician a la sociedad y organizaciones.'
    }
  ];

  console.log('Agregando paneles...');
  
  for (const panel of paneles) {
    try {
      await window.$store.dispatch('addPanel', panel);
      console.log(`✓ Panel agregado: ${panel.titulo}`);
    } catch (error) {
      console.error(`✗ Error al agregar ${panel.titulo}:`, error);
    }
  }
  
  console.log('¡Paneles agregados!');
}

// Función para agregar todos los datos
async function inicializarDatos() {
  console.log('=== Inicializando datos en Firebase ===');
  await agregarTarjetasIniciales();
  await agregarPanelesIniciales();
  console.log('=== ¡Datos inicializados correctamente! ===');
}

// Instrucciones de uso
console.log(`
📋 INSTRUCCIONES:

1. Asegúrate de estar en la página de la aplicación
2. Abre esta consola (F12)
3. Ejecuta uno de estos comandos:

   - Para agregar solo tarjetas:
     agregarTarjetasIniciales()

   - Para agregar solo paneles:
     agregarPanelesIniciales()

   - Para agregar todo:
     inicializarDatos()

4. Espera a que termine y recarga la página

⚠️ Nota: Solo ejecuta esto UNA VEZ para evitar duplicados
`);

// Exportar funciones al scope global
window.agregarTarjetasIniciales = agregarTarjetasIniciales;
window.agregarPanelesIniciales = agregarPanelesIniciales;
window.inicializarDatos = inicializarDatos;
