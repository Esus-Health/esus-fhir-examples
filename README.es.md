# Ejemplos FHIR R4 de Esus Health

[Read in English](README.md)

**Un resultado de laboratorio corregido, dos formas de leerlo.** Un ejemplo
interactivo y local de cómo un `DiagnosticReport` referencia una
`Observation` en FHIR R4.

## Probalo en menos de un minuto

1. [Descargá el ZIP](https://github.com/Esus-Health/esus-fhir-examples/archive/refs/heads/main.zip)
   y descomprimilo, o cloná el repositorio.
2. Abrí [`index.html`](index.html) desde la carpeta en el navegador.
   No requiere servidor, dependencias, red, cuenta ni clave de API.
3. Cambiá **Report result reference** y compará el JSON:
   - `Observation/demo-observation` resuelve la versión **2**, el valor
     ficticio corregido (**41**) en la simulación.
   - `Observation/demo-observation/_history/1` conserva la lectura de la
     versión **1**, el valor ficticio original (**47**).
4. Mirá el Bundle de historial: ambas versiones mantienen el mismo ID de
   Observation y apuntan al mismo sujeto sintético. El visor agrupa por separado
   el informe, la observación resuelta, el historial y el paciente.

Una referencia lógica identifica el recurso. Una referencia versionada
identifica una revisión concreta. Qué conviene conservar en un informe depende
del flujo de trabajo y de la guía de implementación. Un cliente real tiene que
considerar los permisos y las capacidades del servidor, y qué hacer cuando el
historial no está disponible.

## Verificación

```sh
bash scripts/quality-gate.sh
```

La prueba ejecuta los scripts que carga `index.html` con un DOM mínimo
simulado y verifica los dos modos. No usa red ni cuenta de Esus.

## Alcance y referencias

- Todos los registros, valores e identificadores son inventados. La demo no
  ejecuta un servidor FHIR, no hace llamadas HTTP ni valida perfiles de una
  guía de implementación. El historial y la resolución se simulan localmente;
  no son respuestas de la API de Esus ni una indicación clínica.
- FHIR R4: [Observation](https://hl7.org/fhir/R4/observation.html),
  [DiagnosticReport](https://hl7.org/fhir/R4/diagnosticreport.html),
  [referencias](https://hl7.org/fhir/R4/references.html) y
  [REST: read, vread e historial](https://hl7.org/fhir/R4/http.html).
- Si querés probar la API por separado, consultá el [Esus Developer Kit](https://esus.health/es/docs/developer-kit/overview/)
  y el [quickstart de Postman](https://www.postman.com/esushealth-9329358/esus-health-api/collection/dt2lay7/esus-health-fhir-r4-quickstart).
  Usá una organización propia de prueba con datos sintéticos.
