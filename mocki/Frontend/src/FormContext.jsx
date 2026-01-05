import { createContext, useState } from "react";

export const formContext=createContext();

import React from 'react'

function FormContext(prev) {

let [submittedFormData,setSubmittedFormData]=useState(() => {
  try {
    const storedData = localStorage.getItem("form");
    return storedData ? JSON.parse(storedData) : [];
  } catch {
    return [];
  }
})

const addFormData=(data)=>{
    setSubmittedFormData((prev) => {
    const updatedData = [...prev, data];
    localStorage.setItem("form", JSON.stringify(updatedData));
    return updatedData;
  });
}

  return (
    <formContext.Provider value={{addFormData,submittedFormData}}>
  {prev.children}
    </formContext.Provider>
  )
}

export default FormContext


