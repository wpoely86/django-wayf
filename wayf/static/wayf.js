// Behaviour for the IdP selection form (#idp_selection) on the WAYF pages.
// Loaded as an external file, not inline, so it keeps working under a strict
// Content-Security-Policy (script-src 'self').
(function () {
    "use strict";

    const form = document.getElementById("idp_selection");
    if (!form) {
        return;  // page without the IdP form
    }
    const select = form.elements.namedItem("user_idp");
    const STORAGE_KEY = "user_idp";

    // localStorage can be unavailable or throw (privacy modes, storage
    // disabled); remembering the IdP is a convenience, so fail silently.
    function loadIdp() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function saveIdp(idp) {
        try {
            localStorage.setItem(STORAGE_KEY, idp);
        } catch (e) {
            // ignore
        }
    }

    // Preselect the IdP used last time in this browser, but only if it is
    // still in the list: otherwise keep the server-side preselection.
    const lastIdp = loadIdp();
    const known = Array.from(select.options).some(function (opt) {
        return opt.value === lastIdp;
    });
    if (known) {
        select.value = lastIdp;
    }

    // Remember the IdP actually submitted, not every option browsed through
    // (arrow keys fire "change" for each step).
    form.addEventListener("submit", function () {
        saveIdp(select.value);
    });

    // Browsers only submit a form on Enter from text inputs, and this form
    // has none. Make Enter act like clicking "Confirm", whether focus is on
    // the dropdown or nowhere in particular (e.g. right after page load).
    document.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" || event.isComposing) {
            return;
        }
        // Buttons, links and inputs already handle Enter themselves.
        if (event.target.closest("a, button, input, textarea")) {
            return;
        }
        // Deferred so that, when Enter closes an open dropdown list (Firefox),
        // the browser first commits the highlighted option. requestSubmit()
        // behaves like a click on the submit button.
        setTimeout(function () { form.requestSubmit(); }, 0);
    });
})();
