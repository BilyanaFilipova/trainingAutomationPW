class UserProfile {
    constructor(public readonly email: string) {}
}

class Citizen {
    public readonly profile: UserProfile;

    constructor(email: string) {
        this.profile = new UserProfile(email);
    }
}

class Clerk {
    public readonly profile: UserProfile;

    constructor(
        email: string,
        public readonly department: string,
        public readonly canApprove: boolean) {
        this.profile = new UserProfile(email);
    }
}

class Supervisor {
    public readonly profile: UserProfile;

    constructor(
        email: string,
        public readonly department: string,
        public readonly teamSize: number) {
        this.profile = new UserProfile(email);
    }
}

const citizen = new Citizen('citizen@city.test');

const clerk = new Clerk('clerk@city.test', 'Roads', true);

const supervisor = new Supervisor('supervisor@city.test', 'Roads', 10);


console.log(citizen);
console.log(citizen.profile.email);

console.log(clerk);
console.log(clerk.profile.email);
console.log(clerk.department);
console.log(clerk.canApprove);

console.log(supervisor);
console.log(supervisor.profile.email);
console.log(supervisor.department);
console.log(supervisor.teamSize);