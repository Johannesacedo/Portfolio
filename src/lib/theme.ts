export const THEME_STORAGE_KEY = "theme";

/** Runs in <head> before first paint so a stored light preference applies without a flash. Dark is the default. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark")}catch(e){}})()`;
