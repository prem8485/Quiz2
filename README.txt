ONLINE ASSESSMENT PROJECT

Files:
- Index.html: assessment page and styling
- questions.js: question bank (loaded first)
- script.js: assessment functionality (loaded after questions.js)

How to run:
1. Keep all three files in the same folder.
2. Open Index.html using a local web server or host it on HTTPS.
3. Camera access generally requires HTTPS or localhost.

The student photo is optional. Camera permission is requested only when the user
chooses to open the camera. Results are stored in the browser's local storage.


UPDATE:
- Question bank now contains exactly 100 Python questions.
- Only the question-number palette scrolls horizontally.
- The actual question and answer area remains stationary (no slide animation).
- The active question number is automatically brought into view in the palette.


LATEST UPDATE:
- Question palette now scrolls vertically (top to bottom), not horizontally.
- Only the question-number palette scrolls; question text and answer options remain stationary.
- Subject display changes automatically after every 25 questions: Q1-25 Python, Q26-50 Java, Q51-75 C, Q76-100 Computer Architecture.
- The project retains the 100-question validation.


LATEST UPDATE:
- Instructions popup is centered in the screen.
- Instructions shortcut appears only after the examination starts (top-right).
- During the exam, the shortcut opens a view-only instructions popup with a Close button.
- Question palette is a multi-column number grid (5 columns desktop, 4 columns mobile) and scrolls vertically.
- Actual question and answer content is not animated or scrolled by palette navigation.
