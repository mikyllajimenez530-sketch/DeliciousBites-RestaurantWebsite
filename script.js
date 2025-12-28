const leftArrow = document.querySelector('.menu-arrow.left');
const rightArrow = document.querySelector('.menu-arrow.right');
const categoryBtns = document.querySelectorAll('.category-btn');
const menuItems = Array.from(document.querySelectorAll('.menu-item'));

let currentIndex = 0;
const visibleItems = 3;

// Show slide
function showSlide(index) {
  menuItems.forEach((item, i) => {
    item.style.display =
      i >= index && i < index + visibleItems ? 'block' : 'none';
  });

  leftArrow.style.display = index === 0 ? 'none' : 'block';
  rightArrow.style.display =
    index + visibleItems >= menuItems.length ? 'none' : 'block';
}

// Arrows
leftArrow.addEventListener('click', () => {
  currentIndex = Math.max(0, currentIndex - visibleItems);
  showSlide(currentIndex);
});

rightArrow.addEventListener('click', () => {
  currentIndex = Math.min(
    menuItems.length - visibleItems,
    currentIndex + visibleItems
  );
  showSlide(currentIndex);
});

categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.dataset.category;

    if (category === 'all') {
      currentIndex = 0;
    } else {
      const index = menuItems.findIndex(
        item => item.dataset.category === category
      );
      if (index !== -1) currentIndex = index;
    }

    showSlide(currentIndex);
  });
});

showSlide(currentIndex);
