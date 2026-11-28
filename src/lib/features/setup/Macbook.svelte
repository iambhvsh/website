<div class="macbook-stage">
  <img
    src="/media/macbook.webp"
    srcset="/media/macbook-560.webp 560w, /media/macbook.webp 800w"
    sizes="(max-width: 860px) 260px, 480px"
    alt="MacBook Air M5"
    width="800"
    height="490"
    fetchpriority="high"
    class="macbook-img"
    loading="eager"
  />
</div>

<style>
  .macbook-stage {
    width: 100%;
    max-width: 480px;
    justify-self: center;
  }

  .macbook-img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 800 / 490;
    filter: drop-shadow(0 20px 36px rgba(0, 0, 0, 0.28));
  }

  @media (max-width: 860px) {
    .macbook-stage {
      max-width: 320px;
    }
  }

  @media (max-width: 520px) {
    .macbook-stage {
      max-width: 260px;
    }
  }
</style>
