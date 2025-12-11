// Get the slider element
const slider = document.querySelector('.slider');

// Clone the slides and append them to the slider to create an infinite loop effect
const slides = document.querySelectorAll('.slide');
slides.forEach(slide => {
  const cloneSlide = slide.cloneNode(true);
  slider.appendChild(cloneSlide);
});

// Optionally, you can dynamically fetch and update the indices values here

// Example code to update indices values
function updateIndices() {
  const slides = document.querySelectorAll('.slide');
  slides.forEach(slide => {
    const index = slide.textContent.split(':')[0].trim();
    const newValue = Math.floor(Math.random() * 10000) + 10000; // Random value between 10000 and 20000
    slide.textContent = `${index}: ${newValue}`;
  });
}

// Update indices values every 5 seconds
setInterval(updateIndices, 2000); // Adjust interval duration as needed

//invested amount
// Example code to update the current price value
function updatePrice() {
  const priceElement = document.getElementById('price');
  let currentValue = parseFloat(priceElement.textContent); // Retrieve the current price value
  currentValue += 12; // Add 24 to the current value
  priceElement.textContent = currentValue; // Update the price element with the new value
}



// Update price value every 2 seconds
setInterval(updatePrice, 5000); // Adjust interval duration as needed


