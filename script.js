const button = document.getElementById('redbutton');
const container = document.getElementById('imgcontainer');
console.log("Javascript loaded");


button.addEventListener('click', function() {
  console.log("you clicked the button");
  const img = document.createElement('img');
  img.src = "nyancat.gif"; 
  img.alt = "nyancat.gif";
  container.appendChild(img);
});

