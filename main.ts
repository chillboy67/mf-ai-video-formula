// Entry for make.fun: Best AI Video Formula for Animation.
// One text, at most 1000 characters: a compact, repeatable formula for AI
// animation video — prompt template, workflow, tool chain and settings
// that hold one character, one sound and one look across every scene.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "CHARACTER LOCK: [name], [age], [one outfit], [one hairstyle], [one voice line] — paste verbatim in every prompt. STYLE LOCK: [engine], [16:9], [24fps], [one color grade], seed fixed. PROMPT TEMPLATE: '[CHARACTER], [action], [setting], [camera move], [lighting], [style lock]'. WORKFLOW: 1) generate a 3s hero still and approve face and voice; 2) image-to-video per scene, same seed; 3) TTS with one voice ID, music bed at -12dB; 4) upscale and denoise pass. TOOLCHAIN: Midjourney stills, Runway or Kling video, ElevenLabs voice, CapCut assemble. RULE: never re-roll the character — only the action changes.");

// One formula, under 1000 characters — two locks (character, style), one
// prompt template, a four-step workflow, one toolchain, one rule. Paste
// the locks verbatim and the character survives every scene.
// The formula is the entry: nothing else is written to /output.
