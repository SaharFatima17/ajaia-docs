export function requireUser(req, res, next) {
  const userId = req.header("x-user-id");
  if (!userId) return res.status(401).json({ error: "Select a demo user first." });
  req.userId = userId;
  next();
}