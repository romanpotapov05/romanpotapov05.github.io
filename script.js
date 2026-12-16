const sections = document.querySelectorAll('.portfolio > .page');
const navigationButtons = document.querySelectorAll('.nav-button');

function scrollToSection(event) {
    const section = document.getElementById(event.currentTarget.dataset.target);

    section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function updateActiveSection(entries) {
    for (const entry of entries) {
        if (!entry.isIntersecting) {
            continue;
        }

        for (const button of navigationButtons) {
            button.classList.toggle('is-active', button.dataset.target === entry.target.id);
        }
    }
}

const sectionObserver = new IntersectionObserver(updateActiveSection, {
    threshold: 0.6
});

navigationButtons.forEach(button => button.addEventListener('click', scrollToSection));
sections.forEach(section => sectionObserver.observe(section));
