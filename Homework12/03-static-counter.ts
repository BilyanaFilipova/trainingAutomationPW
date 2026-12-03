class TestUser {
    private static counter: number = 0;
    readonly email: string;

    constructor() {
        TestUser.counter++;
        this.email = `user${TestUser.counter}@city.test`;
    }
}

const user1 = new TestUser();
const user2 = new TestUser();
const user3 = new TestUser();


console.log(user1.email);
console.log(user2.email);
console.log(user3.email);