# tnt-web-admin-e2e
```
Playwright install
ด้วยคำสั่ง
- npm init playwright@latest
```
Let’s run the Example Test 🎉 
เริ่มรัน Tests ด้วย command

### เริ่มรัน Tests ด้วย command 
```
Inside that directory, you can run several commands:

  npx playwright test
    Runs the end-to-end tests.

  npx playwright test --ui
    Starts the interactive UI mode.

  npx playwright test --project=chromium
    Runs the tests only on Desktop Chrome.

  npx playwright test example
    Runs the tests in a specific file.

  npx playwright test --debug
    Runs the tests in debug mode.

  npx playwright codegen
    Auto generate tests with Codegen.

We suggest that you begin by typing:

    npx playwright test
```

### Test scenarios (สถานการณ์การทดสอบ)
```
คือ ข้อมูลที่อธิบายว่าฟังก์ชันของแอปพลิเคชันที่จะทำการทดสอบมีอะไรบ้าง ซึ่ง test scenario หนึ่งอาจครอบคลุม test case เพียงรายการเดียวหรือมากกว่านั้นก็ได้
```
Test scenario นั้นมีความกว้างและครอบคลุมความเป็นไปได้ที่หลากหลาย ในขณะที่ test case จะมีความเฉพาะเจาะจงมากกว่า

ดูได้จากตัวอย่างต่อไปนี้

สำหรับ test scenario ที่ต้องการเช็กฟังก์ชันการล็อกอินนั้น มีความเป็นไปได้ที่จะสามารถทำ test case ได้หลายรายการ เช่น

Test case 1: เช็กผลลัพธ์ในการกรอกชื่อผู้ใช้และรหัสผ่านที่ถูกต้อง

Test case 2: เช็กผลลัพธ์ในการกรอกชื่อผู้ใช้และรหัสผ่านที่ไม่ถูกต้อง

Test case 3: เช็กการตอบสนองเมื่อไม่มีการกรอกข้อมูลในช่องชื่อผู้ใช้ แล้วกดปุ่มล็อกอิน รวมถึงเคสอื่นๆ อีกมากมาย

### Test case ก็คือ สิ่งที่เรากำหนดว่าเราจะ ทดสอบ อะไร เช่น เข้าสู่ระบบสำเร็จ, เข้าสู่ระบบไม่สำเร็จ
### Test step คือ ขั้นตอนการทดสอบ
### Test Data คือ ข้อมูลที่เราจะใช้ในการทดสอบ
### Expect Results คือ ผลที่คาดว่าจะได้รับจากการทดสอบตามเงื่อนไขของความต้องการนั้นๆ

### LOCATOR

```
การระบุคํา สั่งต่างๆของ Playwright จําเป็นต้อง ระบุเป้าหมายหรือที่เรียกว่า Locator ที่ชัดเจน
โดยเราสามารถใช้รูปแบบต่างๆตามนี้
    LOCATOR        EXAMPLE
    ID             id=username
    CSS            css=a.login
    XPATH          xpath=//button[2]
    CHAIN          id=nav-bar >> css=a.sign-up
    data-testid    data-testid=userName
 ตัวอย่าง locators ---> https://playwright.dev/docs/locators
```

