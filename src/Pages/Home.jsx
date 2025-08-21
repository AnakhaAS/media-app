import React, { useState } from 'react'
import Add from '../components/Add'
import { Link } from 'react-router-dom'
import View from '../components/View'
import Category from '../components/Category'

function Home() {
    const[uploadVideoResponse,setUploadVideoResponse]=useState({})
const[dropVideoResponse,setDropVideoResponse]=useState({})


  return (
    <>
    <div className="container mt-1 mb-3 d-flex justify-content-between">
        <div className="add-videos">
            <Add setUploadVideoResponse={setUploadVideoResponse}/>

        </div>
        <Link to={'/Watchhistory'} style={{textDecoration:"none" ,color:"blue", fontSize:"20px"}}>Watch History<i class="fa-solid fa-clock-rotate-left fa-flip-horizontal"></i></Link>
        
    </div>

    <div className="container-fluid mt-1 mb-3 w-100 row">
        <div className="all-videos col-lg-9">
            <h2 className='text-warning'>All-Videos</h2>
            <View uploadVideoResponse={uploadVideoResponse} setDropVideoResponse={setDropVideoResponse}/>

        </div>
        <div className="category col-lg-3">
            <Category dropVideoResponse={dropVideoResponse}/>

        </div>

    </div>
    </>
  )
}

export default Home