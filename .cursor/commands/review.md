---
description: Revisar diseño y claridad del código
alwaysApply: false
---

# Review

Revisa el código buscando mejoras pequeñas y seguras.

No añadas nuevas funcionalidades.

## 1. Responsabilidades

Comprueba que hay separación clara entre:

- estado
- lógica
- eventos
- manipulación del DOM

## 2. Funciones

Las funciones deben:

- tener una sola responsabilidad
- tener nombres claros: verbo + objeto
- evitar demasiados parámetros
- evitar flags booleanos

## 3. Estado

El estado debe:

- ser fácil de entender
- no estar duplicado
- no mutarse desde muchos lugares distintos

## 4. DOM

Evitar:

- querySelector repetidos
- lógica mezclada con manipulación del DOM
- render disperso por todo el archivo

## 5. Simplicidad

Busca:

- código duplicado
- condicionales complejos
- nombres poco claros

Propón solo mejoras pequeñas y seguras.