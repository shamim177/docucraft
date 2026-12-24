# Documentary edit plan schema (conceptual)

The schema is intentionally engine-neutral. Adapt it to the installed renderer's actual contract; do not assume these field names are accepted by Remotion or another engine without an adapter.

## Project
- `project`: title, language, duration target, width, height, fps, delivery profile.
- `style`: tone, visual references, palette, typography, grade notes, motion restraint.
- `sources`: media inventory, source in/out, provenance, rights status, restrictions.
- `claims`: factual claim ledger with references and status.

## Scenes
Each scene contains:
- `id`, `order`, `purpose`, `story_beat`;
- `source_segments`: source ID, in/out, playback speed, crop/reframe and rationale;
- `audio_segments`: source ID, in/out, role (dialogue, ambience, music, effect), gain/fades;
- `graphics`: type, content, position, duration, source/claim reference, disclosure label;
- `captions`: exact text, speaker, start/end, language;
- `transition_in`, `transition_out` and rationale;
- `estimated_duration`, `uncertainties`, `review_flags`.

## Validation rules

- All source IDs must exist in `sources`.
- All in/out points must be within source duration and in < out.
- Scene order and timeline positions must be unambiguous.
- Every factual title, date, quote, statistic and map label must reference a claim or approved user-supplied fact.
- Third-party assets must have a rights status; unknown is not equivalent to licensed.
- Generated/reconstructed/representative visuals require a disclosure label when ambiguity is possible.
- Captions must not claim words absent from the source transcript.
- Output dimensions and frame rate must match the delivery profile.
