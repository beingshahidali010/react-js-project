import React from 'react'
import './Ads.css'
import { VscGraph } from "react-icons/vsc";
import { SlMusicToneAlt } from "react-icons/sl";
import { BsEmojiAstonished } from "react-icons/bs";

function Ads() {
  return (
    <div className='Ads width-aligment'>
        <div className="ads-content">

        <div className="marketing">
            <span><VscGraph /></span>
            <div className="mar-content">
                <h3>Marketing</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
            </div>
        </div>
        <div className="entertainment">
            <span><SlMusicToneAlt /></span>
            <div className="enter-content">
                <h3>Entertainment</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
            </div>
        </div>
        <div className="communication">
            <span><BsEmojiAstonished /></span>
            <div className="mar-content">
                <h3>Communication</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
            </div>
        </div>
        </div>
        <img src="san-francisco.jpg" alt="logo" />
      
    </div>
  )
}

export default Ads
