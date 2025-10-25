import React from 'react'
import './OurPlans.css'

function OurPlans() {
  return (
    <div className='our-plan'>
        <div className="width-aligment">

        <div className="content">
            <h1>Our pricing plans</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, error amet numquam iure provident voluptate esse quasi, veritatis totam voluptas nostrum quisquam eum porro a pariatur accusamus veniam.</p>
        </div>
        <div className="price-plan">
            <div className="individual">
            <h3>Individual</h3>
            <div className="price">
                <h5>$</h5><h2>9</h2><h6>/m</h6>
            </div>
            <div className="price-fea">
            <h4>1 Person</h4>
            <h4>10 Projects</h4>
            <h4>100 Features</h4>
            <h4>20GB Storage</h4>
            </div>
            <button>Buy Now</button>
            </div>
            <div className="startup">
            <h3>Startup</h3>
            <div className="price">
                <h5>$</h5><h2>29</h2><h6>/m</h6>
            </div>
            <div className="price-fea">
            <h4>10 Person</h4>
            <h4>100 Projects</h4>
            <h4>200 Features</h4>
            <h4>100GB Storage</h4>
            </div>
            <button>Buy Now</button>
            </div>
            <div className="enterprise">
            <h3>Enterprise</h3>
            <div className="price">
                <h5>$</h5><h2>99</h2><h6>/m</h6>
            </div>
            <div className="price-fea">
            <h4>10+ Person</h4>
            <h4>Unlimited Projects</h4>
            <h4>Unlimited Features</h4>
            <h4>1Tb Storage</h4>
            </div>
            <button>Buy Now</button>
            </div>
        </div>
      
        </div>
    </div>
  )
}

export default OurPlans
