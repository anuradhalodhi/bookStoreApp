import React from "react"; 
import bannerImg from "../assets/Banner.jpg"
function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className="order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-32">
          <div className="space-y-12">
            <h1 className="text-5xl font-bold">
              Hello,welcomes here to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>
            <p className="text-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
              facilis, quam quibusdam provident reiciendis cum, odit
              perspiciatis suscipit at ipsam ipsum ullam praesentium eius
              fugiat. Labore atque similique quasi laborum.
            </p>
            <label className="input input-bordered flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="w-4 h-4 opacity-70"
              >
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4z" />
                <path d="M.05 4.555 8 9.414l7.95-4.86A1.5 1.5 0 0 0 14.5 4h-13a1.5 1.5 0 0 0-1.45.555z" />
              </svg>
              <input type="text" className="grow" placeholder="Email" />
            </label>
           
          </div>
          <button className="btn mt-6 btn-secondary">Secondary</button>
        </div>
        <div className=" order-1 w-full md:w-1/2">
        <img src={bannerImg}  className="h-90"alt="" />
        </div>
      </div>
    </>
  );
}

export default Banner;
