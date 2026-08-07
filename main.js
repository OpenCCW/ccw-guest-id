/**
 * @bddjr/ccw-guest-id
 * @license Unlicense
 */

import FingerprintJS from "@fingerprintjs/fingerprintjs";


/**
 * @param {Readonly<import("@fingerprintjs/fingerprintjs").LoadOptions>} [fingerprintOptions] 
 * @returns {Promise<string>}
 */
async function CCWGuestId(fingerprintOptions) {
    let fp = await FingerprintJS.load(fingerprintOptions);
    let ArrayPrototypePush = Array.prototype.push;
    Array.prototype.push = function (/** @type {*} */ a) {
        if (
            typeof a == 'string' &&
            /^(FILL_WEBGL|LINE_WEBGL|POLYGON_MODE_WEBGL|POLYGON_OFFSET_LINE_WEBGL)=/.test(a)
        ) return this.length;
        //@ts-ignore
        return ArrayPrototypePush.apply(this, arguments);
    };
    try {
        let result = await fp.get();
        return result.visitorId;
    } finally {
        Array.prototype.push = ArrayPrototypePush;
    }
}

export default CCWGuestId;
