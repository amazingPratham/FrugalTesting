# Frugal Testing — Dynamic Quiz (Manual Demo + Selenium Automation)

**Project Overview**
- **Purpose**: A single-page dynamic quiz app (PHP + HTML + CSS + JavaScript) that shows one question at a time with a per-question countdown timer and a results analysis view (charts and per-question timing).
- **Testing**: A Maven + Selenium automation scaffold is included in `selenium/` to exercise the quiz, take screenshots, and write a basic log. A helper PowerShell script is provided to generate artifacts.

**Repository Layout**
- `index.php` : Single-page quiz application entry point (serve with PHP built-in server).
- `assets/` : CSS and JS for quiz behavior and question data (`assets/js/questions.js`, `assets/js/quiz.js`).
- `selenium/` : Maven-based Selenium test project, helper script, and README for automation.

**Prerequisites (Reviewer)**
- **Windows**: Commands below use PowerShell.
- **PHP**: Required to run the app via `php -S localhost:8000` (PHP 7.4+ or 8.x recommended).
- **Java 11+** and **Maven**: Required to run Selenium tests. If Maven is not available, install it (instructions below).
- **Google Chrome**: The Selenium test uses ChromeDriver (WebDriverManager downloads the appropriate driver automatically).
- **Screen recording tool** (optional but required for submission): OBS Studio or Windows Game Bar (Win+G).

**Run the quiz locally (manual demo)**
1. Start the PHP server (leave this window open):

```powershell
cd 'C:\Users\pj140\OneDrive\Desktop\FrugalTesting'
php -S localhost:8000
```

2. Open the app in your browser:

```text
http://localhost:8000/
```

Interact with the UI: select category/difficulty, click `Start Quiz`, answer questions (one at a time), and view the result analysis with charts.

**Install Maven (if needed)**
If `mvn` is not available on your machine, install via Scoop (PowerShell):

```powershell
# One-time (requires internet)
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
iex (New-Object Net.WebClient).DownloadString('https://get.scoop.sh')
# Then install maven
scoop install maven
# Refresh session path
$env:PATH += ";$env:USERPROFILE\scoop\shims"
mvn -v
```

**Run Selenium tests (visible browser — recommended for recording)**
1. Start recording in OBS or Windows Game Bar.
2. In a new PowerShell window run:

```powershell
cd 'C:\Users\pj140\OneDrive\Desktop\FrugalTesting\selenium'
# Visible browser so you can record the session
mvn -Dheadless=false test
```

The test will:
- Open `http://localhost:8000/`.
- Click `Start Quiz`.
- For each question it selects the first available option, navigates to the next, and finally submits.
- Take screenshots and write a simple `log.txt` into `selenium/test-output/`.

If you prefer a helper that starts the server if needed, runs the visible test, and zips artifacts, run the helper (start recording before executing):

```powershell
cd 'C:\Users\pj140\OneDrive\Desktop\FrugalTesting\selenium'
.\generate_artifacts.ps1
```

**Run headless (CI style)**
```powershell
cd 'C:\Users\pj140\OneDrive\Desktop\FrugalTesting\selenium'
mvn -B test
```

**Artifacts produced by the test**
- `selenium/test-output/log.txt` — basic test actions and timestamps (if test ran).
- `selenium/test-output/screenshots/*.png` — screenshots captured at key steps (landing, question, results).
- `selenium/test-output.zip` — created by the helper script if used.

**Screen Recording & Submission**
- Record a visible test run with OBS Studio (Start recording, then run the visible test with `-Dheadless=false`). After the test finishes stop recording and upload the MP4 to Google Drive.

**What to include in a complete submission (Reviewer-friendly)**
- `README.md` (this file) with clear run instructions.
- `selenium/test-output.zip` containing `log.txt` and screenshots (or the `selenium/test-output/` folder itself).
- A screen recording MP4 showing the visible Selenium test run.
- (Optional) A GitHub repository link (push this folder) so a reviewer can re-run the test if needed.

**Notes & Troubleshooting**
- The Selenium test selects the first available option for each question (simple deterministic action). Because it does not query the app for correct answers, reported scores in the UI may not reflect the true correct-count. This is by design for the included simple automation.
- If `mvn` is missing, you can either install Maven locally (instructions above) or run tests in CI (GitHub Actions) — contact me if you'd like me to add a CI workflow.
- If Chrome is not detected on your machine, install Chrome or modify the test to use another browser and driver.
- If the helper script fails to create `selenium/test-output/`, run the visible command (`mvn -Dheadless=false test`) manually and copy the `selenium/test-output/log.txt` into this repo for submission.

**Checklist before upload**
- [ ] Start the PHP server and confirm `http://localhost:8000/` loads.
- [ ] Run the visible Selenium test and capture screen recording.
- [ ] Verify `selenium/test-output/log.txt` and screenshots exist.
- [ ] Zip `selenium/test-output/` to `selenium/test-output.zip` or upload the folder.
- [ ] Include the Drive link to the MP4 in your repo README or submission notes.

If you want, I can now run the tests here (installing Maven) and collect artifacts, or I can guide you step-by-step while you run the helper locally and upload the results — tell me which you prefer.
