const str = 'one.two.three.four.five';

function createObject(str) {
    const keys = str.split('.');
    let obj = {};

    let current = obj;

    for (let i = 0; i < keys.length; i++) {
        current[keys[i]] = {};
        current = current[keys[i]];
    }

    return obj;
}

console.log(createObject(str));