# Esus Health FHIR R4 examples

[Leer en español](README.es.md)

**A corrected lab result, two ways to read it.** An interactive, offline example
of how a FHIR R4 `DiagnosticReport` references an `Observation`.

## Try it in under a minute

1. [Download the ZIP](https://github.com/Esus-Health/esus-fhir-examples/archive/refs/heads/main.zip)
   and extract it, or clone this repository.
2. Open [`index.html`](index.html) from the extracted folder in a browser. No
   server, dependencies, network, API keys or account are needed.
3. Change **Report result reference** and compare the resource JSON:
   - `Observation/demo-observation` resolves to version **2**, the corrected
     fictional value (**41**) in this simulation.
   - `Observation/demo-observation/_history/1` resolves to version **1**,
     the original fictional value (**47**).
4. Inspect the `history` Bundle: both versions share an Observation ID and
   point to the same synthetic subject. The viewer groups the report, resolved
   observation, history and patient as separate JSON entries.

The example's key distinction: a logical reference identifies the resource, while
a version-specific reference identifies one revision. Whether a report should
retain a particular version is a workflow and implementation-guide decision, not
a default rule prescribed here. Real clients need to handle server capabilities,
authorization and missing history.

## Verify

```sh
bash scripts/quality-gate.sh
```

The tests run the scripts loaded by `index.html` against a minimal DOM stub and
verify both reference modes. They do not require network access or an Esus account.

## Scope and references

- This is a local demonstration with completely fictional records, values and
  identifiers. The demo does not make HTTP requests, run a FHIR server, validate
  resources against a specific implementation guide, or demonstrate a clinical
  integration. The history and resolver are simulated, not Esus API responses.
- FHIR R4: [Observation](https://hl7.org/fhir/R4/observation.html),
  [DiagnosticReport](https://hl7.org/fhir/R4/diagnosticreport.html),
  [references](https://hl7.org/fhir/R4/references.html) and
  [REST: read, vread and history](https://hl7.org/fhir/R4/http.html).
- For a separate API exercise, see the [Esus Developer Kit](https://esus.health/en/docs/developer-kit/overview/)
  and the [Esus Postman quickstart](https://www.postman.com/esushealth-9329358/esus-health-api/collection/dt2lay7/esus-health-fhir-r4-quickstart).
  Follow the quickstart's authentication instructions in your own test
  organization and use synthetic data only.
