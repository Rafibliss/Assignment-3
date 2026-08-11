const bonusScore = (scores) => {
    if (!Array.isArray(scores) || scores.length === 0) {
        return "Invalid";
    }
    if (!scores.every(score => typeof score === "number")) {
        return 'Invalid';
    }
    const scoreUpdateWithBonus = scores.map(score => score + 10);
    const sumOfUpdatedScore = scoreUpdateWithBonus.reduce((total, score) => total + score, 0);
    return sumOfUpdatedScore;
}
let scores = [80, 65, 90, 75];
console.log(bonusScore(scores));