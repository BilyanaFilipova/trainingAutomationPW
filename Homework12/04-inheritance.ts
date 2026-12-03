class User {
    constructor(public readonly email: string) {}
}

class Citizen extends User {
    constructor(email: string) 
    {
        super(email);
    }
}

class Clerk extends User {
    constructor(
        email: string, 
        public readonly department: string, 
        public readonly canApprove: boolean) 
        {
        super(email);
        }
}

class Supervisor extends User {
    constructor(
        email: string, 
        public readonly department: string, 
        public readonly teamSize: number) 
        {
        super(email);
        }
}


const citizen = new Citizen('citizen@city.test');

const clerk = new Clerk('clerk@city.test', 'Roads', true);

const supervisor = new Supervisor('supervisor@city.test', 'Roads', 10);

console.log(citizen);
console.log(clerk);
console.log(supervisor);