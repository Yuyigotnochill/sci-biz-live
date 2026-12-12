/*
  What this controls: picks the Science or Business look for the Register page from the link (?wing=science).
  Edit this when: you add another themed zone. Runs before the page paints, so there is no color flash.
  Note: this is a normal script (not a module) on purpose.
*/

(function () {
    try {
      var wing = new URLSearchParams(window.location.search).get("wing");
      if (wing === "science" || wing === "business") {
        document.documentElement.setAttribute("data-theme", wing);
      }
    } catch (error) {
      /* If anything fails, the page just keeps the default home theme. */
    }
  })();