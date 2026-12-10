import photo from '../photo.jpg';
import { skills } from '../data';

function About() {
  return (
    <>
      <h1>About me</h1>
      <img className="photo" src={photo} alt="Yorqin in glasses and a grey jacket, seen in profile" />
      <p>I'm 20 and study Business Administration and Computer Engineering at Gachon University. I'm also studying for ACCA, where I have passed F1 and F2 and am preparing for F3.</p>
      <p>I like understanding hard things, and I study accounting to understand how businesses work. My long-term goal is to run my own company.</p>
      {Object.entries(skills).map(([group, items]) => (
        <section key={group}>
          <h2>{group}</h2>
          <ul className="chips">{items.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      ))}
    </>
  );
}

export default About;
