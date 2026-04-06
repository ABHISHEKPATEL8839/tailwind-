import React from 'react'

const App = () => {
  return (
    <>
    {/* bg-[#05203C] */}
    
    <div className="bg-[#05203C] justify-around font-bold">
      <div className='flex place-content-between'>
        <div className=''>

        <img  className='h-10 m-2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqb9Re7eWO3oMIRAdMNkRRo3UBR-GLxcYX0A&s'/> 
        </div>
        <div className=' justify-end-safe m-5'>
            <ul className=' text  flex text-[#fff] font-bold'  >
              <li className='m-1'>
               <span>HELP</span>
              </li>
               <li>
               <i class="fa fa-globe m-2" aria-hidden="true"></i>
              </li>
               <li>
               <i class="fa fa-heart m-2" aria-hidden="true"></i>
              </li>
               <li>
               <i class="fa fa-user-circle m-2" aria-hidden="true"></i> <span>LOG IN</span>
              </li>
            </ul>
        </div>
            </div>




            <div className='flex my-5 '>
              <button className='P-1 m-1 bg-[#0062E3] rounded-2xl text-white p-2'><i class="fa fa-plane" aria-hidden="true"></i>FLIGHT</button>
              <button className='P-1 m-1  text-white p-2 border rounded-2xl'> <i class="fa fa-building-o p-1" aria-hidden="true"></i>HOTELS</button>
              <button className='P-1 m-1  text-white p-2 border rounded-2xl'><i class="fa fa-car p-1" aria-hidden="true"></i> CARS</button>



            </div>
            <div>
              <h1 className='m-2 text-white text-4xl'>Millions of cheap flights. One simple search.</h1>
            </div>
              <div className='flex my-5 '>
              <button className='P-1 m-1  text-white p-2 border rounded-2xl'><i class="fa fa-chevron-down" aria-hidden="true"></i> RETURN</button>



            </div>
            
            <div className='flex  font-light place-content-between '>
              <button className='P-3 w-50  rounded-l-2xl text-black bg-white p-2'>From indore <br/> (IDR)</button>
              <button className='P-3 w-46  text-black bg-white p-2 border '> TO <br/> country city of...........</button>
              <button className='P-3 w-46   text-black bg-white p-2 border '>Depart<br/>Add date</button>
              <button className='P-3 w-44   text-black bg-white p-2 border '>Return<br/>Add date</button>
              <button className='P-3  w-50 rounded-r-2xl text-black bg-white p-2 border '>Travel and cabin......<br/>1 Adult,Economy</button>
              <button className='P-3   bg-[#0062E3] rounded-2xl text-white p-2'>Search</button>





            </div>
            <div className='text-white font-bold m-5'>
              <form>
              <input type='checkbox' className='m-3' placeholder=' Add nearby airports'></input>Add nearby airports
              <sapn className="m-5">

              <input type='checkbox'  className='m-2'  placeholder='Add nearby airports'></input>Add nearby airports
              </sapn>
              <span className='mx-50'><input  type='checkbox' checked className='m-1 checked'   placeholder=' Add a hotel'></input>Add a hotel
</span>

              </form>
            </div>
            <div className='text-white font-bold m-5'>
              <input type='checkbox'  className='m-2'  placeholder='Add a hotel'></input>Add a hotel

            </div>
            <br/>
</div>
<div className='flex'>
 <sapn className="text-white w-2xl rounded-2xl bg-[#05203C] m-3 p-5 place-content-between">
<i class="fa fa-car p-1" aria-hidden="true"></i>
  <h3 className="p-2"> Hotels</h3>
 </sapn>
  <sapn className="text-white w-2xl rounded-2xl bg-[#05203C] m-3 p-5 place-content-between">
<i class="fa fa-car p-1" aria-hidden="true"></i>
  <h3 className="p-2"> cars</h3>
 </sapn> 
  <sapn className="text-white w-2xl rounded-2xl bg-[#05203C] m-3 p-5 place-content-between">
 <i class="fa fa-globe m-2" aria-hidden="true"></i>
  <h3 className="p-2"> Explore EveryWhere</h3>
 </sapn>

</div>

<div className='m-4 h-80%'>
<img  className="rounded-3xl" src="https://c.ndtvimg.com/2025-05/qgckc648_air-travel_625x300_26_May_25.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=738"></img>
</div>




<div className='text-black font-bold'>
  <h1 className='text-black font-bold text-3xl p-2'>
    Booking flights with Skyscanner
  </h1>
  <br/> 
<div className='m-3 flex text-black place-content-between' >
            <sapn>
             How does Skyscanner work?
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
  <div className='m-3 flex text-black place-content-between' >
            <sapn>
           How can I find the cheapest flight using Skyscanner? 
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
  <div className='m-3 flex text-black place-content-between' >
            <sapn>
         Where should I book a flight to right now? 
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
  <div className='m-3 flex text-black place-content-between' >
            <sapn>
           Do I book my flight with Skyscanner?
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
  <div className='m-3 flex text-black place-content-between' >
            <sapn>
          What happens after I have booked my flight?
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
  <div className='m-3 flex text-black place-content-between' >
            <sapn>
          Does Skyscanner do hotels too?
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
  <div className='m-3 flex text-black place-content-between' >
            <sapn>
          What about car hire? 
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
   <div className='m-3 flex text-black place-content-between' >
            <sapn>
         What’s a Price Alert? 
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
   <div className='m-3 flex text-black place-content-between' >
            <sapn>
         Can I book a flexible flight ticket? 
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
   <div className='m-3 flex text-black place-content-between' >
            <sapn>
          Can I book flights that emit less CO₂? 
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
  <hr className='mx-3'/>
</div>



      <div className="bg-[#05203C] font-medium hover:underline justify-start " >
    <br/>
         <div className='m-3'>
  <button className='text-white flex w-full m-3 border  rounded-2xl font-bold p-1  hover:bg-blue-800 ' > &nbsp; &nbsp;<i class="  fa-2x fa fa-mobile" aria-hidden="true"></i> &nbsp; Get Our App</button>
</div>
      <div className='m-3'>
  <button className='text-white flex w-full m-3 border  rounded-2xl font-bold p-1  hover:bg-blue-800' > &nbsp; &nbsp; India - English(Uk) - $ INR</button>
</div>
        



  <div className='m-3 flex text-white place-content-between' >
            <sapn>
             Help
              </sapn>
              </div>

  <div className='m-3 flex text-white place-content-between' >
            <sapn>
            Privacy setting
              </sapn>
              </div>

        <div className='m-3 flex text-white place-content-between' >
            <sapn>
             Login In
              </sapn>
              </div>

<div className='m-3 flex text-white place-content-between' >
            <sapn>
            cookies policy
              </sapn>
              </div>

        <div className='m-3 flex text-white place-content-between' >
            <sapn>
            privacy and policy
              </sapn>
              </div>

<div className='m-3 flex text-white place-content-between' >
            <sapn>
             Terms And Services
              </sapn>
              {/* <i class="fa fa-chevron-down" aria-hidden="true"></i> */}
            
          </div>
<div className='m-3  flex text-white place-content-between' >
            <sapn>
             Company Detals
              </sapn>
              {/* <i class="fa fa-chevron-down" aria-hidden="true"></i> */}
            
          </div>
<br/>
<br/>
<div className='m-3 flex text-white place-content-between' >
            <sapn>
              Explore
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>


        <div className='m-3 flex text-white place-content-between' >
            <sapn>
              company
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>
<div className='m-3 flex text-white place-content-between' >
            <sapn>
              Partners
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>

<div className='m-3 flex text-white place-content-between' >
            <sapn>
             Trips
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>


          <div className='m-3 flex text-white place-content-between' >
            <sapn>
              International Sites
              </sapn>
              <i class="fa fa-chevron-down" aria-hidden="true"></i>
            
          </div>

        <div className='m-3 text-white'>
          Cheap flight booking from anywhere, to everywhere<br/>
          ©Abhioshek Ltd 2005 – 2026
        </div>
      </div>
    </>
  )
}

export default App