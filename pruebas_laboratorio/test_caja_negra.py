# test_caja_negra.py
import pytest
from codigo import calcular_descuento

# PARTICIÓN DE EQUIVALENCIA — un representante por grupo
@pytest.mark.parametrize("monto, esperado", [
    (50, 50.00), (300, 270.00), (800, 640.00)
])
def test_particiones(monto, esperado):
    assert calcular_descuento(monto, False) == esperado

# VALORES LÍMITE — bordes de cada rango
@pytest.mark.parametrize("monto, esperado", [
    (99, 99.00), (100, 90.00), (499, 449.10), (500, 400.00)
])
def test_limites(monto, esperado):
    assert calcular_descuento(monto, False) == esperado
