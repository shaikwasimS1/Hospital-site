import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import Nav from "../Components/Nav";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay (remove in real app)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Very basic client-side validation
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    console.log("Login attempt:", { email, password });

    // Demo success (in real app → call auth API + redirect)
    setTimeout(() => {
      setIsLoading(false);
      alert("Login successful! (demo mode)");
      // In real app: navigate("/dashboard") or set auth state
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />

      {/* Add top padding roughly matching typical nav height */}
      <div className="pt-16 md:pt-20 grid md:grid-cols-2 min-h-[calc(100vh-4rem)]">
        {/* Left - Image side (hidden on mobile) */}
        <div className="relative hidden md:block bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="absolute inset-0 bg-black/5" />
          <img
            src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=2940"
            alt="Health & Wellness"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 flex items-center justify-center  p-8 lg:p-12">
            <div className="text-center text-white max-w-lg ">
              <h3 className="text-3xl lg:text-4xl text-blue-900 font-bold mb-4 drop-shadow-lg">
                Your Health Journey Starts Here
              </h3>
              <p className="text-lg opacity-90 drop-shadow text-blue-700">
                Secure access to personalized health insights, doctor consultations, and wellness tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Right - Form side */}
        <div className="flex items-center justify-center px-5 py-12 md:py-0 bg-white">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900">Welcome back</h2>
              <p className="mt-2 text-gray-600">Sign in to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  autoComplete="email"
                  required
                  className="
                    w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-300
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:border-opacity-50
                    outline-none transition-all placeholder:text-gray-400
                  "
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  autoComplete="current-password"
                  required
                  className="
                    w-full pl-11 pr-11 py-3.5 rounded-xl border border-gray-300
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:border-opacity-50
                    outline-none transition-all placeholder:text-gray-400
                  "
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-600">Remember me</span>
                </label>

                <a href="#" className="text-blue-600 hover:text-blue-800 font-medium hover:underline">
                  Forgot password?
                </a>
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 rounded text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className={`
                  w-full flex items-center justify-center gap-2
                  py-3.5 px-4 rounded-xl font-medium text-white
                  transition-colors
                  ${isLoading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
                `}
              >
                {isLoading && <Loader2 className="h-5 w-5 animate-spin" />}
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-gray-500">or</span>
              </div>
            </div>

            <button
              type="button"
              className="
                w-full flex items-center justify-center gap-3
                border border-gray-300 py-3.5 rounded-xl
                hover:bg-gray-50 transition-colors font-medium text-gray-700
              "
            >
              <img
                src="https://www.google.com/favicon.ico"
                alt="Google"
                className="h-5 w-5"
              />
              Continue with Google
            </button>

            <p className="text-center text-sm text-gray-600 mt-8">
              Don't have an account?{" "}
              <a
                href="/signup"
                className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;




