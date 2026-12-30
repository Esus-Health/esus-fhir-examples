# Working on this repository

Public, offline FHIR R4 examples. Everything here is visible to anyone, and merging to `main` publishes it with GitHub Pages.

- Use synthetic data only. Never add real records, credentials, internal URLs or private Esus details.
- No dependencies, build step, network calls or account. `index.html` must work when opened from disk.
- Use `example.invalid` for fictional systems and URLs.
- Keep `README.md` and `README.es.md` equivalent.
- Do not present the simulation as an Esus API response or as clinical guidance.

## Quality standards

- **Less code.** Delete before adding. No dependencies, wrappers or options that nobody uses.
- **Readable by people.** Clear names, and comments that explain why. Update both READMEs with the behavior they describe.
- **Tested.** Cover valid and failing paths. A test must fail when the behavior breaks.
- **Nothing dead.** Remove unused files, code, comments and fixtures.
- **Limits.** Up to 300 lines per file, 50 per function and a complexity of 20.

## Verify

```sh
bash scripts/quality-gate.sh
```

Then open `index.html` and switch between both reference modes.
