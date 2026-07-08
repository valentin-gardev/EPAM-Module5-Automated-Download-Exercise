This project is focusing on an exercise using playwright.

The exercise in question is as follows:
Automate File Upload and Download
URLs:
-Download: https://the-internet.herokuapp.com/download
-Upload: https://the-internet.herokuapp.com/upload
Acceptance Criteria:

-Download a file and verify its existence in the local file system
-Upload a file and verify successful upload via confirmation message or UI change
-Add at least two tests: one for download, one for upload

Playwright Tips:
-Use page.setInputFiles() for file uploads
-Use page.waitForEvent('download') to handle downloads
-Clean up downloaded files after tests to avoid clutter
