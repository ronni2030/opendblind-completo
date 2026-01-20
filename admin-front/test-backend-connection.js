/**
 * Script de Prueba de Conexión con Backend
 * Ejecutar: node test-backend-connection.js
 */

const API_URL = 'http://localhost:8888';

const testEndpoints = [
  { name: 'Dashboard Métricas', endpoint: '/api/admin/metricas/resumen', method: 'GET' },
  { name: 'Usuarios', endpoint: '/api/usuarios', method: 'GET' },
  { name: 'Lugares', endpoint: '/api/lugares-favoritos', method: 'GET' },
  { name: 'Zonas Seguras', endpoint: '/api/zonas-seguras', method: 'GET' },
  { name: 'Contactos Emergencia', endpoint: '/api/contactos-emergencia', method: 'GET' },
  { name: 'Rutas', endpoint: '/api/rutas', method: 'GET' },
  { name: 'Rutas Estadísticas', endpoint: '/api/rutas/estadisticas', method: 'GET' },
  { name: 'Incidencias', endpoint: '/api/incidencias', method: 'GET' },
  { name: 'Tickets Soporte', endpoint: '/api/tickets-soporte', method: 'GET' },
  { name: 'Config Accesibilidad', endpoint: '/api/config/accesibilidad', method: 'GET' },
  { name: 'Config Navegación', endpoint: '/api/config/navegacion', method: 'GET' },
  { name: 'Config Privacidad', endpoint: '/api/config/privacidad', method: 'GET' },
];

async function testConnection() {
  console.log('🔌 Probando Conexión con Backend...\n');
  console.log(`API URL: ${API_URL}\n`);

  let successCount = 0;
  let failCount = 0;

  for (const test of testEndpoints) {
    try {
      const response = await fetch(`${API_URL}${test.endpoint}`, {
        method: test.method,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        console.log(`✅ ${test.name} - ${test.endpoint}`);
        successCount++;
      } else {
        console.log(`❌ ${test.name} - ${test.endpoint} (Status: ${response.status})`);
        failCount++;
      }
    } catch (error) {
      console.log(`❌ ${test.name} - ${test.endpoint} (Error: ${error.message})`);
      failCount++;
    }
  }

  console.log(`\n📊 Resumen:`);
  console.log(`   ✅ Exitosos: ${successCount}`);
  console.log(`   ❌ Fallidos: ${failCount}`);
  console.log(`   📈 Total: ${testEndpoints.length}`);

  if (failCount === testEndpoints.length) {
    console.log('\n⚠️  El backend no está corriendo en http://localhost:8888');
    console.log('   Por favor inicia el backend antes de ejecutar el admin.');
  } else if (failCount > 0) {
    console.log('\n⚠️  Algunos endpoints fallan. Verifica la implementación del backend.');
  } else {
    console.log('\n🎉 ¡Todos los endpoints están funcionando correctamente!');
  }
}

// Ejecutar prueba
testConnection().catch(console.error);
