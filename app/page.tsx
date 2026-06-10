"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { googleCallback } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const calledRef = useRef(false); // Prevent double call

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");

    if (code) {
      // Prevent running twice in React strict mode
      if (calledRef.current) return;
      calledRef.current = true;

      // Remove code from URL immediately
      window.history.replaceState({}, document.title, "/");

      googleCallback(code, "http://localhost:3000/")
        .then(({ user }) => {
          console.log("Login success:", user);
          localStorage.setItem("user", JSON.stringify(user));
          router.push("/dashboard");
        })
        .catch((err) => {
          console.error("Login error:", err?.response?.data || err.message);
          alert("Login failed: " + JSON.stringify(err?.response?.data || err.message));
        });
      return;
    }

    const savedUser = localStorage.getItem("user");
    if (savedUser) router.push("/dashboard");
  }, []);

  const handleGoogleLogin = () => {
    const clientId = "489634675102-3mf84bcbc69vc61pmsfnfniu4s10hp43.apps.googleusercontent.com";
    const redirectUri = encodeURIComponent("http://localhost:3000/");
    const scope = encodeURIComponent("openid email profile");
    const url =
      `https://accounts.google.com/o/oauth2/v2/auth` +
      `?client_id=${clientId}` +
      `&redirect_uri=${redirectUri}` +
      `&response_type=code` +
      `&scope=${scope}` +
      `&access_type=offline` +
      `&prompt=consent`;
    window.location.href = url;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-indigo-600 mb-2">
            Hairdrama Tech
          </h1>
          <p className="text-gray-500">Task Management System</p>
        </div>
        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-3 w-full bg-white border-2 border-gray-200 hover:border-indigo-400 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-all shadow-sm hover:shadow-md"
        >
          <img
            src="https://www.google.com/favicon.ico"
            className="w-5 h-5"
            alt="Google"
          />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}