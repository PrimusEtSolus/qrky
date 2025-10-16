import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#091027] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-32 h-32 bg-primary rounded-2xl flex items-center justify-center">
            <span className="text-white text-4xl font-bold">QR</span>
          </div>
        </div>

        {/* Login Form */}
        <div className="space-y-6">
          <h2 className="text-white text-2xl font-semibold text-center uppercase tracking-wide">
            Login
          </h2>

          {/* Email Input */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80" />
            <Input
              type="email"
              placeholder="Email"
              className="bg-[#262626] border-none text-white placeholder:text-white/80 pl-12 h-12 rounded-lg"
            />
          </div>

          {/* Login Button */}
          <Button
            onClick={handleLogin}
            className="w-full h-12 bg-[#262626] hover:bg-[#333] text-white rounded-3xl uppercase tracking-wider font-semibold"
          >
            Login
          </Button>

          {/* Divider */}
          <div className="text-center text-white/80 text-sm">or</div>

          {/* Google Login */}
          <Button
            variant="outline"
            className="w-full h-12 bg-transparent border-white/20 text-white hover:bg-white/10 rounded-2xl"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>

          {/* Register Link */}
          <p className="text-center text-white/80 text-xs">
            Don't have an account?{" "}
            <span className="text-white font-medium cursor-pointer hover:underline">
              Register now
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
