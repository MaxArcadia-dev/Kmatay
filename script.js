const quizData = [
    { question: "Which of Maxwell’s equations implies that a changing magnetic field acts as a source of an electric field?", options: ["Gauss's Law", "Gauss's Law for Magnetism", "Faraday's Law", "Ampere's Law"], answer: "Faraday's Law" },
    { question: "A spacecraft in a vacuum uses a laser. If the frequency is doubled, what happens to the speed?", options: ["It doubles.", "It is halved.", "It remains constant at \\( c \\).", "It quadruples."], answer: "It remains constant at \\( c \\)." },
    { question: "A solar panel has intensity \\( 1.4 \\, \\text{kW/m}^2 \\). What is the average radiation pressure if absorbed?", options: ["\\( 4.67 \\times 10^{-6} \\, \\text{Pa} \\)", "\\( 9.34 \\times 10^{-6} \\, \\text{Pa} \\)", "\\( 3.0 \\times 10^{8} \\, \\text{Pa} \\)", "\\( 1.4 \\times 10^{3} \\, \\text{Pa} \\)"], answer: "\\( 4.67 \\times 10^{-6} \\, \\text{Pa} \\)" },
    { question: "What is the correct relationship for the speed of light \\( c \\)?", options: ["\\( c = \\epsilon_0 \\mu_0 \\)", "\\( c = 1/\\sqrt{\\epsilon_0 \\mu_0} \\)", "\\( c = \\sqrt{\\epsilon_0 / \\mu_0} \\)", "\\( c = \\epsilon_0 / \\mu_0 \\)"], answer: "\\( c = 1/\\sqrt{\\epsilon_0 \\mu_0} \\)" },
    { question: "Unlike sound waves, electromagnetic waves:", options: ["Require a medium.", "Are longitudinal.", "Do not require a medium.", "Cannot travel in vacuum."], answer: "Do not require a medium." },
    { question: "A fish in a pond (n=1.33) appears:", options: ["Deeper.", "Same depth.", "Shallower.", "Blurry."], answer: "Shallower." },
    { question: "Light strikes glass (n=1.50) at 30° to the normal. Angle of refraction?", options: ["19.5°", "45.0°", "20.0°", "30.0°"], answer: "19.5°" },
    { question: "Total internal reflection occurs moving from:", options: ["Lower n to Higher n.", "Higher n to Lower n.", "Air to water.", "Vacuum to glass."], answer: "Higher n to Lower n." },
    { question: "Which formula represents Snell's Law?", options: ["\\( n_a \\cos \\theta_a = n_b \\cos \\theta_b \\)", "\\( n_a \\sin \\theta_a = n_b \\sin \\theta_b \\)", "n = c/v", "\\( \\theta_r = \\theta_a \\)"], answer: "\\( n_a \\sin \\theta_a = n_b \\sin \\theta_b \\)" },
    { question: "A 'mirage' is caused by:", options: ["Reflection.", "Refraction through air layers.", "Diffraction.", "Scattering."], answer: "Refraction through air layers." },
    { question: "Object at 20cm, concave mirror f=10cm. Image location?", options: ["10 cm", "20 cm", "-20 cm", "Infinity"], answer: "20 cm" },
    { question: "A dentist uses which mirror for magnification?", options: ["Plane", "Convex", "Concave", "Cylindrical"], answer: "Concave" },
    { question: "A convex mirror always produces an image that is:", options: ["Real, inverted.", "Virtual, upright, smaller.", "Virtual, larger.", "Real, smaller."], answer: "Virtual, upright, smaller." },
    { question: "What is the Mirror Equation?", options: ["\\( 1/s + 1/s' = 1/f \\)", "m = s/s'", "f = 2R", "Spherical Refraction"], answer: "\\( 1/s + 1/s' = 1/f \\)" },
    { question: "Plane mirror object distance 2m. Magnification?", options: ["-1", "+1", "+2", "0.5"], answer: "+1" },
    { question: "Why do soap bubbles show colors?", options: ["Dispersion.", "Thin-film interference.", "Pigments.", "Scattering."], answer: "Thin-film interference." },
    { question: "Two light sources are 'coherent' if they:", options: ["Same intensity.", "Constant phase and frequency.", "Incandescent.", "Polarized."], answer: "Constant phase and frequency." },
    { question: "Young’s experiment: d=0.1mm, L=1m. Distance to 1st bright fringe for 600nm?", options: ["6 mm", "0.6 mm", "60 mm", "1.2 mm"], answer: "6 mm" },
    { question: "Constructive interference path difference?", options: ["\\( d \\sin \\theta = m\\lambda \\)", "\\( d \\sin \\theta = (m+1/2)\\lambda \\)", "cos theta", "tan theta"], answer: "\\( d \\sin \\theta = m\\lambda \\)" },
    { question: "Anti-reflective coatings use:", options: ["Constructive interference.", "Destructive interference.", "Polarization.", "Focusing."], answer: "Destructive interference." },
    { question: "Diffraction is the:", options: ["Bending medium to medium.", "Overlapping waves.", "Bending around edges.", "Splitting colors."], answer: "Bending around edges." },
    { question: "Blu-ray holds more data because:", options: ["Red laser.", "Shorter wavelength laser.", "Thicker plastic.", "No diffraction."], answer: "Shorter wavelength laser." },
    { question: "Single slit a=0.2mm, 500nm light. First dark fringe angle?", options: ["0.0025 rad", "0.01 rad", "2.5 rad", "0.25 rad"], answer: "0.0025 rad" },
    { question: "Rayleigh's criterion resolution?", options: ["\\( \\sin \\theta = \\lambda/D \\)", "\\( \\sin \\theta = 1.22 \\lambda/D \\)", "1.22 D/lambda", "m*lambda/a"], answer: "\\( \\sin \\theta = 1.22 \\lambda/D \\)" },
    { question: "Large telescopes provide sharper images because:", options: ["More light.", "Larger aperture reduces diffraction.", "Far from city.", "Plane mirrors."], answer: "Larger aperture reduces diffraction." },
    { question: "Photoelectric Effect proves:", options: ["Light is wave.", "Light is photons.", "Electrons are waves.", "Empty atoms."], answer: "Light is photons." },
    { question: "Energy of photon with \\( 5 \\times 10^{14} \\, \\text{Hz} \\)?", options: ["\\( 3.3 \\times 10^{-19} \\, \\text{J} \\)", "1.3e-48", "3e8", "4.1e-15"], answer: "\\( 3.3 \\times 10^{-19} \\, \\text{J} \\)" },
    { question: "De Broglie wavelength?", options: ["\\( \\lambda = h/p \\)", "hp", "E/c", "hf"], answer: "\\( \\lambda = h/p \\)" },
    { question: "Barrier Tunneling means:", options: ["Bounces if E<U.", "Probability of passing if E<U.", "Disappears.", "Accelerates."], answer: "Probability of passing if E<U." },
    { question: "Heisenberg Principle involves:", options: ["Mass/Charge.", "Energy/Freq.", "Position/Momentum.", "Spin/Color."], answer: "Position/Momentum." },
    { question: "Why is the sky blue?", options: ["Ocean reflection.", "Scattering of shorter wavelengths.", "Sun is blue.", "Oxygen gas."], answer: "Scattering of shorter wavelengths." },
    { question: "A hologram uses:", options: ["Diffuse reflection.", "Interference (Ref vs Object).", "Simple photography.", "Prism."], answer: "Interference (Ref vs Object)." },
    { question: "Telescope f_obj=100cm, f_eye=2cm. Magnification?", options: ["-50", "+50", "-200", "+0.02"], answer: "-50" },
    { question: "Microscope magnification is roughly:", options: ["25*L/f*f", "-f_obj/f_eye", "y'/y", "Lens Maker"], answer: "y'/y" },
    { question: "Air to water transition. What is unchanged?", options: ["Wavelength", "Speed", "Frequency", "Direction"], answer: "Frequency" },
    { question: "100 MHz radio wavelength?", options: ["3 m", "300 m", "0.3 m", "3e8 m"], answer: "3 m" },
    { question: "Quantization means:", options: ["Any value.", "Discrete amounts.", "Speed of light.", "Zero at atoms."], answer: "Discrete amounts." },
    { question: "Uncertainty in momentum?", options: ["\\( h/\\Delta x \\)", "\\( \\hbar / (2 \\Delta x) \\)", "0", "Infinity"], answer: "\\( \\hbar / (2 \\Delta x) \\)" },
    { question: "Cassegrain secondary mirror is:", options: ["Convex", "Concave", "Plane", "Transparent"], answer: "Convex" },
    { question: "Huygens's Principle wavelets?", options: ["Light stops.", "Secondary wavelets.", "Destruction.", "Photons."], answer: "Secondary wavelets." },
    { question: "Index of refraction n?", options: ["v/c", "c/v", "lambda ratio", "f*lambda"], answer: "c/v" },
    { question: "Photon momentum p?", options: ["\\( h/\\lambda \\)", "E/f", "mc2", "hf/c"], answer: "\\( h/\\lambda \\)" },
    { question: "EM Wave Intensity is the average of:", options: ["Gauss", "Poynting vector", "Maxwell", "Faraday"], answer: "Poynting vector" },
    { question: "Phase difference \\( \\phi \\)?", options: ["\\( (2\\pi/\\lambda)\\Delta L \\)", "lambda/DL", "pi*DL", "d sin theta"], answer: "\\( (2\\pi/\\lambda)\\Delta L \\)" },
    { question: "Mirror R and f relation?", options: ["f = R/2", "f = 2R", "1/R", "R^2"], answer: "f = R/2" },
    { question: "Bees see patterns because of:", options: ["Resolution.", "Ultraviolet.", "Infrared.", "Sonar."], answer: "Ultraviolet." },
    { question: "Fraunhofer diffraction source/screen:", options: ["Close.", "Infinity.", "Inside.", "Moving."], answer: "Infinity." },
    { question: "Tunneling T=0.01. Percentage?", options: ["10%", "0.01%", "1%", "100%"], answer: "1%" },
    { question: "Blue filter vs Red in double-slit:", options: ["Farther apart.", "Closer together.", "Same.", "Invisible."], answer: "Closer together." },
    { question: "Quantum physics study of:", options: ["Stars.", "Microscopic world.", "Statics.", "Newtonian."], answer: "Microscopic world." }
];

let currentQuestionIndex = 0, score = 0, userName = "", userAnswers = [];

function startQuiz() {
    userName = document.getElementById('username').value;
    if (!userName) return alert("Ayaw kalimot sa imong ngalan, Bai!");
    document.getElementById('setup').classList.add('hidden');
    document.getElementById('progress-container').classList.remove('hidden');
    document.getElementById('question-box').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    window.scrollTo(0, 0);
    const progress = (currentQuestionIndex / quizData.length) * 100;
    document.getElementById('progress-bar').style.width = progress + "%";
    const q = quizData[currentQuestionIndex];
    document.getElementById('question-text').innerText = q.question;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = "";
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt; btn.className = "option-btn";
        btn.onclick = () => checkAnswer(opt);
        optionsDiv.appendChild(btn);
    });
    if (window.MathJax) MathJax.typesetPromise();
}

function checkAnswer(selected) {
    userAnswers.push({ question: quizData[currentQuestionIndex].question, selected, correct: quizData[currentQuestionIndex].answer });
    if (selected === quizData[currentQuestionIndex].answer) score++;
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) showQuestion(); else finishQuiz();
}

function finishQuiz() {
    document.getElementById('question-box').classList.add('hidden');
    document.getElementById('results').classList.remove('hidden');
    document.getElementById('final-score').innerText = `${userName}, score: ${score}/${quizData.length}`;
    const reviewDiv = document.getElementById('review-section');
    reviewDiv.innerHTML = "<h3>Review Mistakes:</h3>";
    userAnswers.forEach((item, i) => {
        if (item.selected !== item.correct) {
            reviewDiv.innerHTML += `<div class="review-item"><p><strong>Q${i+1}:</strong> ${item.question}</p>
            <p style="color:red">Your Answer: ${item.selected}</p><p style="color:green">Correct: ${item.correct}</p></div>`;
        }
    });
    saveScore(userName, score); showRankings();
}

function saveScore(n, s) {
    let scores = JSON.parse(localStorage.getItem('baiScores')) || [];
    scores.push({n, s}); scores.sort((a,b) => b.s - a.s);
    localStorage.setItem('baiScores', JSON.stringify(scores.slice(0, 5)));
}

function showRankings() {
    const list = document.getElementById('leaderboard-list');
    const scores = JSON.parse(localStorage.getItem('baiScores')) || [];
    list.innerHTML = scores.map(x => `<li>${x.n}: ${x.s} pts</li>`).join('');
}

function shareScore() {
    const text = `I just finished the Physics E202 Exam! I scored ${score}/${quizData.length}. Study jud ta, Bai! 📚🔥`;
    if (navigator.share) {
        navigator.share({ title: 'Study jud Bai!', text, url: window.location.href });
    } else {
        alert("Copy this to share: " + text);
    }
}