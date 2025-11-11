# 📚 Examen - Aplicación Vue.js con Firebase

Aplicación web desarrollada con Vue.js 2, Vuetify y Firebase Firestore para gestión de tarjetas y paneles de información.

## 🚀 Características

- ✅ **CRUD completo** de tarjetas (Crear, Leer, Actualizar, Eliminar)
- ✅ **Integración con Firebase Firestore**
- ✅ **Vuex** para gestión de estado centralizada
- ✅ **Vuetify** para componentes UI Material Design
- ✅ **Vue Router** para navegación entre páginas
- ✅ **Expansion Panels** con interpolación de datos
- ✅ Indicadores de carga y manejo de errores

## 📋 Páginas

1. **Dashboard (Home)** - Gestión de tarjetas con CRUD completo
2. **Messages (About)** - Página de información
3. **EXAMEN** - Paneles de expansión con datos de Firebase

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install
```

## 🔥 Configuración de Firebase

1. El archivo `src/Firebase.js` ya contiene la configuración
2. Asegúrate de tener dos colecciones en Firestore:
   - `cards` - Para las tarjetas
   - `panels` - Para los paneles de expansión

Ver **INSTRUCCIONES_FIREBASE.md** para más detalles.

## 💻 Desarrollo

```bash
# Ejecutar servidor de desarrollo
npm run serve
```

La aplicación estará disponible en `http://localhost:8080`

## 📦 Producción

```bash
# Compilar para producción
npm run build
```

```bash
# Lint y corrección de archivos
npm run lint
```

## 🗂️ Estructura del Proyecto

```
src/
├── Firebase.js          # Configuración de Firebase
├── main.js              # Punto de entrada
├── App.vue              # Componente principal
├── components/          # Componentes reutilizables
├── views/               # Vistas/Páginas
│   ├── HomeView.vue     # Dashboard con tarjetas
│   ├── AboutView.vue    # Página About
│   └── ExamenView.vue   # Página con Expansion Panels
├── router/              # Configuración de rutas
├── store/               # Vuex store (Firebase integration)
├── plugins/             # Plugins (Vuetify)
└── helpers/             # Scripts auxiliares
    └── initFirebaseData.js  # Helper para datos iniciales
```

## 🔧 Tecnologías

- **Vue.js 2.6** - Framework JavaScript progresivo
- **Vuetify 2.6** - Framework de componentes Material Design
- **Vue Router 3.5** - Enrutador oficial de Vue
- **Vuex 3.6** - Gestión de estado centralizada
- **Firebase 12.5** - Backend as a Service (Firestore)

## 📱 Funcionalidades por Vista

### Dashboard (HomeView)
- Agregar nuevas tarjetas
- Editar tarjetas existentes
- Eliminar tarjetas
- Todas las operaciones se sincronizan con Firebase

### EXAMEN (ExamenView)
- Visualización de expansion panels
- Datos cargados desde Firebase
- Interpolación dinámica de título y contenido

## 🎯 Agregar Datos Iniciales

### Opción 1: Desde la Aplicación
1. Ejecuta `npm run serve`
2. Abre la consola del navegador (F12)
3. Copia y pega el contenido de `src/helpers/initFirebaseData.js`
4. Ejecuta: `inicializarDatos()`

### Opción 2: Desde Firebase Console
Ver instrucciones detalladas en `INSTRUCCIONES_FIREBASE.md`

## 🔐 Reglas de Seguridad (Firebase)

Para desarrollo:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **Importante:** Implementa reglas más estrictas para producción.

## 📝 Notas

- El proyecto usa Vue 2.6 (no Vue 3)
- Vuetify proporciona todos los componentes UI
- El estado se gestiona con Vuex
- Firebase se inicializa automáticamente al cargar la app

## 🐛 Solución de Problemas

### No aparecen datos
1. Verifica las colecciones en Firebase Console
2. Revisa las reglas de seguridad de Firestore
3. Abre la consola del navegador para ver errores

### Error de compilación
1. Borra `node_modules` y ejecuta `npm install`
2. Verifica que todas las dependencias estén instaladas
3. Ejecuta `npm run lint` para corregir errores de formato

## 📄 Licencia

Este proyecto es de uso educativo.

---

Desarrollado con ❤️ usando Vue.js + Firebase
