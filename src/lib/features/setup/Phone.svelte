<div class="phone-stage">
  <img
    src="/media/phone.webp"
    alt="Motorola Edge 50 Fusion"
    width="427"
    height="600"
    fetchpriority="high"
    class="phone-img"
    loading="eager"
  />
</div>

<style>
  .phone-stage {
    width: 100%;
    max-width: 320px;
    justify-self: center;
  }

  .phone-img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 427 / 600;
    filter: drop-shadow(0 20px 36px rgba(0, 0, 0, 0.28));
  }

  @media (max-width: 860px) {
    .phone-stage {
      max-width: 150px;
    }
  }

  @media (max-width: 520px) {
    .phone-stage {
      max-width: 148px;
    }
  }
</style>
