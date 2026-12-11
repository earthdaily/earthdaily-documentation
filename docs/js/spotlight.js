document.addEventListener('DOMContentLoaded', function() {
  // Maximum number of homepage spotlight cards shown at once. If there are
  // more cards than this, the last visible slot rotates through the extras.
  const MAX_VISIBLE = 4;

  const features = document.querySelectorAll('.mdx-spotlight__feature');
  if (features.length <= MAX_VISIBLE) {
    return;
  }

  const lastSlot = MAX_VISIBLE - 1;
  let currentIndex = 0;

  // Show the first MAX_VISIBLE cards, hide the rest
  features.forEach((feature, index) => {
    if (index >= MAX_VISIBLE) {
      feature.setAttribute('hidden', '');
    }
  });

  // Rotate the last visible slot every 5 seconds
  setInterval(() => {
    features[currentIndex + lastSlot].setAttribute('hidden', '');
    currentIndex = (currentIndex + 1) % (features.length - lastSlot);
    features[currentIndex + lastSlot].removeAttribute('hidden');
  }, 5000);
});
