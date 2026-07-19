(() => {
  const counterImageUrl = "https://counter1.optistats.ovh/private/freecounterstat.php?c=ua4q2fzlwku96n1nxg926kgxnt6q4m5t";
  const counterLinkUrl = "https://www.freecounterstat.com";
  const counterClassName = "site-counter";
  const footerSelector = ".u-footer";

  const addSiteCounter = () => {
    const footer = document.querySelector(footerSelector);
    if (!footer || footer.querySelector(`.${counterClassName}`)) return;

    const link = Object.assign(document.createElement("a"), {
      className: counterClassName, href: counterLinkUrl, target: "_blank", rel: "noopener", ariaLabel: "Site visitor count"
    });
    link.append(Object.assign(new Image(), { src: counterImageUrl, alt: "Site visitor count" }));
    footer.append(link);
  };

  document.addEventListener("DOMContentLoaded", addSiteCounter);
})();
