# Informe del Proyecto: Aplicativo Web de Reservas "Liga 1"

**Fecha:** 9 de Diciembre, 2025
**Proyecto:** Sistema de Reservas de Grass Sintético

---

## 1. Introducción
El presente proyecto consiste en el desarrollo de una aplicación web moderna orientada a la gestión de reservas de canchas deportivas bajo la marca y estética de la "Liga 1". La solución busca digitalizar el proceso de reserva, ofreciendo a los usuarios una interfaz intuitiva, visualmente atractiva ("Premium") y funcional para consultar disponibilidad y agendar turnos de juego.

## 2. Objetivos

### 2.1 Objetivo General
Desarrollar una aplicación web frontend interactiva integrada con una base de datos en la nube para permitir la reserva de canchas deportivas de manera eficiente.

### 2.2 Objetivos Específicos
*   Diseñar una interfaz de usuario (UI) de alto impacto visual utilizando la paleta de colores oficial de la Liga 1 (Rojo, Blanco, Negro).
*   Implementar un catálogo interactivo de sedes/canchas con información detallada (imágenes, características, precios).
*   Desarrollar un sistema de formularios para la captura de datos de reserva (Fecha, Hora, Usuario).
*   Integrar **Supabase** como Backend-as-a-Service (BaaS) para la persistencia de datos y gestión de disponibilidad.
*   Asegurar la adaptabilidad del diseño (Responsive Design) para dispositivos móviles y de escritorio.

## 3. Marco Teórico

### 3.1 Tecnologías Frontend
*   **HTML5 (HyperText Markup Language):** Utilizado para la estructuración semántica del contenido (Header, Sections, Modals).
*   **CSS3 (Cascading Style Sheets):** Empleado para el diseño visual. Se utilizaron variables CSS (`:root`) para la gestión de temas, Flexbox y CSS Grid para la maquetación responsiva, y animaciones (`keyframes`, `transitions`) para mejorar la experiencia de usuario (UX).
*   **JavaScript (ES6+):** Lenguaje de programación del lado del cliente utilizado para la manipulación del DOM, lógica de negocio asíncrona (`async/await`) y validación de formularios.

### 3.2 Tecnologías Backend
*   **Supabase:** Plataforma de código abierto alternativa a Firebase. Proporciona una base de datos PostgreSQL, autenticación y APIs instantáneas. En este proyecto se utiliza para almacenar la información de las canchas (`fields`) y las transacciones de reserva (`bookings`).

## 4. Requerimientos

### 4.1 Requerimientos Funcionales
*   El sistema debe mostrar una lista actualizada de canchas disponibles.
*   El usuario debe poder visualizar detalles de cada cancha (tipo de grass, servicios).
*   El sistema debe permitir seleccionar una fecha y un bloque horario.
*   El sistema debe registrar la reserva en la base de datos tras la confirmación.
*   El sistema debe notificar al usuario el éxito o fallo de la operación.

### 4.2 Requerimientos No Funcionales
*   **Estética:** Diseño "Premium" y moderno acorde a la marca.
*   **Usabilidad:** Navegación intuitiva en menos de 3 clics para reservar.
*   **Rendimiento:** Carga rápida de recursos utilizando CDN para librerías externas.
*   **Responsividad:** Visualización correcta en resoluciones desde 320px hasta 4k.

## 5. Casos de Uso

### Caso de Uso 1: Visualizar Canchas
*   **Actor:** Usuario visitante.
*   **Flujo:**
    1.  El usuario ingresa a la página de inicio.
    2.  El sistema carga los datos de la tabla `fields` desde Supabase.
    3.  El sistema renderiza las tarjetas con imagen, nombre y precio.
    4.  El usuario visualiza las opciones disponibles.

### Caso de Uso 2: Realizar Reserva
*   **Actor:** Usuario visitante.
*   **Flujo:**
    1.  El usuario hace clic en el botón "Reservar" de una cancha específica.
    2.  El sistema despliega un modal con el formulario.
    3.  El usuario ingresa Fecha, Hora y Nombre.
    4.  El usuario confirma la acción.
    5.  El sistema valida y envía una petición `INSERT` a la tabla `bookings` en Supabase.
    6.  El sistema cierra el modal y muestra una notificación de éxito.

## 6. Conclusiones
1.  Se logró construir una interfaz web robusta y estéticamente alineada con los requerimientos de diseño "Liga 1", utilizando tecnologías estándar sin dependencia de frameworks pesados de frontend.
2.  La arquitectura desacoplada (Frontend estático + Supabase API) permite una escalabilidad sencilla y reduce costos de infraestructura.
3.  La integración preparada para Supabase habilita la gestión dinámica del contenido, eliminando la necesidad de actualizar el código fuente para cambiar precios o agregar nuevas sedes.
4.  El proyecto cumple con los fundamentos de desarrollo web moderno: semántica, responsividad y asincronía.
