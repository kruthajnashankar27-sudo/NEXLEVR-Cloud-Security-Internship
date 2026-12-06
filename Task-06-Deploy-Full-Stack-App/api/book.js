module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { name, email, date, service } = req.body || {};

    const allowedServices = [
      "Consultation",
      "Technical Support",
      "Cloud Security Review",
      "General Enquiry"
    ];

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof date !== "string" ||
      typeof service !== "string" ||
      !name.trim() ||
      name.length > 100 ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !allowedServices.includes(service)
    ) {
      return res.status(400).json({
        error: "Invalid booking details"
      });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return res.status(500).json({
        error: "Server configuration missing"
      });
    }

    const headers = {
      "apikey": supabaseKey,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    };

    if (!supabaseKey.startsWith("sb_secret_")) {
      headers: {
  "apikey": supabaseKey,
  "Content-Type": "application/json",
  "Prefer": "return=minimal"
},
    }

    const response = await fetch(
      `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/appointments`,
      {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          appointment_date: date,
          service: service
        })
      }
    );

    if (!response.ok) {
      const details = await response.json().catch(() => ({}));

      console.error("Supabase status:", response.status);
      console.error("Supabase error code:", details.code);

      return res.status(500).json({
        error: "Unable to save appointment"
      });
    }

    return res.status(201).json({
      message: "Appointment booked successfully!"
    });

  } catch (error) {
    console.error("Booking error:", error.name);
    console.error("Error cause code:", error.cause?.code);

    return res.status(500).json({
      error: "Internal server error"
    });
  }
};
