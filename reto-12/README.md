# Reto 12: ⚔️ Batalla de Elfos

Dos elfos están jugando una batalla por turnos. Cada uno tiene un mazo de movimientos que se representan como un string donde cada carácter es una acción.

- `A` Ataque normal: causa 1 punto de daño si no es bloqueado
- `B` Bloqueo: bloquea un ataque normal (`A`)
- `F` Ataque fuerte: causa 2 puntos de daño, no puede ser bloqueado

Ambos elfos comienzan con 3 puntos de vida. El primer elfo que llegue a 0 puntos de vida o menos pierde y la batalla termina inmediatamente (no se siguen procesando más movimientos).

**Reglas por ronda**

- Si ambos usan ataque (`A` o `F`), ambos reciben daño según el tipo.
- `B` bloquea `A`, pero no bloquea `F`.
- Todo se resuelve simultáneamente.

**Tu tarea**

Devuelve el resultado de la batalla como un número:

- `1` → si el Elfo 1 gana
- `2` → si el Elfo 2 gana
- `0` → si empatan (ambos llegan a 0 a la vez o terminan con la misma vida)
