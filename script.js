document.addEventListener('DOMContentLoaded', function() {
    initCalculator();
    initEstimator();
    initNavigation();
});

function initCalculator() {
    const xuekaoInput = document.getElementById('xuekao-score');
    const xiaokaoInput = document.getElementById('xiaokao-score');
    const gaokaoInput = document.getElementById('gaokao-score');
    const resetBtn = document.getElementById('calc-reset');

    xuekaoInput.addEventListener('input', validateAndCalculate);
    xiaokaoInput.addEventListener('input', validateAndCalculate);
    gaokaoInput.addEventListener('input', validateAndCalculate);
    resetBtn.addEventListener('click', resetCalculator);

    function validateAndCalculate() {
        const xuekao = parseFloat(xuekaoInput.value) || 0;
        const xiaokao = parseFloat(xiaokaoInput.value) || 0;
        const gaokao = parseFloat(gaokaoInput.value) || 0;

        let isValid = true;

        if (xuekao < 0 || xuekao > 150) {
            setInputError(xuekaoInput, true);
            isValid = false;
        } else {
            setInputError(xuekaoInput, false);
        }

        if (xiaokao < 0 || xiaokao > 100) {
            setInputError(xiaokaoInput, true);
            isValid = false;
        } else {
            setInputError(xiaokaoInput, false);
        }

        if (gaokao < 0 || gaokao > 750) {
            setInputError(gaokaoInput, true);
            isValid = false;
        } else {
            setInputError(gaokaoInput, false);
        }

        if (isValid) {
            calculateCompositeScore(xuekao, xiaokao, gaokao);
        }
    }

    function calculateCompositeScore(xuekao, xiaokao, gaokao) {
        const step1 = (xuekao / 1.5) * 0.1;
        const step2 = xiaokao * 0.3;
        const step3 = (gaokao / 7.5) * 0.6;
        const final = step1 + step2 + step3;

        document.getElementById('calc-step1').textContent = `${step1.toFixed(2)}分`;
        document.getElementById('calc-step2').textContent = `${step2.toFixed(2)}分`;
        document.getElementById('calc-step3').textContent = `${step3.toFixed(2)}分`;
        document.getElementById('calc-final').textContent = `${final.toFixed(2)}分`;
    }

    function resetCalculator() {
        xuekaoInput.value = '';
        xiaokaoInput.value = '';
        gaokaoInput.value = '';
        
        setInputError(xuekaoInput, false);
        setInputError(xiaokaoInput, false);
        setInputError(gaokaoInput, false);

        document.getElementById('calc-step1').textContent = '-';
        document.getElementById('calc-step2').textContent = '-';
        document.getElementById('calc-step3').textContent = '-';
        document.getElementById('calc-final').textContent = '-';
    }
}

function initEstimator() {
    const xuekaoInput = document.getElementById('estimate-xuekao');
    const xiaokaoInput = document.getElementById('estimate-xiaokao');
    const resetBtn = document.getElementById('estimate-reset');

    xuekaoInput.addEventListener('input', validateAndEstimate);
    xiaokaoInput.addEventListener('input', validateAndEstimate);
    resetBtn.addEventListener('click', resetEstimator);

    function validateAndEstimate() {
        const xuekao = parseFloat(xuekaoInput.value) || 0;
        const xiaokao = parseFloat(xiaokaoInput.value) || 0;

        let isValid = true;

        if (xuekao < 0 || xuekao > 150) {
            setInputError(xuekaoInput, true);
            isValid = false;
        } else {
            setInputError(xuekaoInput, false);
        }

        if (xiaokao < 0 || xiaokao > 100) {
            setInputError(xiaokaoInput, true);
            isValid = false;
        } else {
            setInputError(xiaokaoInput, false);
        }

        if (isValid) {
            estimateGaokaoScore(xuekao, xiaokao);
        }
    }

    function estimateGaokaoScore(xuekao, xiaokao) {
        const targetScore = 75;
        const step1 = (xuekao / 1.5) * 0.1;
        const step2 = xiaokao * 0.3;
        const step3 = targetScore - step1 - step2;
        const estimatedGaokao = Math.round((step3 / 0.6) * 7.5);

        document.getElementById('est-step1').textContent = `${step1.toFixed(2)}分`;
        document.getElementById('est-step2').textContent = `${step2.toFixed(2)}分`;
        document.getElementById('est-step3').textContent = `${step3.toFixed(2)}分`;
        
        if (estimatedGaokao >= 0 && estimatedGaokao <= 750) {
            document.getElementById('est-final').textContent = `${estimatedGaokao}分`;
        } else if (estimatedGaokao < 0) {
            document.getElementById('est-final').textContent = '已达标';
        } else {
            document.getElementById('est-final').textContent = '超出范围';
        }
    }

    function resetEstimator() {
        xuekaoInput.value = '';
        xiaokaoInput.value = '';
        
        setInputError(xuekaoInput, false);
        setInputError(xiaokaoInput, false);

        document.getElementById('est-step1').textContent = '-';
        document.getElementById('est-step2').textContent = '-';
        document.getElementById('est-step3').textContent = '-';
        document.getElementById('est-final').textContent = '-';
    }
}

function initNavigation() {
    const calcBtn = document.getElementById('calc-btn');
    const estimateBtn = document.getElementById('estimate-btn');
    const calcSection = document.getElementById('calc-section');
    const estimateSection = document.getElementById('estimate-section');

    calcBtn.addEventListener('click', function() {
        switchSection('calc');
    });

    estimateBtn.addEventListener('click', function() {
        switchSection('estimate');
    });

    function switchSection(section) {
        if (section === 'calc') {
            calcBtn.classList.add('active');
            estimateBtn.classList.remove('active');
            calcSection.classList.add('active');
            estimateSection.classList.remove('active');
        } else {
            estimateBtn.classList.add('active');
            calcBtn.classList.remove('active');
            estimateSection.classList.add('active');
            calcSection.classList.remove('active');
        }
    }
}

function setInputError(input, hasError) {
    if (hasError) {
        input.classList.remove('success');
        input.classList.add('error');
    } else {
        input.classList.remove('error');
        if (input.value) {
            input.classList.add('success');
        } else {
            input.classList.remove('success');
        }
    }
}