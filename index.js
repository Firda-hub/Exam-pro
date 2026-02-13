let form = document.getElementById("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let loginname = document.getElementById("name").value;
    let loginemail = document.getElementById("email").value

    if (loginname == "") {
        document.getElementById("nameErrMsg").innerText = "name is empty"
        document.getElementById("nameErrMsg").style.display = "block"
    }
    else {
        document.getElementById("nameErrMsg").style.display = "none"
    }
    if (loginemail == "") {
        document.getElementById("emailErrMsg").innerText = "email is empty"
        document.getElementById("emailErrMsg").style.display = "block"
    }
    else {
        document.getElementById("emailErrMsg").style.display = "none"
    }
    
})

const images = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg"
];

const smallTexts = [
  "BEST ONLINE COURSES",
  "BEST ONLINE COURSES",
  "BEST ONLINE COURSES"
];

const mainTexts = [
  "Best Education From Your Home",
  "Best Online Learning Platform",
  "New Way To Learn From Home"
];

let index = 0;

function changeHero() {
  index++;

  if (index >= images.length) {
    index = 0;
  }

  document.querySelector(".hero").style.backgroundImage =
    `url(${images[index]})`;

  document.getElementById("smallText").textContent = smallTexts[index];
  document.getElementById("mainText").textContent = mainTexts[index];
}

// Change every 4 seconds
setInterval(changeHero, 4000);

// Start immediately
changeHero();
