const cards = document.querySelectorAll(".interest-card");

const continueBtn = document.getElementById("continueBtn");


// Select / Unselect cards
cards.forEach(function(card) {

    card.addEventListener("click", function() {

        card.classList.toggle("selected");

    });

});


// Continue button
continueBtn.addEventListener("click", function() {

    const selectedCards =
        document.querySelectorAll(".interest-card.selected");


    if (selectedCards.length === 0) {

        alert("Please select at least one interest.");

    } else {

        alert("Your interests have been selected!");

        window.location.href = "packages.html";

    }

});