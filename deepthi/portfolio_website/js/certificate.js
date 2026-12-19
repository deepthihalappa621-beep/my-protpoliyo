document.addEventListener("DOMContentLoaded", function () {
  var list = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.certificates) || [];
  var id = new URLSearchParams(location.search).get("id");
  var c = list.find(function (x) { return x.id === id; }) || list[0];
  if (!c) return;
  document.title = c.title + " — Certificate Viewer";
  document.getElementById("cBadge").textContent = c.badge;
  document.getElementById("cTitle").textContent = c.title;
  document.getElementById("cIssuer").textContent = c.issuer;
  document.getElementById("cDate").textContent = "Issued: " + c.date;
  document.getElementById("cId").textContent = "Credential ID: " + c.credentialId;
  document.getElementById("cNotes").textContent = c.notes;
  document.getElementById("cImg").src = c.image;
  document.getElementById("cPdf").src = c.pdf;
  document.getElementById("dlPdf").href = c.pdf;
  document.getElementById("togglePdf").onclick = function () {
    var img = document.getElementById("cImg");
    var pdf = document.getElementById("cPdf");
    var showPdf = pdf.classList.contains("d-none");
    img.classList.toggle("d-none", showPdf);
    pdf.classList.toggle("d-none", !showPdf);
  };
});
