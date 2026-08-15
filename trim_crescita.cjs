const ffmpegPath = require('ffmpeg-static');
const { execSync } = require('child_process');

const inputFile = 'public/crescita-personale-video.mp4';
const outputFile = 'public/crescita-video.webm';

console.log('Using FFmpeg at:', ffmpegPath);
// Start at second 4 (-ss 4), duration 4 seconds (-t 4), remove audio (-an), convert to webm (-c:v libvpx-vp9)
const command = `"${ffmpegPath}" -y -ss 4 -i "${inputFile}" -t 4 -c:v libvpx-vp9 -b:v 1500k -an "${outputFile}"`;

console.log('Executing command...');
try {
  execSync(command, { stdio: 'inherit' });
  console.log('Video converted successfully to public/crescita-video.webm');
} catch (err) {
  console.error('Error during video conversion:', err);
}
