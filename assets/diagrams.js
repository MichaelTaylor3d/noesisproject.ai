/* Renders <pre class="mermaid"> blocks with a paper-and-ink theme. */
(function () {
  if (!window.mermaid) return;
  var serif = '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif';
  window.mermaid.initialize({
    startOnLoad: true,
    securityLevel: "strict",
    theme: "base",
    flowchart: { curve: "basis", htmlLabels: true, padding: 12 },
    themeVariables: {
      fontFamily: serif,
      fontSize: "15px",
      background: "#fbfaf7",
      primaryColor: "#fbfaf7",
      primaryTextColor: "#1b1b1b",
      primaryBorderColor: "#3a3a3a",
      secondaryColor: "#f3efe6",
      tertiaryColor: "#f3efe6",
      lineColor: "#555",
      clusterBkg: "#f3efe6",
      clusterBorder: "#8a8a8a",
      edgeLabelBackground: "#fbfaf7"
    }
  });
})();
