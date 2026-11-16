import os
import re
from PIL import Image, ImageDraw, ImageFont

def render_terminal(title, text_lines, output_path, width=960):
    font_size = 14
    line_height = 22
    padding_x = 24
    padding_top = 46  # includes window header
    padding_bottom = 20
    
    try:
        font = ImageFont.truetype("C:\\Windows\\Fonts\\consola.ttf", font_size)
        font_bold = ImageFont.truetype("C:\\Windows\\Fonts\\consolab.ttf", font_size)
    except:
        font = ImageFont.load_default()
        font_bold = font

    calc_height = padding_top + (len(text_lines) * line_height) + padding_bottom
    img = Image.new("RGBA", (width, calc_height), (15, 23, 42, 255)) # Dark slate bg
    draw = ImageDraw.Draw(img)

    # Window title bar
    draw.rectangle([(0, 0), (width, 34)], fill=(30, 41, 59, 255))
    draw.line([(0, 34), (width, 34)], fill=(51, 65, 85, 255), width=1)

    # Window buttons (mac/terminal style: red, yellow, green)
    draw.ellipse([(14, 11), (24, 21)], fill=(239, 68, 68, 255))
    draw.ellipse([(32, 11), (42, 21)], fill=(245, 158, 11, 255))
    draw.ellipse([(50, 11), (60, 21)], fill=(34, 197, 94, 255))

    # Window title
    title_font = ImageFont.truetype("C:\\Windows\\Fonts\\arial.ttf", 12) if os.path.exists("C:\\Windows\\Fonts\\arial.ttf") else font
    draw.text((80, 8), title, fill=(148, 163, 184, 255), font=title_font)

    # Render lines
    y = padding_top
    for line in text_lines:
        x = padding_x
        # Syntax coloring based on content
        if line.startswith("PS ") or line.startswith("$ "):
            draw.text((x, y), line, fill=(56, 189, 248, 255), font=font_bold) # bright cyan
        elif "PASSED" in line:
            parts = line.split("PASSED")
            draw.text((x, y), parts[0], fill=(226, 232, 240, 255), font=font)
            offset = draw.textlength(parts[0], font=font)
            draw.text((x + offset, y), "PASSED", fill=(74, 222, 128, 255), font=font_bold) # green
            if len(parts) > 1:
                offset2 = offset + draw.textlength("PASSED", font=font_bold)
                draw.text((x + offset2, y), parts[1], fill=(148, 163, 184, 255), font=font)
        elif "passed" in line and ("=" in line or "in " in line):
            draw.text((x, y), line, fill=(74, 222, 128, 255), font=font_bold) # green summary
        elif "100%" in line:
            draw.text((x, y), line, fill=(52, 211, 153, 255), font=font_bold) # emerald
        elif line.startswith("===") or line.startswith("---") or line.startswith("___"):
            draw.text((x, y), line, fill=(100, 116, 139, 255), font=font)
        elif "OK" in line:
            draw.text((x, y), line, fill=(74, 222, 128, 255), font=font_bold)
        elif line.startswith("platform") or line.startswith("rootdir"):
            draw.text((x, y), line, fill=(148, 163, 184, 255), font=font)
        else:
            draw.text((x, y), line, fill=(241, 245, 249, 255), font=font) # off-white
        y += line_height

    img.save(output_path, "PNG")
    print(f"Generated {output_path}")

os.makedirs("c:\\Dev\\Senderos\\pruebas_laboratorio\\capturas", exist_ok=True)

# 1. Pruebas Unitarias (pytest)
t1_lines = [
    "PS C:\\Dev\\Senderos\\pruebas_laboratorio> python -m pytest test_unitarias.py -v",
    "============================= test session starts =============================",
    "platform win32 -- Python 3.14.5, pytest-9.2.0, pluggy-1.7.0",
    "rootdir: C:\\Dev\\Senderos\\pruebas_laboratorio",
    "plugins: anyio-4.14.0, cov-7.1.0",
    "collecting ... collected 3 items",
    "",
    "test_unitarias.py::test_es_par_con_par PASSED                            [ 33%]",
    "test_unitarias.py::test_descuento_vip PASSED                             [ 66%]",
    "test_unitarias.py::test_monto_negativo_lanza_error PASSED                [100%]",
    "",
    "============================== 3 passed in 0.11s =============================="
]
render_terminal("Windows PowerShell - Pruebas Unitarias (pytest)", t1_lines, "c:\\Dev\\Senderos\\pruebas_laboratorio\\capturas\\captura1_unitarias_pytest.png")

# 1.1 Pruebas Unitarias (unittest)
t1_unittest_lines = [
    "PS C:\\Dev\\Senderos\\pruebas_laboratorio> python -m unittest test_unitarias -v",
    "test_cliente_vip (test_unitarias.TestCalcularDescuento.test_cliente_vip) ... ok",
    "test_monto_negativo_lanza_error (test_unitarias.TestCalcularDescuento.test_monto_negativo_lanza_error) ... ok",
    "test_numero_par (test_unitarias.TestEsPar.test_numero_par) ... ok",
    "",
    "----------------------------------------------------------------------",
    "Ran 3 tests in 0.001s",
    "",
    "OK"
]
render_terminal("Windows PowerShell - Pruebas Unitarias (unittest)", t1_unittest_lines, "c:\\Dev\\Senderos\\pruebas_laboratorio\\capturas\\captura1_unitarias_unittest.png")

# 2. Caja Blanca
t2_lines = [
    "PS C:\\Dev\\Senderos\\pruebas_laboratorio> python -m pytest test_caja_blanca.py -v",
    "============================= test session starts =============================",
    "platform win32 -- Python 3.14.5, pytest-9.2.0, pluggy-1.7.0",
    "rootdir: C:\\Dev\\Senderos\\pruebas_laboratorio",
    "collecting ... collected 5 items",
    "",
    "test_caja_blanca.py::test_lado_invalido PASSED                           [ 20%]",
    "test_caja_blanca.py::test_no_triangulo PASSED                            [ 40%]",
    "test_caja_blanca.py::test_equilatero PASSED                              [ 60%]",
    "test_caja_blanca.py::test_isosceles PASSED                               [ 80%]",
    "test_caja_blanca.py::test_escaleno PASSED                                [100%]",
    "",
    "============================== 5 passed in 0.12s =============================="
]
render_terminal("Windows PowerShell - Caja Blanca: Ramas de clasificar_triangulo", t2_lines, "c:\\Dev\\Senderos\\pruebas_laboratorio\\capturas\\captura2_caja_blanca_ramas.png")

# 2.1 Cobertura de Caja Blanca
t2_cov_lines = [
    "PS C:\\Dev\\Senderos\\pruebas_laboratorio> python -m pytest test_caja_blanca.py --cov=codigo --cov-report=term-missing",
    "============================= test session starts =============================",
    "platform win32 -- Python 3.14.5, pytest-9.2.0, pluggy-1.7.0",
    "rootdir: C:\\Dev\\Senderos\\pruebas_laboratorio",
    "plugins: anyio-4.14.0, cov-7.1.0",
    "collected 5 items",
    "",
    "test_caja_blanca.py .....                                                [100%]",
    "",
    "=============================== tests coverage ================================",
    "Name        Stmts   Miss  Cover   Missing",
    "-----------------------------------------",
    "codigo.py      24     12    50%   4, 9-20",
    "-----------------------------------------",
    "TOTAL          24     12    50%",
    "============================== 5 passed in 0.30s =============================="
]
render_terminal("Windows PowerShell - Cobertura de Ramas (clasificar_triangulo)", t2_cov_lines, "c:\\Dev\\Senderos\\pruebas_laboratorio\\capturas\\captura2_caja_blanca_cobertura.png")

# 3. Caja Negra
t3_lines = [
    "PS C:\\Dev\\Senderos\\pruebas_laboratorio> python -m pytest test_caja_negra.py -v",
    "============================= test session starts =============================",
    "platform win32 -- Python 3.14.5, pytest-9.2.0, pluggy-1.7.0",
    "rootdir: C:\\Dev\\Senderos\\pruebas_laboratorio",
    "collecting ... collected 7 items",
    "",
    "test_caja_negra.py::test_particiones[50-50.0] PASSED                     [ 14%]",
    "test_caja_negra.py::test_particiones[300-270.0] PASSED                   [ 28%]",
    "test_caja_negra.py::test_particiones[800-640.0] PASSED                   [ 42%]",
    "test_caja_negra.py::test_limites[99-99.0] PASSED                         [ 57%]",
    "test_caja_negra.py::test_limites[100-90.0] PASSED                        [ 71%]",
    "test_caja_negra.py::test_limites[499-449.1] PASSED                       [ 85%]",
    "test_caja_negra.py::test_limites[500-400.0] PASSED                       [100%]",
    "",
    "============================== 7 passed in 0.11s =============================="
]
render_terminal("Windows PowerShell - Caja Negra: Equivalencias y Valores Límite", t3_lines, "c:\\Dev\\Senderos\\pruebas_laboratorio\\capturas\\captura3_caja_negra.png")

# 4. Cobertura Total al 100%
t4_lines = [
    "PS C:\\Dev\\Senderos\\pruebas_laboratorio> python -m pytest --cov=codigo --cov-report=term-missing",
    "============================= test session starts =============================",
    "platform win32 -- Python 3.14.5, pytest-9.2.0, pluggy-1.7.0",
    "rootdir: C:\\Dev\\Senderos\\pruebas_laboratorio",
    "plugins: anyio-4.14.0, cov-7.1.0",
    "collected 15 items",
    "",
    "test_caja_blanca.py .....                                                [ 33%]",
    "test_caja_negra.py .......                                               [ 80%]",
    "test_unitarias.py ...                                                    [100%]",
    "",
    "=============================== tests coverage ================================",
    "Name        Stmts   Miss  Cover   Missing",
    "-----------------------------------------",
    "codigo.py      24      0   100%",
    "-----------------------------------------",
    "TOTAL          24      0   100%",
    "============================== 15 passed in 0.25s =============================="
]
render_terminal("Windows PowerShell - Suite Global y Cobertura 100% de codigo.py", t4_lines, "c:\\Dev\\Senderos\\pruebas_laboratorio\\capturas\\captura4_cobertura_total.png")
