import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import NoxIcon from "../components/NoxIcon";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError("");
      console.log("🔐 Starting Google sign-in with popup...");
      
      const result = await signInWithPopup(auth, googleProvider);
      
      console.log("✅ Sign-in successful:", result.user.email);
      // The App component will detect the auth state change and redirect automatically
      
    } catch (error: any) {
      console.error("❌ Login error:", error);
      setError(error.message || "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      <div className="w-[340px] bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">
        
        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <NoxIcon size={50} />
        </div>

        <h1 className="text-3xl font-bold text-purple-500 mb-2">
          NOX
        </h1>

        <p className="text-zinc-400 mb-8 text-sm">
          Own your time.
        </p>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="bg-red-900/30 border border-red-600 text-red-300 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* GOOGLE LOGIN BUTTON */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-700/50 transition py-3 rounded-lg font-medium flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              Signing in...
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 c0-3.331,2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.461,2.268,15.365,1.25,12.545,1.25 c-6.343,0-11.5,5.157-11.5,11.5c0,6.343,5.157,11.5,11.5,11.5c6.344,0,11.5-5.157,11.5-11.5c0-0.828-0.084-1.628-0.239-2.405H12.545z" />
              </svg>
              Continue with Google
            </>
          )}
        </button>

      </div>
    </div>
  );
}