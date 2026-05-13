document.addEventListener("DOMContentLoaded", function() {
    let images = document.querySelectorAll(".featured-images img");

    images.forEach(img => {
        img.addEventListener("click", function() {
            let parent = this.parentNode;
            parent.insertBefore(this, parent.firstChild);
        });
    });
});
