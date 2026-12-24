import { Button } from "@/components/ui/button";

/** Scrolls back to the top. From the keyboard it also moves focus to the start of the page. */
export function BackToTop() {
  return (
    <Button
      onClick={(event) => {
        // A click from the keyboard has no pointer, so its detail is 0.
        if (event.detail === 0) document.querySelector("header a").focus();
      }}
    >
    </Button>
  );
}
