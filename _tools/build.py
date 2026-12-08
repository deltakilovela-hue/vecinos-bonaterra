"""
Genera todo lo que sale de data/catalogo.js:

  kb/                  Base de conocimientos del agente (una ficha .md por negocio,
                       catálogos de servicios, base-completa.md e index.html para el crawler de GHL)
  img/share/<id>.jpg   Tarjeta vertical con menú/servicios y precios (para mandar por WhatsApp)
  img/share/<id>-og.jpg  Imagen de vista previa (1200x630) para los enlaces
  n/<id>/index.html    Enlace para compartir: muestra la vista previa y abre la ficha en la página

Uso:  python _tools/build.py
"""
import html, json, os, re, subprocess, hashlib, shutil
from datetime import date
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://bonaterra.deltakilo.com.mx"
os.chdir(ROOT)

data = json.loads(subprocess.check_output(["node", "_tools/dump.js"]).decode("utf-8"))
CATS = {c["id"]: c for c in data["CATEGORIAS"]}
NEG = data["NEGOCIOS"]
CATALOGOS = data["CATALOGOS"]
NEG_BY_ID = {n["id"]: n for n in NEG}

DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
ORDEN = [1, 2, 3, 4, 5, 6, 0]
TIPO = {
    "pedido": "Pedido (el vecino compra productos)",
    "cita": "Cita (el vecino agenda un horario)",
    "servicio": "Servicio a domicilio (se cotiza)",
}


def fmt12(t):
    h, m = map(int, t.split(":"))
    ap = "p.m." if h >= 12 else "a.m."
    h = h % 12 or 12
    return f"{h}:{m:02d} {ap}" if m else f"{h} {ap}"


def money(n):
    return f"${n:,.0f}"


def promos_vigentes(n):
    hoy = date.today().isoformat()
    return [p for p in n.get("promos", []) if not p.get("vence") or p["vence"] >= hoy]


# ======================================================================
#  BASE DE CONOCIMIENTOS
# ======================================================================
GENERAL = f"""# Vecinos Bonaterra — Base de conocimientos

Vecinos Bonaterra es el directorio de negocios y servicios del fraccionamiento Bonaterra, en Tepic, Nayarit.
Lo opera Delta Kilo Soluciones. Página: {SITE}

## Cómo funciona
- El vecino elige un negocio o servicio en la página y nos escribe por WhatsApp. El mensaje trae una referencia como "ref: web-don-carbon" que indica de qué negocio o servicio viene.
- La plataforma atiende la conversación, toma el pedido o los datos del servicio y lo coordina con el negocio.
- El vecino nunca necesita el teléfono del negocio: todo se coordina por este WhatsApp.
- Cobertura: fraccionamiento Bonaterra, Tepic.

## Secciones de la página
- Directorio: negocios con menú, horario y precios.
- Mejorando la casa: servicios del hogar (plomería, electricidad, minisplit, pintura, etc.). Si no hay proveedor fijo, la plataforma consigue uno.
- Salud y cuidados: enfermería, inyecciones, adultos mayores, niñeras y mascotas. Personas verificadas.

## Reglas generales
- Solo dar precios que aparezcan en esta base. Si no hay precio, decir que se confirma con el negocio.
- Para servicios a domicilio el precio se cotiza después de conocer el trabajo.
- No compartir teléfonos de los negocios.
- Emergencias médicas o de seguridad: llamar al 911.
"""

COMO = {
    "pedido": [
        "Confirmar productos y cantidades. Calcular el total solo con los precios de esta ficha.",
        "Pedir nombre, dirección en Bonaterra (privada o calle y número) y referencias.",
        "Preguntar para qué hora lo quiere. Si el negocio está cerrado, ofrecer programarlo para su siguiente horario.",
        "Preguntar forma de pago (las que acepta el negocio).",
        "Mandar el resumen del pedido y pedir confirmación antes de enviarlo al negocio.",
    ],
    "cita": [
        "Preguntar qué servicio quiere y para qué fecha y hora.",
        "Pedir nombre y, si aplica, para cuántas personas.",
        "Explicar que se confirma el horario con el negocio y se le avisa por este medio.",
    ],
    "servicio": [
        "Preguntar qué necesita y describir el problema. Pedir fotos si ayudan.",
        "Preguntar la urgencia: hoy, esta semana o sin prisa.",
        "Pedir dirección en Bonaterra y horarios en que puede recibir.",
        "Explicar que el proveedor cotiza al conocer el trabajo y que le confirmamos por este medio.",
    ],
}


def horario_md(n):
    if n.get("h24"):
        return ["- Abierto 24 horas, todos los días."]
    if "soloDia" in n:
        return [f"- Solo los {DIAS[n['soloDia']].lower()}."]
    if not n.get("horario"):
        return ["- Horario por confirmar."]
    out = []
    for i in ORDEN:
        h = n["horario"][i]
        out.append(f"- {DIAS[i]}: {fmt12(h[0])} a {fmt12(h[1])}" if h else f"- {DIAS[i]}: cerrado")
    return out


def ficha_md(n):
    cats = ", ".join(CATS[c]["label"] for c in n["categorias"] if c in CATS)
    L = [f"# {n['nombre']}", ""]
    L.append(f"- ID: {n['id']}  ·  Referencia web: web-{n['id']}")
    L.append(f"- Categoría: {cats}")
    L.append(f"- Tipo de atención: {TIPO.get(n.get('tipo'), 'Consulta')}")
    if n.get("responsable"):
        L.append(f"- Responsable: {n['responsable']}")
    L += ["", "## Descripción", n["descripcion"], "", "## Horario"] + horario_md(n)
    det = []
    if n.get("ubicacion"): det.append(f"- Ubicación: {n['ubicacion']}")
    if n.get("entrega"): det.append(f"- Entrega: {n['entrega']}")
    if n.get("pagos"): det.append(f"- Formas de pago: {', '.join(n['pagos'])}")
    if n.get("instagram"): det.append(f"- Instagram: @{n['instagram']}")
    if det:
        L += ["", "## Entrega, ubicación y pago"] + det
    pv = promos_vigentes(n)
    if pv:
        L += ["", "## Promociones vigentes"]
        for p in pv:
            L.append(f"- {p['t']}" + (f": {p['d']}" if p.get("d") else "") + (f" (vence {p['vence']})" if p.get("vence") else ""))
    titulo = "Menú y precios" if n.get("tipo") == "pedido" else "Servicios y precios"
    L += ["", f"## {titulo}"]
    for s in n.get("secciones", []):
        L.append(f"### {s['titulo']}")
        for it in s["items"]:
            nombre = it.get("m") or it["n"]
            precio = money(it["p"]) if it.get("p") else ("precio por confirmar" if n.get("tipo") == "pedido" else "se cotiza")
            L.append(f"- {nombre} — {precio}" + (f" ({it['d']})" if it.get("d") else ""))
    if n.get("incluye"):
        L += ["", n["incluye"]]
    if n.get("nota"):
        L += ["", "## Notas", n["nota"]]
    if n.get("pendiente"):
        L += ["", "## Datos por confirmar (no inventar)", f"- {n['pendiente']}"]
    L += ["", "## Cómo atender"] + [f"{i+1}. {x}" for i, x in enumerate(COMO.get(n.get("tipo"), COMO["servicio"]))]
    if n.get("edad18"):
        L += ["", "## Regla obligatoria: mayores de 18",
              "- Antes de tomar el pedido, confirmar que el cliente es mayor de 18 años.",
              "- Si dice que es menor o no confirma, no tomar el pedido.",
              "- Avisar que al entregar se pide identificación oficial."]
    pags = PAGINAS.get(n["id"], 1)
    L += ["", "## Imágenes y enlaces para compartir"]
    if pags == 1:
        L.append(f"- Tarjeta con menú/servicios y precios: {SITE}/img/share/{n['id']}.jpg")
    else:
        L.append(f"- Tarjetas con menú y precios ({pags} imágenes, mandarlas en orden):")
        L += [f"  - {SITE}/img/share/{n['id']}{'' if k == 0 else '-' + str(k + 1)}.jpg" for k in range(pags)]
    L.append(f"- Enlace con vista previa (abre la ficha en la página): {SITE}/n/{n['id']}/")
    return "\n".join(L) + "\n"


def catalogo_md(cid, C):
    L = [f"# {C['titulo']} — catálogo de servicios", "", C["p"], ""]
    L += ["## Cómo atender estos servicios",
          "1. Identificar el servicio (por la referencia web o por lo que pide el vecino).",
          "2. Preguntar qué necesita usando las opciones del servicio.",
          "3. Preguntar urgencia (hoy, esta semana, sin prisa), dirección en Bonaterra y horarios para recibir.",
          "4. No dar precios: el proveedor cotiza al conocer el trabajo.",
          "5. Si no hay proveedor fijo, decir que conseguimos a alguien de confianza y le confirmamos por este medio."]
    if C.get("alerta"):
        L += ["", "## Regla obligatoria",
              "- Si el vecino describe una emergencia (no respira, dolor de pecho, sangrado fuerte, pérdida de conciencia), indicar que llame al 911 de inmediato. Este servicio no atiende urgencias médicas.",
              "- No dar diagnósticos ni recomendar medicamentos."]
    for g in C["grupos"]:
        L += ["", f"## {g['grupo']}"]
        for s in g["servicios"]:
            L += ["", f"### {s['n']}", f"- ID: {s['id']}  ·  Referencia web: web-{cid}-{s['id']}", f"- {s['d']}",
                  f"- Opciones: {', '.join(s['p'])}"]
            if s.get("aviso"):
                L.append(f"- Aviso: {s['aviso']}")
            provs = [NEG_BY_ID[p]["nombre"] for p in s.get("prov", []) if p in NEG_BY_ID]
            L.append(f"- Proveedores en la plataforma: {', '.join(provs)}" if provs else "- Proveedores en la plataforma: ninguno fijo; el coordinador consigue uno.")
            L.append(f"- Enlace: {SITE}/#{cid}/{s['id']}")
    return "\n".join(L) + "\n"


def md_to_html(md):
    out, in_ul, in_ol = [], False, False
    def close():
        nonlocal in_ul, in_ol
        if in_ul: out.append("</ul>"); in_ul = False
        if in_ol: out.append("</ol>"); in_ol = False
    for line in md.split("\n"):
        t = html.escape(line)
        t = re.sub(r"(https://[^\s<]+)", r'<a href="\1">\1</a>', t)
        if line.startswith("#"):
            close(); lvl = len(line) - len(line.lstrip("#"))
            out.append(f"<h{lvl}>{t[lvl:].strip()}</h{lvl}>")
        elif line.lstrip().startswith("- "):
            if in_ol: close()
            if not in_ul: out.append("<ul>"); in_ul = True
            out.append(f"<li>{t.lstrip()[2:]}</li>")
        elif re.match(r"^\d+\. ", line):
            if in_ul: close()
            if not in_ol: out.append("<ol>"); in_ol = True
            out.append(f"<li>{re.sub(r'^\d+\. ', '', t)}</li>")
        elif line.strip():
            close(); out.append(f"<p>{t}</p>")
        else:
            close()
    close()
    return "\n".join(out)


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


# ======================================================================
#  IMÁGENES PARA COMPARTIR
# ======================================================================
FONTS = "C:/Windows/Fonts/"
def F(name, size): return ImageFont.truetype(FONTS + name, size)
BLACK, BOLD, SEMI, REG = "seguibl.ttf", "segoeuib.ttf", "seguisb.ttf", "segoeui.ttf"
C_BG, C_INK, C_MUTED, C_TERRA, C_LIME, C_AGAVE, C_LINE = "#F4EFE6", "#1E1B16", "#62594D", "#D9572F", "#D4F26A", "#1F5C4A", "#E3D9C8"


def hero(n, w, h, centrar=(0.5, 0.5)):
    src = n.get("imagen")
    if not src or not os.path.exists(src):
        im = Image.new("RGB", (w, h), C_LIME)
        return im
    im = Image.open(src).convert("RGB")
    if n.get("logo"):
        canvas = Image.new("RGB", (w, h), n["logo"])
        im.thumbnail((int(w * .86), int(h * .86)))
        canvas.paste(im, ((w - im.width) // 2, (h - im.height) // 2))
        return canvas
    return ImageOps.fit(im, (w, h), Image.LANCZOS, centering=centrar)


def wrap(d, text, font, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else:
            if cur: lines.append(cur)
            cur = w
    if cur: lines.append(cur)
    return lines


def ellipsis(d, text, font, width):
    if d.textlength(text, font=font) <= width: return text
    while text and d.textlength(text + "…", font=font) > width: text = text[:-1]
    return text.rstrip() + "…"


def pill(d, xy, text, font, fill, ink, pad=(22, 10)):
    x, y = xy
    tw = d.textlength(text, font=font)
    bb = font.getbbox("Ag")
    h = bb[3] - bb[1] + pad[1] * 2
    d.rounded_rectangle((x, y, x + tw + pad[0] * 2, y + h), radius=h // 2, fill=fill)
    d.text((x + pad[0], y + pad[1] - bb[1]), text, font=font, fill=ink)
    return x + tw + pad[0] * 2


def filas(n):
    con_precio = any(it.get("p") for s in n.get("secciones", []) for it in s["items"])
    rows = []
    for s in n.get("secciones", []):
        if len(n["secciones"]) > 1 or con_precio: rows.append(("h", s["titulo"]))
        for it in s["items"]:
            rows.append(("i", it["n"], money(it["p"]) if it.get("p") else ""))
    return rows


CTA = {"pedido": "Pídelo por WhatsApp", "cita": "Agenda por WhatsApp", "servicio": "Cotiza por WhatsApp"}


def pie(d, W, H, M, FOOT, pagina=None, tipo="pedido"):
    d.rectangle((0, H - FOOT, W, H), fill=C_AGAVE)
    d.text((M, H - FOOT + 30), CTA.get(tipo, CTA["pedido"]), font=F(BLACK, 44), fill="#FFFFFF")
    d.text((M, H - FOOT + 92), "bonaterra.deltakilo.com.mx", font=F(SEMI, 30), fill=C_LIME)
    tag = "Vecinos Bonaterra" + (f"  ·  {pagina}" if pagina else "")
    ft = F(BLACK, 30)
    d.text((W - M - d.textlength(tag, font=ft), H - FOOT + 96), tag, font=ft, fill="#FFFFFF")


def pintar_filas(d, rows, x, y, w, limit, RH=46):
    """Acomoda las filas en 1 o 2 columnas. Regresa cuántas filas cupieron."""
    fh, fi, fp = F(BOLD, 26), F(SEMI, 30), F(BLACK, 30)
    per_col = (limit - y) // RH
    cols = 1 if len(rows) <= per_col else 2
    colw = (w - (40 if cols == 2 else 0)) // cols
    slots, i = [], 0
    while i < len(rows) and len(slots) < per_col * cols:
        k = len(slots) % per_col
        if rows[i][0] == "h" and k == per_col - 1:   # no dejar un título al final de columna
            slots.append(None); continue
        slots.append(rows[i]); i += 1
    for j, r in enumerate(slots):
        if r is None: continue
        c, k = divmod(j, per_col)
        x0, yy = x + c * (colw + 40), y + k * RH
        if r[0] == "h":
            d.text((x0, yy + 8), r[1].upper(), font=fh, fill=C_TERRA)
        else:
            pw = d.textlength(r[2], font=fp) if r[2] else 0
            d.ellipse((x0, yy + 19, x0 + 9, yy + 28), fill=C_AGAVE)
            d.text((x0 + 22, yy + 2), ellipsis(d, r[1], fi, colw - 34 - pw), font=fi, fill=C_INK)
            if r[2]: d.text((x0 + colw - pw, yy + 2), r[2], font=fp, fill=C_INK)
    return i


def tarjetas(n):
    """Tarjeta vertical 1080x1350. Si el menú no cabe, genera páginas extra."""
    W, H, M, FOOT, HH = 1080, 1350, 64, 160, 470
    rows, pages = filas(n), []
    # --- página 1 ---
    img = Image.new("RGB", (W, H), C_BG); d = ImageDraw.Draw(img)
    img.paste(hero(n, W, HH), (0, 0))
    pv = promos_vigentes(n)
    if pv:
        pill(d, (M, HH - 78), "PROMO · " + pv[0]["t"], F(BLACK, 30), C_LIME, C_INK)
    y = HH + 40
    d.text((M, y), CATS.get(n["categorias"][0], {}).get("label", "").upper(), font=F(BOLD, 26), fill=C_TERRA); y += 44
    fn = F(BLACK, 74 if len(n["nombre"]) < 22 else 58)
    for line in wrap(d, n["nombre"], fn, W - 2 * M)[:2]:
        d.text((M, y), line, font=fn, fill=C_INK); y += fn.size + 10
    y += 14
    fd = F(REG, 30)
    for line in wrap(d, n["descripcion"], fd, W - 2 * M)[:2]:
        d.text((M, y), line, font=fd, fill=C_MUTED); y += 40
    y += 18
    d.line((M, y, W - M, y), fill=C_LINE, width=2); y += 24
    used = pintar_filas(d, rows, M, y, W - 2 * M, H - FOOT - 24)
    pages.append(img); rows = rows[used:]
    # --- páginas siguientes ---
    while rows:
        img = Image.new("RGB", (W, H), C_BG); d = ImageDraw.Draw(img)
        d.rectangle((0, 0, W, 190), fill=C_INK)
        d.text((M, 46), ellipsis(d, n["nombre"], F(BLACK, 60), W - 2 * M), font=F(BLACK, 60), fill="#FFFFFF")
        d.text((M, 128), "MENÚ (CONTINUACIÓN)", font=F(BOLD, 26), fill=C_LIME)
        if rows[0][0] != "h":   # repetir el título de la sección en curso
            prev = [r for r in filas(n)[:len(filas(n)) - len(rows)] if r[0] == "h"]
            if prev: rows = [prev[-1]] + rows
        used = pintar_filas(d, rows, M, 240, W - 2 * M, H - FOOT - 24)
        pages.append(img); rows = rows[used:]
    for k, im in enumerate(pages):
        pie(ImageDraw.Draw(im), W, H, M, FOOT, f"{k+1}/{len(pages)}" if len(pages) > 1 else None, n.get("tipo", "pedido"))
    return pages


def og(n):
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), C_INK)
    img.paste(hero(n, 600, H, centrar=(0.0, 0.5)), (0, 0))
    d = ImageDraw.Draw(img)
    x, y = 650, 70
    cat = CATS.get(n["categorias"][0], {}).get("label", "").upper()
    d.text((x, y), cat, font=F(BOLD, 24), fill=C_LIME); y += 46
    fn = F(BLACK, 60 if len(n["nombre"]) < 20 else 48)
    for line in wrap(d, n["nombre"], fn, W - x - 50)[:3]:
        d.text((x, y), line, font=fn, fill="#FFFFFF"); y += fn.size + 4
    y += 16
    fd = F(REG, 26)
    for line in wrap(d, n["descripcion"], fd, W - x - 50)[:3]:
        d.text((x, y), line, font=fd, fill="#D8D1C4"); y += 36
    pv = promos_vigentes(n)
    if pv:
        pill(d, (x, H - 150), "PROMO · " + pv[0]["t"], F(BLACK, 24), C_LIME, C_INK, pad=(18, 8))
    d.text((x, H - 70), "Vecinos Bonaterra · " + CTA.get(n.get("tipo"), CTA["pedido"]), font=F(SEMI, 24), fill=C_LIME)
    return img


os.makedirs("img/share", exist_ok=True)
for f in os.listdir("img/share"):
    os.remove(os.path.join("img/share", f))
shutil.rmtree("n", ignore_errors=True)
PAGINAS = {}

for n in NEG:
    paginas = tarjetas(n)
    for k, im in enumerate(paginas):
        im.save(f"img/share/{n['id']}{'' if k == 0 else '-' + str(k + 1)}.jpg", quality=84, optimize=True, progressive=True)
    PAGINAS[n["id"]] = len(paginas)
    og(n).save(f"img/share/{n['id']}-og.jpg", quality=82, optimize=True, progressive=True)
    v = hashlib.md5(open(f"img/share/{n['id']}-og.jpg", "rb").read()).hexdigest()[:8]
    t = html.escape(f"{n['nombre']} · Vecinos Bonaterra")
    desc = html.escape(n["descripcion"])
    dest = f"/#n/{n['id']}"
    write(f"n/{n['id']}/index.html", f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Vecinos Bonaterra">
<meta property="og:locale" content="es_MX">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{SITE}/n/{n['id']}/">
<meta property="og:image" content="{SITE}/img/share/{n['id']}-og.jpg?v={v}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{SITE}{dest}">
<meta http-equiv="refresh" content="0; url={dest}">
<script>location.replace("{dest}")</script>
</head><body><a href="{dest}">Ver {html.escape(n['nombre'])} en Vecinos Bonaterra</a></body></html>
""")

# ======================================================================
#  ESCRIBIR BASE DE CONOCIMIENTOS (necesita saber cuántas tarjetas tiene cada negocio)
# ======================================================================
shutil.rmtree("kb", ignore_errors=True)
fichas = {n["id"]: ficha_md(n) for n in NEG}
cats_md = {cid: catalogo_md(cid, C) for cid, C in CATALOGOS.items()}
for nid, md in fichas.items():
    write(f"kb/{nid}.md", md)
for cid, md in cats_md.items():
    write(f"kb/servicios-{cid}.md", md)

indice = ["", "## Negocios en la plataforma"] + [
    f"- {n['nombre']} ({', '.join(CATS[c]['label'] for c in n['categorias'] if c in CATS)}) — ficha: {SITE}/kb/{n['id']}.md" for n in NEG]
indice += ["", "## Catálogos de servicios"] + [f"- {C['titulo']} — {SITE}/kb/servicios-{cid}.md" for cid, C in CATALOGOS.items()]
completa = GENERAL + "\n".join(indice) + "\n\n---\n\n" + "\n---\n\n".join(list(fichas.values()) + list(cats_md.values()))
write("kb/base-completa.md", completa)
write("kb/index.html", f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Base de conocimientos · Vecinos Bonaterra</title>
<style>body{{font:16px/1.6 system-ui,sans-serif;max-width:820px;margin:0 auto;padding:24px 16px;color:#1E1B16;background:#FFFDF8}}h1{{margin-top:2.2em}}h2{{margin-top:1.6em;color:#1F5C4A}}h3{{color:#D9572F}}a{{color:#1F5C4A}}</style>
</head><body>
<p><i>Actualizado: {date.today().isoformat()} · Generado automáticamente desde el catálogo.</i></p>
{md_to_html(completa)}
</body></html>
""")


print(f"Listo: {len(NEG)} negocios, {sum(len(g['servicios']) for C in CATALOGOS.values() for g in C['grupos'])} servicios.")
print("KB:", sorted(os.listdir("kb")))
