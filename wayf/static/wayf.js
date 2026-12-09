// Behaviour for the IdP selection form (#idp_selection) on the WAYF pages.
// Loaded as an external file, not inline, so it keeps working under a strict
// Content-Security-Policy (script-src 'self').
(function () {
    "use strict";

    const form = document.getElementById("idp_selection");
    if (!form) {
        return;  // page without the IdP form
    }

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
