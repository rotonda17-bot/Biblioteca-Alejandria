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

- Posee Multinealidad, que al multiplicar una fila o columna por un valor real $c$ entonces toda la det se multiplica por esa variable numerica $c$ o si sumas a una fila/columna por otra, o algun valor numerico entonces se volvera la suma de dos det diferentes.

Valor $c$ por det y + $c$

$$
det A \rightarrow det (A)*c
$$

$$
det (A) + c  \rightarrow  det A + det C
$$

- El otro axioma es el de Alternacia  o Antisimetria que explica que la funcion es sencible a cualquier cambio que se haga en sus filas, si 2 columnas son iguales entonces su det se vuelve automaticamente =0 o en otro caso si dos filas cambian de lugar, se volvera su det negativa

- Por ultimo esta la Normalización (Calibración de escala), este axioma da como la base de cualquier matriz a la matriz identidad, de determinante det $I$=1 y de la misma matriz puede nacer cualquier otra matriz con la alteracion correcta del calculo de esa matriz, es decir en numeros:

Para la Matriz cuadrática:

$$
\det \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}
$$

Le aplicamos el axioma de Multilinealidad y vemos que se puede volver la Matriz Identidad:

$$
\det \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} \rightarrow 2 \cdot 3 \cdot \det \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
$$

## Propiedades

