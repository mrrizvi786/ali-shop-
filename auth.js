
// ABBY'S COLLECTION - COMMON LOGIN SYSTEM

const SUPABASE_URL = "https://qrjtjbtlwhciqrnyowgg.supabase.co";

const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyanRqYnRsd2hjaXFybnlvd2dnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NDUxODQsImV4cCI6MjExMzAyMTE4NH0.5GcT-O6FYAdApAhEsbo5BkFyoe5_fCrasxuxv1qrLvk";

const marketplaceAuth = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.marketplaceSupabase = marketplaceAuth;

// LOGOUT FUNCTION
window.logoutUser = async function () {
  const { error } = await marketplaceAuth.auth.signOut();

  if (error) {
    alert("Logout failed: " + error.message);
    return;
  }

  window.location.replace("login.html");
};

// CHECK LOGIN SESSION
(async function () {
  const currentPage = window.location.pathname;
  const isLoginPage = currentPage.endsWith("/login.html");

  const { data, error } = await marketplaceAuth.auth.getSession();

  if (error) {
    console.error("Session error:", error.message);
  }

  const session = data?.session;

  if (isLoginPage && session) {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");

    // Only allow navigation within this website.
    const safeNext = next &&
      next.startsWith("/") &&
      !next.startsWith("//")
      ? next
      : "index.html";

    window.location.replace(safeNext);
    return;
  }

  if (!isLoginPage && !session) {
    const next = currentPage + window.location.search + window.location.hash;
    window.location.replace(
      "login.html?next=" + encodeURIComponent(next)
    );
  }
})();
