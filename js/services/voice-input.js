/**
 * Microphone input for the speaking step:
 *   - speech recognition (Web Speech API, German) to check repeated sentences
 *   - audio recording (MediaRecorder) so learners can hear themselves
 * Both are optional browser features; callers check the is…Supported helpers.
 * Recordings stay in memory and are never uploaded or saved.
 */

const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null;

export const isRecognitionSupported = () => Recognition !== null;
export const isRecordingSupported = () =>
  typeof window.MediaRecorder === 'function' && Boolean(navigator.mediaDevices?.getUserMedia);

const ERROR_MESSAGES = {
  'not-allowed': 'Bitte erlaube den Zugriff auf das Mikrofon.',
  'service-not-allowed': 'Spracherkennung ist in diesem Browser nicht erlaubt.',
  'no-speech': 'Ich habe nichts gehört. Versuch es noch einmal.',
  'audio-capture': 'Kein Mikrofon gefunden.',
  network: 'Spracherkennung braucht eine Internetverbindung.',
};

export const recognitionErrorMessage = (code) => ERROR_MESSAGES[code] ?? 'Spracherkennung fehlgeschlagen.';

/**
 * Listens in German.
 * @param {object} handlers
 * @param {(text: string, isFinal: boolean) => void} handlers.onText
 * @param {(code: string) => void} [handlers.onError]
 * @param {() => void} [handlers.onEnd]
 * @param {boolean} [continuous] keep listening until stop() (for free speaking)
 * @returns {{ stop: () => void } | null}
 */
export function listen({ onText, onError = () => {}, onEnd = () => {} }, continuous = false) {
  if (!Recognition) return null;
  const recognition = new Recognition();
  recognition.lang = 'de-DE';
  recognition.continuous = continuous;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const text = [...event.results].map((result) => result[0].transcript).join(' ').trim();
    const isFinal = event.results[event.results.length - 1].isFinal;
    onText(text, isFinal);
  };
  recognition.onerror = (event) => onError(event.error);
  recognition.onend = onEnd;
  recognition.start();
  return { stop: () => recognition.stop() };
}

/**
 * Starts an audio recording.
 * @returns {Promise<{ stop: () => Promise<{ url: string, seconds: number }> }>}
 */
export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const recorder = new MediaRecorder(stream);
  const chunks = [];
  const startedAt = Date.now();
  recorder.ondataavailable = (event) => chunks.push(event.data);
  recorder.start();

  return {
    stop: () => new Promise((resolve) => {
      recorder.onstop = () => {
        for (const track of stream.getTracks()) track.stop();
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        resolve({ url: URL.createObjectURL(blob), seconds: Math.round((Date.now() - startedAt) / 1000) });
      };
      recorder.stop();
    }),
  };
}
