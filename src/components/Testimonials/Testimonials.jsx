import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {

  const slider = useRef ();
  let tx = 0;

  const slideforward = () => {

    if (tx > -50){
     tx = tx - 25;
    }
    
    slider.current.style.transform = `translateX(${tx}%)`;

  }

  const slidebackward = () => {

    if (tx < 0){
      tx = tx + 25;
     }
     
     slider.current.style.transform = `translateX(${tx}%)`;
 
  }

  return (
    <div className='testimonials' id='testimonials'>
      
        <img className='next-btn' src={next_icon} alt='' onClick={slideforward}/>
        <img className='back-btn' src={back_icon} alt='' onClick={slidebackward}/>

        <div className='slider'> 
          <ul ref={slider}>

            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_1} alt='' />
                  <div>
                    <h3>William jackson 1</h3>
                    <span> Educity, USA </span>
                  </div>
                </div>
                <p> Choosing to purse my degree at Educity was one of the best decision I've ever made. The suportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                </p>
              </div>
            </li>

            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_2} alt='' />
                  <div>
                    <h3>William jackson 2</h3>
                    <span> Educity, USA </span>
                  </div>
                </div>
                <p> Choosing to purse my degree at Educity was one of the best decision I've ever made. The suportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                </p>
              </div>
            </li>

            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_3} alt='' />
                  <div>
                    <h3>William jackson 3</h3>
                    <span> Educity, USA </span>
                  </div>
                </div>
                <p> Choosing to purse my degree at Educity was one of the best decision I've ever made. The suportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                </p>
              </div>
            </li>

            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_4} alt='' />
                  <div>
                    <h3>William jackson 4</h3>
                    <span> Educity, USA </span>
                  </div>
                </div>
                <p> Choosing to purse my degree at Educity was one of the best decision I've ever made. The suportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                </p>
              </div>
            </li>

          </ul>
        </div>

    </div>
  )
}

export default Testimonials