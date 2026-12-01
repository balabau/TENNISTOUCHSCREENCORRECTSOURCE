import "../Experiences.css";
import qrCode from "../assets/experienceImgs/instaQR.jpg";

export default function Experiences() {
  return (
    <div className="overlay">
      <div className="card">

        <h2 className="card-text">
          Check out our Instagram
          to keep up with the team!
        </h2>

        <img
          src={qrCode}
          alt="QR Code"
          className="card-image"
        />
      </div>
    </div>
  );
}