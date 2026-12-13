const offerFilmPlayers = [...document.querySelectorAll('#animacja-architektoniczna .film-real video')];
offerFilmPlayers.forEach(player=>player.addEventListener('play',()=>offerFilmPlayers.forEach(other=>{if(other!==player)other.pause();})));
document.querySelectorAll('#animacja-architektoniczna .film-real-trigger').forEach(button=>button.addEventListener('click',()=>button.closest('.film-card').querySelector('video').play().catch(()=>{})));
