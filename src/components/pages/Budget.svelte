<script>
  import PageHeader from "../PageHeader.svelte";
  import ComingSoon from "../ComingSoon.svelte";
</script>

<section class="page">
  <PageHeader module="// MODULE 05 · RÉSERVES DE CARBURANT" title="Mon budget" />
  <ComingSoon
    features={[
      "Suivi des dépenses et des revenus du mois",
      "Catégories de dépenses avec jauges",
      "Objectifs d'épargne",
    ]}
  />
</section>