import React, { useState } from "react";

export default function Register() {
  // State for form inputs
  let [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  let [errors,setErrors]=useState({})

  // State for validation errors

  // Handle input changes
  function handleChange(e) {
    let name = e.target.name;
    let value = e.target.value;
    setFormData({ ...formData, [name]: value });
  }

  // Validate all fields
  function validate(){
  
    let newErrors={}
    if(!formData.name.trim()){
        newErrors.name="name is required"
    }else if(formData.name.length<5){
     newErrors.name="name min length is 5 or above"
    }

    if (!formData.email.trim()){
           newErrors.email="email is required"
    }else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)){
        newErrors.email="enter valid email"
    }


      if(!formData.password.trim()){
    newErrors.password="password is required"
  }
  else if(!/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,20}$/){
    newErrors.password="enter proper password min length 8 max length 20"
  }

  if(!formData.confirmPassword.trim()){
    newErrors.confirmPassword="confim password filed is required"
  }
  else if(formData.password.trim()!==formData.confirmPassword.trim()){
    newErrors.confirmPassword="enter password same as above password"
  }

  setErrors(newErrors)

  return Object.keys(newErrors).length==0




  }


  function handleSubmit(e) {
    e.preventDefault();
    if(validate()){
         alert("data submitted successfully");
         
    console.log(formData)
    setFormData({name:"",email:"",password:"",confirmPassword:""})
    setErrors({})
    }
   
  }

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        {/* Name Field */}
        <label>Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name&&<p style={{color:"red"}}>{errors.name}</p>}

        {/* Email Field */}
        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email&&<p style={{color:"red"}}>{errors.email}</p>}

        {/* Password Field */}
        <label>Password:</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />
    {errors.password&&<p style={{color:"red"}}>{errors.password}</p>}

        {/* Confirm Password */}
        <label>Confirm Password:</label>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Re-enter password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        {errors.confirmPassword&&<p style={{color:"red"}}>{errors.confirmPassword}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}
