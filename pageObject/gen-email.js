exports.GenEmail = class GenEmail {
    constructor(page) {
        this.page = page;
    }

    async generateEmail(usernamePattern) {
        // Define replacement options for the username
        const usernameOptions = {
            '#': () => Math.floor(Math.random() * 10), // Generate a random digit
            '*': () => this.randomString(3), // Generate a random 3-character string
        };

        let username = usernamePattern;
        const parts = usernamePattern.split('@');
        const usernamePart = parts[0]; // Access the first element after splitting
        // ... rest of the function logic using usernamePart
        for (const char of usernamePart) {
            if (usernameOptions.hasOwnProperty(char)) {
                username = username.replace(char, usernameOptions[char]);
            }
        }
        return `${username}@odds.team`;
    }
    randomString(length) {
        const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return result;
    }
    
}