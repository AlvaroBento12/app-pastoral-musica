"""Código sem teste, só para provar que o CI recusa cobertura abaixo de 70%.

Este arquivo nunca entra na develop (BD-02).
"""


def classificar(n):
    if n < 0:
        return "negativo"
    if n == 0:
        return "zero"
    if n < 10:
        return "pequeno"
    if n < 100:
        return "médio"
    return "grande"


def somar_pares(numeros):
    total = 0
    for n in numeros:
        if n % 2 == 0:
            total += n
    return total


def inverter(texto):
    letras = list(texto)
    letras.reverse()
    return "".join(letras)


def contar_vogais(texto):
    quantidade = 0
    for letra in texto.lower():
        if letra in "aeiou":
            quantidade += 1
    return quantidade


def maior(numeros):
    if not numeros:
        return None
    resultado = numeros[0]
    for n in numeros[1:]:
        if n > resultado:
            resultado = n
    return resultado
