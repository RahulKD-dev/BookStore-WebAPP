import React from "react";
import Home from "./Home/Home";
import Login from "./Login";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast"


const Signup = () => {
  const Navigate = useNavigate();
   const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
    const onSubmit= (data) => {
      const userInfo = {
        fullname:data.fullname,
        email:data.email,
        password:data.password
      }
      console.log(userInfo)
      axios.post("http://localhost:6969/user/signup",userInfo)
      .then((res)=>{
        console.log(res.data)
        if(res.data){
          toast.success("Signup Successfull")
        }
        localStorage.setItem("Users",JSON.stringify(res.data.user))
        window.location.href='/'
      }).catch((err)=>{
        console.log(err)
        toast.error("Error"+err)
      })
    }
  return (
    <div className="w-screen justify-items-center mt-30 ">
      
    <form className="max-w-2xl outline-1 p-6 rounded-2xl m-9 dark:bg-gray-600"
    onSubmit={handleSubmit(onSubmit)}>
      <div>
          <button
            className="btn btn-sm btn-circle btn-ghost  float-right top-2 text-xl"
            onClick={() => Navigate("/")}
          >
            ✕
          </button>

      </div>
      <h3 className="font-extrabold text-lg ">Sign Up </h3>

      <div className="flex flex-col items-start mt-5 ">
        <span className="font-bold">Full-name</span>
        <br />
        <input
          type="text"
          placeholder="Enter your name.!"
          className="input input-bordered w-full placeholder:text-gray-400 dark:text-black"
           {...register("fullname", { required: true })}  
        />  
          {errors.fullname && <span className="text-sm text-red-800">This field is required</span>}
        <br />
        <br />
        <span className="font-bold">E-mail</span>
        <br />
        <input
          type="email"
          placeholder="Enter your e-mail!"
          className="input input-bordered w-full placeholder:text-gray-400 dark:text-black"
          {...register("email", { required: true })}
        />
        <br />
          {errors.email && <span className="text-sm text-red-800">This field is required</span>}
        <br />
        <span className="font-bold">Password</span>
        <br />
        <input
          type="password"
          placeholder="Password"
          className="input input-bordered w-full placeholder:text-gray-400 dark:text-black"
          {...register("password", { required: true })}
        />
           <br />

          {errors.password && <span className="text-sm text-red-800">This field is required</span>}
        <br />
      </div>
      <div className="flex justify-between items-center mt-4">
        <p>
          Don't have an account?
          <button
            onClick={(e) => document.getElementById("my_modal_3").showModal()}
            className="text-blue-500 hover:cursor-pointer"
          >
            Log-in
          </button>
          <Login />
        </p>
        <button className="hover:bg-blue-500 hover:text-white  btn">
          Sign Up
        </button>
      </div>
    </form>
    </div>
  );
};

export default Signup;
