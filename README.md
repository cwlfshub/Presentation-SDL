# Present Like a Pro: 3-Mission SDL Game

A mobile-friendly single-player SDL game for ITE students. It saves progress in the browser and submits each completed mission to Google Sheets through Google Apps Script.

## Files
- `index.html` - game layout and mission content
- `style.css` - responsive game styling
- `app.js` - game logic, validation, local save and submission
- `Code.gs` - Google Apps Script database endpoint

## 1. Set up the database (Google Sheets)
1. Create a new Google Sheet.
2. Copy the spreadsheet ID from its URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`.
3. In the Sheet, choose **Extensions > Apps Script**.
4. Replace the default code with `Code.gs`.
5. Replace `PASTE_GOOGLE_SHEET_ID_HERE` with your spreadsheet ID.
6. Select the `setup` function and click **Run** once. Approve permissions.
7. Choose **Deploy > New deployment > Web app**.
8. Set **Execute as** to **Me**. Set access to **Anyone** if your institution permits it. Otherwise choose the broadest approved setting and test with a student account.
9. Deploy and copy the URL ending in `/exec`.

## 2. Connect the GitHub game
1. Open `app.js`.
2. Replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with the `/exec` URL.
3. Save the file.

## 3. Publish on GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, and `app.js` to the repository root.
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Open the published Pages URL and complete one test submission.
7. Confirm a new row appears in the `SDL Submissions` sheet.

## Important operational notes
- GitHub Pages cannot safely keep a secret API key. Treat the Apps Script endpoint as a submission form, not a private admin API.
- The current web client uses a `no-cors` POST because Apps Script Content Service redirects responses. The browser can send the work but cannot reliably read the final response. The interface therefore confirms the send attempt; verify the first test row in Sheets before use.
- Student video and slide files are not uploaded to the Sheet. Students paste viewable OneDrive, Google Drive, Canva or PowerPoint links. This avoids browser upload limits and large binary storage.
- Students should not submit sensitive personal data beyond the required name and class. Check your institution's data policy before public deployment.
- If you change `Code.gs`, create a new deployment version or edit the deployment, then test again.

## Data stored for each submission
Timestamp, session ID, name, class, mission, XP, topic, opening, delivery upgrade, video link, speech components, full script, slide plan, slide link and browser user-agent.
