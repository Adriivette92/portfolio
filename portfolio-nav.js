// Match the local preview visibility of the recommendations section.
if (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
  document.getElementById('nav-recommendations').hidden = false;
  const recommendations = document.getElementById('recomendaciones');
  if (recommendations) recommendations.hidden = false;
}
