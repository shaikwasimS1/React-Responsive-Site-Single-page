import React from 'react'

const Hero = () => {
    return (
        <>
            <div className="hero">
                <div className="container">
                    <div className="hero-wrapper">
                        <div>
                            <h1>YOUR FEET
                                DESERVE
                                THE BEST
                            </h1>
                            <p>
                                <span className='display-block'>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO</span>
                               <span className='display-block'> HELP YOU WITH OUR SHOES.YOUR FEET DESERVE </span>
                                <span className='display-block'>THE BEST AND WE’RE HERE TO HELP YOU WITH OUR</span>
                                <span> SHOES.</span>
                            </p>

                            <div>
                                <button className='button-red'>Shop Now</button>
                                <button>Category</button>
                            </div>
                            <div className="brand-logo">
                                <div>
                                    <span>Also Available On</span>
                                </div>
                                <div>
                                    <img src="/images/flipkart.svg"
                                    alt="flipkart" />
                                <img src="/images/amazon.svg"
                                    alt="amazon" />
                                </div>
                            </div>
                        </div>

                        <div className="hero-image-wrapper">

                            <img src="/images/shoe_image.svg"
                                alt="Shoe" />

                        </div>

                    </div>

                </div>
            </div>
        </>
    )
}

export default Hero
