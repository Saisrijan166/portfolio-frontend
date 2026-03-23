export type UsernameConsentItem = {
  title: string;
  detail: string;
};

export type UsernameConsentContent = {
  inlineLabel: string;
  modalTitle: string;
  modalDescription: string;
  acknowledgementLabel: string;
  items: UsernameConsentItem[];
  previewCount: number;
};

export function getUsernameConsentContent(rootDomain: string): UsernameConsentContent {
  return {
    inlineLabel: "Important",
    modalTitle: "Before you change your username",
    modalDescription:
      "Please review these points before continuing. This update only changes your sign-in username and public portfolio links, but it does not change your saved portfolio data.",
    acknowledgementLabel:
      "I understand these points and want to continue.",
    previewCount: 2,
    items: [
      {
        title: "Your public portfolio URL will change",
        detail: `Your portfolio address will update to use the new username, for example: https://${rootDomain}/new-username.`,
      },
      {
        title: "You must sign in with the new username",
        detail: "After the change is saved, your current session ends and you must log in again with the new username.",
      },
      {
        title: "Your old public links will stop working",
        detail: "Any shared links, bookmarks, or saved URLs that use the old username will no longer open your portfolio page.",
      },
      {
        title: "Your portfolio content will stay the same",
        detail: "Don’t worry, Your projects, resume, profile content, settings, and other saved data will remain safe and unchanged. You can access your portfolio, dashboard, and all features same as before using your new username.",
      },
      {
        title: "Why checking availability",
        detail: "Because the username is part of your public portfolio URL and sign-in identity, and each username creates a unique portfolio URL, so we make sure it’s not already taken by another user.",
      },
      {
        title: "Suggestion for username",
        detail: "Choose a username that represents your identity or brand, as it becomes your permanent portfolio address.",
      },
    ],
  };
}
