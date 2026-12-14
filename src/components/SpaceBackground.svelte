<!-- Décor purement visuel : étoiles, planète et anneau -->
<div class="space" aria-hidden="true">
  <div class="stars"></div>
  <div class="planet"></div>
  <div class="ring"></div>
  <div class="meteor"></div>
  <div class="meteor second"></div>
</div>

<style>
  .space {
    position: fixed; /* reste en place quand on fait défiler la page */
    inset: 0; /* occupe tout l'écran */
    z-index: -1; /* passe derrière tout le contenu */
    overflow: hidden;
    pointer-events: none; /* ne bloque aucun clic */
  }

  .stars {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(1px 1px at 8% 40%, #ffffff99, transparent),
      radial-gradient(1px 1px at 27% 8%, #ffffff77, transparent),
      radial-gradient(1.5px 1.5px at 47% 30%, #9ff3ffaa, transparent),
      radial-gradient(1px 1px at 63% 48%, #ffffff66, transparent),
      radial-gradient(1px 1px at 81% 26%, #ffffff88, transparent),
      radial-gradient(1.5px 1.5px at 95% 6%, #c9b6ffaa, transparent),
      radial-gradient(1px 1px at 14% 66%, #ffffff66, transparent),
      radial-gradient(1px 1px at 71% 90%, #ffffff55, transparent),
      radial-gradient(1100px 600px at 60% 0%, #2a1a5e55, transparent);
    animation: twinkle 6s ease-in-out infinite alternate;
  }

  .planet {
    position: absolute;
    right: -260px;
    bottom: -420px;
    width: 780px;
    height: 780px;
    border-radius: 50%;
    background: radial-gradient(
      circle at 32% 28%,
      #4a33a0 0%,
      #22175a 35%,
      #0d0b26 70%
    );
    box-shadow:
      0 0 90px rgba(155, 92, 255, 0.35),
      inset -60px -60px 140px rgba(0, 0, 0, 0.85);
  }

  .ring {
    position: absolute;
    right: -420px;
    bottom: -60px;
    width: 1100px;
    height: 220px;
    border-radius: 50%;
    border: 2px solid rgba(0, 217, 255, 0.18);
    transform: rotate(-14deg);
  }

  .meteor {
    position: absolute;
    top: 10%;
    left: 62%;
    width: 180px;
    height: 2px;
    border-radius: 2px;
    background: linear-gradient(90deg, #ffffff, transparent);
    rotate: -28deg;
    opacity: 0;
    animation: meteor 7s ease-in infinite;
  }

  /* La deuxième part d'ailleurs, avec 3,5 secondes de décalage */
  .meteor.second {
    top: 34%;
    left: 88%;
    animation-delay: 3.5s;
  }

  @keyframes meteor {
    0%,
    82% {
      opacity: 0;
      translate: 0 0;
    } /* invisible la plupart du temps */
    86% {
      opacity: 1;
    } /* apparaît... */
    100% {
      opacity: 0;
      translate: -420px 230px;
    } /* ...file en diagonale et s'éteint */
  }

  @keyframes twinkle {
    from {
      opacity: 0.55;
    }
    to {
      opacity: 1;
    }
  }
</style>
