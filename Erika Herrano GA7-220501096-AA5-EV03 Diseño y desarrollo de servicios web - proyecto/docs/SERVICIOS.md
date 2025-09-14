Documentación de servicios - Pluma Libre (detallada)

1) POST /api/acrosticos
   - Parametros:
     - name (string) - obligatorio - nombre o palabra base para generar el acróstico.
     - text (string) - opcional - texto con palabras que se mapearán a las letras de 'name' en orden.
   - Comportamiento:
     - Si 'text' tiene suficientes palabras, cada palabra se asigna a una letra.
     - Si 'text' no tiene suficientes palabras o no se provee, se usan palabras por defecto para completar.
   - Ejemplo de uso en curl:
     curl -X POST http://localhost:3000/api/acrosticos -H "Content-Type: application/json" -d '{"name":"Ana","text":"amor nobleza alegria"}'

2) GET /api/acrosticos
   - Listar todos

3) GET /api/acrosticos/:id
   - Obtener por id

4) DELETE /api/acrosticos/:id
   - Eliminar por id
