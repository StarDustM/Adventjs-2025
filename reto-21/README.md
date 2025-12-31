# Reto 21: 🤖 El robot de limpieza

¡El almacén vertical de Santa se ha modernizado! Ahora, además de apilar los regalos, hay un robot 🤖 en el almacén que recoge los regalos si hay una fila completa.

El almacén es una matriz con `#` regalos y `.` espacios vacíos. Debes crear una función `clearGifts` que reciba el estado del almacén y un array con las columnas donde se dejan caer los regalos.

**Reglas de la caída:**

- El regalo cae por la columna indicada desde arriba.
- Se coloca en la celda vacía `(.)` más baja de esa columna.
- Si la columna está llena, el regalo se ignora.

**Regla del robot de limpieza:**

- Si al colocar un regalo, una fila se completa totalmente con regalos (`#`), esa fila desaparece.
- Todas las filas que estaban por encima de la fila eliminada bajan una posición.
- Al eliminarse una fila, aparece una nueva fila vacía `(.)` en la parte superior para mantener el tamaño del almacén.
