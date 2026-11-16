# test_caja_blanca.py — un caso por cada rama
from codigo import clasificar_triangulo as ct

# Rama 1: lado no válido
def test_lado_invalido():
    assert ct(0, 4, 5) == "no es triangulo"

# Rama 2: no cumple la desigualdad triangular
def test_no_triangulo():
    assert ct(1, 2, 10) == "no es triangulo"

# Rama 3: equilátero
def test_equilatero():
    assert ct(5, 5, 5) == "equilatero"

# Rama 4: isósceles
def test_isosceles():
    assert ct(5, 5, 8) == "isosceles"

# Rama 5: escaleno
def test_escaleno():
    assert ct(4, 5, 6) == "escaleno"
