import "./sectionThree.css";
export default function SectionThree() {
  return (
    <div className="sectionThree col-12">
      <div className="container col-12 d-flex">
        <div className="leftSection col-6">
          <img src="sec3.png" />
        </div>
        <div className="rightSection col-6 d-flex align-items-center justify-content-center">
          <div className="rightContent col-7 d-flex flex-column gap-4">
            <p>ZX9 SPEAKER</p>
            <span>Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.</span>
            <button className="col-7">See Product</button>
          </div>
        </div>
      </div>
    </div>
  );
}
