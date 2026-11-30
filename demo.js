'use strict';

(() => {
  const { patient, report, versions } = syntheticResources;
  const current = versions.at(-1);
  const resourcesByReference = new Map([
    [patient.resourceType + '/' + patient.id, patient],
    [current.resourceType + '/' + current.id, current],
    ...versions.map(resource => [
      resource.resourceType + '/' + resource.id + '/_history/' + resource.meta.versionId,
      resource
    ])
  ]);

  const mode = document.getElementById('reference');
  const summary = document.getElementById('summary');
  const renderedJson = document.getElementById('resources');

  function render() {
    const logicalReference = report.result[0].reference;
    const reference = mode.value === 'logical'
      ? logicalReference
      : logicalReference + '/_history/1';
    const representedReport = { ...report, result: [{ reference }] };
    const resolved = resourcesByReference.get(reference);
    summary.textContent = 'Observation version ' + resolved.meta.versionId
      + ' · status: ' + resolved.status + ' · value: ' + resolved.valueQuantity.value;
    renderedJson.textContent = JSON.stringify({
      report: representedReport,
      resolvedObservation: resolved,
      observationHistory: { resourceType: 'Bundle', type: 'history', total: versions.length,
        entry: [...versions].reverse().map(resource => ({
          fullUrl: 'https://example.invalid/fhir/Observation/' + resource.id,
          resource,
          request: { method: resource.meta.versionId === '1' ? 'POST' : 'PUT',
            url: resource.meta.versionId === '1' ? 'Observation' : 'Observation/' + resource.id },
          response: { status: resource.meta.versionId === '1' ? '201 Created' : '200 OK',
            etag: 'W/"' + resource.meta.versionId + '"', lastModified: resource.meta.lastUpdated }
        })) },
      referencedPatient: patient
    }, null, 2);
  }

  mode.addEventListener('change', render);
  render();
})();
