import axios from "axios";
import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {

  const navigate=useNavigate();
  const[formData,setFormData]=useState({
    email:"",
    password:""

  })
   const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
    const [message, setMessage] = useState("");

  const handelsubmit=async (e)=>{
    e.preventDefault();
    try {
      const response=await axios.post("http://localhost:5000/api/auth/login",formData);
      setMessage(response.data.message);
      setFormData({email:"",password:""})
      setTimeout(()=>{
        navigate("/home")
      },1000);
      
    } catch (error) {
       setMessage(error.response?.data?.message || "Something went wrong!");
    }
  }


  return (
    <div>
     {message && <p className="mb-4 text-center text-green-600">{message}</p>}
    <form className="flex flex-col gap-4" onSubmit={handelsubmit}>
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className="border w-full rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          placeholder="••••••••"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="border w-full rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="w-4 h-4 text-green-600" />
          Remember me
        </label>
        <a href="#" className="text-green-600 hover:underline">
          Forgot?
        </a>
      </div>

      <button
        type="submit"
        className="mt-2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
      >
        Sign in
      </button>
    </form>
    </div>
  );
}
