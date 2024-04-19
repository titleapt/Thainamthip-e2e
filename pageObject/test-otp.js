// const { chromium } = require('playwright');

// async function fetchOTP(msisdn) {
//     const browser = await chromium.launch();
//     const page = await browser.newPage();

//     const otp = await page.evaluate(async ({ url, msisdn }) => {
//         const response = await fetch(url);
//         const data = await response.json();
//         const messageObj = data.find(obj => obj.msisdn === msisdn);
//         if (messageObj) {
//             // Adjusting regex to account for variations in message format
//             const pattern = new RegExp(`Your OTP is (\\d+)\\s*\\n\\s*\\s*`, 'm');
//             const match = pattern.exec(messageObj.message);
//             if (match) {
//                 return match[1].split('').map(Number);
//             } else {
//                 return ['Regex failed to match, check message format and regex.'];
//             }
//         } else {
//             return ['No message found for this msisdn and Ref code.'];
//         }
//     }, { url: 'https://tnt-api-dev.odd.works/sms', msisdn });

//     console.log('OTP:', otp);

//     await browser.close();
// }

// fetchOTP("0848888888");
