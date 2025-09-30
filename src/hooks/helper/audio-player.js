/**
 * audio-player.js
 * The URL now points to the root, which is where files in the `public` directory are served from.
 */
export async function startAudioPlayerWorklet() {
  const audioContext = new AudioContext({ sampleRate: 24000 });

  // If it's "suspended", we need to resume it.
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  const workletURL = new URL("./pcm-player-processor.js", import.meta.url);
  await audioContext.audioWorklet.addModule(workletURL);

  const audioPlayerNode = new AudioWorkletNode(
    audioContext,
    "pcm-player-processor",
  );
  audioPlayerNode.connect(audioContext.destination);

  return [audioPlayerNode, audioContext];
}
