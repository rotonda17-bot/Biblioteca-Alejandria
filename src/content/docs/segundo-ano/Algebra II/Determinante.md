---
title: Determinante de una Matriz
sidebar:
  order: 1
---

## Concepto y Propiedades

Conceptualmente el determinante de una Matriz es la funcion escalar por el cual se le asigan a una Matriz de orden $n$ o mejor dicho Matriz Cuadrada un unico valor real. Estas matrices solo pueden ser unicamente Cuadradas, no existe el determinante para una Matriz Rectangular (Es decir una matriz que su orden sea $m \times n$ con $m \neq n$)

$$
\det: \mathbb{R}^{n \times n} \to \mathbb{R}
$$

$$
A \mapsto \det(A) = \vert{}A\vert{}
$$

### Caracteristicas

El determinante de una Matriz tiene varias caracteristicas axiomáticas o de calculo, las cuales define que puedes hacer en un calculo de determinante, es decir que afecta toda la determinante al realizarlo, existen 3 axiomas fundamentales:

- Posee Multinealidad, que al multiplicar una fila o columna por un valor real $c$ entonces toda la det se multiplica por esa variable numerica $c$ o si sumas a una fila/columna por otra, o algun valor numerico entonces se volvera la suma de dos det diferentes

Valor $c$ por det

$$
det A \rightarrow det A*c
$$

$$
det A + c  \rigtharrow  det A + det C
$$

