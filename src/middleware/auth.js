const jwt = require('jsonwebtoken');
module.exports = (roles = []) => {
  if (typeof roles === 'string') roles = [roles];
  return (req, res, next) => {
    const auth = req.headers.authorization;
    if(!auth) return res.status(401).json({error:'no token'});
    const token = auth.split(' ')[1];
    try{
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload;
      if(roles.length && !roles.includes(payload.role)) return res.status(403).json({error:'forbidden'});
      next();
    }catch(e){ return res.status(401).json({error:'invalid token'}); }
  };
};
