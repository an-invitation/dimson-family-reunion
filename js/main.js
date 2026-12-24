
document.addEventListener("DOMContentLoaded", () => {
  const envelopeButton = document.getElementById("envelopeButton");
  const envelopeScreen = document.getElementById("envelopeScreen");
  const previewOverlay = document.getElementById("previewOverlay");
  const invitation = document.getElementById("invitation");
  const musicControl = document.getElementById("musicControl");
  let hasOpened = false;

  envelopeButton.addEventListener("click", () => {
    if (hasOpened) return;
    hasOpened = true;
    envelopeButton.classList.add("is-open");

    if (window.startInvitationMusic) window.startInvitationMusic();

   
window.setTimeout(() => {
  previewOverlay.classList.add("show");
  previewOverlay.setAttribute("aria-hidden", "false");
}, 850);

window.setTimeout(() => {
  envelopeScreen.classList.add("dismiss");
  invitation.classList.add("visible");
  invitation.setAttribute("aria-hidden", "false");
  musicControl.hidden = false;
  window.setTimeout(() => { envelopeScreen.hidden = true; }, 950);
}, 4000);
  });
});
