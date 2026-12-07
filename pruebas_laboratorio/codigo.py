# codigo.py
def es_par(n):
    """True si n es par."""
    return n % 2 == 0


def calcular_descuento(monto, es_cliente_vip):
    # <100 -> 0% | 100-499 -> 10% | >=500 -> 20% | VIP: 5% extra
    if monto < 0:
        raise ValueError("El monto no puede ser negativo")
    if monto < 100:
        descuento = 0.0
    elif monto < 500:
        descuento = 0.10
    else:
        descuento = 0.20
    precio = monto * (1 - descuento)
    if es_cliente_vip:
        precio = precio * 0.95
    return round(precio, 2)


def clasificar_triangulo(a, b, c):
    if a <= 0 or b <= 0 or c <= 0:
        return "no es triangulo"
    if a + b <= c or a + c <= b or b + c <= a:
        return "no es triangulo"
    if a == b == c:
        return "equilatero"
    if a == b or b == c or a == c:
        return "isosceles"
    return "escaleno"
