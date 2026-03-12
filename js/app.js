import theme from "./lib/theme-switcher.js";
import router from "./routes.js";
import lendingApis from "./api/lendings.mock.server.js";

// to start the router
router.start();

// initialize the mock server
lendingApis();

function initializeThemeSwitcher() {
  theme();
}

// to set up the theme switcher
document.addEventListener("DOMContentLoaded", initializeThemeSwitcher);
