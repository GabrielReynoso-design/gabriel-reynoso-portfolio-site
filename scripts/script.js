//global script document
const header = document.querySelector("header");
// selects every header element in the documents
header.innerHTML =
  //navigation for all pages
  `
    <nav> 
        <ul>
          <li id="homebutton">
            <a href="/index.html">
              <img
                id="logo"
                src="/images/svg/gabriel-reynoso-logo-inline-white.svg"
                alt="gabriel logo"
              />Work
            </a>
          </li>
          <li><a href="/about.html">About</a></li>
        </ul>
      </nav>
      <marquee>𓆄 we must build a garden world 𓂀</marquee>`;

const footer = document.querySelector("footer");
//selects every footer element in my documents
footer.innerHTML =
  //footer navigation for all pages
  `
   <ul>
        <li>
          <a href="/gabriel-reynoso-resume.html" target="_blank">Resume</a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/gabriel-reynoso-/"
            target="_blank"
            >Linkedin</a
          >
        </li>
        <li>
          <a href="mailto:greynosodesigns@yahoo.com" target="_blank">Contact</a>
        </li>
      </ul>`;

const videoBackground = document.querySelector("body");
//selects body tag where the video needs to be nested
videoBackground.insertAdjacentHTML(
  //beforebegin puts the element before the first child of body
  "beforebegin",
  `    
<video
      autoplay
      loop
      muted
      playsinline
      preload="metadata"
      loading="eager"
      id="backgroundvideo"
    >
      <source src="/images/videos/portfolio-background.mp4" type="video/mp4" />
    </video>`,
);
