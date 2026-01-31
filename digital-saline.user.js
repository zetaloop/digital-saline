// ==UserScript==
// @name         digital-saline
// @namespace    https://github.com/zetaloop/digital-saline
// @homepage     https://github.com/zetaloop/digital-saline
// @author       zetaloop
// @version      1.0
// @description  移除不好看的水印
// @match        https://linux.do/*
// @run-at       document-start
// @grant        none
// @downloadURL  https://github.com/zetaloop/digital-saline/raw/refs/heads/main/digital-saline.user.js
// @updateURL    https://github.com/zetaloop/digital-saline/raw/refs/heads/main/digital-saline.user.js
// ==/UserScript==

(function () {
    "use strict";
    let isPatched = false;
    const originalAttachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) {
        const shadowRoot = originalAttachShadow.call(this, init);
        if (init && init.mode === "closed" && this.tagName === "DIV") {
            const style = document.createElement("style");
            style.textContent =
                ":host { display: none !important; visibility: hidden !important; }";
            shadowRoot.appendChild(style);
            isPatched = true;
        }
        return shadowRoot;
    };
    window.addEventListener("load", () => {
        setTimeout(() => {
            if (!isPatched) {
                alert("Boom, watermark fix failed.");
            }
        }, 5000);
    });
})();
