export async function getOrderCountFromDB() {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // 2 Seconds Delay
  return "Orders: 21";
}

export async function getSalesFromDB() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return "Sales: $10,875.00";
}

export async function getProfileFromDB() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return "Profit: $2,150.00";
}

export function getUser() {
  return { isAdmin: true, isManager: false, id: 101 };
}
