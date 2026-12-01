const cursor = document.querySelector(".cursor");
cursor.style.opacity = "0";

window.addEventListener("pointermove", (event) => {
  cursor.style.left = event.clientX + "px";
  cursor.style.top = event.clientY + "px";
  cursor.style.opacity = "1";

  const hoveredElement = document.elementFromPoint(event.clientX, event.clientY);
  cursor.classList.toggle(
    "large",
    hoveredElement && getComputedStyle(hoveredElement).cursor === "pointer",
  );
});

document.addEventListener("pointerleave", () => {
  cursor.style.opacity = "0";
});

if (window.Sentry) {
Sentry.onLoad(function () {
  Sentry.init({
    dsn: "https://51bdd86f0ef20db6f8353b6d02d88c64@o4509440993591296.ingest.de.sentry.io/4510029070008400",
    beforeSend(event, hint) {
      // Check if it is an exception, and if so, show the report dialog
      if (event.exception && event.event_id) {
        Sentry.showReportDialog({ eventId: event.event_id });
      }
      return event;
    },
    // Tracing
    tracesSampleRate: 1.0, // Capture 100% of the transactions (cuz im bad and boujee)
    // Session Replay
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0, // If not already sampling the entire session, change to 100% when sampling sessions where errors occur.
  });

  Sentry.lazyLoadIntegration("feedbackIntegration")
    .then((feedbackIntegration) => {
      Sentry.addIntegration(
        feedbackIntegration({
          //Config here or no? Hella confusing docs nowadays
          showBranding: false,
          triggerLabel: "Send Feedback",
          formTitle: "Send Feedback",
          submitButtonLabel: "Send Feedback",
          messagePlaceholder:
            "What doesn't work?\nWhere is room for improvement?",
          successMessageText: "Thank you for your feedback!",
        }),
      );
    })
    .catch(() => {
      // this can happen if e.g. a network error occurs,
      // in this case User Feedback will not be enabled
    });
});
}

const navlinks = document.querySelectorAll("nav ul li");

// Animation

navlinks.forEach((li, i) => {
  li.style.animationDelay = 0 + i * 140 + "ms";
});

