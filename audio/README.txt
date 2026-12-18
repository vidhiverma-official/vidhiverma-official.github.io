REWIND — Intro Mix audio
=========================

intro-mix.mp3 (present, approx. 97 seconds, MP3 128 kbps) is Vidhi's
own ElevenLabs instant voice clone recording, as provided by Vidhi.
audio/status.json is set to "ready": true, and the Side A player
(plus the cassette play button, synced with it) plays the recording
with real progress/duration controls.

To replace it, generate the narration in ElevenLabs with the clone,
download the MP3, and save it over audio/intro-mix.mp3 (or point the
<source> in index.html at your new file). Keep status.json ready=true.

If the file is ever removed, set ready=false. The player then
honestly reports the recording is in production instead of failing.
