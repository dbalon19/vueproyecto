# 📱 Instrucciones para usar Firebase con la aplicación

## ✅ ¡Firebase ya está integrado!

La aplicación ahora está completamente integrada con Firebase Firestore. Aquí están los detalles:

## 🔧 Configuración Completa

### 1. **Vuex Store** (`src/store/index.js`)
- Estado centralizado para tarjetas y paneles
- Acciones para crear, leer, actualizar y eliminar (CRUD)
- Indicadores de carga y manejo de errores

### 2. **Colecciones en Firestore**

Tu base de datos debe tener dos colecciones:

#### 📋 **Colección: `cards`**
Estructura de cada documento:
```javascript
{
  title: "Nombre de la tarjeta"
}
```

#### 📋 **Colección: `panels`**
Estructura de cada documento:
```javascript
{
  titulo: "Título del panel",
  contenido: "Descripción o contenido del panel"
}
```

## 🚀 Cómo agregar datos iniciales

### Opción 1: Desde la consola de Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto: **mi-app-vuetify**
3. Ve a **Firestore Database**
4. Crea las colecciones y agrega documentos:

**Para `cards`:**
- Haz clic en "Iniciar colección"
- Nombre: `cards`
- Agrega documentos con el campo `title`

**Para `panels`:**
- Crea otra colección llamada `panels`
- Agrega documentos con los campos `titulo` y `contenido`

### Opción 2: Desde la aplicación

**Para tarjetas:**
- Ve a la página "Dashboard" (Home)
- Usa el campo "Nueva tarjeta" para agregar tarjetas
- Estas se guardarán automáticamente en Firebase

**Para paneles:**
- Necesitarás agregar los paneles manualmente desde la consola de Firebase
- O puedes crear una interfaz de administración en la app

## 📊 Datos de ejemplo para probar

### Cards (Tarjetas)
```
title: "Sistemas Programables"
title: "Programación Web"
title: "Taller de Investigación"
title: "Desarrollo y Servicios Web"
title: "Servicio Social"
```

### Panels (Paneles de Examen)
```
Panel 1:
  titulo: "Sistemas Programables"
  contenido: "Este curso aborda los fundamentos de sistemas embebidos..."

Panel 2:
  titulo: "Programación Web"
  contenido: "Curso enfocado en el desarrollo de aplicaciones web modernas..."

Panel 3:
  titulo: "Taller de Investigación"
  contenido: "Metodología de la investigación aplicada a proyectos tecnológicos..."

Panel 4:
  titulo: "Desarrollo y Servicios Web"
  contenido: "Creación de servicios web RESTful, APIs, autenticación..."

Panel 5:
  titulo: "Servicio Social"
  contenido: "Programa de servicio comunitario donde los estudiantes aplican..."
```

## 🔄 Funcionalidades implementadas

### En Dashboard (HomeView):
- ✅ **Agregar** tarjetas (guarda en Firebase)
- ✅ **Editar** tarjetas (actualiza en Firebase)
- ✅ **Eliminar** tarjetas (elimina de Firebase)
- ✅ Carga automática al entrar a la página

### En EXAMEN (ExamenView):
- ✅ **Mostrar** paneles desde Firebase
- ✅ Expansion panels interactivos
- ✅ Interpolación de datos (titulo y contenido)
- ✅ Indicador de carga
- ✅ Mensaje cuando no hay datos

## 🔒 Reglas de seguridad (Importante)

Para desarrollo, configura las reglas de Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // Solo para desarrollo
    }
  }
}
```

⚠️ **Advertencia:** Para producción, implementa reglas de seguridad más estrictas.

## 🐛 Solución de problemas

### Si no aparecen datos:
1. Verifica que las colecciones existan en Firebase
2. Revisa la consola del navegador (F12) para errores
3. Asegúrate de que las reglas de seguridad permitan lectura/escritura
4. Verifica que la configuración en `src/Firebase.js` sea correcta

### Si hay errores de permisos:
- Actualiza las reglas de seguridad en Firebase Console

## 📝 Notas adicionales

- Los datos se cargan automáticamente al montar cada componente
- Las operaciones son asíncronas y muestran indicadores de carga
- Los errores se manejan con alertas y logs en consola
- El estado se gestiona centralmente con Vuex

¡Listo para usar! 🎉
