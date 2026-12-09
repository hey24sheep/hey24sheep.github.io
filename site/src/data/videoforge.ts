// Shared facts for the videoforge page, its structured data, the sitemap and llms.txt.
// Every claim here comes from the videoforge repo (README.md, NOTICE, docs); don't add claims it doesn't make.
import { site } from './site';

export const repo = 'https://github.com/hey24sheep/videoforge';
export const url = `${site.url}/videoforge`;
export const media = '/media/videoforge/';
export const description = 'Free, open-source AI video generator: turn a script into finished YouTube (16:9) and Shorts (9:16) episodes with open models on your own NVIDIA GPU or CPU.';
export const definition = 'videoforge is a free, open-source AI video production pipeline by hey24sheep. It turns a written script into finished YouTube and Shorts episodes with open-weight models on your own machine.';

// date: when the clip was added to the videoforge repo (git log --diff-filter=A of docs/media).
export const showreel = { name: 'videoforge showreel', seconds: 15, date: '2026-11-11T02:14:19+05:30', text: 'Made end to end by videoforge on one 8 GB laptop GPU: script, AI shots, original music, grade and titles. No stock footage.' };
export const samples = [
  { id: 'script_to_film', date: '2026-12-09T01:42:56Z', name: 'Script to film', style: 'isometric', voice: 'bf_emma', music: 'piano + drone', tags: ['isometric', 'bf_emma', 'piano + drone'] },
  { id: 'paper_fox', date: '2026-12-09T02:06:16Z', name: 'The paper fox', style: 'papercraft', voice: 'bf_isabella', music: 'music box', tags: ['papercraft', 'bf_isabella', 'music box'] },
  { id: 'small_world', date: '2026-12-09T07:50:23Z', name: 'Small world', style: 'hyper-real macro', voice: 'bm_lewis', music: 'minimal arpeggio', tags: ['hyper-real macro', 'bm_lewis', 'minimal arpeggio'] },
  { id: 'ink_rain', date: '2026-12-09T05:39:28Z', name: 'Ink & rain', style: 'ink wash', voice: 'af_sky and bm_fable', music: 'koto', tags: ['ink wash', '2 voices', 'koto'] },
  { id: 'deep_blue', date: '2026-12-09T05:44:31Z', name: 'Deep blue', style: 'realistic', voice: 'bm_george, with am_michael on the radio', music: 'dark pad', tags: ['realistic', 'narrator + radio', 'dark pad'] },
  { id: 'neon_market', date: '2026-12-09T06:20:54Z', name: 'Neon night market', style: 'cyberpunk', voice: 'am_onyx, with af_heart as the vendor', music: 'synthwave', tags: ['cyberpunk', 'narrator + vendor', 'synthwave'] },
].map((s) => ({ ...s, seconds: 10, text: `A ${s.style} sample made end to end by videoforge on a CPU: its own script, voice (${s.voice}) and score (${s.music}), about 10 s at 1080p.` }));

// The feature table of the videoforge README, one line each.
export const features = [
  'Script to screen: describe a series once in YAML, write each episode as a spec or a small generator script, build',
  'Consistent characters: a cast sheet locks each face across every shot and episode, checked by face similarity',
  'Acted voices: every line is acted several times, transcribed and scored; only a take that passes every gate is used',
  'Talking shots: audio-driven acting with lip-sync',
  'Film-like camera: eased dolly, pan, orbit and handheld moves, motion blur, 2.5D depth parallax',
  'Quality gates: smears, jitter, frozen or black frames, lip-sync, floating props, loudness, safe-area text; bad takes are re-made',
  'Cached everywhere: AI material is made once; editing one shot re-renders only that shot',
  'Title sequences: 3D photo-card intros and outros',
  'Open-model judges for scripts, dialogue, music, clips and stills',
  'MCP server: any AI agent can write, render, check and judge',
  'Formats: YouTube 16:9 1080p and 4K, vertical 9:16 for Shorts, Reels and TikTok',
];

// Questions people (and AI assistants) ask; shown on the page and repeated in FAQPage data and llms.txt.
// Answers follow the FAQ and licence sections of the videoforge README.
export const faq: { q: string; a: string }[] = [
  { q: 'What is videoforge?', a: `${definition} One episode spec makes YouTube 16:9 (1920x1080), YouTube 4K (3840x2160) and vertical 9:16 (1080x1920) for YouTube Shorts, Instagram Reels and TikTok, with burned-in captions, at 60 fps by default.` },
  { q: 'Can I make AI videos without a paid API or a subscription?', a: 'Yes. Every model videoforge uses is open-weight and runs locally; weights download once, on first use. There are no credits, keys or accounts. Scripts, voices and footage never leave your PC.' },
  { q: 'Does it run on an 8 GB GPU? On a laptop? Without a GPU?', a: 'Yes. It runs on any NVIDIA GPU with 8 GB of VRAM or more; 8 GB is the minimum, and the videoforge showreel was made on an 8 GB laptop GPU. Without an NVIDIA GPU, compositing, captions, the audio mix, title sequences, voices and FastWan AI clips run on the CPU, more slowly (CPU voices install on Linux, not macOS); key frames, the other clip engines, lip-sync and music need the GPU.' },
  { q: 'Which AI models does it use?', a: 'Kandinsky 6.0 Lite, LTX-2.5, Wan2.2 and FastWan2.2 for image-to-video; Z-Image-Turbo and FLUX.2 Klein for key frames and the cast lock; Chatterbox, Qwen3-TTS and Kokoro for voices; MuseTalk, LatentSync and InfiniteTalk for talking shots; ACE-Step for music; Qwen3-VL as the judge.' },
  { q: "How does it keep a character's face the same across shots?", a: 'A series cast sheet holds reference images; each key frame is edited towards the face crops, checked with face similarity, and re-rolled when it does not match.' },
  { q: 'How fast is it?', a: 'Every stage is cached, so after an edit only what changed is made again. The target is a one-minute episode re-rendered in 1 to 2 minutes on a GPU. The bundled demo takes about 10 s on the GPU and about 4 minutes on a CPU with 4 render jobs.' },
  { q: 'Can an AI agent drive it?', a: 'Yes: vf-mcp is an MCP server with about 30 tools (write an episode, lint, build, check, judge, release), usable from Claude Code, Claude Desktop or any MCP client.' },
  { q: 'How is it different from a node-graph tool or a cloud video app?', a: "Node-graph tools generate single images or clips; cloud apps render on someone else's servers and charge per second. videoforge is a whole production line for a series: script checks, acted and transcribed voices, locked characters, clips with automatic quality gates and re-rolls, a virtual camera, grade, captions, mix, and a release cut with intro and outro, all cached so an edit re-renders in minutes, on your own machine." },
  { q: 'Is it free? Can I use the videos commercially?', a: 'The code is free and open source under Apache-2.0. What you may do with the output depends on the licences of the models you use: the model table in the docs lists each one (LTX-2.5 has a revenue limit). Every render carries a small corner mark by default.' },
  { q: 'Who makes videoforge?', a: `hey24sheep (${site.name}, HTG Productions). The source code is on GitHub at github.com/hey24sheep/videoforge.` },
];
