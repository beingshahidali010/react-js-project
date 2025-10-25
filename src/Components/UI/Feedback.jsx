import React from 'react'
import './Feedback.css'
import { IoColorPaletteSharp } from "react-icons/io5";
import { FaRegComments } from "react-icons/fa";
import { BsBoxes } from "react-icons/bs";


function Feedback() {
  return (
    <div className="feedback-comments width-aligment">
        <div className="design">
            <span><IoColorPaletteSharp /></span>
            <h3>Design</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda deleniti hic.</p>
        </div>
        <div className="feedback">
            <span><FaRegComments /></span>
            <h3>Feedback</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda deleniti hic.</p>
        </div>
        <div className="execution">
            <span><BsBoxes /></span>
            <h3>Execution</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda deleniti hic.</p>
        </div>
    </div>
  )
}

export default Feedback
