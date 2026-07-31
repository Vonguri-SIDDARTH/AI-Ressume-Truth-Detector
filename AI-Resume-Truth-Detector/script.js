document.getElementById('loginBtn').addEventListener('click', function() {
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();

    if (user !== "" && pass !== "") {
        document.getElementById('login-container').classList.add('hidden');
        document.getElementById('app-container').classList.remove('hidden');
    } else {
        alert('Please enter both username and password.');
    }
});

document.getElementById('logoutBtn').addEventListener('click', function() {
    document.getElementById('app-container').classList.add('hidden');
    document.getElementById('login-container').classList.remove('hidden');
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
});

document.getElementById('analyzeBtn').addEventListener('click', function() {
    const fileInput = document.getElementById('resumeUpload');
    const resultsDiv = document.getElementById('results');
    const scoreSpan = document.getElementById('score');
    const feedbackP = document.getElementById('feedback');
    const tipsList = document.getElementById('tipsList');

    tipsList.innerHTML = '';

    if (fileInput.files.length === 0) {
        alert('Please upload a text file first!');
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        const text = e.target.result.toLowerCase();
        resultsDiv.classList.remove('hidden');

        let score = 75;
        let tips = [];

        if (text.includes('python') || text.includes('javascript') || text.includes('java')) {
            score += 15;
        } else {
            tips.push("Add programming languages like Python or JavaScript.");
        }

        if (text.includes('project') || text.includes('experience')) {
            score += 10;
        } else {
            tips.push("Include a dedicated Projects section.");
        }

        if (score > 98) {
            score = 98;
        }

        scoreSpan.textContent = score;
        feedbackP.textContent = "Analysis completed successfully.";

        if (tips.length === 0) {
            const listItem = document.createElement('li');
            listItem.textContent = "Great job! Your resume hits all keyword targets.";
            tipsList.appendChild(listItem);
        } else {
            tips.forEach(function(tipText) {
                const listItem = document.createElement('li');
                listItem.textContent = tipText;
                tipsList.appendChild(listItem);
            });
        }
    };

    reader.readAsText(file);
});