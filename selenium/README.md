# Quiz Automation (Selenium)

This folder contains a Maven-based Selenium automation that exercises the manual-demo quiz app served at `http://localhost:8000/`.

How it works
- Uses JUnit 5 + Selenium Java + WebDriverManager
- The test clicks through the quiz, takes screenshots, and writes a simple `log.txt` in `selenium/test-output/`.

Run locally

1. Start the PHP server from project root:

```powershell
cd C:\Users\pj140\OneDrive\Desktop\FrugalTesting
php -S localhost:8000
```

2. Recommended - produce screenshots and a recording (visible browser)

Option A (one-step helper):

```powershell
cd C:\Users\pj140\OneDrive\Desktop\FrugalTesting\selenium
.\generate_artifacts.ps1
```

 - The helper will attempt to start the PHP server (if it's not running), run `mvn -Dheadless=false test`, and zip `selenium/test-output` to `selenium/test-output.zip`.
 - Start your screen recorder (OBS or Windows Game Bar) *before* running the helper to capture the browser UI.

Option B (manual, recommended if you want to control recording):

```powershell
cd C:\Users\pj140\OneDrive\Desktop\FrugalTesting\selenium
mvn -Dheadless=false test
```

Headless CI style:

```powershell
mvn -B test
```

Artifacts

- Screenshots and `log.txt` are written to `selenium/test-output/` when the test runs. The helper script zips them to `selenium/test-output.zip`.

Notes

- The Selenium test selects the first available option for each question (a simple selection). Results will therefore reflect those choices and may not match the correct answer counts.
- For a screen recording, use OBS Studio (Start recording, then run the visible test with `-Dheadless=false`). After the test finishes stop recording and upload the MP4 to your Drive.
- If `mvn` is missing, install Maven (Scoop) or follow the earlier instructions in this README.

