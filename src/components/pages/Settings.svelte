<script>
  import PageHeader from "../PageHeader.svelte";
  import ComingSoon from "../ComingSoon.svelte";
</script>

<section class="page">
  <PageHeader module="// SYS · CONFIGURATION DU VAISSEAU" title="Paramètres" />
  <ComingSoon
    features={[
      "Réduire ou couper les animations",
      "Gestion de la connexion Spotify",
      "Ville de la météo et préférences d'affichage",
    ]}
  />
</section>