const moment = require("moment");

const tipsList = [
  "Drink water when you feel a craving.",
  "Go for a short walk to distract yourself.",
  "Chewing gum helps reduce cravings.",
  "Talk to a friend when you feel like smoking.",
];

function calculateHealth(smokeLogs) {
  const now = moment();

  const today = smokeLogs.filter((log) =>
    moment(log.date).isSame(now, "day")
  ).length;

  const week = smokeLogs.filter((log) => {
    moment(log.date).isSame(now, "week");
  }).length;

  const months = smokeLogs.filter((log) => {
    moment(log.date).isSame(now, "month");
  }).length;

  let analysis = "";
  if (today === 0) {
    analysis = "Great! You didn’t smoke today 🎉 Your lungs are healing.";
  } else if (today <= 3) {
    analysis = "You smoked a few today. Try to cut down tomorrow!";
  } else if (today <= 10) {
    analysis = "You smoked quite a bit today. Health risks are increasing.";
  } else {
    analysis = "High smoking today 🚨 Consider seeking help to quit.";
  }

  const tip = tipsList[Math.floor(Math.random() * tipsList.length)];

  return {
    stats: { today, week, months },
    analysis,
    tip,
  };
}

module.exports = { calculateHealth };
