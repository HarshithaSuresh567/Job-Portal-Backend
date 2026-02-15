import supabase from "../config/supabaseClient.js";

export const applyJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const { data, error } = await supabase
      .from("applications")
      .insert([
        {
          job_id: jobId,
          candidate_id: req.user.id
        }
      ])
      .select();

    if (error) return res.status(400).json({ error });

    res.status(201).json(data);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
