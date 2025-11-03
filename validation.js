function validateEmail(email) {
  if (!email) return false; // evitar error por string vacío
  const regex = /\S+@\S+\.\S+/;
  return regex.test(email);
}

module.exports = { validateEmail };
