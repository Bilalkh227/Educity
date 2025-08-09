import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'


const Contact = () => {


  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "74306e14-6b1d-4b21-b670-53969afee9df");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div className='contact'>
      <div className='contact-col'>
        <h3> Send us a message <img src={msg_icon} alt="" /> </h3>
        <p> Feel free to reach out through contact from or find our contact information below.Your feedback, questions and sugestions are importamt to us we strive to provide exceptional service to our unversity community  </p>
        <ul>
          <li> <img src={mail_icon} alt="" /> Educity.com.pk </li>
          <li> <img src={phone_icon} alt="" /> +923070295549 </li>
          <li> <img src={location_icon} alt="" /> Buffer Zone North nazimabad <br/> karachi, Pakistan </li>
        </ul>

      </div>

      <div className='contact-col'>

        <form onSubmit={onSubmit}>  

          <label> Your name  </label>
          <input type="text" placeholder='Enter your name' required />
          <label> Phone number  </label>
          <input type="tel" placeholder='Enter your mobile number' required />
          <label> Write your message here.  </label>
          <textarea name="Message" rows="6" placeholder='Enter your message here' required></textarea>
          <button type='submit' className='btn dark-btn'> Submit now <img src={white_arrow} alt="" /> </button>

        </form>

        <span> {result} </span>

      </div>
      
    </div>
  )
}

export default Contact