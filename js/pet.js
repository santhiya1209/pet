document.addEventListener('DOMContentLoaded', () => {
    const toggleCheckbox = document.getElementById('petToggle');
    const dogText = document.querySelector('.toggle-text.dog');
    const catText = document.querySelector('.toggle-text.cat');

   

    toggleCheckbox.addEventListener('change', () => {
        if (toggleCheckbox.checked) {
            // Cat is selected
            dogText.style.color = '#fff';
            catText.style.color = '#333';
            console.log("Cat selected");
        } else {
            // Dog is selected
            dogText.style.color = '#333';
            catText.style.color = '#fff';
            console.log("Dog selected");
        }
    });
});