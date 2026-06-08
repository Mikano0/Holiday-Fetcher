document.addEventListener("DOMContentLoaded", () =>{
    const currentYear = new Date().getFullYear();
    const monthSelect = document.getElementById("month");
    const daySelect = document.getElementById("day");
    
    function getDaysInMonth(month) {
        return new Date(currentYear, month, 0).getDate();
    }

    function updateDays() {
        const month = parseInt(monthSelect.value);
        const days = getDaysInMonth(month);
        const previousValue = daySelect.value;
        daySelect.innerHTML = "";
        for (let i = 1; i <= days; i++){
            const option = document.createElement("option");
            option.value = i;
            option.textContent = i;
            daySelect.appendChild(option);
        }
        if (previousValue <= days){
            daySelect.value = previousValue;
        }
    }
    monthSelect.addEventListener("change", updateDays);
    updateDays();
});