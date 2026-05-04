import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, BookUser, ShieldCheck, Sparkles, Lock, Mail, ChevronLeft, ShieldAlert, Phone, MapPin } from "lucide-react";
import { useRole } from "@/context/RoleContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import type { Role } from "@/lib/mockData";

type LoginState = "login" | "forgot" | "otp" | "reset" | "register";

export default function Login() {
  const navigate = useNavigate();
  const { setRole } = useRole();
  const [state, setState] = useState<LoginState>("login");
  const [selectedRole, setSelectedRole] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // LocalStorage helpers
  const getStoredUsers = () => {
    const data = localStorage.getItem("eduverse_users");
    return data ? JSON.parse(data) : [];
  };
  const setStoredUsers = (users: any) => {
    localStorage.setItem("eduverse_users", JSON.stringify(users));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    const users = getStoredUsers();
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (!user) {
      toast.error("Invalid credentials or user not registered");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setRole(user.role as Role);
      setLoading(false);
      toast.success(`Logged in as ${user.role}`);
      navigate(`/${user.role}`);
    }, 800);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !phone || !address) {
      toast.error("All fields are required for registration");
      return;
    }
    const users = getStoredUsers();
    if (users.some((u: any) => u.email === email)) {
      toast.error("Email already registered");
      return;
    }
    const newUser = { name, email, password, phone, address, role: selectedRole };
    setStoredUsers([...users, newUser]);
    toast.success("Account created! You can now log in.");
    setState("login");
    // clear fields
    setName("");
    setEmail("");
    setPassword("");
    setPhone("");
    setAddress("");
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setState("otp");
      toast.success("OTP sent to your email!", { description: "Simulation: Use 123456" });
    }, 1000);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === "123456") {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setState("reset");
        toast.success("Email verified successfully");
      }, 800);
    } else {
      toast.error("Invalid OTP. Try 123456");
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword) return toast.error("Please enter a new password");
    const users = getStoredUsers();
    const updated = users.map((u: any) => (u.email === email ? { ...u, password: newPassword } : u));
    setStoredUsers(updated);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setState("login");
      toast.success("Password reset successful!", { description: "You can now login with your new password." });
    }, 1000);
  };

  return (
    <div className="min-h-screen hero-bg flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium">AI-Powered College Management</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">
            Welcome to <span className="gradient-text">EduVerse</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            {state === "login"
              ? "Sign in to access your dashboard"
              : state === "forgot"
              ? "Reset your account password"
              : state === "otp"
              ? "Verify your identity"
              : state === "reset"
              ? "Create a new password"
              : "Create a new account"}
          </p>
        </div>

        <div className="glass-card p-8 animate-scale-in">
          {/* Login */}
          {state === "login" && (
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Select your role</Label>
                <Tabs value={selectedRole} onValueChange={(v) => setSelectedRole(v as Role)} className="w-full">
                  <TabsList className="grid grid-cols-3 w-full bg-muted/50 p-1">
                    <TabsTrigger value="student" className="text-xs flex items-center gap-1">
                      <GraduationCap className="h-3 w-3" /> Student
                    </TabsTrigger>
                    <TabsTrigger value="faculty" className="text-xs flex items-center gap-1">
                      <BookUser className="h-3 w-3" /> Faculty
                    </TabsTrigger>
                    <TabsTrigger value="admin" className="text-xs flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> Admin
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="name@university.edu" className="pl-10 bg-muted/40" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <button type="button" onClick={() => setState("forgot")} className="text-xs text-primary hover:underline">
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="password" type="password" placeholder="••••••••" className="pl-10 bg-muted/40" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full gradient-primary border-0 shadow-glow" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                No account?{' '}
                <button type="button" onClick={() => setState("register")} className="text-primary font-medium hover:underline">
                  Create one
                </button>
              </p>
            </form>
          )}

          {/* Register */}
          {state === "register" && (
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Select role for new account</Label>
                <Tabs value={selectedRole} onValueChange={(v) => setSelectedRole(v as Role)} className="w-full">
                  <TabsList className="grid grid-cols-3 w-full bg-muted/50 p-1">
                    <TabsTrigger value="student" className="text-xs flex items-center gap-1">
                      <GraduationCap className="h-3 w-3" /> Student
                    </TabsTrigger>
                    <TabsTrigger value="faculty" className="text-xs flex items-center gap-1">
                      <BookUser className="h-3 w-3" /> Faculty
                    </TabsTrigger>
                    <TabsTrigger value="admin" className="text-xs flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> Admin
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Min. 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">
                  <Phone className="inline mr-1" /> Phone Number
                </Label>
                <Input id="phone" type="tel" placeholder="+91 9876543210" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">
                  <MapPin className="inline mr-1" /> Address
                </Label>
                <Input id="address" type="text" placeholder="Campus Road, City, State" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>

              <Button type="submit" className="w-full gradient-primary border-0 shadow-glow" disabled={loading}>
                {loading ? "Creating..." : "Create Account"}
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-2">
                Already have an account?{' '}
                <button type="button" onClick={() => setState("login")} className="text-primary font-medium hover:underline">
                  Sign In
                </button>
              </p>
            </form>
          )}

          {/* Forgot Password */}
          {state === "forgot" && (
            <form onSubmit={handleSendOTP} className="space-y-6 animate-fade-in">
              <button type="button" onClick={() => setState("login")} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition">
                <ChevronLeft className="h-3 w-3" /> Back to Login
              </button>
              <div className="space-y-2">
                <Label htmlFor="forgot-email">Recovery Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="forgot-email" type="email" placeholder="Enter your registered email" className="pl-10 bg-muted/40" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <p className="text-[10px] text-muted-foreground">We'll send a 6-digit OTP to verify your account.</p>
              </div>
              <Button type="submit" className="w-full gradient-primary border-0 shadow-glow" disabled={loading}>
                {loading ? "Sending..." : "Send Verification Code"}
              </Button>
            </form>
          )}

          {/* OTP Verification */}
          {state === "otp" && (
            <form onSubmit={handleVerifyOTP} className="space-y-6 animate-fade-in text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <ShieldAlert className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold">Check your email</h3>
                <p className="text-xs text-muted-foreground">
                  We sent a verification code to <br />
                  <span className="text-foreground font-medium">{email}</span>
                </p>
              </div>
              <div className="space-y-4">
                <Input type="text" placeholder="Enter 6-digit OTP" className="text-center text-lg tracking-[0.5em] font-bold h-12" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} />
                <Button type="submit" className="w-full gradient-primary border-0 shadow-glow" disabled={loading}>
                  {loading ? "Verifying..." : "Verify & Continue"}
                </Button>
              </div>
              <button type="button" onClick={() => setState("forgot")} className="text-xs text-primary hover:underline">
                Didn't receive code? Resend
              </button>
            </form>
          )}

          {/* Reset Password */}
          {state === "reset" && (
            <form onSubmit={handleResetPassword} className="space-y-6 animate-fade-in">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="new-password" type="password" placeholder="Min. 8 characters" className="pl-10 bg-muted/40" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="confirm-password" type="password" placeholder="Repeat new password" className="pl-10 bg-muted/40" />
                  </div>
                </div>
              </div>
              <Button type="submit" className="w-full gradient-primary border-0 shadow-glow" disabled={loading}>
                {loading ? "Updating..." : "Reset Password"}
              </Button>
            </form>
          )}

          {/* Footer Contact */}
          <div className="mt-8 pt-6 border-t border-glass-border text-center">
            <p className="text-xs text-muted-foreground">
              {state === "login" ? "Don't have an account? " : "Need help? "}
              <span className="text-primary font-medium hover:underline">
                Contact administration
              </span>
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Email: <a href="mailto:support@eduverse.com" className="text-primary hover:underline">support@eduverse.com</a> | Phone: <span className="font-medium">+91 12345 67890</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
