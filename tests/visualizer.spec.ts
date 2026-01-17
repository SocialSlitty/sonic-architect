
import { test, expect } from '@playwright/test';

test('WaveformVisualizer renders and animates', async ({ page }) => {
  // Mock the Gemini API to avoid hitting the real service
  await page.route('**/services/geminiService', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: 'export const analyzeAudio = async () => ({ telemetry: {}, arrangement: [], instrumentation: [], fxChain: [], secretSauce: {} });'
    });
  });

  // Navigate to the app
  await page.goto('http://localhost:5173');

  // Check if the visualizer is initially present (even if empty or skeletal)
  // The app shows a "No audio loaded" message initially
  await expect(page.locator('text=No audio loaded')).toBeVisible();

  // Create a fake audio file
  const buffer = new ArrayBuffer(100);
  const file = {
    name: 'test.mp3',
    mimeType: 'audio/mpeg',
    buffer: Buffer.from(buffer)
  };

  // Upload the file
  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles(file);

  // Wait for the visualizer to show rects
  // Initially, status changes to ANALYZING, but the visualizer component is always rendered.
  // The rects are rendered in the useEffect based on initialData which depends on audioUrl.

  // Wait for audioUrl to be set (which happens immediately after file upload)
  // We can check for the absence of "No audio loaded"
  await expect(page.locator('text=No audio loaded')).not.toBeVisible();

  // Check for presence of SVG and rects
  const svg = page.locator('svg.z-10');
  await expect(svg).toBeVisible();

  // Wait a bit for the d3 to render rects
  await page.waitForTimeout(1000);

  const rects = svg.locator('rect');
  await expect(rects).toHaveCount(60);

  // Get the height of the first rect
  const firstRect = rects.first();
  const initialHeight = await firstRect.getAttribute('height');

  // Click play
  await page.locator('button[aria-label="Start playback"]').click();

  // Wait for a few animation frames
  await page.waitForTimeout(500);

  // Check if height changed
  const newHeight = await firstRect.getAttribute('height');
  expect(initialHeight).not.toBe(newHeight);

  // Check if play button toggled
  await expect(page.locator('button[aria-label="Pause playback"]')).toBeVisible();
});
