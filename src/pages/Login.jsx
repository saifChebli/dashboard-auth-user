import React , { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {

const [email , setEmail] = useState("")
const [password , setPassword] = useState("")

const navigate = useNavigate()

const handleLogin = (e) => {
   e.preventDefault() // cancel the default behavior of form tag (reloading)
   if (email && password) {
        localStorage.setItem("user" , email) // Save user in localStorage
        toast.success("Welcome to the Dashboard !")
        navigate('/dashboard')
        
   }else{
        toast.error("Error when you try to Login !")
   }
}

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            className="w-full p-3 border border-gray-300 rounded-lg outline-0"
            type="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full p-3 border border-gray-300 rounded-lg outline-0"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-lg cursor-pointer">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
