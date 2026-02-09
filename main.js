/* 
*   Mask an email address
*   Format: j********9@xyz.com
*/

function maskEmail() {
    // Grab the user input and the display span
    const userEmail = document.querySelector('input[id="email').value
    const displaySpan = document.querySelector('#maskedEmail')

    // Check to ensure the input isn't empty and contains @
    if (!userEmail.includes('@')) {
        displaySpan.textContent = 'Please enter a valid email'
        displaySpan.style.color = 'crimson'
        return
    }

    // Apply the masking logic
    const [localPart, domain] = userEmail.split('@')

    let maskedLocal
    if (localPart.length <= 2) {
        maskedLocal = `${localPart}`
    }
    else {
        const firstChar = localPart[0]
        const lastChar = localPart[localPart.length -1]
        const mask = '*'.repeat(localPart.length - 2)
        displaySpan.style.color = 'white'
        maskedLocal = `${firstChar}${mask}${lastChar}`
    }

    // Output the result to the span
    displaySpan.textContent = `${maskedLocal}@${domain}`
}