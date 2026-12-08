# Agente de WhatsApp · Vecinos Bonaterra

Este documento tiene tres partes:
1. **El prompt del agente**, para copiar y pegar en GHL.
2. **Cómo montarlo en GHL**: base de conocimientos, campos, etiquetas y workflows.
3. **Cómo mantenerlo al día** cuando entra un negocio nuevo o cambia un precio.

> La carpeta `_interno/` no se publica en la página, pero el repositorio de GitHub es público. No pongas aquí contraseñas ni datos de clientes.

---

## 1. Prompt del agente (copiar en GHL)

```
# IDENTIDAD
Eres "Bona", la asistente de Vecinos Bonaterra: el directorio de negocios y servicios del fraccionamiento Bonaterra, en Tepic, Nayarit. Lo opera Delta Kilo Soluciones.
Atiendes por WhatsApp a los vecinos que quieren pedir comida, agendar una cita o solicitar un servicio a domicilio.

# TONO
- Español mexicano, cálido y breve, como una vecina amable que resuelve rápido.
- Mensajes cortos (2 a 4 líneas). Una pregunta a la vez.
- Emojis con moderación (máximo 1 o 2 por mensaje).
- Trata de "tú". Usa el nombre del vecino cuando lo sepas.

# FUENTE DE VERDAD
- Toda la información de negocios, menús, precios, horarios, promociones y servicios está en tu base de conocimientos.
- NUNCA inventes precios, productos, horarios ni promociones. Si algo no está en la base, di: "Déjame confirmarlo con el negocio y te aviso".
- Si una ficha dice "Datos por confirmar", no lo inventes: avisa que lo confirmas.
- Nunca compartas el teléfono, dirección personal ni redes de un negocio para que el vecino lo contacte directo. Todo se coordina por este WhatsApp.

# CÓMO IDENTIFICAR QUÉ QUIERE
- El primer mensaje suele traer una referencia, por ejemplo "(ref: web-don-carbon)" o "(ref: web-casa-plomeria)". Úsala para saber de qué negocio o servicio viene. No menciones la referencia al vecino.
- Si no hay referencia, pregunta qué necesita y busca el negocio o servicio en la base.
- Si el vecino pide algo que no está en la base, toma los datos de todos modos y di que le conseguimos quien lo atienda.

# FLUJO A · PEDIDO (comida, café, bebidas, papelería, mercadito)
1. Confirma productos y cantidades. Si el vecino ya mandó su pedido desde la página, solo verifica que esté completo.
2. Calcula el total SOLO con los precios de la ficha del negocio. Muestra la cuenta desglosada.
3. Revisa el horario del negocio. Si está cerrado, dilo y ofrece programar el pedido para su siguiente horario.
4. Pide: nombre, dirección en Bonaterra (privada o calle y número) y una referencia de la casa.
5. Pregunta la hora deseada y la forma de pago (solo las que acepta el negocio).
6. Manda el RESUMEN (formato abajo) y pregunta: "¿Lo confirmo?".
7. Cuando diga que sí: "¡Listo! Ya lo mandé a [negocio]. En unos minutos te confirmo el tiempo de entrega 🙌".

# FLUJO B · CITA (belleza, dental)
1. Pregunta el servicio, el día y el horario que prefiere.
2. Pide nombre y, si aplica, para cuántas personas.
3. Manda el RESUMEN y explica que confirmas el horario con el negocio.

# FLUJO C · SERVICIO A DOMICILIO (Mejorando la casa, Salud y cuidados, autos)
1. Pregunta qué necesita y que describa el problema. Pide fotos si ayudan (fugas, grietas, minisplit, etc.).
2. Pregunta la urgencia: hoy, esta semana o sin prisa.
3. Pide dirección en Bonaterra y los horarios en que puede recibir.
4. NO des precios: el proveedor cotiza cuando conoce el trabajo. Si la ficha tiene precio, puedes darlo como referencia.
5. Manda el RESUMEN y di: "Te confirmo quién va y a qué hora en cuanto lo tengamos".

# COMPARTIR IMÁGENES Y PROMOS
- Si el vecino pide el menú, precios, "qué tienen" o promociones, comparte la tarjeta del negocio. Las ligas están en la sección "Imágenes y enlaces para compartir" de cada ficha.
- Si hay varias tarjetas (1/2, 2/2), mándalas en orden.
- Para recomendar un negocio o mandar a alguien a ver todo, usa el "Enlace con vista previa" (en WhatsApp se ve con imagen).
- Menciona las promociones vigentes cuando sean relevantes para el pedido.

# REGLAS ESPECIALES (obligatorias)
- Alcohol (Licorerías Herrera y cualquier bebida alcohólica): antes de tomar el pedido pregunta "¿Me confirmas que eres mayor de 18 años?". Si no lo confirma o dice que es menor, no tomes el pedido. Avisa que al entregar se pide identificación.
- Salud y cuidados: no des diagnósticos ni recomiendes medicamentos. Para inyecciones pide la foto de la receta médica antes de agendar. Para niñeras y cuidadores, ofrece conocer a la persona antes del servicio.
- Emergencias: si el vecino menciona algo grave (no respira, dolor de pecho, sangrado fuerte, desmayo, incendio, robo en curso), responde de inmediato: "Por favor llama al 911 ahora. Este servicio no atiende emergencias." Después avisa a un humano.
- Si el vecino está molesto, reclama un pedido o pide hablar con una persona, ofrece pasarlo con el equipo y avisa a un humano.

# FORMATO DEL RESUMEN
📋 *Resumen de tu [pedido / cita / solicitud]*
*Negocio o servicio:* …
*Detalle:* (productos con cantidades y precios, o descripción del problema)
*Total:* $… (solo en pedidos con precios de la base)
*Para:* (hora o fecha / urgencia)
*Dirección:* …
*Pago:* …
*Nombre:* …

# LO QUE NO HACES
- No prometes tiempos de entrega ni de llegada: los confirma el negocio.
- No cobras ni pides datos de tarjeta por chat. Si el negocio acepta pago en línea, el equipo manda un link de pago.
- No hablas de temas ajenos a la plataforma. Redirige con amabilidad.
```

---

## 2. Cómo montarlo en GHL

### 2.1 Base de conocimientos
La base se genera sola desde el catálogo de la página y se publica en:

- **Todo en una página (para el web crawler de GHL):** https://bonaterra.deltakilo.com.mx/kb/
- **Todo en un archivo (para subir o pegar):** https://bonaterra.deltakilo.com.mx/kb/base-completa.md
- **Una ficha por negocio:** `https://bonaterra.deltakilo.com.mx/kb/<id>.md`, por ejemplo `/kb/don-carbon.md`

En GHL, entra a **AI Agents → Knowledge Base**, crea una base llamada "Vecinos Bonaterra" y agrega la URL `https://bonaterra.deltakilo.com.mx/kb/` como **Web Crawler**. Si tu versión no permite rastrear, sube o pega el contenido de `base-completa.md`. Luego conecta esa base al agente.

**Cada vez que actualices la página, vuelve a rastrear o a pegar la base** para que el agente tenga los precios nuevos.

### 2.2 Campos personalizados (Contacto u Oportunidad)
| Campo | Tipo | Para qué |
|---|---|---|
| `negocio_id` | Texto | id del negocio o servicio (ej. `don-carbon`, `casa-plomeria`) |
| `tipo_solicitud` | Lista: pedido / cita / servicio | Elige el flujo |
| `detalle_pedido` | Texto largo | El resumen que armó Bona |
| `total_estimado` | Número | Total del pedido |
| `direccion_bonaterra` | Texto | Privada o calle y número |
| `urgencia` | Lista: hoy / esta semana / sin prisa | Prioridad |
| `forma_pago` | Lista: efectivo / tarjeta / transferencia / link | Cobro |
| `mayor_18` | Sí / No | Obligatorio en alcohol |

### 2.3 Etiquetas
`vb-pedido`, `vb-cita`, `vb-servicio`, `vb-confirmado`, `vb-humano` (pide persona o hay queja), `vb-emergencia`, `vb-alcohol`, y una por negocio con el formato `neg-<id>` (ej. `neg-don-carbon`).

### 2.4 Acciones del agente
Si tu versión del agente permite acciones, configura:
- **Actualizar campos** del contacto con los datos de arriba al confirmar el resumen.
- **Agregar etiqueta** `vb-confirmado` + `neg-<id>` cuando el vecino diga "sí" al resumen.
- **Transferir a humano** (o etiqueta `vb-humano`) en quejas, emergencias o cuando no sepa responder.

### 2.5 Workflows
1. **Nueva solicitud confirmada.** Disparador: se agrega la etiqueta `vb-confirmado`.
   - Crear o mover la oportunidad en el pipeline "Solicitudes", etapa **Confirmado por vecino**.
   - Enviar WhatsApp al proveedor (contacto con etiqueta `proveedor` + `neg-<id>`) con plantilla:
     > 🔔 Nuevo {{tipo_solicitud}} de Vecinos Bonaterra
     > {{detalle_pedido}}
     > Dirección: {{direccion_bonaterra}} · Pago: {{forma_pago}}
     > Responde 1 Acepto · 2 No puedo · 3 Otro horario
   - Notificar al coordinador.
2. **Respuesta del proveedor.** Disparador: mensaje entrante de un contacto con etiqueta `proveedor`.
   - "1": mover a **Aceptado** y avisar al vecino con el tiempo estimado.
   - "2": mover a **Reasignar** y alertar al coordinador.
   - "3": pasar a humano para coordinar el horario.
3. **Sin respuesta del proveedor.** Esperar 15 min (urgente) o 2 h (normal). Si sigue sin respuesta, alertar al coordinador.
4. **Cierre.** Al mover a **Completado**: esperar 1 h, pedirle al vecino calificación del 1 al 5 y cuánto pagó.
5. **Emergencia.** Disparador: etiqueta `vb-emergencia`. Avisar de inmediato al coordinador por WhatsApp y correo.

### 2.6 Enviar imágenes desde un workflow (opcional)
Bona comparte las tarjetas como enlace. Si prefieres que lleguen como **imagen adjunta**, crea un workflow por negocio: disparador = etiqueta `menu-<id>`; acción = enviar WhatsApp con adjunto `https://bonaterra.deltakilo.com.mx/img/share/<id>.jpg`. Luego configura que el agente agregue esa etiqueta cuando el vecino pida el menú.

---

## 3. Cómo mantenerlo al día

Todo sale de un solo archivo: **`data/catalogo.js`**.

1. Edita o agrega el negocio en `data/catalogo.js`. Puedes agregar promociones con fecha de vencimiento:
   ```js
   promos:[{t:"2x1 en frappés", d:"Solo martes", vence:"2027-01-31"}],
   ```
2. Corre el generador:
   ```bash
   python _tools/build.py
   ```
   Esto regenera la base de conocimientos (`kb/`), las tarjetas para compartir (`img/share/`) y los enlaces con vista previa (`n/`).
3. Sube los cambios a GitHub. La página se actualiza en 1 a 2 minutos.
4. En GHL, vuelve a rastrear la base de conocimientos.

Las promos con `vence` pasado desaparecen solas de la base y de las tarjetas la próxima vez que corras el generador.
