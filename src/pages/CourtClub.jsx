import "../courtClub.css";
import qrCode from "../assets/courtClubImgs/donorQR.jpg";
import infoPic from "../assets/courtClubImgs/clubInfo.jpg";

export default function CourtClub() {
  return (
    <div className="court-club-page">
      <h1>Court Club</h1>
       <div className="split-page">

      {/* Left Half */}
      <div className="half">
        <div className="large-image-frame">
          <img
            src={infoPic}
            alt="Large"
            className="large-image"
          />
        </div>
      </div>

      {/* Right Half */}
      <div className="half">
        <div className="small-image-frame">
          <img
            src={qrCode}
            alt="Small"
            className="small-image"
          />
        </div>
      </div>

      </div>
    </div>
  );
}
