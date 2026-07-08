import {test, expect} from '@playwright/test'
const fs = require('fs');
const path = require('path');

const downloadFolder = path.resolve(__dirname, '../../download')
let downloadedFilePath = null


test.beforeAll(() => {
    if (!fs.existsSync(downloadFolder)) {
        fs.mkdirSync(downloadFolder, { recursive: true})    }
})

test.afterAll(() => {
    if (downloadedFilePath && fs.existsSync(downloadedFilePath)) {
        fs.unlinkSync(downloadedFilePath)
    }
})


test('Download file and compare', async({ page }) =>{

    await page.goto('https://the-internet.herokuapp.com/download')

    const downloadPromise = page.waitForEvent('download')

    await page.locator('.example a').nth(1).click()

    const download = await downloadPromise

    const fileName = download.suggestedFilename()
    downloadedFilePath = path.join(downloadFolder, fileName)

    await download.saveAs(downloadedFilePath)


    expect(fs.existsSync(downloadedFilePath)).toBe(true);
    
    const fileStats = fs.statSync(downloadedFilePath);
    expect(fileStats.size).toBeGreaterThan(0);

})