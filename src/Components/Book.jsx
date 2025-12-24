
import React from 'react'
import logo0 from '../assets/image1.jpg'
import logo2 from '../assets/image2.jpg'
import logo3 from '../assets/imageeeee.jpg'
import logo4 from '../assets/pic.jpg'
import logo5 from '../assets/image4.jpg'
import logo6 from '../assets/image6.png'
import HTMLFlipBook from "react-pageflip";
import  "./Book.css";

const Book = () => {
  return (
    <>
    <HTMLFlipBook height={500} width={350} showCover={true} size="fixed">
        <div className="page">
            <div className="content"><h1 className='text'>𝓅ℴ𝓇𝓉𝒻ℴ𝓁𝒾ℴ 🌷 </h1><br></br><h5 className='text1'>Sowndharya SM <br></br>(𝒟ℯ𝓋ℯ𝓁ℴ𝓅ℯ𝓇)</h5></div>
        </div>
        <div className="page">
            <div className="content2"><h3 className='text11'><i>ABOUT</i></h3><img src={logo2} alt="" className="logo2" /><h4 className='text12'> Sowndharya SM<br/>(WEB DEVELOPER)</h4><h4 className='text13'>I am an aspiring AI and Data Science student.I love solving problems through code and logic.I aim to create meaningful and smart solutions.</h4>
            </div>
        </div>
        <div className="page">
            <div className="content3"><h3 className='text21'><i>SOCIALMEDIA</i></h3><img src={logo3} alt="" className="logo3" /><h4 className='text22'><i> GitHub:<br></br> github.com/Sowndharya SM<br></br> LinkedIn:<br></br>linkedin.com/in/Sowndharya Mariyappan<br></br>Instagram:<br></br>pinkyblack91</i></h4></div>
        </div>
        <div className="page">
            <div className="content4"><h3 className='text31'><i>SKILLS</i></h3><img src={logo4} alt="" className="logo4" /><h4 className='text32'><i>o HTML<br/>o JAVA SCRIPT<br/>o REACT JS<br/>o PYTHON<br/>o JAVA<br/>o C<br/>o  C++</i></h4></div>
        </div>
        <div className="page">
            <div className="content5"><h3 className='text41'><i>ACHIVEMENTS</i></h3><img src={logo5} alt="" className="logo5" /><h4 className='text42'><i>o Solved 50 contest problems in 24-hour Hackathon at KIT.<br></br>
o Received Creative Thinker Award from AI&DS Department.<br></br>
o Earned Salesforce Agent Champion Badge.</i></h4></div>
        </div>
        <div className="page">
            <div className="content6"><h3 className='text51'><i>CONTACT</i></h3><img src={logo6} alt="" className="logo6" /><h4 className='text52'><i>KIT–Kalaignarkarunanidhi Institute of Technology, Coimbatore <br></br>B.Tech – Artificial Intelligence & Data Science (2024–2028).<br></br><br></br>call987654321.<br></br>email-sowndharya1250@gmail.com</i></h4></div>
        </div>

    </HTMLFlipBook>
      
    </>
  )
}

export default Book;