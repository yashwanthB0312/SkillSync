import mongoose from "mongoose";
import dotenv from "dotenv";
import Quiz from "./src/models/quiz.js"; // correct relative path

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI, {})
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

const quizzes = [
  {
    title: "General Aptitude Quiz",
    description: "Test your basic aptitude skills including math and logic.",
    questions: [
      { question: "What is 12 + 8?", options: ["18", "20", "22", "24"], answer: "20" },
      { question: "Next number: 2,4,8,16,?", options: ["20", "24", "32", "64"], answer: "32" },
      { question: "What is 15 * 3?", options: ["30", "45", "50", "60"], answer: "45" },
      { question: "What is 100 / 4?", options: ["20", "25", "30", "40"], answer: "25" }
    ]
  },
  {
    title: "Logical Reasoning Quiz",
    description: "Challenge your logical reasoning skills.",
    questions: [
      { question: "All cats are animals. Some animals are dogs. Are all cats dogs?", options: ["Yes", "No", "Cannot Say", "Sometimes"], answer: "No" },
      { question: "Odd one out: Apple, Orange, Banana, Carrot", options: ["Apple", "Orange", "Banana", "Carrot"], answer: "Carrot" },
      { question: "Find the missing letter: A, C, F, J, ?", options: ["O", "K", "N", "M"], answer: "O" },
      { question: "If 5 workers can build 5 houses in 5 days, how many days for 10 workers to build 10 houses?", options: ["5", "10", "8", "12"], answer: "5" }
    ]
  },
  {
    title: "Programming Basics Quiz",
    description: "Test your knowledge of programming fundamentals.",
    questions: [
      { question: "Which language is primarily used for web development?", options: ["Python", "JavaScript", "C++", "Java"], answer: "JavaScript" },
      { question: "Which is not a programming language?", options: ["HTML", "Python", "Java", "C#"], answer: "HTML" },
      { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Syntax"], answer: "Cascading Style Sheets" },
      { question: "Which company developed Java?", options: ["Sun Microsystems", "Microsoft", "Google", "Apple"], answer: "Sun Microsystems" }
    ]
  },
  {
    title: "Database Quiz",
    description: "Test your knowledge of databases and SQL.",
    questions: [
      { question: "Which SQL command is used to retrieve data?", options: ["GET", "SELECT", "RETRIEVE", "FETCH"], answer: "SELECT" },
      { question: "Which database is NoSQL?", options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"], answer: "MongoDB" },
      { question: "What does ACID stand for in databases?", options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Control, Integrity, Data", "Atomic, Computed, Indexed, Durable", "None of the above"], answer: "Atomicity, Consistency, Isolation, Durability" }
    ]
  },
  {
    title: "Cybersecurity Basics Quiz",
    description: "Test your basic cybersecurity knowledge.",
    questions: [
      { question: "What does VPN stand for?", options: ["Virtual Private Network", "Virtual Public Network", "Verified Private Network", "Virtual Protected Node"], answer: "Virtual Private Network" },
      { question: "Which is a common type of malware?", options: ["Virus", "Firewall", "Router", "Switch"], answer: "Virus" },
      { question: "What is phishing?", options: ["Stealing data via fake emails", "Encrypting files", "Installing software", "Backing up files"], answer: "Stealing data via fake emails" }
    ]
  }
];

const seedDB = async () => {
  await Quiz.deleteMany({});
  await Quiz.insertMany(quizzes);
  console.log("✅ Sample quizzes added");
  mongoose.connection.close();
};

seedDB();
