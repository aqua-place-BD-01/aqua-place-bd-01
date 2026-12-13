// Aqua Place BD website configuration
// Supabase ব্যবহার করতে চাইলে নিচের দুইটি মান নিজের Supabase Project Settings থেকে বসাও।
const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_PUBLISHABLE_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Supabase সংযোগ ঐচ্ছিক। ওয়েবসাইট Supabase ছাড়াও স্বাভাবিকভাবে চলবে।
  if (window.supabase && SUPABASE_URL.startsWith("https://") &&
      !SUPABASE_PUBLISHABLE_KEY.startsWith("YOUR_")) {
    const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    window.aquaPlaceSupabase = client;
    console.log("Aqua Place BD: Supabase connected.");
  } else {
    console.log("Aqua Place BD website loaded. Supabase configuration is not set yet.");
  }
});
