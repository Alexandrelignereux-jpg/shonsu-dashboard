<script>
  /** @type {{ module: string, title: string }} */
  let { module, title } = $props();
</script>

<p class="module">{module}</p>
<h1>{title}</h1>

<style>
  .module {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 3px;
    color: var(--text-muted);
  }

  h1 {
    margin: 6px 0 4px;
    font-family: var(--font-title);
    font-size: 28px;
    letter-spacing: 2px;
    color: var(--text-primary);
    text-shadow: 0 0 14px rgba(244, 246, 251, 0.6);
  }
</style>