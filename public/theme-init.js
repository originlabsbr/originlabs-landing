(function () {
  var theme = 'light'
  try {
    var stored = localStorage.getItem('originlabs-theme')
    if (stored === 'light' || stored === 'dark') theme = stored
    else if (matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark'
  } catch (error) {
    try { if (matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark' } catch (ignored) {}
  }
  document.documentElement.setAttribute('data-theme', theme)
})()
