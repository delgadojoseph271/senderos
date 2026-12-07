# test_unitarias.py
import pytest
from codigo import es_par, calcular_descuento


def test_es_par_con_par():
    numero = 4  # Arrange
    resultado = es_par(numero)  # Act
    assert resultado is True  # Assert


def test_descuento_vip():
    # 200 -> 10% = 180 ; VIP -> 5% extra = 171.00
    assert calcular_descuento(200, es_cliente_vip=True) == 171.00


def test_monto_negativo_lanza_error():
    with pytest.raises(ValueError):
        calcular_descuento(-10, es_cliente_vip=False)
