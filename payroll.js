var readlineSync = require('readline-sync');

var employees = [];
var employeeCount = 0;
var name = '';
var wage = 0;
var hours = 0;
var regularPay = 0;
var overtimePay = 0;
var totalPay = 0;
var highestPaidName = '';
var highestPaidAmount = 0;

while (employeeCount < 3) {
  console.log('\nEmployee #' + (employeeCount + 1));

  name = readlineSync.question('Enter employee name: ');

  while (name.trim() === '') {
    console.log('Name cannot be blank.');
    name = readlineSync.question('Enter employee name: ');
  }

  wage = readlineSync.questionFloat('Enter hourly wage: ');

  while (wage <= 0) {
    console.log('Wage must be positive.');
    wage = readlineSync.questionFloat('Enter hourly wage: ');
  }

  hours = readlineSync.questionFloat('Enter hours worked: ');

  while (hours < 0 || hours > 80) {
    console.log('Hours must be between 0 and 80.');
    hours = readlineSync.questionFloat('Enter hours worked: ');
  }

  if (hours <= 40) {
    regularPay = hours * wage;
    overtimePay = 0;
  } else {
    regularPay = 40 * wage;
    overtimePay = (hours - 40) * wage * 1.5;
  }

  totalPay = regularPay + overtimePay;

  employees.push({
    name: name,
    totalHours: hours,
    regularPay: regularPay,
    overtimePay: overtimePay,
    totalPay: totalPay
  });

  if (employeeCount === 0 || totalPay > highestPaidAmount) {
    highestPaidAmount = totalPay;
    highestPaidName = name;
  }

  employeeCount++;
}

console.log('\n===== PAYROLL REPORT =====');

for (var i = 0; i < employees.length; i++) {
  console.log('\nName: ' + employees[i].name);
  console.log('Total Hours: ' + employees[i].totalHours);
  console.log('Regular Pay: $' + employees[i].regularPay.toFixed(2));
  console.log('Overtime Pay: $' + employees[i].overtimePay.toFixed(2));
  console.log('Total Pay: $' + employees[i].totalPay.toFixed(2));
}

console.log('\nHighest-Paid Employee: ' + highestPaidName + ' ($' + highestPaidAmount.toFixed(2) + ')');