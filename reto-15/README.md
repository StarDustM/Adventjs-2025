# Reto 15: ✏️ Dibujando tablas

Al Polo Norte ha llegado ChatGPT y el elfo Sam Elfman está trabajando en una aplicación de administración de regalos y niños.

Para mejorar la presentación, quiere crear una función `drawTable` que reciba un array de objetos y lo convierta en una tabla de texto.

La tabla dibujada debe tener:

- Cabecera con letras de columna (`A`, `B`, `C`…).
- El contenido de la tabla son los valores de los objetos.
- Los valores deben estar alineados a la izquierda.
- Los campos dejan siempre un espacio a la izquierda.
- Los campos dejan a la derecha el espacio necesario para alinear la caja.

La función recibe un segundo parámetro `sortBy` que indica el nombre del campo por el que se deben ordenar las filas. El orden será alfabético ascendente si los valores son strings y numérico ascendente si son números.
