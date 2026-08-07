# ccw guest id

用于生成 ccw.site 的 Guest-Id 请求头。

## 开始

### jsDelivr

参考 https://www.jsdelivr.com/package/gh/bddjr/ccw-guest-id

```js
// ctrl+shift+i 打开开发者工具，然后粘贴到控制台
await fetch('https://cdn.jsdelivr.net/gh/bddjr/ccw-guest-id@HEAD/browser.min.js').then(async r => {
    if (!r.ok) throw Error(`${r.status} ${r.statusText}`);
    (0, eval)(await r.text());
});
await CCWGuestId()
```

### npm

```
npm i @bddjr/ccw-guest-id
```

```js
import CCWGuestId from "@bddjr/ccw-guest-id"
let guestId = ''
try {
    guestId = await CCWGuestId()
} catch (e) {
    console.error(e)
}
```
