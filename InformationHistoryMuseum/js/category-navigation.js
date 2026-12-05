document.getElementById("category").addEventListener("change", function () {
  const destination = this.value;
  // Keep this page's own category in its browser history entry.
  this.selectedIndex = this.querySelector("option[selected]").index;
  window.location.assign(destination);
});
