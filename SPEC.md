# Especificación Técnica: La Correspondencia de Santa

Aplicación web construida con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**, desplegable en **Google Cloud Run**.

---

## 1. Arquitectura General

- **Frontend (`src/app/page.tsx`)**:
  - Diseño responsivo en dos paneles sobre un fondo navideño rojo carmesí con guirnaldas de pino, regalos, esferas, estrellas, copos y bastones de caramelo (`src/components/NavidadDecoracion.tsx`).
  - **Panel izquierdo ("Querido Santa,")**: hoja blanca con marco rayado navideño, campos `"Tu nombre"`, `"Tu ciudad"` y `"Tu carta para Santa"` (límite de 500 caracteres), chips de sugerencias rápidas y botón `"Enviar carta al Polo Norte"`.
  - **Panel derecho ("Buzón Postal Navideño")**: pestañas `"Postal de Santa"` y `"Cartas recientes"`, estado de carga `"Los elfos están entregando tu carta..."` y postal de respuesta (`src/components/PostalSanta.tsx`) con marco verde pino ilustrado, hoja blanca pautada, firma caligráfica y sello oficial rojo con letras doradas.

- **Backend (`src/app/api/carta/route.ts`)**:
  - `POST /api/carta`: valida que `nombre`, `ciudad` y `carta` no estén vacíos y que `carta` no supere los `500` caracteres; genera la respuesta con `generarRespuesta({ nombre, ciudad, carta })`, guarda el registro en memoria del servidor y responde con HTTP `201`.
  - `GET /api/carta`: devuelve las cartas recientes con `Cache-Control: no-store`.

---

## 2. Generación de Respuestas con Gemini en Vertex AI (`src/lib/santa.ts`)

`generarRespuesta({ nombre, ciudad, carta })` es una función asíncrona (`Promise<string>`) que utiliza el SDK oficial **`@google/genai`** configurado para **Vertex AI**:

- **Autenticación**: sin API keys; utiliza **Application Default Credentials (ADC)** (cuenta de servicio de Cloud Run en producción o `gcloud auth application-default login` en desarrollo local).
- **Configuración mediante variables de entorno**:
  - `GOOGLE_CLOUD_PROJECT`: ID del proyecto de Google Cloud (p. ej. `mi-santa-518002`).
  - `GOOGLE_CLOUD_LOCATION`: ubicación de Vertex AI (por defecto `global`).
  - `GEMINI_MODEL`: identificador del modelo Gemini (por defecto `gemini-3-flash-preview`).
- **Comportamiento del modelo (`systemInstruction`)**:
  - Tono cálido, mágico, cercano, amigable y lleno de espíritu navideño.
  - Responde en el **mismo idioma** en que esté escrita la carta del usuario (español por defecto).
  - Limita la respuesta a un **máximo de 2 párrafos** y menciona algún detalle específico de lo que pidió o contó en la carta.
  - Personaliza la respuesta usando el nombre del remitente, incluye un comentario original sobre su ciudad y menciona elementos del Polo Norte (los elfos, Rodolfo o el trineo).
  - En la despedida desea éxito para el **2027**, asegura que todo irá bien y anima a aprender de tecnología, cuidar el medio ambiente y ser mejores personas cada día.
- **Respaldo (Fallback)**:
  - Si `GOOGLE_CLOUD_PROJECT` no está definido o si la llamada a Vertex AI falla o devuelve texto vacío, `generarRespuesta` registra una advertencia en consola y devuelve automáticamente una respuesta generada con las plantillas locales en español (`PLANTILLAS_SANTA`).

---

## 3. Despliegue en Google Cloud Run

- `next.config.ts` configurado con `output: 'standalone'`.
- `Dockerfile` multi-etapa (`deps`, `builder`, `runner`) escuchando en `0.0.0.0:8080`.
- `.dockerignore`, `.gcloudignore` y `.gitignore` excluyendo `node_modules`, `.next`, `.git` y `.env*`.
- Permisos IAM necesarios para la cuenta de servicio de Cloud Run: `roles/aiplatform.user` con `aiplatform.googleapis.com` habilitado.
