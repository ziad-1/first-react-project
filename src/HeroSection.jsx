import "./heroSection.css";

export default function HeroSection() {
  return (
    <div className="heroSection">
      <div className="container hero d-flex">
        <div className="leftSection col-5">
          <p className="first">NEW PRODUCT</p>
          <p className="second">XX99 Mark II Headphones</p>
          <p className="third">
            Experience natural, lifelike audio and exceptional <br /> build
            quality made for the passionate music <br /> enthusiast.
          </p>
          <button>See Product</button>
        </div>
        <div className="rightSection col-7">
          <img src="Bitmap.png" />
        </div>
      </div>
    </div>
  );
}
