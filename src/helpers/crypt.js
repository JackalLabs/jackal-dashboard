import CryptoJS from "crypto-js";
import { readFile } from "@/helpers/util";
function convertArrayForDecrypt(sourceArray) {
    if (!sourceArray.words) {
        console.error("Incompatible Array Conversion!");
        return new Uint8Array(0);
    }
    else {
        const wordsLength = sourceArray.words.length;
        const u8_array = new Uint8Array(wordsLength << 2);
        let offset = 0;
        for (let i = 0; i < wordsLength; i++) {
            const word = sourceArray.words[i];
            u8_array[offset++] = word >> 24;
            u8_array[offset++] = (word >> 16) & 0xff;
            u8_array[offset++] = (word >> 8) & 0xff;
            u8_array[offset++] = word & 0xff;
        }
        return u8_array.slice(0, (offset - u8_array[offset - 1]));
    }
}
export function encrypt(file, aesKey) {
    const encryptedName = CryptoJS.AES.encrypt(file.name, aesKey).toString();
    return readFile(file, 'buffer')
        .then((contents) => contents)
        .then((contents) => {
        console.dir(contents);
        return new Blob([
            encryptedName,
            '\n',
            // @ts-ignore
            CryptoJS.AES.encrypt(CryptoJS.lib.WordArray.create(contents), aesKey).toString()
        ], { endings: 'native' });
    })
        .then((contents) => ({
        meta: file.name,
        file: new File([contents], `${prettyName(encryptedName.toString())}.jkl`, { type: 'text/plain' })
    }));
    // .catch(err => this.handleError(err, 'Encrypt file read failed'))
}
export function decryptString(encStr, key) {
    const decrypted = CryptoJS.AES.decrypt(encStr, key);
    return decrypted.toString(CryptoJS.enc.Utf8);
}
export function decrypt(contents, key) {
    return new Blob([
        convertArrayForDecrypt(CryptoJS.AES.decrypt(contents, key))
    ]);
}
function prettyName(longName) {
    return encodeURIComponent(longName.replaceAll(/%|\./g, '').substring(0, Math.min(30, longName.length)));
}
//# sourceMappingURL=crypt.js.map