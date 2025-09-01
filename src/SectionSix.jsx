import './sectionSix.css';
export default function SectionSix(){
    return(
        <div className="sectionSix col-12">
            <div className="container col-12 d-flex justify-content-between h-100">
                <div className="left col-5 h-100 d-flex flex-column justify-content-center align-items-center gap-5">
                    <p>Bringing you the <span className='sp'>best</span> audio gear</p>
                    <p className='p2'>Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>
                </div>
                <div className="righ col-6 h-100">
                    <img src="person.png" className='w-100 h-100' />
                </div>
            </div>
        </div>
    )
}