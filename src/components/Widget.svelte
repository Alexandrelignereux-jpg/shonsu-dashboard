<script>
  let { title, value, description } = $props()
</script>

<section>
  <h2>{title}</h2>
  <p>{value}</p>
  <p>{description}</p>
</section>

<style>
  section {
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px;
    transition: transform 0.3s, border-color 0.3s;
  }

  section:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
  }

  h2 {
  color: var(--text);
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 15px;
}

p:first-of-type {
  color: var(--accent);
  font-size: 28px;
  font-weight: bold;
  margin: 0 0 8px;
}

p:last-of-type {
  color: var(--text);
  font-size: 13px;
  margin: 0;
}
</style>