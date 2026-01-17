# Attendance QR - WebEscanerApk

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Chart.js](https://img.shields.io/badge/chart.js-F5788D.svg?style=for-the-badge&logo=chart.js&logoColor=white)

## Descripción del Proyecto

Este repositorio contiene el código fuente para la landing page de **Attendance QR** (Asistencia QR), una solución tecnológica diseñada para digitalizar el control de asistencia escolar. La página actúa como punto de entrada para presentar la aplicación, destacando sus capacidades de escaneo QR, validación antifraude e integración con bases de datos en tiempo real.

El proyecto se centra en una experiencia de usuario fluida, con soporte nativo para múltiples idiomas y visualización de datos interactiva.

## Características Principales

*   **Internacionalización (i18n)**: Sistema robusto de traducción en tiempo real (Inglés/Español) gestionado mediante JavaScript, permitiendo el cambio de idioma instantáneo sin recargar la página.
*   **Visualización de Datos**: Integración con **Chart.js** para mostrar gráficos de asistencia (Presentes, Faltas, Tardanzas) que se actualizan dinámicamente según el idioma seleccionado.
*   **Interfaz Moderna y Animada**:
    *   Uso de `IntersectionObserver` para animaciones de aparición ("fade-in") al hacer scroll.
    *   Efectos visuales en CSS como flotación de elementos y pulsaciones en botones de llamada a la acción (CTA).
*   **Persistencia de Preferencias**: Almacenamiento de la selección de idioma del usuario mediante `localStorage`.

## Tecnologías Utilizadas

*   **Lenguajes**: HTML5, CSS3, JavaScript (ES6+).
*   **Librerías**:
    *   Chart.js (Gráficas tipo Doughnut).
    *   Google Material Symbols (Iconografía).
*   **Estilos**: CSS personalizado con animaciones (`keyframes`) y diseño responsivo.

## Estructura de Archivos

*   `Js/script.js`: Contiene la lógica principal, incluyendo el diccionario de traducciones, la configuración de Chart.js, el manejo del DOM y los observadores de intersección.
*   `styles/styles.css`: Define las reglas de estilo, animaciones personalizadas (como `float`, `pulse-glow`, `scan`) y la maquetación visual.

## Instalación y Despliegue

Este es un proyecto estático, por lo que no requiere un proceso de compilación complejo.

1.  Clona el repositorio en tu máquina local.
2.  Abre el archivo `index.html` en tu navegador web de preferencia.

## Estado del Proyecto

!Estado
!Versión

---

Desarrollado con un enfoque en la optimización para instituciones educativas como el IPN.
&copy; 2025 Attendance QR. Todos los derechos reservados.