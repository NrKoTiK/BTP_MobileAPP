import { Permit } from "@/types/Permit";

// Represents all permits (active and inactive)
export const fakeDB: Permit[] = [
  // example of an active permit
  { id: 1050, licensePlate: "ABC123", duration: 5, cost: 25, isActive: true },   
  // example of an inactive permit
  { id: 4, licensePlate: "QQQ111", duration: 1, cost: 5.50, isActive: false },
  { id: 8, licensePlate: "QQQ222", duration: 1, cost: 6.50, isActive: false },
  { id: 1, licensePlate: "QQQ333", duration: 1, cost: 7.50, isActive: false },
];



// NOTE:
// - You MAY modify the sample data to assist in your testing/debuggin
// - You are NOT allowed to add anything else to this file (no helper functions, no additional variables, etc)


