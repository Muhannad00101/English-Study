const json = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
};

const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[char]));

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const suggestion = typeof body.suggestion === "string" ? body.suggestion.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  // Quietly accept bot submissions without forwarding them.
  if (website) return json(res, 200, { ok: true });

  if (suggestion.length < 5 || suggestion.length > 2000) {
    return json(res, 400, { error: "Please enter a suggestion between 5 and 2000 characters." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.SUGGESTION_TO;

  if (!apiKey || !from || !to) {
    console.error("[suggestions] configuration_missing", { apiKey: Boolean(apiKey), from: Boolean(from), to: Boolean(to) });
    return json(res, 503, { error: "خدمة استقبال الاقتراحات غير مكتملة الإعداد.", code: "CONFIG_MISSING" });
  }

  const safeSuggestion = escapeHtml(suggestion);
  const sentAt = new Date().toISOString();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "اقتراح جديد على M-Lingo",
        text: `وصل اقتراح جديد من نموذج تواصل M-Lingo:\n\n${suggestion}\n\nوقت الاستلام: ${sentAt}`,
        html: `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.8"><h2>اقتراح جديد من M-Lingo</h2><p style="white-space:pre-wrap">${safeSuggestion}</p><hr><small>وقت الاستلام: ${sentAt}</small></div>`,
      }),
    });

    if (!response.ok) {
      // Log only provider status; never log credentials, recipient, or suggestion content.
      console.error("[suggestions] provider_rejected", { status: response.status });
      return json(res, 502, { error: "تعذّر على خدمة البريد قبول الاقتراح.", code: "PROVIDER_REJECTED" });
    }

    return json(res, 200, { ok: true });
  } catch (error) {
    console.error("[suggestions] provider_request_failed", { name: error instanceof Error ? error.name : "UnknownError" });
    return json(res, 502, { error: "تعذّر الاتصال بخدمة البريد.", code: "PROVIDER_UNREACHABLE" });
  }
}
