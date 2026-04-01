export function encode(plainText) {
    plainText = plainText.toLowerCase();
    plainText = plainText.replace(/[^a-z0-9]/g, "");
    let ret = "";
    let distance = 0;
    for (let i = 0; i < plainText.length; i++) {
        if (i > 0 && i % 5 == 0)
            ret += " ";
        if (/^\d$/.test(plainText.charAt(i))) {
            ret += plainText.charAt(i);
            continue;
        }
        distance = plainText.charCodeAt(i) - 'a'.charCodeAt(0);
        ret += String.fromCharCode('z'.charCodeAt(0) - distance);
    }
    return ret.trim();
}
export function decode(cipherText) {
    cipherText = cipherText.replace(/\s/g, "");
    let ret = "";
    let distance = 0;
    for (let i = 0; i < cipherText.length; i++) {
        if (/^\d$/.test(cipherText.charAt(i))) {
            ret += cipherText.charAt(i);
            continue;
        }
        distance = 'z'.charCodeAt(0) - cipherText.charCodeAt(i);
        ret += String.fromCharCode('a'.charCodeAt(0) + distance);
    }
    return ret.trim();
}
