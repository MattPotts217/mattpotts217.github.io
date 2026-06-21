import './Home.scss'
import ProfileCard from '../../components/ProfileCard/ProfileCard.tsx';

function Home() {
  return (
    <>
      <div className="about-me-section">
      <div className="about-me-profile-card">
        <ProfileCard />
      </div>
      <div className="about-me-text">
        <p>Hi, my name is Matt, and I am a Computer Science Senior at West Chester University of Pennsylvania! I am currently looking for full-time software opportunities, aiming for an August 2027 or later start date.</p>
        <p>During my time at WCU, I have begun certificates in Computer Security and Cloud Egineering, which I plan to finish by the end of Spring semester. In my final year, I will be running the Men's Water Polo Club as President and assisting with Competitive Programming and AI, Machine Learning and Data Science Club as Secretary. This semester I will be participating in the following classes:</p>
        <ul>
          <li>CSC 402: Software Engineering</li>
          <li>CSC 478: Cloud Engineering</li>
          <li>CSC 472: Software Security</li>
          <li>HON 382: Symposium in Social Sciences</li>
          <li>LAN 110: Korean Language and (POP) Culture</li>
        </ul>
        <p>Outside of academics, I am a current intern at SAP under the Security Automation & AI Team as a Software Development Intern. In my time at SAP, where I've built hands-on experience with JavaScript/TypeScript, Python, and frameworks like React, Flask, and Pandas. </p>
        <p>Additionally, I spend a lot of free time in the gym and I enjoy playing music, specifically on guitar.</p>
      </div>
      </div>
    </>
  )
}

export default Home
