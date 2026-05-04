const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

const SECRET = 'mi_clave_secreta'; // puedes cambiarla

router.post('/login', (req, res) => {
  const { user, password } = req.body;

  // Validación simple (puedes mejorarla)
  if (user === 'admin' && password === '1234') {
    const token = jwt.sign(
      { user: user },
      SECRET,
      { expiresIn: '1h' }
    );

    return res.json({ token });
  }

  res.status(401).json({ error: 'Credenciales inválidas' });
});

module.exports = router;