import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import "./Question.css";

const faqs = [
  {
    question: "What is this app about?",
    answer: "This app helps users track and improve their daily habits.",
  },
  {
    question: "How do I reset my password?",
    answer:
      "Click on 'Forgot Password' on the login screen and follow instructions.",
  },
  {
    question: "Can I use this app offline?",
    answer: "Yes, some features are available offline after the initial setup.",
  },
];

function FaqAccordion() {

    const [checked,setChecked] =useState(null);


const handleCheckDown=(index)=>{

    setChecked(checked===index?null:index)

}


  return (
    <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      {faqs.map((faq, index) => (
        <div className="faq-item" key={index}>
          <button className="faq-question" onClick={()=>handleCheckDown(index)} >
            <span>{faq.question}</span>
            <span className="faq-icon">
              {checked==index ?<FiChevronUp />:<FiChevronDown />}
            </span>
          </button>
          {checked===index&&(<div className="index">{faq.answer}</div>)}
        </div>
      ))}
    </div>
  );
}

export default FaqAccordion;
