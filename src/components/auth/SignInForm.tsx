import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";
import Button from "../ui/button/Button";
import { login } from "../../services/authService";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function SignInForm() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Login
      const data = await login({ email, password });

      console.log("LOGIN RESPONSE:", data);

      const token = data.access_token;

      if (!token) {
        alert("Token tidak ditemukan");
        return;
      }

      // Simpan token
      localStorage.setItem("access_token", token);

      // Ambil profile menggunakan token
      const profileResponse = await api.get("/users/profile");

      const user = profileResponse.data;

      console.log("PROFILE:", user);

      // Simpan user
      localStorage.setItem("user", JSON.stringify(user));

      setUser(user);

      alert("Login berhasil");

      // Redirect berdasarkan role
      if (user.role === "admin") {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/dashboard/me", { replace: true });
      }
    } catch (error: any) {
      console.log(error);

      alert(error?.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="w-full max-w-md pt-10 mx-auto">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500">
          <ChevronLeftIcon className="size-5" />
          Back to dashboard
        </Link>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm">
              Sign In
            </h1>

            <p className="text-sm text-gray-500">
              Enter your email and password to sign in!
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* EMAIL */}
              <div>
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* PASSWORD */}
              <div>
                <Label>Password *</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeIcon className="size-5" />
                    ) : (
                      <EyeCloseIcon className="size-5" />
                    )}
                  </span>
                </div>
              </div>

              {/* REMEMBER */}
              <div className="flex items-center gap-3">
                <Checkbox checked={isChecked} onChange={setIsChecked} />
                <span className="text-sm">Keep me logged in</span>
              </div>

              {/* BUTTON */}
              <Button className="w-full" disabled={loading}>
                {loading ? "Loading..." : "Sign In"}
              </Button>
            </div>
          </form>

          <div className="mt-5 text-sm text-center">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="text-brand-500">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
