const shareButtons = [...document.querySelectorAll(".mobileShareBtn")];
const mobilePopover = document.getElementById("for_Popover_mobile");

shareButtons.forEach((btn) => {
  // console.log(btn);
  btn.addEventListener("click", () => {
    mobilePopover.dataset.showPopover =
      mobilePopover.dataset.showPopover === "false" ? "true" : "false";
  });
});
