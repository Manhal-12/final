import { useState } from "react";
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router'
import HeaderBookStore from "./Header";

function CustomerLogin() {
  const [gmail, setGmail] = useState("");
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  function handleInsert(e) {
    e.preventDefault()
    axios.post("http://localhost:3000/login/customer", {
      email: gmail,
      password: password

    }).then((res) => {
      navigate("/")
      toast.success("login successfully")
      localStorage.setItem("customer", JSON.stringify(res))
    }).catch((error) => {
      if(error){
        toast.error("invalid email or password")
      }
    })
  }
  return (
    <>
      <HeaderBookStore />
      <form className="max-w-md mt-20 mx-auto p-6 bg-white rounded-xl shadow-md space-y-4">
        <h2 className="text-2xl font-bold text-center mb-4 text-orange-600">
          Customer Login
        </h2>

        <div>
          <label className="block mb-1 font-medium">Gmail</label>
          <input
            type="email"
            name="gmail"
            className="w-full border border-gray-300 rounded p-2"
            required
            value={gmail}
            onChange={(e) => setGmail(e.target.value)}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            name="password"
            className="w-full border border-gray-300 rounded p-2"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-orange-500 text-white p-2 rounded hover:bg-orange-600"
          onClick={(e) => handleInsert(e)}
        >
          Login Customer
        </button>
      </form>
    </>

  );
}

export default CustomerLogin;
