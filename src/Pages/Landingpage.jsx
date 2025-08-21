import React from 'react'
import {Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Landingpage() {
  return (
    <>
    <Row className="mt-5  align-items-center justify-content-between w-100">
        <Col></Col>
        <Col lg={5}>
        <h1 style={{color:"info",fontsize:"40px"}}>Welcome to <span className='text-warning'>Media-Player</span> </h1>
        <p>A media player is a software or a hardware device that is used to play audio and video files. It can play digital media files from a storage device, a disc, or streamed from the internet.</p>
        <Link to={'/home'} className="btn btn-info">Get Started</Link>
        </Col>
        <Col lg={5}>
        <img src="https://media.tenor.com/Cq0jD6bMh0YAAAAM/soulmusic-febi.gif" alt="media-player"/>
        </Col>
        <Col></Col>
        
    </Row>


<div className="container mb-5 mt-5 d-flex flex-colum align-items-center justify-content-center w-100">
    <h5 className="text-warning " style={{fontSize :"40px"}}>Features</h5>
    </div>
    <div className='cards mb-5 mt-5 d-flex align-item-center justify-content-between w-100'>
<Card style={{ width: '18rem'}} className='bg-warning'>
      <Card.Img variant="top" height={'100px'} width={'200px'} src="https://i.pinimg.com/originals/3e/fe/1c/3efe1cb845954233246f60d5d8395dd0.gif" />
      <Card.Body>
        <Card.Title>Managing Videos</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
       
      </Card.Body>
    </Card>
   

   <Card style={{ width: '18rem'}} className='bg-warning'>
      <Card.Img variant="top" height={'100px'} width={'200px'} src="https://i.pinimg.com/originals/79/79/d9/7979d995df8e3b3ecc43e905c5ab1afa.gif" />
      <Card.Body>
        <Card.Title>Categorized Video</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
       
      </Card.Body>
    </Card>


    <Card style={{ width: '18rem'}} className='bg-warning'>
      <Card.Img variant="top" height={'100px'} width={'200px'} src="https://i.pinimg.com/originals/53/b5/55/53b555c98e73777b01a4d25a0a5d2b77.gif" />
      <Card.Body>
        <Card.Title>Watch History</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
       
      </Card.Body>
    </Card>
</div>



<div className="container border rounded p-4 border-light mt-5 d-flex justfy-content-center align-items-center">
<div className="col-lg-5">
    <h4 className='text-warning'>Simple,Powerfull & Fast</h4>
    <h6 className='mb-2 mt-2'><span className='text-warning'>Play Everything</span>:Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sit amet lectus ipsum. Proin maximus ex vel eros sagittis aliquam. Nulla tempus, enim nec volutpat fringilla, justo dui fringilla dolor, non blandit purus risus ut arcu.</h6>
<h6 className='mb-2 mt-2'><span className='text-warning'>Categorize Videos</span>:Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sit amet lectus ipsum. Proin maximus ex vel eros sagittis aliquam. Nulla tempus, enim nec volutpat fringilla, justo dui fringilla dolor, non blandit purus risus ut arcu.</h6>
<h6 className='mb-2 mt-2'><span className='text-warning'>Managing Videos</span>:Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sit amet lectus ipsum. Proin maximus ex vel eros sagittis aliquam. Nulla tempus, enim nec volutpat fringilla, justo dui fringilla dolor, non blandit purus risus ut arcu.</h6>
</div>

<div className="col-lg-5 ms-5">
<iframe width="560" height="315" src="https://www.youtube.com/embed/SeFWibFK1Ok?si=0hO0hL3soNQIN_Y_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowFullscreen></iframe>

</div>

</div>

    </>
  )
}

export default Landingpage