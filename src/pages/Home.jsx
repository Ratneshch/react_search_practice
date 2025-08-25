import React, { useState } from "react";
import { apis } from "../data/data,js"; 
import Sidemenu from "../components/Sidemenu";
import Card from "../components/Card";
import Navbar from "../components/Navbar"

const Home = () => {
  const [store, setStore] = useState(apis); // initially all images

  return (
   <>
   <div>
    <Navbar/>
   </div>
    <div className="flex">
        
      {/* Sidebar with category filters */}
      <Sidemenu setStore={setStore} />

      {/* Cards Grid */}
      <div className="w-[80%] p-5 grid grid-cols-3 gap-5">
        {store.map((item, index) => (
          <Card key={index} data={item} />
        ))}
      </div>
    </div>
   </>
  );
};

export default Home;
