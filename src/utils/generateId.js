// Unique ID generator (SonarQube safe)
export const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);
