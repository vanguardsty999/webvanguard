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
}());
