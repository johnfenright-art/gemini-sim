let currentStep = 1;

const scenario = {
    1: { text: "Customer is asking about their Business Account status. <strong>Click the 'Business Account' button</strong> to see the details.", target: "biz-acc-btn" },
    2: { text: "The Tax ID is missing. What is the correct protocol?", target: null },
    3: { text: "<strong>Done!</strong> You have sent the document request to the customer.", target: null }
};

function initStep() {
    document.getElementById('sim-text').innerHTML = scenario[currentStep].text;
    document.getElementById('step-indicator').innerText = `Step ${currentStep} of 3`;
    document.querySelectorAll('.pulse').forEach(el => el.classList.remove('pulse'));
    
    if (scenario[currentStep].target) {
        document.getElementById(scenario[currentStep].target).classList.add('pulse');
    }
    document.getElementById('decision-actions').className = (currentStep === 2) ? "" : "hidden";
}

document.getElementById('biz-acc-btn').addEventListener('click', () => {
    if (currentStep === 1) { currentStep++; initStep(); }
});

function handleDecision(choice) {
    const fb = document.getElementById('sim-feedback');
    fb.classList.remove('hidden');
    if (choice === 'docs') {
        fb.innerHTML = "✅ Correct. Requesting docs is standard protocol.";
        setTimeout(() => { currentStep++; fb.classList.add('hidden'); initStep(); }, 2000);
    } else {
        fb.innerHTML = "❌ Incorrect. We cannot approve without a Tax ID.";
    }
}

document.getElementById('reset-sim').onclick = () => { currentStep = 1; initStep(); };
initStep();