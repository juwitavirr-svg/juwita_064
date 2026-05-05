const filterButtons = document.querySelectorAll(".filter-menu button");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        cards.forEach(card => {
            if(category === "all" || card.dataset.category === category){
                card.style.display = "block";
            }else{
                card.style.display = "none";
            }
        });
    });
});