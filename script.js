// Հոմոֆոնիկ աղյուսակ (հատվածային օրինակ)
const homophonicMap = {
    'A': ['12', '34', '56'],
    'B': ['21', '43', '65'],
    'C': ['13', '31', '46'],
    'D': ['14', '41', '64'],
    'E': ['15', '51', '61'],
    ' ': ['00']
};

// Ստեղծում հակառակ աղյուսակ վերծանելու համար
const reverseMap = {};
for (let char in homophonicMap) {
    homophonicMap[char].forEach(code => {
        reverseMap[code] = char;
    });
}

// Գաղտնագրում
function encryptText() {
    const text = document.getElementById('inputText').value.toUpperCase();
    let encrypted = '';
    let steps = '';

    for (let char of text) {
        if (homophonicMap[char]) {
            // Ընտրում ենք պատահական կոդ
            const codes = homophonicMap[char];
            const code = codes[Math.floor(Math.random() * codes.length)];
            encrypted += code + ' ';
            steps += `${char} → ${code}<br>`;
        } else {
            encrypted += char + ' ';
            steps += `${char} → (ոչ հաստատված)<br>`;
        }
    }

    document.getElementById('outputText').value = encrypted.trim();
    document.getElementById('steps').innerHTML = steps;
}

// Վերծանում
function decryptText() {
    const text = document.getElementById('inputText').value.trim();
    const codes = text.split(' ');
    let decrypted = '';
    let steps = '';

    for (let code of codes) {
        if (reverseMap[code]) {
            decrypted += reverseMap[code];
            steps += `${code} → ${reverseMap[code]}<br>`;
        } else {
            decrypted += code;
            steps += `${code} → (ոչ հաստատված)<br>`;
        }
    }

    document.getElementById('outputText').value = decrypted;
    document.getElementById('steps').innerHTML = steps;
}
