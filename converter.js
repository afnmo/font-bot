function convert(text, font) {
    let firstLetterFound = false;

    return text
        .split("")
        .map((c) => {

            const key = c.toLowerCase();

            if (!firstLetterFound && /[a-z]/i.test(c)) {
                firstLetterFound = true;
                return c.toUpperCase();
            }

            return font.letters[key] || c;

        })
        .join("");
}

module.exports = convert;