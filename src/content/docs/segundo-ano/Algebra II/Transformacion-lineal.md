---
title: Transformaciones Lineales
---

## Concepto, Propiedades y Clasificación de Transformaciones Lineales

Sean dos espacios vectoriales $(V, +, K, \cdot)$ y $(W, +, K, \cdot)$. Una Transformación Lineal (TL) es una función $T: V \rightarrow W$ que asigna a cada vector $u \in V$ un único vector $T(u) \in W$, cumpliendo obligatoriamente con dos condiciones para todo $u, v \in V$ y todo escalar $k \in K$:   

1. Aditividad: $T(u + v) = T(u) + T(v)$
2. Homogeneidad: $T(k \cdot u) = k \cdot T(u)$

### Propiedades Fundamentales

- La imagen del vector nulo del espacio de partida es siempre el vector nulo del espacio de llegada: $T(0_V) = 0_W$. (Nota: Si no se cumple, la función no es una TL). 
- $T(-u) = -T(u)$
- $T(u - v) = T(u) - T(v)$

### Calificacion
- Inyectiva (Monomorfismo): A vectores distintos del dominio le corresponden imágenes distintas ($u \neq v \Rightarrow T(u) \neq T(v)$). En las TL, esto ocurre si y solo si el núcleo es únicamente el vector nulo.
- Sobreyectiva (Epimorfismo): Todo vector del codominio $W$ es imagen de al menos un vector de $V$ (la imagen coincide con todo $W$).
- Biyectiva (Isomorfismo): Es inyectiva y sobreyectiva simultáneamente.

### Ejemplo 1

  >**Verificar si $T: \mathbb{R}^2 \rightarrow \mathbb{R}^3 / T(x,y) = (x, y, x+y)$ es lineal**

Definimos dos vectores genéricos $u = (x_1, y_1)$ y $v = (x_2, y_2)$ en $\mathbb{R}^2$, y un escalar $k \in \mathbb{R}$

----

Primera condición (Suma): $T(u + v) = T(u) + T(v)$

**Suma de vectores**

$$T(x_1 + x_2, y_1 + y_2) = (x_1 + x_2, y_1 + y_2, x_1 + x_2 + y_1 + y_2)$$

**Suma de transformadas**

$$T(x_1, y_1) + T(x_2, y_2) = (x_1, y_1, x_1 + y_1) + (x_2, y_2, x_2 + y_2) = (x_1 + x_2, y_1 + y_2, x_1 + y_1 + x_2 + y_2)$$

Como ambos lados son iguales, verifica

---

Segunda condición (Producto por escalar): $T(k \cdot u) = k \cdot T(u)$ 

**Producto por vector**

$T(kx_1, ky_1) = (kx_1, ky_1, kx_1 + ky_1)$   

**Producto por transformada**

$k \cdot (x_1, y_1, x_1 + y_1) = (kx_1, ky_1, kx_1 + ky_1)$

Ambos lados coinciden, verifica.  

---

**Conclusión: $T$ es una Transformación Lineal.**

--- 

### Ejemplo 2

> Verificar si $T: \mathbb{R}^3 \rightarrow \mathbb{R}^2 / T(x,y,z) = (x+1, y+2)$ es lineal

Podemos verificar rápidamente con la propiedad del vector nulo:

$$T(0, 0, 0) = (0 + 1, 0 + 2) = (1, 2) \neq (0, 0)$$

---  

Primera condición con $u = (x_1, y_1, z_1)$ y $v = (x_2, y_2, z_2)$: 

**Suma de vectores**

$T(u + v) = T(x_1 + x_2, y_1 + y_2, z_1 + z_2) = (x_1 + x_2 + 1, y_1 + y_2 + 2)$  

**Suma de transformadas**

$T(u) + T(v) = (x_1 + 1, y_1 + 2) + (x_2 + 1, y_2 + 2) = (x_1 + x_2 + 2, y_1 + y_2 + 4)$

Como $(x_1 + x_2 + 1, y_1 + y_2 + 2) \neq (x_1 + x_2 + 2, y_1 + y_2 + 4)$, no verifica.

---

**Conclusión: $T$ no es una Transformación Lineal (representa una traslación afín, no lineal)**

---

## Nucleo e Imagen de una Transformaciom Lineal

Dada una transformación lineal $T: V \rightarrow W$:
- Núcleo ($N(T)$ o Kernel): Es el subespacio formado por todos los vectores del espacio de partida $V$ cuya imagen es el vector nulo de $W$.

$$N(T) = \{ v \in V \mid T(v) = 0_W \}$$

- magen ($I(T)$ o Recorrido): Es el subespacio formado por todos los vectores del espacio de llegada $W$ que son imagen de al menos un vector de $V$.

$$I(T) = \{ w \in W \mid \exists v \in V \text{ tal que } T(v) = w \}$$

---

**Teorema de la Dimensión (Teorema del Rango-Nulidad):**
La suma de las dimensiones del núcleo y de la imagen es siempre igual a la dimensión del espacio vectorial de partida $V$:

$$\dim N(T) + \dim I(T) = \dim V$$

--- 

### Ejemplo 1
> Hallar núcleo, imagen, bases y dimensiones de $T: \mathbb{R}^3 \rightarrow \mathbb{R}^2 / T(x,y,z) = (x+y, y+z)$

1. Cálculo del Núcleo $N(T)$:

Planteamos $T(x,y,z) = (0,0)$:

   $$(x+y, y+z) = (0,0) \Rightarrow \begin{cases} x + y = 0 \Rightarrow x = -y \\ y + z = 0 \Rightarrow z = -y \end{cases}$$

Si asignamos un parámetro $y = t$ (con $t \in \mathbb{R}$), los vectores del núcleo tienen la forma 

$(-t, t, -t) = t(-1, 1, -1)$.  

- Núcleo: $N(T) = \{ (x,y,z) \in \mathbb{R}^3 \mid x = -y \land z = -y \}$  
- Base de $N(T)$: $B_{N(T)} = \{ (-1, 1, -1) \}$
- Dimensión: $\dim N(T) = 1$

2. Calcular la Imagen $N(T)$:

Planteamos $T(x,y,z) = (a,b)$ para un vector genérico $(a,b) \in \mathbb{R}^2$:

   $$(x+y, y+z) = (a,b) \Rightarrow \begin{cases} x + y = a \Rightarrow x = a - y \\ y + z = b \Rightarrow z = b - y \end{cases}$$