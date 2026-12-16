# Gestor Documental Chorombo

## Descripción
Aplicación web desarrollada para la gestión de documentos institucionales de la Escuela Básica G-733 Chorombo Bajo, ubicada en María Pinto.

## Funcionalidades
- Registro, consulta, edición y eliminación de documentos.
- Búsqueda por título.
- Filtrado por tipo de documento.
- Validación de formularios.
- Almacenamiento local mediante LocalStorage.
- Diseño adaptable a dispositivos móviles.

## Tecnologías utilizadas
- React
- JavaScript
- HTML5
- CSS3
- Vite
- Node.js
- Git

## Instalación y ejecución

Instalar las dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
npm run dev
```

Acceder a http://localhost:5173

## Arquitectura
El proyecto utiliza componentes reutilizables, hooks personalizados y una capa de servicios que simula las operaciones CRUD mediante almacenamiento local, sin conexión a un backend real.

## Autor
Ernesto Vásquez

Técnico en Programación y Análisis de Sistemas.
Instituto Profesional San Sebastián.
Desarrollo Frontend - Unidad 3.
Diciembre 2026.

## Contrato de integración con Backend

La aplicación utiliza un servicio simulado con persistencia mediante
localStorage. La integración HTTP real queda pendiente.

| Método | Endpoint previsto | Datos enviados | Respuesta esperada |
|---|---|---|---|
| GET | /api/documentos | Ninguno | Listado de documentos |
| GET | /api/documentos/{id} | ID | Detalle del documento |
| POST | /api/documentos | Título, tipo, fecha y descripción | Documento creado |
| PUT | /api/documentos/{id} | ID y datos actualizados | Documento actualizado |
| DELETE | /api/documentos/{id} | ID | Confirmación de eliminación |
| GET | /api/tipos-documento | Ninguno | Listado de tipos |

## Seguridad

- Validación de campos obligatorios para evitar registros incompletos.
- Renderizado mediante React para reducir riesgos de inyección HTML.
- Ausencia de credenciales directamente en el código fuente.
- Uso exclusivo de datos ficticios para las pruebas.

El almacenamiento local no debe utilizarse para documentos
institucionales confidenciales en un entorno productivo.

## Optimizaciones

| Situación inicial | Optimización aplicada | Beneficio esperado |
|---|---|---|
| Lógica concentrada en un componente | Separación de componentes y hooks | Mayor mantenibilidad y reutilización |
| Archivos fuente sin optimizar | Compilación de producción con Vite | Reducción del tamaño de los recursos |

## Problema técnico resuelto

Durante las pruebas en dispositivos móviles se detectó un
desbordamiento horizontal de la interfaz. Se ajustaron los
estilos CSS responsivos y el desplazamiento de la tabla,
mejorando la visualización en pantallas pequeñas.

## Retrospectiva y mejora continua

| Situación | Mejora propuesta | Prioridad | Responsable | Acción |
|---|---|---|---|---|
| Persistencia local | Integración con API REST | Alta | Ernesto Vásquez | Implementar solicitudes HTTP |
| Interfaz móvil | Mejorar diseño responsivo | Alta | Ernesto Vásquez | Ajustar CSS y tabla |
| Acceso sin autenticación | Incorporar usuarios y roles | Alta | Ernesto Vásquez | Integrar autenticación con Backend |

La mejora responsiva fue implementada durante el desarrollo,
priorizando la usabilidad en dispositivos móviles.

El proyecto fue desarrollado individualmente, gestionando
las decisiones técnicas y el control de versiones mediante Git.
## Repositorio del proyecto

Nombre del equipo: Vásquez Ernesto.
Integrante: Ernesto Vásquez.
Modalidad: Individual.

Repositorio GitHub:
https://github.com/ernestovasquez120695-source/gestor-documental-chorombo