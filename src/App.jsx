import React from "react";
import Weather from "./Weather";

export default function App() {
  return (
   <div
  className="min-h-screen bg-cover bg-center flex justify-center items-center p-6"
  style={{
    backgroundImage: "url('https://media.istockphoto.com/id/1085287936/photo/milky-way.jpg?s=612x612&w=0&k=20&c=cSnObab7Tv5r2WOhJ7glRiLZ7RlZo6Ar29q3ULdrlmI=')"
  }}
>
  <Weather />
</div>

  );
}
