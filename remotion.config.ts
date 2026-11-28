import {Config} from '@remotion/cli/config';

// Use the Chromium headless shell that is pre-installed in the cloud sandbox.
// Remotion's own browser download (and Playwright's) is blocked here.
Config.setBrowserExecutable(
  '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
);

// Video defaults: H.264, CRF 27 keeps 1080x1920 clips well under 15 MB.
Config.setCodec('h264');
Config.setCrf(27);
Config.setPixelFormat('yuv420p');
// PNG frames give standard limited-range yuv420p (JPEG frames give yuvj420p).
Config.setVideoImageFormat('png');

// Stills default to PNG.
Config.setStillImageFormat('png');
Config.setOverwriteOutput(true);

// Static files (generated music + sound effects) live in assets/, used via staticFile('audio/...').
Config.setPublicDir('assets');
