const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/booking");

const Expert = mongoose.model("Expert", {
  name: String,
  category: String,
  experience: Number,
});

async function seed() {
  await Expert.create([
    { name: "John", category: "Web Dev", experience: 5 },
    { name: "Ravi", category: "Data Science", experience: 3 },
    { name: "Anjali", category: "UI/UX", experience: 4 }
  ]);

  console.log("Data inserted successfully");
  process.exit();
}

seed();