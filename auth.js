
(() => {
  const SUPABASE_URL = "https://qrjtjbtlwhciqrnyowgg.supabase.co";

  const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyanRqYnRsd2hjaXFybnlvd2dnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NDUxODQsImV4cCI6MjExMzAyMTE4NH0.5GcT-O6FYAdApAhEsbo5BkFyoe5_fCrasxuxv1qrLvk";

  const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  window.marketplaceSupabase = supabaseClient;

  window.logoutUser = async function () {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    window.location.replace("login.html");
  };

  async function checkLogin() {
    const path = window.location.pathname;
    const isLoginPage = path.endsWith("/login.html");

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
      console.error("Session error:", error.message);
      return;
    }

    const session = data.session;

    if (isLoginPage && session) {
      const params = new URLSearchParams(window.location.search);
      const next = params.get("next");
      const safeNext =
        next && !next.startsWith("//") && !next.includes("://")
          ? next
          : "index.html";

      window.location.replace(safeNext);
      return;
    }

    if (!isLoginPage && !session) {
      const next =
        window.location.pathname +
        window.location.search +
        window.location.hash;

      window.location.replace(
        "login.html?next=" + encodeURIComponent(next)
      );
    }
  }

  checkLogin();
})();
