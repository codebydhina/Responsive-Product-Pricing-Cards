const billingToggle = document.getElementById("billing-toggle");
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");
const amounts = document.querySelectorAll(".amount");
const billingNotes = document.querySelectorAll(".billing-note[data-note-monthly]");
const planButtons = document.querySelectorAll(".plan-button[data-plan]");
const selectionStatus = document.querySelector(".selection-status");

let isYearly = false;
let selectedPlan = "";

function updateSelectionStatus() {
  selectionStatus.textContent = selectedPlan
    ? `${selectedPlan} plan selected with ${isYearly ? "yearly" : "monthly"} billing.`
    : "";
}

function updateBilling() {
  billingToggle.setAttribute("aria-checked", String(isYearly));
  monthlyLabel.classList.toggle("selected", !isYearly);
  yearlyLabel.classList.toggle("selected", isYearly);
  monthlyLabel.setAttribute("aria-pressed", String(!isYearly));
  yearlyLabel.setAttribute("aria-pressed", String(isYearly));

  amounts.forEach(amount => {
    const nextPrice = isYearly ? amount.dataset.yearly : amount.dataset.monthly;
    amount.textContent = Number(nextPrice).toLocaleString("en-IN");
  });

  billingNotes.forEach(note => {
    note.textContent = isYearly ? note.dataset.noteYearly : note.dataset.noteMonthly;
  });

  updateSelectionStatus();
}

billingToggle.addEventListener("click", () => {
  isYearly = !isYearly;
  updateBilling();
});

monthlyLabel.addEventListener("click", () => {
  isYearly = false;
  updateBilling();
});

yearlyLabel.addEventListener("click", () => {
  isYearly = true;
  updateBilling();
});

planButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedPlan = button.dataset.plan;

    planButtons.forEach(planButton => {
      const isSelected = planButton === button;
      planButton.setAttribute("aria-pressed", String(isSelected));
      planButton.closest(".price-card").classList.toggle("is-selected", isSelected);
    });

    updateSelectionStatus();
  });
});

updateBilling();
