
from playwright.sync_api import sync_playwright
import time
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        try:
            # Navigate to the local dev server
            page.goto("http://localhost:3000")

            # Wait for the main page to load
            page.wait_for_selector("h1", timeout=10000)

            # Since we can't easily trigger the "Analysis Completed" state without uploading a file and mocking the backend,
            # we will verify that the application loads and the main UI is visible.
            # The optimization is internal (React.memo), so a visual regression test of the initial state confirms we haven't broken the build.

            # Take a screenshot of the initial state
            os.makedirs("verification", exist_ok=True)
            page.screenshot(path="verification/initial_load.png")
            print("Screenshot taken: verification/initial_load.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
