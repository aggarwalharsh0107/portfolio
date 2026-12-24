export function initTyping(prefersReducedMotion) {
  const typedRole = document.getElementById("typedRole");
  const roles = [
    "Computer Science Student",
    "Full-Stack Developer",
    "UI / UX Designer",
  ];

  if (!typedRole || prefersReducedMotion) return;

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = false;

  const tick = () => {
    const current = roles[roleIdx];
    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charIdx === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 360;
    } else {
      charIdx += isDeleting ? -1 : 1;
      typedRole.textContent = current.slice(0, charIdx);
    }

    setTimeout(tick, delay);
  };

  setTimeout(tick, 1400);
}
