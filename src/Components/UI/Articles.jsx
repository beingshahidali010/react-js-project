import React from 'react'
import './Articles.css'
import { FaChartLine, FaChartArea } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import { HiOutlineSpeakerphone } from "react-icons/hi";



function Articles() {
  return (
    <article className="material-cards">
        <div className="framework">
           <span><FaChartLine /></span>
            <h3>Agile Frameworks</h3>
            <p>Leverage agile frameworks to provide a robust synopsis for high level overviews.</p>
        </div>
        <div className="strategy">
            <span><FaChartArea  /></span>
            <h3>Corporate Strategy</h3>
            <p>Iterative approaches to corporate strategy foster collaborative thinking to further the overall value proposition.</p>
        </div>
        <div className="workplace">
            <span><FaUsers /></span>
            <h3>Workplace Diversity</h3>
            <p>Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.</p>
        </div>
        <div className="survival">
            <span><HiOutlineSpeakerphone /></span>
            <h3>Survival Strategies</h3>
            <p>Bring to the table win-win survival strategies to ensure proactive domination.</p>
        </div>
    </article>
  )
}

export default Articles
