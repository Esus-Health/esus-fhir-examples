'use strict';

const syntheticResources = (() => {
  // The values, IDs, code system and timestamps are fictional.
  const code = { coding: [{ system: 'https://example.invalid/CodeSystem/demo-lab', code: 'demo-measurement' }], text: 'Fictional lab measurement' };
  const observation = {
    resourceType: 'Observation', id: 'demo-observation', status: 'final', code,
    subject: { reference: 'Patient/demo-patient' },
    effectiveDateTime: '2026-01-01T12:00:00Z',
    valueQuantity: { value: 47, unit: '1', system: 'http://unitsofmeasure.org', code: '1' }
  };
  const versions = [
    { ...observation, meta: { versionId: '1', lastUpdated: '2026-01-01T12:05:00Z' } },
    { ...observation, status: 'corrected', meta: { versionId: '2', lastUpdated: '2026-01-01T12:20:00Z' },
      valueQuantity: { ...observation.valueQuantity, value: 41 },
      note: [{ text: 'Fictional transcription error corrected.' }] }
  ];
  return {
    patient: { resourceType: 'Patient', id: 'demo-patient', active: true },
    report: {
      resourceType: 'DiagnosticReport', id: 'demo-report', status: 'final',
      code: { text: 'Fictional lab report' },
      subject: { reference: 'Patient/demo-patient' },
      result: [{ reference: 'Observation/demo-observation' }]
    },
    versions
  };
})();
