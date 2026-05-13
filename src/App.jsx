import { useState } from "react";
import Section2 from "./componets/Section2/Section2";
import Section1 from "./componets/Section1/Section1";

function App() {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "blue",
      tag: "Satisfied",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "red",
      tag: "Underserved",
    },
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "green",
      tag: "Neutral",
    },
    {
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "orange",
      tag: "consultant",
    },
    {
      img: "https://media.istockphoto.com/id/2117776325/photo/portrait-of-male-architect-at-site.jpg?s=2048x2048&w=is&k=20&c=gMxcrpwPPUvEJ4c_rQmr_ITWbPlsSMYIxX5nvV3_9lA=",
      intro: "",
      color: "purple",
      tag: "Architecture",
    },
  ];
  return (
    <>
      <Section1 users={users} />
    </>
  );
}

export default App;
