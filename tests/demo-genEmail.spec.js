const { test, expect } = require('@playwright/test');
const { GenEmail } = require('../pageObject/gen-email')


test('Generate random email addresses with @odds.team domain', async ({ page }) => {
    const RandomEmail = new GenEmail(page);
    const usernamePatterns = [
        'user#*',
        'test*',
        'randomName'
    ];

    for (const pattern of usernamePatterns) {
        const email = await RandomEmail.generateEmail(pattern);
        console.log(`Generated email: ${email}`);
    }
});


