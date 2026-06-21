import { FaLinkedin, FaGithub } from 'react-icons/fa'
import './ProfileCard.scss'
import profile from "../../assets/profile-picture.jpeg";

const ProfileCard = () => {
  return (
    <div className="profile-card">
      <img
        className="photo"
        src={profile}
        alt="Matt"
      />
      <div className="links">
        <a
          href="https://www.linkedin.com/in/matt-potts-39346b297/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/MattPotts217"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
      </div>
    </div>
  );
};

export default ProfileCard