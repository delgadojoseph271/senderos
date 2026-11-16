# test_unittest_all.py
import unittest
from codigo import es_par, calcular_descuento, clasificar_triangulo


class TestUnitarias(unittest.TestCase):
    def test_numero_par(self):
        numero = 4
        resultado = es_par(numero)
        self.assertTrue(resultado)

    def test_cliente_vip(self):
        self.assertEqual(calcular_descuento(200, True), 171.00)

    def test_monto_negativo_lanza_error(self):
        with self.assertRaises(ValueError):
            calcular_descuento(-10, False)


class TestCajaBlanca(unittest.TestCase):
    def test_lado_invalido(self):
        self.assertEqual(clasificar_triangulo(0, 4, 5), "no es triangulo")

    def test_no_triangulo(self):
        self.assertEqual(clasificar_triangulo(1, 2, 10), "no es triangulo")

    def test_equilatero(self):
        self.assertEqual(clasificar_triangulo(5, 5, 5), "equilatero")

    def test_isosceles(self):
        self.assertEqual(clasificar_triangulo(5, 5, 8), "isosceles")

    def test_escaleno(self):
        self.assertEqual(clasificar_triangulo(4, 5, 6), "escaleno")


class TestCajaNegra(unittest.TestCase):
    def test_particiones_equivalencia(self):
        casos = [(50, 50.00), (300, 270.00), (800, 640.00)]
        for monto, esperado in casos:
            with self.subTest(monto=monto):
                self.assertEqual(calcular_descuento(monto, False), esperado)

    def test_valores_limite(self):
        casos = [(99, 99.00), (100, 90.00), (499, 449.10), (500, 400.00)]
        for monto, esperado in casos:
            with self.subTest(monto=monto):
                self.assertEqual(calcular_descuento(monto, False), esperado)


if __name__ == "__main__":
    unittest.main()
