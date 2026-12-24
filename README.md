# DOCUCRAFT — AI Documentary Editing Skill

A Claude-compatible skill package for documentary story development, paper editing, visual planning, sound design, finishing and quality control.

## Install

Copy `skills/docucraft` into your Claude Code skills directory, for example:

- Project skill: `.claude/skills/docucraft/`
- User skill: `~/.claude/skills/docucraft/`

The folder must contain `SKILL.md` at its root.

## Use

Ask Claude Code to use the DOCUCRAFT skill and provide your footage, transcript/script, references and delivery requirements. The skill first inventories the material and prepares a paper edit. It can render only when an actual compatible media engine and dependencies are available.

## Scope

This is an editorial skill and planning package, not a bundled Premiere Pro replacement or a complete rendering engine. The JSON plan is engine-neutral; connect it to a Remotion/FFmpeg adapter before expecting automatic MP4 output. The included validator checks only basic JSON structure and source references.

## Ethical and technical safeguards

The skill explicitly protects source integrity, factual accuracy, archival provenance, asset rights, accurate subtitles, and disclosure of illustrative/reconstructed/generated imagery.
