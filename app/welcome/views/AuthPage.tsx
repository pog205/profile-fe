import React, { useState } from "react";
import Login from "./clinet/auth/Login";
import Signup from "./clinet/auth/Signup";

interface User {
  id: string;
  userName: string;
  email: string;
  roles: string[];
}

export const AuthContext = React.createContext<any>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const login = (token: string, user: User) => {
    setToken(token);
    setUser(user);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default function AuthPage() {
  const [showSignup, setShowSignup] = React.useState(false);

  return (
    <div className="min-h-screen flex relative">
      {/* Nền chia đôi */}
      <div className="w-1/2 bg-white flex items-end justify-center relative">
        <img
          src="/login1.png"
          alt="Left Illustration"
          className="max-h-[400px] mb-8"
        />
      </div>
      <div className="w-1/2 bg-cyan-500 flex items-center justify-center relative">
        <img
          src="/login2.png"
          alt="Right Illustration"
          className="max-h-[400px]"
        />
      </div>
      {/* Form nằm giữa màn hình */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        {showSignup ? (
          <Signup onSignupClick={() => setShowSignup(false)} />
        ) : (
          <Login onSignupClick={() => setShowSignup(true)} />
        )}
      </div>
    </div>
  );
}