document.addEventListener('DOMContentLoaded', () => {
  const cursor = document.createElement('div');
  const trail = document.createElement('div');
  cursor.className = 'custom-cursor';
  trail.className = 'custom-cursor-trail';
  document.body.append(cursor, trail);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let trailX = mouseX;
  let trailY = mouseY;

  document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursor.style.opacity = '1';
    trail.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    trail.style.opacity = '0';
  });

  const interactiveSelectors = ['a', 'button', '.btn', 'input', 'textarea'];
  const interactiveElements = Array.from(document.querySelectorAll(interactiveSelectors.join(',')));

  interactiveElements.forEach((element) => {
    element.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      trail.classList.add('hover');
    });
    element.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      trail.classList.remove('hover');
    });
  });

  const animate = () => {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
    trail.style.left = `${trailX}px`;
    trail.style.top = `${trailY}px`;
    requestAnimationFrame(animate);
  };

  animate();
});
