/** Lets any button open the live chat without loading the chat script up front. */
export const OPEN_CHAT_EVENT = "xirotv:open-chat";

export function openLiveChat() {
  window.dispatchEvent(new Event(OPEN_CHAT_EVENT));
}
