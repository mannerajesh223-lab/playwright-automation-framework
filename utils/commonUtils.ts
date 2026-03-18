export function generateRandomEmail() {
    return `user${Math.floor(Math.random()* 100000)}@gmail.com`;
}