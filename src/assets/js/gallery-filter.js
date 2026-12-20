document.addEventListener("DOMContentLoaded", () => {
    const filterBar = document.querySelector(".gallery-filter");
    const galleryItems = document.querySelectorAll(".gallery a");

    const availableOnly = new URLSearchParams(window.location.search).has("available");
    let activeTag = "";

    const applyFilters = () => {
        galleryItems.forEach((item) => {
            const tags = item.dataset.tags ? item.dataset.tags.split(",") : [];
            const matchesTag = !activeTag || tags.includes(activeTag);
            const matchesAvailability = !availableOnly || item.dataset.sold !== "true";
            item.style.display = matchesTag && matchesAvailability ? "" : "none";
        });
    };

    applyFilters();

    if (!filterBar) return;

    filterBar.addEventListener("click", (event) => {
        const button = event.target.closest(".filter-tag");
        if (!button) return;

        filterBar
            .querySelectorAll(".filter-tag")
            .forEach((btn) => btn.classList.remove("is-active"));
        button.classList.add("is-active");

        activeTag = button.dataset.tag;
        applyFilters();
    });
});
