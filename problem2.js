const filterActiveUsers = (user) => {
    if (!Array.isArray(user) || user.length === 0) {
        return "Invalid";
    }
    const hereisACtive = user.every(users => typeof users === "object" &&
        users !== null && "isActive" in users);
    if (hereisACtive === false) {
        return "Invalid"
    }

    const activeUsers = user.filter(users => users.isActive === true);
    return activeUsers;
}
let user = [
    "users"
]

console.log(filterActiveUsers(user));