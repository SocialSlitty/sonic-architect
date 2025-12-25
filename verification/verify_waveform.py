from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate to the app (using port 3000 as per dev.log)
            page.goto("http://localhost:3000")

            # Wait for the main container to load
            expect(page.get_by_role("heading", name="Sonic Architect")).to_be_visible(timeout=10000)

            # Wait for the visualizer container to appear
            visualizer = page.locator("div.w-full.h-32")
            expect(visualizer).to_be_visible()

            page.screenshot(path="verification/waveform.png")
            print("Screenshot taken")
        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
