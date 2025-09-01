import "./sectionFive.css";

export default function SectionFive() {
  return (
    <div className="sectionFive col-12">
      <div className="container col-12 d-flex align-items-center justify-content-between ">
        <div className="left col-6">
          <img className="col-12 h-100" src="airPods.png" />
        </div>
        <div className="rightSec col-5 d-flex align-items-center justify-content-center">
          <div className="content col-12 d-flex flex-column align-items-center gap-5">
            <span>YX1 EARPHONES</span>
            <button>See Product</button>
          </div>
        </div>
      </div>
    </div>
  );
}
