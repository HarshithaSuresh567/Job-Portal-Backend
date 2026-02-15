import supabase from "../config/supabaseClient.js";
import ROLES from "../constants/roles.js";

export const getDashboard = async (req, res) => {
  try {
    if (req.user.role === ROLES.RECRUITER) {
      const { data, error } = await supabase
        .from("jobs")
        .select("*, applications(*)")
        .eq("recruiter_id", req.user.id);

      if (error) return res.status(400).json({ error });

      return res.json(data);
    }

    if (req.user.role === ROLES.CANDIDATE) {
      const { data, error } = await supabase
        .from("applications")
        .select("*, jobs(*)")
        .eq("candidate_id", req.user.id);

      if (error) return res.status(400).json({ error });

      return res.json(data);
    }

  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
