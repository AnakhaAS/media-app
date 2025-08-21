import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPI'

function Watchhistory() {
const[history,setHistory]=useState([])
const getHistory=async()=>{
    const result= await getHistoryAPI()
    // console.log(result);
    if(result.status==200){
        setHistory(result.data)

    }else{
        console.log("API FAILED");
        
        setHistory([])

    }

    
}
// console.log(history);
const removeHistory=async(id)=>{
    await deleteHistoryAPI(id)
    getHistory()
}


useEffect(()=>{
    getHistory()
},[])



  return (
    <div>
    <div className="container d-flex justify-content-between" style={{margineTop:"70px"}} > 
    <h1 className='text-danger'>Watch History</h1> 
    <Link to={"/home"} style={{textdecoration:"none", color:"blue" ,fontsize:"40px"}} > Back to Home <i class="fa-solid fa-arrow-rotate-left fa-spin fa-spin-reverse"></i> </Link>


     </div> 
     <table className='container shadow'>
        <thead>
        
            <tr>
                <th> # </th>
                <th> Video Title </th>
                <th> URL </th>
                <th> TimeStamp </th>
                <th> Action </th>
            </tr>
             </thead> 
        <tbody>

            {
                history?.length>0?history.map((video,index)=>(
                <tr>
                <td className='text-warning'>{index+1}</td>
                <td className='fw-bolder'>{video.title}</td>
                <td> <a href={video.link} >{video.link}</a> </td>
                <td>{video.timeStamp}</td>
                <td> <button className='btn text-danger'onClick={e=>removeHistory(video?.id)}><i class="fa-solid fa-trash-arrow-up"></i></button> </td>
            </tr>
            )):<p className='text-danger fw-bolder'>Nothing To Display</p>
        }
        </tbody>
        
        
         </table> 
     </div>
  ) 
}

export default Watchhistory