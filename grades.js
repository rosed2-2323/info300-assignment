var readlineSync = require('readline-sync');

var currentAverage = 0;
var numberOfScores = 0;
var finalScore = 0;
var finalCourseAverage = 0;
var letterGrade = '';
var result = '';
var forecasts = [];

currentAverage = readlineSync.questionFloat('Enter your current average (0-100): ');

while (currentAverage < 0 || currentAverage > 100) {
  console.log('Current average must be between 0 and 100.');
  currentAverage = readlineSync.questionFloat('Enter your current average (0-100): ');
}

numberOfScores = readlineSync.questionInt('How many hypothetical final exam scores do you want to enter? ');

while (numberOfScores <= 0) {
  console.log('Please enter a number greater than 0.');
  numberOfScores = readlineSync.questionInt('How many hypothetical final exam scores do you want to enter? ');
}

for (var i = 0; i < numberOfScores; i++) {
  console.log('\nScenario #' + (i + 1));

  finalScore = readlineSync.questionFloat('Enter a hypothetical final exam score (0-100): ');

  while (finalScore < 0 || finalScore > 100) {
    console.log('Final exam score must be between 0 and 100.');
    finalScore = readlineSync.questionFloat('Enter a hypothetical final exam score (0-100): ');
  }

  finalCourseAverage = (currentAverage * 0.75) + (finalScore * 0.25);

  if (finalCourseAverage >= 90) {
    letterGrade = 'A';
  } else if (finalCourseAverage >= 80) {
    letterGrade = 'B';
  } else if (finalCourseAverage >= 70) {
    letterGrade = 'C';
  } else if (finalCourseAverage >= 60) {
    letterGrade = 'D';
  } else {
    letterGrade = 'F';
  }

  if (finalCourseAverage > currentAverage) {
    result = 'Improved';
  } else if (finalCourseAverage < currentAverage) {
    result = 'Declined';
  } else {
    result = 'Stayed the same';
  }

  forecasts.push({
    finalScore: finalScore,
    finalCourseAverage: finalCourseAverage,
    letterGrade: letterGrade,
    result: result
  });
}

console.log('\n===== GRADE FORECAST REPORT =====');

for (var i = 0; i < forecasts.length; i++) {
  console.log('\nFinal Score: ' + forecasts[i].finalScore.toFixed(2));
  console.log('Final Course Average: ' + forecasts[i].finalCourseAverage.toFixed(2));
  console.log('Letter Grade: ' + forecasts[i].letterGrade);
  console.log('Result: ' + forecasts[i].result);
}