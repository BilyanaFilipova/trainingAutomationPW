interface User {
  email: string;
  role: 'Citizen' | 'Clerk' | 'Supervisor';
}

interface Clerk extends User {
  role: 'Clerk';  
  department: string;
  canApprove: boolean;
}

const clerk1: Clerk = {
  email: 'clerk1@city.test', 
  role: 'Clerk',
  department: 'Roads', 
  canApprove: true,
};

const clerk2: Clerk = {
  email: 'clerk2@city.test', 
  role: 'Clerk',
  department: 'Public Safety', 
  canApprove: false,
};

const clerk3: Clerk = {
  email: 'clerk3@city.test', 
  role: 'Clerk',
  department: 'Parks', 
  canApprove: false,
};

console.log(clerk1);
console.log(clerk2);
console.log(clerk3);