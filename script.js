function upDate(previewPic) {
  console.log("Event triggered!");
  console.log("Source:", previewPic.src);
  console.log("Alt:", previewPic.alt);

  // Change the background image of the div with id 'image'
  let displayDiv = document.getElementById("image");
  displayDiv.style.backgroundImage = `url('${previewPic.src}')`;

  // Change the text of the div
  displayDiv.textContent = previewPic.alt;
}

function undo() {
  console.log("Undo triggered!");

  // Reset the background image and text
  let displayDiv = document.getElementById("image");
  displayDiv.style.backgroundImage = "url('')";
  displayDiv.textContent = "Hover over an image below to display here.";
}
