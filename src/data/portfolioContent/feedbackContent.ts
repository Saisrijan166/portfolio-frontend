export const feedbackContent = {
  shared: {
    namePlaceholder: "Your name (optional)",
  },
  publicView: {
    header: {
      title: "Rating & Feedback",
      subtitle: "Please give your feedback to the portfolio owner and the developer.",
    },
    targets: {
      portfolio: {
        label: "Portfolio",
        ratingTitle: "Portfolio Rating",
        ratingDescription: "Your rating to the portfolio",
        messageTitle: "Portfolio Message",
        messagePlaceholder: "Share what stood out in the portfolio.",
        messageDescription:
          "Give your feedback about the portfolio profile or any suggestions.",
        ratingSaved: "Portfolio rating saved.",
        messageSent: "Portfolio message sent.",
      },
      platform: {
        label: "Developer",
        ratingTitle: "Platform Rating",
        ratingDescription: "Your rating to the platform.",
        messageTitle: "Platform Message",
        messagePlaceholder: "Tell me what should improve in the platform.",
        messageDescription:
          "Bugs, reports, suggestions, ideas or general feedback, anything helps all welcome.\nHelp me improve the platform.",
        ratingSaved: "Platform rating saved.",
        messageSent: "Platform message sent.",
      },
    },
  },
  adminView: {
    header: {
      title: "Rating & Feedback",
      subtitle: "Review visitor feedback and send your own platform feedback.",
    },
    tabs: {
      received: "Received",
      send: "Send Feedback",
    },
    received: {
      averageLabel: "Average Rating",
      empty: "No visitor feedback has been submitted yet.",
      loading: "Loading received feedback...",
      noMessage: "No written message provided.",
      roundedAverageLabel: "Rounded visual average",
      inboxLabel: "Inbox Status",
    },
    send: {
      ratingTitle: "Rate the Platform",
      ratingDescription: "How is the experience so far?",
      messageTitle: "Send a Note",
      messagePlaceholder: "What is working, what is slow, what should change next?",
    },
  },
  quickPopup: {
    eyebrow: "Quick Feedback",
    title: "How is the experience so far?",
    label: "A single click saves the rating instantly",
  },
};
