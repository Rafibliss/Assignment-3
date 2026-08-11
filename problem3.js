const countHashtags = (caption) => {
    if (typeof (caption) !== "string" || caption === null) {
        return "Invalid";
    }
    let words = caption.split(" ")
    const findHash = words.filter(word => word.startsWith('#'));
    let numberOfHash = findHash.length;
    // return numberOfHash;
    let longestHashTag = "";
    for (let hash of findHash) {
        if (hash.length - 1 > longestHashTag.length) {
            longestHashTag = hash.slice(1);
        }

    }
    return {
        hashtagCount: numberOfHash,
        longestTag: longestHashTag
    }
}
let caption = "Loving this weather today #sunny #vibes #weekend"
console.log(countHashtags(caption));