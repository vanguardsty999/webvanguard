(function () {
  const config = window.SCARLET_SITE || {};
  const release = document.getElementById("release-link");
  const primary = document.getElementById("download-link");
  const source = document.getElementById("source-link");
  const discord = document.getElementById("discord-link");
  const notice = document.getElementById("release-notice");

  if (config.discordUrl && discord) {
    discord.href = config.discordUrl;
  }
  if (config.releaseUrl && release) {
    release.href = config.releaseUrl;
    release.textContent = "Abrir download";
    release.classList.remove("is-disabled");
    release.removeAttribute("aria-disabled");
    primary.href = config.releaseUrl;
    notice.textContent = "A release publicada contém os artefatos e notas correspondentes à versão escolhida.";
  }
  if (config.repositoryUrl) {
    source.href = config.repositoryUrl;
    source.textContent = "Ver código no GitHub";
  }

  const price = document.getElementById("token-price");
  const priceNote = document.getElementById("token-price-note");
  const tokenAddress = "0x3EDD235C3E840C1F29286B2e39370a255C7B6fdb";

  if (price && priceNote) {
    fetch(`https://api.ethplorer.io/getTokenInfo/${tokenAddress}?apiKey=freekey`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((token) => {
        const rate = token && token.price && Number(token.price.rate);
        if (!Number.isFinite(rate) || rate <= 0) {
          price.textContent = "Indisponível";
          priceNote.textContent = "Sem cotação pública indexada no momento";
          return;
        }
        price.textContent = new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "USD",
          maximumSignificantDigits: 6
        }).format(rate);
        priceNote.textContent = "Cotação de mercado em USD";
      })
      .catch(() => {
        price.textContent = "Indisponível";
        priceNote.textContent = "Não foi possível consultar a cotação agora";
      });
  }
}());
