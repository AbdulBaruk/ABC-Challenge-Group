function applyRandomColor(element) {
    const colors = ['green', 'blue', 'red'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    element.style.color = randomColor;
}

document.addEventListener('DOMContentLoaded', function () {
    const h5Tags = document.querySelectorAll('h5');

    h5Tags.forEach(function (tag) {
        tag.addEventListener('click', function () {
            applyRandomColor(tag);
        });
    });
});