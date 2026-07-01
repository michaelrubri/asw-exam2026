<template>
  <footer class="site-footer">
    <div class="footer-top">
      <div class="inner">
        <h2 class="title">Richiedi un appuntamento</h2>
        <RouterLink to="/contatti" class="contact-link">
          Contattaci
        </RouterLink>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="inner">
        <p class="legal-text">'Via Pasquala 4A, 40026 Imola (BO)'</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: auto;
}

.footer-top {
  padding: 28px 16px;
  text-align: center;
  background-color: rgb(255, 244, 242);
  border-top: 1px solid rgba(0, 0, 0, 0.04);
}

.footer-top .inner {
  max-width: 1100px;
  margin: 0 auto;
}

.title {
  margin: 0 0 8px;
  color: #111;
  font-size: 20px;
  font-weight: 600;
}

.contact-link {
  display: inline-block;
  padding: 10px 16px;
  color: #fff;
  font-weight: 500;
  text-decoration: none;
  background-color: #222;
  border-radius: 8px;
  transition:
      background-color 0.12s ease,
      transform 0.08s ease;
}

.contact-link:hover,
.contact-link:focus {
  background-color: #000;
  transform: translateY(-2px);
  outline: none;
}

.footer-bottom {
  padding: 12px 16px;
  color: rgb(63, 63, 63);
  font-size: 16px;
  font-weight: 450;
  background-color: #f3d7e2;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  text-size-adjust: 100%;
}

.footer-bottom .inner {
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
}

.legal-text {
  margin: 0;
  line-height: 1.4;
  opacity: 0.95;
}

@media (max-width: 480px) {
  .title {
    font-size: 18px;
  }

  .contact-link {
    padding: 8px 12px;
    font-size: 14px;
  }

  .footer-bottom {
    padding: 10px 12px;
    font-size: 13px;
  }
}
</style>