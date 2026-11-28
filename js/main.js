// Seul rôle de ce fichier : placer l'écho de rond là où la souris entre sur un bouton.
// Si tu le supprimes, le site fonctionne : l'écho part simplement du centre.
document.querySelectorAll('.bouton').forEach((bouton) => {
  bouton.addEventListener('mouseenter', (e) => {
    const r = bouton.getBoundingClientRect();
    bouton.style.setProperty('--x', e.clientX - r.left + 'px');
    bouton.style.setProperty('--y', e.clientY - r.top + 'px');
  });
});

// Rend chaque photo de modale agrandissable (crée le bouton et la fenêtre de zoom tout seul)
document.querySelectorAll('.modale__visuels img').forEach((img, i) => {
  const id = 'zoom-' + i;

  // le bouton cliquable autour de la photo + l'icône « agrandir »
  const bouton = document.createElement('button');
  bouton.className = 'visuel';
  bouton.type = 'button';
  bouton.setAttribute('popovertarget', id);
  img.replaceWith(bouton);
  const icone = document.createElement('span');
  icone.className = 'visuel__icone';
  bouton.append(img, icone);

  // la fenêtre plein écran
  const zoom = document.createElement('div');
  zoom.className = 'zoom';
  zoom.id = id;
  zoom.setAttribute('popover', 'auto');
  zoom.innerHTML = `<button class="zoom__fermer" popovertarget="${id}" popovertargetaction="hide" aria-label="Fermer"></button><img src="${img.src}" alt="${img.alt}">`;
  document.body.append(zoom);
});