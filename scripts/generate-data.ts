import { mkdir, mkdirSync, writeFileSync } from "fs";

type Loan = {
  id: number;
  borrowerName: string;
  amount: number;
  status: LoanStatus;
  closeDate: string;
};

type LoanStatus = "Pending" | "Approved" | "Rejected";

const statuses: LoanStatus[] = ["Pending", "Approved", "Rejected"];

const randomDate = () => {
  const start = new Date(2020, 0, 1);
  const end = new Date(2025, 11, 31);
  const date = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
  return date.toISOString().split("T")[0];
};

const generateLoanData = (count: number) => {
  const loans = <Loan[]>[];
  for (let i = 1; i <= count; i++) {
    loans.push({
      id: i,
      borrowerName: `Name ${i}`,
      amount: Math.floor(Math.random() * (500000 - 5000 + 1)) + 5000,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      closeDate: randomDate(),
    });
  }
  return loans;
};

const loans100 = generateLoanData(100);
const loans50k = generateLoanData(50000);

mkdirSync("./data", { recursive: true });
writeFileSync("./data/loans_100.json", JSON.stringify(loans100, null, 2));
writeFileSync("./data/loans.json", JSON.stringify(loans50k, null, 2));
