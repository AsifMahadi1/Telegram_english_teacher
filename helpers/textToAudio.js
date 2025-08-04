import gtts from 'google-tts-api';
import fetch from 'node-fetch';
import fs from 'fs/promises'; // promise ভিত্তিক fs


export async function generateSpeechAudio(text, fileName = 'speech.mp3', lang = 'en', slow = false) {
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    throw new Error('Invalid text input');
  }

  const url = gtts.getAudioUrl(text, {
    lang,
    slow,
    host: 'https://translate.google.com',
  });


  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch audio: ${response.statusText}`);
  }

  const buffer = await response.arrayBuffer();
  await fs.writeFile(fileName, Buffer.from(buffer));


  return fileName;
}
