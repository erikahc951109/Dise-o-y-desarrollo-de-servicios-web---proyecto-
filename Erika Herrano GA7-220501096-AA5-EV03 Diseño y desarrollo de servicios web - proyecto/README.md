# Pluma Libre - Servicios (Evidencia GA7-220501096-AA5-EV03)

## Descripción
Servicio backend mínimo para el proyecto Pluma Libre. Proporciona endpoints para generar acrósticos automáticamente a partir de un nombre y opcionalmente un texto de soporte.

## Endpoints (documentación)

- **POST /api/acrosticos**
  - Descripción: Genera automáticamente un acróstico a partir del campo `name`. Si se incluye `text`, sus palabras se usan para mapear a las letras.
  - Body JSON de ejemplo:
    ```json
    { "name": "SENA", "text": "Sabiduría Energía Nobleza Aprendizaje" }
    ```
  - Respuesta de ejemplo:
    ```json
    {
      "id": 1,
      "name": "SENA",
      "generated": "S - Sabiduría\nE - Energía\nN - Nobleza\nA - Aprendizaje",
      "created_at": "2025-09-14T..."
    }
    ```

- **GET /api/acrosticos**
  - Lista todos los acrósticos guardados.

- **GET /api/acrosticos/:id**
  - Obtiene un acróstico por su id.

- **DELETE /api/acrosticos/:id**
  - Elimina un acróstico por su id.

## Cómo ejecutar
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor:
   ```bash
   npm start
   ```
3. Probar los endpoints con Postman o curl.

## Notas sobre la evidencia
- El código incluye comentarios en puntos clave.
- Para versionamiento: inicializar git, crear commits y subir a tu repositorio (incluye checklist.txt con el número de evidencia).
