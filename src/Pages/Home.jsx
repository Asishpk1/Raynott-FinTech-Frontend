import quote from '../assets/quote.png'
import Card from 'react-bootstrap/Card';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addReviewAPI, getAllReviewsAPI } from '../Service/allAPI'
import { toast } from 'react-toastify'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'

const Home = () => {

    const [show, setShow] = useState(false);
  const [reviewDetails, setReviewDetails] = useState({ name: "", occupation: "", feedback: "" })
  const [allReviews,setAllReviews] = useState([])
  const [addResponse,setAddResponse] = useState({})

  const handleClose = () => {
    setReviewDetails({ name: "", occupation: "", feedback: "" })
    setShow(false);
  }
  const handleShow = () => setShow(true);

  

  const addReview = async () => {
    const { name, occupation, feedback } = reviewDetails

    if (name && occupation && feedback) {
      try {
        const result = await addReviewAPI(reviewDetails)
        console.log(result);
        if (result.status == 200) {
          toast.success("Review Added")
          setReviewDetails({ name: "", occupation: "", feedback: "" })
          handleClose()
          setAddResponse(result)
        }
        if (result.status == 406) {
          toast.error(result.response.data)
          setReviewDetails({ name: '', occupation: '', feedback: '' })
        }

      }
      catch (err) {
        console.log(err);

      }
    }
    else {
      toast.error("Enter all fields")
    }
  }

  useEffect(() => {
    getAllReviews()
  }, [addResponse])
  

  const getAllReviews = async()=>{
    try{
      const result = await getAllReviewsAPI()
      console.log(result);
      if(result.status==200){
        setAllReviews(result.data)
      }
      
    }
    catch(err){
      console.log(err);
      
    }
  }
  return (
   <>
    <div>

        {/* Stock Market rate section */}
        <div className='d-flex py-3 px-5 justify-content-between blink-fade' style={{overflowX:'auto'}}>
            <h6 className='text-light'><span className='fw-light'>S&P 500 </span> <span className='mx-3'>5,321.41</span> <span className='fw-light text-success'><i className="fa-solid fa-arrow-trend-up"></i> +1.23%</span></h6>
            <h6 className='text-light'><span className='fw-light'>NASDAQ </span> <span className='mx-3'>16,742.39</span> <span className='fw-light text-success'><i className="fa-solid fa-arrow-trend-up"></i> +1.87%</span></h6>
            <h6 className='text-light'><span className='fw-light'>DOW </span> <span className='mx-3'>39,512.22</span> <span className='fw-light text-danger'><i className="fa-solid fa-arrow-trend-down"></i> -0.32%</span></h6>
            <h6 className='text-light'><span className='fw-light'>BTC/USD </span> <span className='mx-3'>67,842.71</span> <span className='fw-light text-success'><i className="fa-solid fa-arrow-trend-up"></i> +3.41%</span></h6>
        </div>
        <hr className='m-0' />
        <Header/>

        {/* Main news Section */}
        <div className='p-md-5 p-3'>
            <button className='btn text-success rounded-4 blink-fade mt-md-5' style={{backgroundColor:'rgba(22, 183, 126, 0.2)'}}>Cental Banks</button>
            <h1 className='text-light my-4 fw-bold'>Federal Reserve Signals Potential Rate Cuts Amid Cooling Inflation</h1>
            <p className='fs-5 text-light opacity-25 main-text' style={{textAlign:'justify'}}>Markets rallied sharply after the Fed Chair signaled a potential shift in monetary policy over the next two meetings, noting steady progress toward the central bank’s inflation targets. He mentioned that core inflation has eased to 2.4% year-over-year, compared to 3.1% earlier this year, strengthening the case for a more flexible rate stance. Investors reacted immediately, with the S&P 500 jumping 1.9%, while Treasury yields slipped 12 basis points as bond traders priced in earlier-than-expected cuts. Tech and financial sectors led the move, boosted by renewed optimism around lower borrowing costs. Analysts now expect the Fed to outline clearer guidance in its December briefing if disinflation continues at the current pace.</p>
            <p className='text-light opacity-25 mt-4'><i className='fa-regular fa-clock'></i> 2 hours ago</p>
            <Link><button className='text-success btn p-0' style={{fontWeight:'500'}}>Read full story <i className='fa-solid fa-angle-right'></i></button></Link>
        </div>

        {/* Market Overview Section */}
        <div className='d-flex justify-content-center mt-5'>
            <div style={{width:'30%',border:'solid 1px rgba(255, 250, 250, 0.15)',borderRadius:'30px'}} className='pt-5 market'>
                <h2 className='text-light text-center'><i className="fa-solid fa-chart-column text-success"></i> Market Overview</h2>
                <div className='d-flex justify-content-around align-items-center mt-5'>
                    <h6 className='text-light opacity-75 fw-normal'>S&P 500</h6>
                    <h6 className='text-light'>5,321.41</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +1.23%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>NASDAQ</h6>
                    <h6 className='text-light'>16,742.39</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +1.87%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>DOW</h6>
                    <h6 className='text-light'>39,512.84</h6>
                    <h6 className='text-danger fw-normal'><i className="fa-solid fa-arrow-trend-down"></i> -0.32%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>BTC/USD</h6>
                    <h6 className='text-light'>67,842.50</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +3.41%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>EUR/USD</h6>
                    <h6 className='text-light'>1.0847</h6>
                    <h6 className='text-danger fw-normal'><i className="fa-solid fa-arrow-trend-down"></i> - 0.15%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>GOLD</h6>
                    <h6 className='text-light'>2,341.20</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +0.67%</h6>
                </div>
                <hr />
            </div>
        </div>

        {/* News Section */}
        <div className='mt-md-5 d-flex justify-content-center'>
            <div className='d-flex flex-column gap-3 mt-5' style={{width:'70%'}}>
                <h2 className='text-light text-center'><i className="fa-solid fa-globe"></i> Global News</h2>
                <div className='p-md-4 p-2 row d-flex justify-content-between align-items-center' style={{border:'solid 1px rgba(255, 250, 250, 0.15)',borderRadius:'25px',backgroundColor:'rgba(22, 183, 126, 0.2)'}}>
                    <div className='col-sm-2'><button className=' btn px-3 text-light opacity-75 news1' style={{backgroundColor:'rgb(255,255,255,0.1)'}}>Technology</button></div>
                    <div className='col-sm-6 mt-2 mt-md-0'><h4 className='text-light news'>Tech Giants Lead Market Rally as AI Investments Surge</h4></div>
                    <div className='col-sm-1'><p className='text-light opacity-50 news1'>3h ago</p></div>
                </div>
                <div className='p-md-4 p-2 row d-flex justify-content-between align-items-center' style={{border:'solid 1px rgba(255, 250, 250, 0.15)',borderRadius:'55px',backgroundColor:'rgba(22, 183, 126, 0.2)'}}>
                    <div className='col-sm-2'><button className=' btn px-3 text-light opacity-75 news1' style={{backgroundColor:'rgb(255,255,255,0.1)'}}>Commodities</button></div>
                    <div className='col-sm-6 mt-2 mt-md-0'><h4 className='text-light news'>Oil Prices Stabilize Following OPEC+ Production Decision</h4></div>
                    <div className='col-sm-1'><p className='text-light opacity-50 news1'>4h ago</p></div>
                </div>
                <div className='p-md-4 p-2 row d-flex justify-content-between align-items-center' style={{border:'solid 1px rgba(255, 250, 250, 0.15)',borderRadius:'25px',backgroundColor:'rgba(22, 183, 126, 0.2)'}}>
                    <div className='col-sm-2'><button className=' btn px-3 text-light opacity-75 news1' style={{backgroundColor:'rgb(255,255,255,0.1)'}}>Global Markets</button></div>
                    <div className='col-sm-6 mt-2 mt-md-0'><h4 className='text-light news'>European Markets Close Higher on Strong Earnings Reports</h4></div>
                    <div className='col-sm-1'><p className='text-light opacity-50 news1'>5h ago</p></div>
                </div>
                <div className='p-md-4 p-2 row d-flex justify-content-between align-items-center' style={{border:'solid 1px rgba(255, 250, 250, 0.15)',borderRadius:'55px',backgroundColor:'rgba(22, 183, 126, 0.2)'}}>
                    <div className='col-sm-2'><button className=' btn px-3 text-light opacity-75 news1' style={{backgroundColor:'rgb(255,255,255,0.1)'}}>Crypto</button></div>
                    <div className='col-sm-6 mt-2 mt-md-0'><h4 className='text-light news'>Cryptocurrency Market Cap Reaches New 2024 High</h4></div>
                    <div className='col-sm-1'><p className='text-light opacity-50 news1'>6h ago</p></div>
                </div>
                <div className='p-md-4 p-2 row d-flex justify-content-between align-items-center' style={{border:'solid 1px rgba(255, 250, 250, 0.15)',borderRadius:'25px',backgroundColor:'rgba(22, 183, 126, 0.2)'}}>
                    <div className='col-sm-2'><button className=' btn px-3 text-light opacity-75 news1' style={{backgroundColor:'rgb(255,255,255,0.1)'}}>Real Estate</button></div>
                    <div className='col-sm-6 mt-2 mt-md-0'><h4 className='text-light news'>Housing Market Shows Signs of Recovery in Key Metro Areas</h4></div>
                    <div className='col-sm-1'><p className='text-light opacity-50 news1'>7h ago</p></div>
                </div>
            </div>
        </div>

        {/* Reviews Section */}
          <div className='d-flex justify-content-center mt-5'>
            <div className='mt-5 p-md-5 p-3' style={{border:'solid 1px rgba(255, 250, 250, 0.15)',width:'90%',borderRadius:'30px'}}>
            <h1 className='text-center text-light'>Clients Feedback</h1>
            <p className='text-secondary text-center m-0 main-text'>Investors trust us because our insights are timely, data-driven, and easy to act on. Every report helps users understand market trends with clarity that traditional platforms fail to offer.</p>
            <div className='mt-5 d-flex flex-wrap gap-3 justify-content-around align-items-center'>
              {allReviews.length>0?
              allReviews.map((review,index)=>(
                <Card key={index} className=' rounded-5 shadow' style={{ width: '18rem',backgroundColor:'rgba(7, 13, 43, 0.6)',border:'solid 3px rgba(255, 250, 250, 0.15)' }}>
                <Card.Body>
                  <Card.Title style={{ color: 'rgba(162, 2, 34, 1)' }} className='news'>★ ★ ★ ★ ★</Card.Title>
                  <Card.Text className='text-light news1'>
                    {review.feedback}
                  </Card.Text>
                  <div className=' row d-flex justify-content-between align-items-center text-light'>
                    <div className='col-8'>
                      <span className='news1'>{review.name}</span> <br />
                      <span className='news1'>{review.occupation}</span>
                    </div>
                    <div className='col-4'>
                      <img src={quote} alt="" className='quote-img' style={{width:'100%'}} />
                    </div>
                  </div>
                </Card.Body>
              </Card>
              ))
              :
              <h1 className='text-secondary'>No Feedbacks found</h1> }
            </div>

            <div className=' d-flex justify-content-center'>
              <button onClick={handleShow} className='btn mt-5 text-light px-4 rounded-3' style={{backgroundColor:'rgba(7, 13, 43, 0.6)',border:'solid 3px rgba(255, 250, 250, 0.15)' }}>Add Feedback</button>
              <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add Feedback</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <input value={reviewDetails.name} onChange={(e) => setReviewDetails({ ...reviewDetails, name: e.target.value })} type="text" className='form-control mb-3' placeholder='Name' />
                  <input value={reviewDetails.occupation} onChange={(e) => setReviewDetails({ ...reviewDetails, occupation: e.target.value })} type="text" className='form-control mb-3' placeholder='Occupation' />
                  <input value={reviewDetails.feedback} onChange={(e) => setReviewDetails({ ...reviewDetails, feedback: e.target.value })} type="text" className='form-control mb-3' placeholder='Feedback' />
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={handleClose}>
                    Close
                  </Button>
                  <Button className='border-0 px-5 btn-dark' onClick={addReview} >Add Feedback</Button>
                </Modal.Footer>
              </Modal>
            </div>
          </div>
          </div>

    {/* Contact Section Section */}
    <div className='mt-5 d-flex justify-content-center'>
        <div className='p-4 mt-5 market' style={{backgroundColor:'rgba(22, 183, 126, 0.2)',width:'25%',borderRadius:'30px', border:'solid 2px rgba(22, 183, 126, 0.2)'}}>
            <h5 className='text-light'>Daily Market Brief</h5>
            <p className='text-light opacity-50 news'>Get the top stories delivered to your inbox every morning.</p>
            <input type="text" className='form-control rounded-4' placeholder='Enter your Email' />
            <button style={{backgroundColor:'rgba(22, 183, 126, 0.2)',border:'solid 2px rgba(22, 183, 126, 0.2)'}} className='btn text-light rounded-4 mt-3 w-100'>Subscribe</button>
        </div>
    </div>
    </div>
   </>
  )
}

export default Home