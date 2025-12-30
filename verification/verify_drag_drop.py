
from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the app
        # Memory says port 3000, but default is 5173. I'll try 3000 first based on memory, then 5173 if needed.
        # "The Vite development server is configured to run on port 3000 (overriding the default 5173)."
        try:
            page.goto("http://localhost:3000")
            page.wait_for_load_state("networkidle")
        except:
             # Fallback to default vite port if 3000 fails (though memory is usually reliable)
            print("Port 3000 failed, trying 5173")
            page.goto("http://localhost:5173")
            page.wait_for_load_state("networkidle")

        print("Page loaded")

        # Simulate Drag and Drop event manually since playwright dnd is tricky for dropping external files
        # We can simulate the dragenter event on the main container to trigger the overlay

        # Dispatch dragenter event on the main div
        # The main div has class "min-h-screen"

        page.evaluate("""
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(new File(['dummy'], 'dummy.mp3', { type: 'audio/mp3' }));

            const event = new DragEvent('dragenter', {
                bubbles: true,
                cancelable: true,
                dataTransfer: dataTransfer
            });

            const mainDiv = document.querySelector('.min-h-screen');
            mainDiv.dispatchEvent(event);
        """)

        # Wait a bit for the state to update and transition
        time.sleep(0.5)

        # Take screenshot of the overlay
        page.screenshot(path="verification/drag_overlay.png")
        print("Screenshot taken")

        browser.close()

if __name__ == "__main__":
    run()
