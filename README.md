# Reto 3: Selector de Color Avanzado con Historial y Alerta

## Descripción

Un selector de color interactivo que permite a los usuarios elegir un color utilizando un input de tipo `color`. Al aceptar el color seleccionado, se muestra una alerta visual utilizando SweetAlert2 y el color se guarda en un historial de los últimos 6 colores elegidos. Los usuarios pueden también hacer clic en los colores del historial para volver a seleccionarlos.

## Objetivo

Demostración del uso avanzado de `useState` para la gestión del estado del color y el historial de colores. Se implementa el manejo de eventos (`onChange`, `onClick`) en elementos de formulario y divs interactivos. Además, se integra la librería SweetAlert2 para proporcionar feedback visual al usuario y se aplican estilos con Tailwind CSS para una interfaz atractiva y funcional.

## Funcionalidades

* **Selección de color:** Permite elegir un color a través de un input de tipo `color`.
* **Visualización del color:** Muestra el color seleccionado en un recuadro.
* **Alerta de selección:** Utiliza SweetAlert2 para mostrar una notificación al aceptar un color.
* **Historial de colores:** Guarda los últimos 6 colores seleccionados.
* **Re-selección desde el historial:** Permite hacer clic en un color del historial para establecerlo como el color actual.
* **Interfaz responsiva:** Diseño adaptado para diferentes tamaños de pantalla utilizando las utilidades de Tailwind CSS.

## Tecnologías Utilizadas

* React
* Tailwind CSS
* SweetAlert2

## Cómo Ejecutar localmente

Para probar este reto:

1.  Clona el repositorio.
2.  Navega a la carpeta del reto (`reto-selector-color`).
3.  Ejecuta `npm install`.
4.  Ejecuta `npm run dev`.

## Captura de Pantalla

Puedes ver una imagen del reto en funcionamiento en la siguiente ruta:

```markdown
![Captura de pantalla del selector de color avanzado](src/assets/selectorColor.png)