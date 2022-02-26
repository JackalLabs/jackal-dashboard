export async function retry(fn, retries = 3, delay = 250, err = null) {
    if (!retries) {
        return Promise.reject(err);
    }
    return fn().catch(async (err) => {
        await sleep(delay);
        return retry(fn, (retries - 1), delay, err);
    });
}
function sleep(ms) {
    const defaultDelay = 1000;
    return new Promise(resolve => setTimeout(resolve, ms || defaultDelay));
}
export async function readFile(file, mode) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            resolve(reader.result);
        };
        reader.onerror = reject;
        (mode.toLowerCase() === 'buffer') ? reader.readAsArrayBuffer(file) : reader.readAsText(file);
    });
}
export const testnetConfig = {
    chainId: 'pulsar-2',
    chainName: 'Secret :: Pulsar-2',
    rpc: 'http://52.190.249.47:26657',
    rest: 'https://api.pulsar.griptapejs.com/',
    bip44: {
        coinType: 529,
    },
    coinType: 529,
    stakeCurrency: {
        coinDenom: 'SCRT',
        coinMinimalDenom: 'uscrt',
        coinDecimals: 6,
    },
    bech32Config: {
        bech32PrefixAccAddr: 'secret',
        bech32PrefixAccPub: 'secretpub',
        bech32PrefixValAddr: 'secretvaloper',
        bech32PrefixValPub: 'secretvaloperpub',
        bech32PrefixConsAddr: 'secretvalcons',
        bech32PrefixConsPub: 'secretvalconspub',
    },
    currencies: [
        {
            coinDenom: 'SCRT',
            coinMinimalDenom: 'uscrt',
            coinDecimals: 6,
        },
    ],
    feeCurrencies: [
        {
            coinDenom: 'SCRT',
            coinMinimalDenom: 'uscrt',
            coinDecimals: 6,
        },
    ],
    gasPriceStep: {
        low: 0.1,
        average: 0.25,
        high: 0.4,
    },
    features: ['secretwasm'],
};
//# sourceMappingURL=util.js.map