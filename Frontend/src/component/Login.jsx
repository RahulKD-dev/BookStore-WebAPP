import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast"

const Login = () => {
   const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const onSubmit= async(data) => {
    const userLogIn = {
      email:data.email,
      password:data.password
    }
    await axios.post("http://localhost:6969/user/login",userLogIn)
    .then((res)=>{
      if(res.data){
        toast.success('Login Successfull')
      }
      localStorage.setItem("Users",JSON.stringify(res.data))
      window.location.reload()
      

    }).catch((err)=>{
      toast.error(err.response.data.error)
    })
  }

  const [hide,setHide] = useState('false')
  return (
    <div>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box  dark:bg-gray-500">
            <form  method="dialog">
              <button className="btn btn-circle btn-ghost absolute right-2 top-2 dark:text-black text-xl hover:cursor-pointer ">
                ✕
              </button>
            </form>
            <h3 className="font-bold dark:text-black text-lg ">Login</h3> 
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex flex-col items-start mt-5 ">
              <span className="font-bold dark:text-black">E-mail</span>
              <br />
              <input
                type="email"
                placeholder="Enter your e-mail!"
                className="input input-bordered w-full placeholder:text-gray-700  dark:placeholder:text-gray-800 text-black"
                {...register("email", { required: true })}
                />
                <br />
                {errors.email && <span className="text-sm text-red-800">This field is required</span>}

                <br />
                <span className="font-bold dark:text-black">Password</span>
                <br />
                <input
                  type="password"
                  placeholder="Password"
                  className="input input-bordered w-full placeholder:text-gray-700 dark:placeholder:text-gray-800 text-black"
                  {...register("password", { required: true })}
                />
                <br />

                {errors.password && <span className="text-sm text-red-800">This field is required</span>}
                <br />
              </div>
              <div className="flex justify-between items-center mt-4">
                <p className="dark:text-black">
                  Don't have an account?
                  <a href="/signup" className="text-blue-500">
                  Sign-up
                  </a>
                </p>
                <button
                  type="submit"
                  className="hover:bg-blue-500 hover:text-white  btn"
                  >
                  Login
                </button>
              </div>
            </form>
          </div>
        </dialog>
    </div>
  );
};

export default Login;
