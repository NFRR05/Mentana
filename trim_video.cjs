const ffmpegPath = require('ffmpeg-static');
const { execSync } = require('child_process');

const inputFile = 'public/Vorrei_rendere_questa_immagine.mp4';
const outputFile = 'public/hero-bg.webm';

console.log('Using FFmpeg at:', ffmpegPath);
// Trim to 9 seconds (-to 9), remove audio (-an), convert to webm (-c:v libvpx-vp9)
const command = `"${ffmpegPath}" -y -i "${inputFile}" -to 9 -c:v libvpx-vp9 -b:v 1500k -an "${outputFile}"`;

console.log('Executing command...');
try {
  execSync(command, { stdio: 'inherit' });
  console.log('Video converted successfully to public/hero-bg.webm');
} catch (err) {
  console.error('Error during video conversion:', err);
}
