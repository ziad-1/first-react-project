
import './sectionTwo.css';

export default function SectionTwo(){
    return(
        <div className="sectionTwo col-12">
            <div className="container d-flex col-12">
                <div className="cart col-12 col-md-4 d-flex flex-column align-items-center">
                    <img src="headphone.png"/>
                    <div className="content d-flex flex-column align-items-center justify-content-center">
                        <p>HEADPHONES</p>
                        <div className="shop d-flex align-items-center ">
                            <span>Shop</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 48 48">
                                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="m19 12l12 12l-12 12" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="cart col-12 col-md-4 d-flex flex-column align-items-center">
                    <img src="speaker.png"/>
                    <div className="content d-flex flex-column align-items-center justify-content-center">
                        <p>SPEAKERS</p>
                        <div className="shop d-flex align-items-center ">
                            <span>Shop</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 48 48">
                                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="m19 12l12 12l-12 12" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="cart col-12 col-md-4 d-flex flex-column align-items-center">
                    <img src="earphone.png"/>
                    <div className="content d-flex flex-column align-items-center justify-content-center">
                        <p>EARPHONES</p>
                        <div className="shop d-flex align-items-center ">
                            <span>Shop</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 48 48">
                                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="m19 12l12 12l-12 12" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}