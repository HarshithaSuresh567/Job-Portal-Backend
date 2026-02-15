import supabase from "../config/supabaseClient.js";

export const postJob = async (req, res) => {
  try {
    const { title, description, location, salary } = req.body;

    const { data, error } = await supabase
      .from("jobs")
      .insert([
        {
          title,
          description,
          location,
          salary,
          recruiter_id: req.user.id
        }
      ])
      .select();

    if (error) return res.status(400).json({ error });

    res.status(201).json(data);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const getJobs = async (req, res) => {
  try {
    const { location, title } = req.query;

    let query = supabase.from("jobs").select("*");

    if (location) query = query.ilike("location", `%${location}%`);
    if (title) query = query.ilike("title", `%${title}%`);

    const { data, error } = await query;

    if (error) return res.status(400).json({ error });

    res.json(data);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
